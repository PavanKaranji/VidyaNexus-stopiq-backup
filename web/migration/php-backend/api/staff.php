<?php
/**
 * Staff API
 * CRUD operations for staff members
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// GET /staff - List all staff (with pagination)
if ($method === 'GET' && empty($segments[0])) {
    $user = requirePermission('staff', 'list');

    $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : DEFAULT_PAGE_SIZE;
    $search = isset($_GET['search']) ? $_GET['search'] : '';
    $department = isset($_GET['department']) ? $_GET['department'] : '';
    $status = isset($_GET['status']) ? $_GET['status'] : 'active';

    $offset = ($page - 1) * $limit;

    $db = Database::getInstance();

    // Build WHERE clause
    $where = ["status = :status"];
    $params = [':status' => $status];

    if (!empty($search)) {
        $where[] = "(full_name LIKE :search OR staff_id LIKE :search OR contact_email LIKE :search)";
        $params[':search'] = "%$search%";
    }

    if (!empty($department)) {
        $where[] = "department = :department";
        $params[':department'] = $department;
    }

    $whereClause = implode(' AND ', $where);

    // Get staff
    $db->query("
        SELECT
            id, staff_id, full_name, dob, gender,
            contact_phone, contact_email, role, department, designation,
            joining_date, qualification, experience_years, status, created_at
        FROM staff
        WHERE $whereClause
        ORDER BY full_name
        LIMIT :limit OFFSET :offset
    ");

    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $db->bind(':limit', $limit, PDO::PARAM_INT);
    $db->bind(':offset', $offset, PDO::PARAM_INT);

    $staff = $db->fetchAll();

    // Get total count
    $db->query("SELECT COUNT(*) FROM staff WHERE $whereClause");
    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $total = $db->fetchColumn();

    echo json_encode([
        'success' => true,
        'data' => $staff,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'pages' => ceil($total / $limit)
        ]
    ]);
    exit;
}

// GET /staff/:id - Get single staff member
if ($method === 'GET' && !empty($segments[0])) {
    $user = requirePermission('staff', 'read');
    $staffId = $segments[0];

    $db = Database::getInstance();
    $db->query("SELECT * FROM staff WHERE id = :id");
    $db->bind(':id', $staffId);
    $staff = $db->fetch();

    if (!$staff) {
        http_response_code(404);
        echo json_encode(['error' => 'Staff member not found']);
        exit;
    }

    echo json_encode(['success' => true, 'data' => $staff]);
    exit;
}

// POST /staff - Create new staff member
if ($method === 'POST' && empty($segments[0])) {
    $user = requirePermission('staff', 'create');
    $input = json_decode(file_get_contents('php://input'), true);

    // Validate required fields
    $required = ['full_name', 'dob', 'gender', 'contact_phone', 'contact_email', 'role', 'joining_date'];
    foreach ($required as $field) {
        if (!isset($input[$field]) || empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit;
        }
    }

    // Generate staff_id if not provided
    if (!isset($input['staff_id']) || empty($input['staff_id'])) {
        $input['staff_id'] = 'ST' . date('Y') . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT);
    }

    // Check if email already exists
    $db = Database::getInstance();
    $db->query("SELECT id FROM staff WHERE contact_email = :email");
    $db->bind(':email', $input['contact_email']);
    if ($db->fetch()) {
        http_response_code(400);
        echo json_encode(['error' => 'Email already exists']);
        exit;
    }

    try {
        $db->query("
            INSERT INTO staff (
                id, staff_id, full_name, dob, gender,
                contact_phone, contact_email, role, department, designation,
                joining_date, qualification, experience_years, blood_group,
                address_line1, address_line2, city, state, pincode,
                emergency_contact_name, emergency_contact_phone, emergency_contact_relation,
                aadhaar_no, pan_no, photo_url,
                status, created_at
            ) VALUES (
                UUID(), :staff_id, :full_name, :dob, :gender,
                :contact_phone, :contact_email, :role, :department, :designation,
                :joining_date, :qualification, :experience_years, :blood_group,
                :address_line1, :address_line2, :city, :state, :pincode,
                :emergency_contact_name, :emergency_contact_phone, :emergency_contact_relation,
                :aadhaar_no, :pan_no, :photo_url,
                'active', NOW()
            )
        ");

        // Bind all parameters
        $fields = [
            'staff_id', 'full_name', 'dob', 'gender',
            'contact_phone', 'contact_email', 'role', 'department', 'designation',
            'joining_date', 'qualification', 'experience_years', 'blood_group',
            'address_line1', 'address_line2', 'city', 'state', 'pincode',
            'emergency_contact_name', 'emergency_contact_phone', 'emergency_contact_relation',
            'aadhaar_no', 'pan_no', 'photo_url'
        ];

        foreach ($fields as $field) {
            $value = isset($input[$field]) ? $input[$field] : null;
            $db->bind(":$field", $value);
        }

        $db->execute();
        $newId = $db->lastInsertId();

        echo json_encode([
            'success' => true,
            'message' => 'Staff member created successfully',
            'id' => $newId,
            'staff_id' => $input['staff_id']
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create staff member: ' . $e->getMessage()]);
    }
    exit;
}

// PUT /staff/:id - Update staff member
if ($method === 'PUT' && !empty($segments[0])) {
    $user = requirePermission('staff', 'update');
    $staffId = $segments[0];
    $input = json_decode(file_get_contents('php://input'), true);

    // Check if staff exists
    $db = Database::getInstance();
    $db->query("SELECT id FROM staff WHERE id = :id");
    $db->bind(':id', $staffId);
    if (!$db->fetch()) {
        http_response_code(404);
        echo json_encode(['error' => 'Staff member not found']);
        exit;
    }

    // Build UPDATE query dynamically
    $allowedFields = [
        'full_name', 'dob', 'gender',
        'contact_phone', 'contact_email', 'role', 'department', 'designation',
        'joining_date', 'qualification', 'experience_years', 'blood_group',
        'address_line1', 'address_line2', 'city', 'state', 'pincode',
        'emergency_contact_name', 'emergency_contact_phone', 'emergency_contact_relation',
        'aadhaar_no', 'pan_no', 'photo_url', 'status'
    ];

    $fields = [];
    $params = [':id' => $staffId];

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
        $sql = "UPDATE staff SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = :id";
        $db->query($sql);

        foreach ($params as $key => $value) {
            $db->bind($key, $value);
        }

        $db->execute();

        echo json_encode([
            'success' => true,
            'message' => 'Staff member updated successfully'
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update staff member: ' . $e->getMessage()]);
    }
    exit;
}

// DELETE /staff/:id - Soft delete (change status to inactive)
if ($method === 'DELETE' && !empty($segments[0])) {
    $user = requirePermission('staff', 'delete');
    $staffId = $segments[0];

    $db = Database::getInstance();

    try {
        $db->query("UPDATE staff SET status = 'inactive', updated_at = NOW() WHERE id = :id");
        $db->bind(':id', $staffId);
        $db->execute();

        if ($db->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(['error' => 'Staff member not found']);
            exit;
        }

        echo json_encode([
            'success' => true,
            'message' => 'Staff member deleted successfully'
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete staff member: ' . $e->getMessage()]);
    }
    exit;
}

// Invalid endpoint
http_response_code(404);
echo json_encode(['error' => 'Staff endpoint not found']);
