<?php
/**
 * Assets API
 * CRUD operations for asset management
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// GET /assets - List all assets
if ($method === 'GET' && empty($segments[0])) {
    $user = requirePermission('assets', 'list');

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
        $where[] = "(a.asset_name LIKE :search OR a.asset_code LIKE :search)";
        $params[':search'] = "%$search%";
    }

    if (!empty($category)) {
        $where[] = "a.category = :category";
        $params[':category'] = $category;
    }

    if (!empty($status)) {
        $where[] = "a.status = :status";
        $params[':status'] = $status;
    }

    $whereClause = implode(' AND ', $where);

    $db->query("
        SELECT
            a.id, a.asset_code, a.asset_name, a.category,
            a.purchase_date, a.purchase_price, a.current_value,
            a.location, a.status,
            v.vendor_name,
            s.full_name as assigned_to_name,
            a.created_at
        FROM assets a
        LEFT JOIN vendors v ON a.vendor_id = v.id
        LEFT JOIN staff s ON a.assigned_to = s.id
        WHERE $whereClause
        ORDER BY a.asset_name
        LIMIT :limit OFFSET :offset
    ");

    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $db->bind(':limit', $limit, PDO::PARAM_INT);
    $db->bind(':offset', $offset, PDO::PARAM_INT);

    $assets = $db->fetchAll();

    $db->query("SELECT COUNT(*) FROM assets a WHERE $whereClause");
    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $total = $db->fetchColumn();

    echo json_encode([
        'success' => true,
        'data' => $assets,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'pages' => ceil($total / $limit)
        ]
    ]);
    exit;
}

// GET /assets/:id - Get single asset
if ($method === 'GET' && !empty($segments[0]) && $segments[0] !== 'summary') {
    $user = requirePermission('assets', 'read');
    $assetId = $segments[0];

    $db = Database::getInstance();
    $db->query("
        SELECT
            a.*,
            v.vendor_name, v.vendor_code,
            s.full_name as assigned_to_name, s.staff_id
        FROM assets a
        LEFT JOIN vendors v ON a.vendor_id = v.id
        LEFT JOIN staff s ON a.assigned_to = s.id
        WHERE a.id = :id
    ");
    $db->bind(':id', $assetId);
    $asset = $db->fetch();

    if (!$asset) {
        http_response_code(404);
        echo json_encode(['error' => 'Asset not found']);
        exit;
    }

    echo json_encode(['success' => true, 'data' => $asset]);
    exit;
}

// POST /assets - Create new asset
if ($method === 'POST' && empty($segments[0])) {
    $user = requirePermission('assets', 'create');
    $input = json_decode(file_get_contents('php://input'), true);

    $required = ['asset_name', 'category'];
    foreach ($required as $field) {
        if (!isset($input[$field]) || empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit;
        }
    }

    // Generate asset_code if not provided
    if (!isset($input['asset_code']) || empty($input['asset_code'])) {
        $input['asset_code'] = 'AST' . date('Y') . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);
    }

    $db = Database::getInstance();

    try {
        $db->query("
            INSERT INTO assets (
                id, asset_code, asset_name, category, description,
                purchase_date, purchase_price, vendor_id,
                current_value, depreciation_rate, location, assigned_to,
                warranty_expiry, maintenance_schedule,
                last_maintenance_date, next_maintenance_date,
                barcode, qr_code, status, notes, created_at
            ) VALUES (
                UUID(), :asset_code, :asset_name, :category, :description,
                :purchase_date, :purchase_price, :vendor_id,
                :current_value, :depreciation_rate, :location, :assigned_to,
                :warranty_expiry, :maintenance_schedule,
                :last_maintenance_date, :next_maintenance_date,
                :barcode, :qr_code, 'active', :notes, NOW()
            )
        ");

        $fields = [
            'asset_code', 'asset_name', 'category', 'description',
            'purchase_date', 'purchase_price', 'vendor_id',
            'current_value', 'depreciation_rate', 'location', 'assigned_to',
            'warranty_expiry', 'maintenance_schedule',
            'last_maintenance_date', 'next_maintenance_date',
            'barcode', 'qr_code', 'notes'
        ];

        foreach ($fields as $field) {
            $value = isset($input[$field]) ? $input[$field] : null;
            $db->bind(":$field", $value);
        }

        $db->execute();
        $assetId = $db->lastInsertId();

        echo json_encode([
            'success' => true,
            'message' => 'Asset created successfully',
            'id' => $assetId,
            'asset_code' => $input['asset_code']
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create asset: ' . $e->getMessage()]);
    }
    exit;
}

// PUT /assets/:id - Update asset
if ($method === 'PUT' && !empty($segments[0])) {
    $user = requirePermission('assets', 'update');
    $assetId = $segments[0];
    $input = json_decode(file_get_contents('php://input'), true);

    $db = Database::getInstance();

    $db->query("SELECT id FROM assets WHERE id = :id");
    $db->bind(':id', $assetId);
    if (!$db->fetch()) {
        http_response_code(404);
        echo json_encode(['error' => 'Asset not found']);
        exit;
    }

    $allowedFields = [
        'asset_name', 'category', 'description',
        'purchase_date', 'purchase_price', 'vendor_id',
        'current_value', 'depreciation_rate', 'location', 'assigned_to',
        'warranty_expiry', 'maintenance_schedule',
        'last_maintenance_date', 'next_maintenance_date',
        'barcode', 'qr_code', 'status', 'notes'
    ];

    $fields = [];
    $params = [':id' => $assetId];

    foreach ($input as $key => $value) {
        if (in_array($key, $allowedFields)) {
            $fields[] = "$key = :$key";
            $params[":$key"] = $value;
        }
    }

    if (empty($fields)) {
        http_response_code(400);
        echo json_encode(['error' => 'No valid fields to update']);
        exit;
    }

    try {
        $sql = "UPDATE assets SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = :id";
        $db->query($sql);

        foreach ($params as $key => $value) {
            $db->bind($key, $value);
        }

        $db->execute();

        echo json_encode(['success' => true, 'message' => 'Asset updated successfully']);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update asset: ' . $e->getMessage()]);
    }
    exit;
}

// DELETE /assets/:id - Soft delete (mark as disposed)
if ($method === 'DELETE' && !empty($segments[0])) {
    $user = requirePermission('assets', 'delete');
    $assetId = $segments[0];

    $db = Database::getInstance();

    try {
        $db->query("UPDATE assets SET status = 'disposed', updated_at = NOW() WHERE id = :id");
        $db->bind(':id', $assetId);
        $db->execute();

        if ($db->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(['error' => 'Asset not found']);
            exit;
        }

        echo json_encode(['success' => true, 'message' => 'Asset deleted successfully']);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete asset: ' . $e->getMessage()]);
    }
    exit;
}

// GET /assets/summary - Get asset summary
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'summary') {
    $user = requirePermission('assets', 'list');

    $db = Database::getInstance();

    $db->query("
        SELECT
            COUNT(*) as total_assets,
            SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active_assets,
            SUM(CASE WHEN status = 'under_maintenance' THEN 1 ELSE 0 END) as under_maintenance,
            SUM(CASE WHEN status = 'damaged' THEN 1 ELSE 0 END) as damaged,
            SUM(current_value) as total_value,
            SUM(purchase_price) as total_purchase_value
        FROM assets
        WHERE status != 'disposed'
    ");

    $summary = $db->fetch();

    echo json_encode(['success' => true, 'data' => $summary]);
    exit;
}

http_response_code(404);
echo json_encode(['error' => 'Assets endpoint not found']);
