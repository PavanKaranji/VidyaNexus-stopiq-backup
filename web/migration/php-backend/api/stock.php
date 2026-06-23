<?php
/**
 * Stock/Inventory API
 * CRUD operations for stock items
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// GET /stock - List all stock items
if ($method === 'GET' && empty($segments[0])) {
    $user = requirePermission('stock_items', 'list');

    $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : DEFAULT_PAGE_SIZE;
    $search = isset($_GET['search']) ? $_GET['search'] : '';
    $category = isset($_GET['category']) ? $_GET['category'] : '';
    $status = isset($_GET['status']) ? $_GET['status'] : '';

    $offset = ($page - 1) * $limit;

    $db = Database::getInstance();

    $where = ["1=1"];
    $params = [];

    if (!empty($search)) {
        $where[] = "(item_name LIKE :search OR item_code LIKE :search)";
        $params[':search'] = "%$search%";
    }

    if (!empty($category)) {
        $where[] = "category = :category";
        $params[':category'] = $category;
    }

    if (!empty($status)) {
        $where[] = "status = :status";
        $params[':status'] = $status;
    }

    $whereClause = implode(' AND ', $where);

    $db->query("
        SELECT
            s.id, s.item_code, s.item_name, s.category, s.description,
            s.unit, s.quantity_in_stock, s.min_stock_level,
            s.unit_price, s.location, s.status,
            v.vendor_name, v.vendor_code,
            s.created_at, s.updated_at
        FROM stock_items s
        LEFT JOIN vendors v ON s.vendor_id = v.id
        WHERE $whereClause
        ORDER BY s.item_name
        LIMIT :limit OFFSET :offset
    ");

    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $db->bind(':limit', $limit, PDO::PARAM_INT);
    $db->bind(':offset', $offset, PDO::PARAM_INT);

    $items = $db->fetchAll();

    $db->query("SELECT COUNT(*) FROM stock_items WHERE $whereClause");
    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $total = $db->fetchColumn();

    echo json_encode([
        'success' => true,
        'data' => $items,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'pages' => ceil($total / $limit)
        ]
    ]);
    exit;
}

// GET /stock/:id - Get single stock item
if ($method === 'GET' && !empty($segments[0]) && $segments[0] !== 'low-stock' && $segments[0] !== 'summary') {
    $user = requirePermission('stock_items', 'read');
    $itemId = $segments[0];

    $db = Database::getInstance();
    $db->query("
        SELECT
            s.*,
            v.vendor_name, v.vendor_code, v.phone as vendor_phone
        FROM stock_items s
        LEFT JOIN vendors v ON s.vendor_id = v.id
        WHERE s.id = :id
    ");
    $db->bind(':id', $itemId);
    $item = $db->fetch();

    if (!$item) {
        http_response_code(404);
        echo json_encode(['error' => 'Stock item not found']);
        exit;
    }

    echo json_encode(['success' => true, 'data' => $item]);
    exit;
}

// POST /stock - Create new stock item
if ($method === 'POST' && empty($segments[0])) {
    $user = requirePermission('stock_items', 'create');
    $input = json_decode(file_get_contents('php://input'), true);

    $required = ['item_name', 'category', 'unit'];
    foreach ($required as $field) {
        if (!isset($input[$field]) || empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit;
        }
    }

    // Generate item_code if not provided
    if (!isset($input['item_code']) || empty($input['item_code'])) {
        $input['item_code'] = 'STK' . date('Y') . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);
    }

    $db = Database::getInstance();

    try {
        $db->query("
            INSERT INTO stock_items (
                id, item_code, item_name, category, description,
                unit, quantity_in_stock, min_stock_level, max_stock_level,
                unit_price, location, vendor_id,
                barcode, qr_code, last_restocked_date, expiry_date,
                status, created_at
            ) VALUES (
                UUID(), :item_code, :item_name, :category, :description,
                :unit, :quantity_in_stock, :min_stock_level, :max_stock_level,
                :unit_price, :location, :vendor_id,
                :barcode, :qr_code, :last_restocked_date, :expiry_date,
                'available', NOW()
            )
        ");

        $fields = [
            'item_code', 'item_name', 'category', 'description',
            'unit', 'quantity_in_stock', 'min_stock_level', 'max_stock_level',
            'unit_price', 'location', 'vendor_id',
            'barcode', 'qr_code', 'last_restocked_date', 'expiry_date'
        ];

        foreach ($fields as $field) {
            $value = isset($input[$field]) ? $input[$field] : null;
            $db->bind(":$field", $value);
        }

        $db->execute();
        $itemId = $db->lastInsertId();

        echo json_encode([
            'success' => true,
            'message' => 'Stock item created successfully',
            'id' => $itemId,
            'item_code' => $input['item_code']
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create stock item: ' . $e->getMessage()]);
    }
    exit;
}

// PUT /stock/:id - Update stock item (including quantity adjustments)
if ($method === 'PUT' && !empty($segments[0])) {
    $user = requirePermission('stock_items', 'update');
    $itemId = $segments[0];
    $input = json_decode(file_get_contents('php://input'), true);

    $db = Database::getInstance();

    $db->query("SELECT id, quantity_in_stock FROM stock_items WHERE id = :id");
    $db->bind(':id', $itemId);
    $currentItem = $db->fetch();

    if (!$currentItem) {
        http_response_code(404);
        echo json_encode(['error' => 'Stock item not found']);
        exit;
    }

    $allowedFields = [
        'item_name', 'category', 'description', 'unit',
        'quantity_in_stock', 'min_stock_level', 'max_stock_level',
        'unit_price', 'location', 'vendor_id',
        'barcode', 'qr_code', 'last_restocked_date', 'expiry_date', 'status'
    ];

    $fields = [];
    $params = [':id' => $itemId];

    foreach ($input as $key => $value) {
        if (in_array($key, $allowedFields)) {
            $fields[] = "$key = :$key";
            $params[":$key"] = $value;

            // If quantity is updated and it's a restock, update last_restocked_date
            if ($key === 'quantity_in_stock' && $value > $currentItem['quantity_in_stock']) {
                $fields[] = "last_restocked_date = CURDATE()";
            }
        }
    }

    if (empty($fields)) {
        http_response_code(400);
        echo json_encode(['error' => 'No valid fields to update']);
        exit;
    }

    try {
        $sql = "UPDATE stock_items SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = :id";
        $db->query($sql);

        foreach ($params as $key => $value) {
            $db->bind($key, $value);
        }

        $db->execute();

        echo json_encode(['success' => true, 'message' => 'Stock item updated successfully']);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update stock item: ' . $e->getMessage()]);
    }
    exit;
}

// DELETE /stock/:id - Soft delete (mark as discontinued)
if ($method === 'DELETE' && !empty($segments[0])) {
    $user = requirePermission('stock_items', 'delete');
    $itemId = $segments[0];

    $db = Database::getInstance();

    try {
        $db->query("UPDATE stock_items SET status = 'discontinued', updated_at = NOW() WHERE id = :id");
        $db->bind(':id', $itemId);
        $db->execute();

        if ($db->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(['error' => 'Stock item not found']);
            exit;
        }

        echo json_encode(['success' => true, 'message' => 'Stock item deleted successfully']);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete stock item: ' . $e->getMessage()]);
    }
    exit;
}

// GET /stock/low-stock - Get items with low stock
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'low-stock') {
    $user = requirePermission('stock_items', 'list');

    $db = Database::getInstance();

    $db->query("
        SELECT
            s.id, s.item_code, s.item_name, s.category,
            s.quantity_in_stock, s.min_stock_level,
            s.unit_price, v.vendor_name
        FROM stock_items s
        LEFT JOIN vendors v ON s.vendor_id = v.id
        WHERE s.quantity_in_stock <= s.min_stock_level
        AND s.status != 'discontinued'
        ORDER BY (s.min_stock_level - s.quantity_in_stock) DESC
    ");

    $items = $db->fetchAll();

    echo json_encode(['success' => true, 'data' => $items]);
    exit;
}

// GET /stock/summary - Get stock summary
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'summary') {
    $user = requirePermission('stock_items', 'list');

    $db = Database::getInstance();

    $db->query("
        SELECT
            COUNT(*) as total_items,
            SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) as available_items,
            SUM(CASE WHEN status = 'low_stock' THEN 1 ELSE 0 END) as low_stock_items,
            SUM(CASE WHEN status = 'out_of_stock' THEN 1 ELSE 0 END) as out_of_stock_items,
            SUM(quantity_in_stock * unit_price) as total_value
        FROM stock_items
        WHERE status != 'discontinued'
    ");

    $summary = $db->fetch();

    echo json_encode(['success' => true, 'data' => $summary]);
    exit;
}

http_response_code(404);
echo json_encode(['error' => 'Stock endpoint not found']);
