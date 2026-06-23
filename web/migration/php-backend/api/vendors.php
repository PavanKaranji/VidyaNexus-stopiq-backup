<?php
/**
 * Vendors API
 * CRUD operations for vendor management
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// GET /vendors - List all vendors
if ($method === 'GET' && empty($segments[0])) {
    $user = requirePermission('vendors', 'list');

    $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : DEFAULT_PAGE_SIZE;
    $search = isset($_GET['search']) ? $_GET['search'] : '';
    $vendor_type = isset($_GET['vendor_type']) ? $_GET['vendor_type'] : '';
    $status = isset($_GET['status']) ? $_GET['status'] : 'active';

    $offset = ($page - 1) * $limit;

    $db = Database::getInstance();

    $where = ["status = :status"];
    $params = [':status' => $status];

    if (!empty($search)) {
        $where[] = "(vendor_name LIKE :search OR vendor_code LIKE :search OR contact_person LIKE :search)";
        $params[':search'] = "%$search%";
    }

    if (!empty($vendor_type)) {
        $where[] = "vendor_type = :vendor_type";
        $params[':vendor_type'] = $vendor_type;
    }

    $whereClause = implode(' AND ', $where);

    $db->query("
        SELECT
            id, vendor_code, vendor_name, vendor_type,
            contact_person, phone, email,
            city, state, gstin, payment_terms,
            credit_limit, rating, status, created_at
        FROM vendors
        WHERE $whereClause
        ORDER BY vendor_name
        LIMIT :limit OFFSET :offset
    ");

    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $db->bind(':limit', $limit, PDO::PARAM_INT);
    $db->bind(':offset', $offset, PDO::PARAM_INT);

    $vendors = $db->fetchAll();

    $db->query("SELECT COUNT(*) FROM vendors WHERE $whereClause");
    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $total = $db->fetchColumn();

    echo json_encode([
        'success' => true,
        'data' => $vendors,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'pages' => ceil($total / $limit)
        ]
    ]);
    exit;
}

// GET /vendors/:id - Get single vendor
if ($method === 'GET' && !empty($segments[0])) {
    $user = requirePermission('vendors', 'read');
    $vendorId = $segments[0];

    $db = Database::getInstance();
    $db->query("SELECT * FROM vendors WHERE id = :id");
    $db->bind(':id', $vendorId);
    $vendor = $db->fetch();

    if (!$vendor) {
        http_response_code(404);
        echo json_encode(['error' => 'Vendor not found']);
        exit;
    }

    echo json_encode(['success' => true, 'data' => $vendor]);
    exit;
}

// POST /vendors - Create new vendor
if ($method === 'POST' && empty($segments[0])) {
    $user = requirePermission('vendors', 'create');
    $input = json_decode(file_get_contents('php://input'), true);

    $required = ['vendor_name', 'vendor_type', 'phone'];
    foreach ($required as $field) {
        if (!isset($input[$field]) || empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit;
        }
    }

    // Generate vendor_code if not provided
    if (!isset($input['vendor_code']) || empty($input['vendor_code'])) {
        $input['vendor_code'] = 'VEN' . date('Y') . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT);
    }

    $db = Database::getInstance();

    try {
        $db->query("
            INSERT INTO vendors (
                id, vendor_code, vendor_name, vendor_type,
                contact_person, phone, email,
                address_line1, address_line2, city, state, pincode,
                gstin, pan_no,
                bank_account_no, bank_name, bank_ifsc,
                payment_terms, credit_limit, rating,
                status, notes, created_at
            ) VALUES (
                UUID(), :vendor_code, :vendor_name, :vendor_type,
                :contact_person, :phone, :email,
                :address_line1, :address_line2, :city, :state, :pincode,
                :gstin, :pan_no,
                :bank_account_no, :bank_name, :bank_ifsc,
                :payment_terms, :credit_limit, :rating,
                'active', :notes, NOW()
            )
        ");

        $fields = [
            'vendor_code', 'vendor_name', 'vendor_type',
            'contact_person', 'phone', 'email',
            'address_line1', 'address_line2', 'city', 'state', 'pincode',
            'gstin', 'pan_no',
            'bank_account_no', 'bank_name', 'bank_ifsc',
            'payment_terms', 'credit_limit', 'rating', 'notes'
        ];

        foreach ($fields as $field) {
            $value = isset($input[$field]) ? $input[$field] : null;
            $db->bind(":$field", $value);
        }

        $db->execute();
        $vendorId = $db->lastInsertId();

        echo json_encode([
            'success' => true,
            'message' => 'Vendor created successfully',
            'id' => $vendorId,
            'vendor_code' => $input['vendor_code']
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create vendor: ' . $e->getMessage()]);
    }
    exit;
}

// PUT /vendors/:id - Update vendor
if ($method === 'PUT' && !empty($segments[0])) {
    $user = requirePermission('vendors', 'update');
    $vendorId = $segments[0];
    $input = json_decode(file_get_contents('php://input'), true);

    $db = Database::getInstance();

    $db->query("SELECT id FROM vendors WHERE id = :id");
    $db->bind(':id', $vendorId);
    if (!$db->fetch()) {
        http_response_code(404);
        echo json_encode(['error' => 'Vendor not found']);
        exit;
    }

    $allowedFields = [
        'vendor_name', 'vendor_type', 'contact_person', 'phone', 'email',
        'address_line1', 'address_line2', 'city', 'state', 'pincode',
        'gstin', 'pan_no', 'bank_account_no', 'bank_name', 'bank_ifsc',
        'payment_terms', 'credit_limit', 'rating', 'status', 'notes'
    ];

    $fields = [];
    $params = [':id' => $vendorId];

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
        $sql = "UPDATE vendors SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = :id";
        $db->query($sql);

        foreach ($params as $key => $value) {
            $db->bind($key, $value);
        }

        $db->execute();

        echo json_encode(['success' => true, 'message' => 'Vendor updated successfully']);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update vendor: ' . $e->getMessage()]);
    }
    exit;
}

// DELETE /vendors/:id - Soft delete
if ($method === 'DELETE' && !empty($segments[0])) {
    $user = requirePermission('vendors', 'delete');
    $vendorId = $segments[0];

    $db = Database::getInstance();

    try {
        $db->query("UPDATE vendors SET status = 'inactive', updated_at = NOW() WHERE id = :id");
        $db->bind(':id', $vendorId);
        $db->execute();

        if ($db->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(['error' => 'Vendor not found']);
            exit;
        }

        echo json_encode(['success' => true, 'message' => 'Vendor deleted successfully']);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete vendor: ' . $e->getMessage()]);
    }
    exit;
}

http_response_code(404);
echo json_encode(['error' => 'Vendors endpoint not found']);
