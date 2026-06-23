<?php
/**
 * Students API
 * CRUD operations for students
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// GET /students - List all students (with pagination)
if ($method === 'GET' && empty($segments[0])) {
    $user = requirePermission('students', 'list');

    $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : DEFAULT_PAGE_SIZE;
    $search = isset($_GET['search']) ? $_GET['search'] : '';
    $class = isset($_GET['class']) ? $_GET['class'] : '';
    $status = isset($_GET['status']) ? $_GET['status'] : 'active';

    $offset = ($page - 1) * $limit;

    $db = Database::getInstance();

    // Build WHERE clause
    $where = ["status = :status"];
    $params = [':status' => $status];

    if (!empty($search)) {
        $where[] = "(full_name LIKE :search OR student_id LIKE :search OR parent_phone LIKE :search)";
        $params[':search'] = "%$search%";
    }

    if (!empty($class)) {
        $where[] = "class = :class";
        $params[':class'] = $class;
    }

    $whereClause = implode(' AND ', $where);

    // Get students
    $db->query("
        SELECT
            id, student_id, full_name, dob, gender, blood_group,
            class, section, roll_no, parent_name, parent_phone,
            parent_email, city, status, created_at
        FROM students
        WHERE $whereClause
        ORDER BY full_name
        LIMIT :limit OFFSET :offset
    ");

    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $db->bind(':limit', $limit, PDO::PARAM_INT);
    $db->bind(':offset', $offset, PDO::PARAM_INT);

    $students = $db->fetchAll();

    // Get total count
    $db->query("SELECT COUNT(*) FROM students WHERE $whereClause");
    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $total = $db->fetchColumn();

    echo json_encode([
        'success' => true,
        'data' => $students,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'pages' => ceil($total / $limit)
        ]
    ]);
    exit;
}

// GET /students/:id - Get single student
if ($method === 'GET' && !empty($segments[0])) {
    $user = requirePermission('students', 'read');
    $studentId = $segments[0];

    // Check access (parents can only view their own children)
    if ($user['user_type'] === 'parent') {
        if (!PermissionsHelper::canAccessEntity($user['user_id'], 'students', $studentId)) {
            http_response_code(403);
            echo json_encode(['error' => 'You can only view your own children']);
            exit;
        }
    }

    $db = Database::getInstance();
    $db->query("SELECT * FROM students WHERE id = :id");
    $db->bind(':id', $studentId);
    $student = $db->fetch();

    if (!$student) {
        http_response_code(404);
        echo json_encode(['error' => 'Student not found']);
        exit;
    }

    echo json_encode(['success' => true, 'data' => $student]);
    exit;
}

// POST /students - Create new student
if ($method === 'POST' && empty($segments[0])) {
    $user = requirePermission('students', 'create');
    $input = json_decode(file_get_contents('php://input'), true);

    // Validate required fields
    $required = ['full_name', 'dob', 'gender', 'class', 'parent_name', 'parent_phone'];
    foreach ($required as $field) {
        if (!isset($input[$field]) || empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit;
        }
    }

    // Generate student_id if not provided
    if (!isset($input['student_id']) || empty($input['student_id'])) {
        $input['student_id'] = 'STU' . date('Y') . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);
    }

    $db = Database::getInstance();

    try {
        $db->query("
            INSERT INTO students (
                id, student_id, full_name, dob, gender, blood_group, category,
                class, section, roll_no, admission_date, admission_type,
                parent_name, parent_phone, parent_email,
                father_name, father_occupation, father_phone,
                mother_name, mother_occupation, mother_phone,
                emergency_contact_name, emergency_contact_phone, emergency_contact_relation,
                address_line1, address_line2, city, state, pincode,
                aadhaar_no, photo_url, birth_certificate_url,
                photo_consent, data_consent,
                medical_conditions, allergies, previous_school, tc_number,
                status, created_at
            ) VALUES (
                UUID(), :student_id, :full_name, :dob, :gender, :blood_group, :category,
                :class, :section, :roll_no, :admission_date, :admission_type,
                :parent_name, :parent_phone, :parent_email,
                :father_name, :father_occupation, :father_phone,
                :mother_name, :mother_occupation, :mother_phone,
                :emergency_contact_name, :emergency_contact_phone, :emergency_contact_relation,
                :address_line1, :address_line2, :city, :state, :pincode,
                :aadhaar_no, :photo_url, :birth_certificate_url,
                :photo_consent, :data_consent,
                :medical_conditions, :allergies, :previous_school, :tc_number,
                'active', NOW()
            )
        ");

        // Bind all parameters
        $fields = [
            'student_id', 'full_name', 'dob', 'gender', 'blood_group', 'category',
            'class', 'section', 'roll_no', 'admission_date', 'admission_type',
            'parent_name', 'parent_phone', 'parent_email',
            'father_name', 'father_occupation', 'father_phone',
            'mother_name', 'mother_occupation', 'mother_phone',
            'emergency_contact_name', 'emergency_contact_phone', 'emergency_contact_relation',
            'address_line1', 'address_line2', 'city', 'state', 'pincode',
            'aadhaar_no', 'photo_url', 'birth_certificate_url',
            'photo_consent', 'data_consent',
            'medical_conditions', 'allergies', 'previous_school', 'tc_number'
        ];

        foreach ($fields as $field) {
            $value = isset($input[$field]) ? $input[$field] : null;
            $db->bind(":$field", $value);
        }

        $db->execute();
        $newId = $db->lastInsertId();

        echo json_encode([
            'success' => true,
            'message' => 'Student created successfully',
            'id' => $newId,
            'student_id' => $input['student_id']
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create student: ' . $e->getMessage()]);
    }
    exit;
}

// PUT /students/:id - Update student
if ($method === 'PUT' && !empty($segments[0])) {
    $user = requirePermission('students', 'update');
    $studentId = $segments[0];
    $input = json_decode(file_get_contents('php://input'), true);

    // Check if student exists
    $db = Database::getInstance();
    $db->query("SELECT id FROM students WHERE id = :id");
    $db->bind(':id', $studentId);
    if (!$db->fetch()) {
        http_response_code(404);
        echo json_encode(['error' => 'Student not found']);
        exit;
    }

    // Build UPDATE query dynamically
    $allowedFields = [
        'full_name', 'dob', 'gender', 'blood_group', 'category',
        'class', 'section', 'roll_no', 'admission_date', 'admission_type',
        'parent_name', 'parent_phone', 'parent_email',
        'father_name', 'father_occupation', 'father_phone',
        'mother_name', 'mother_occupation', 'mother_phone',
        'emergency_contact_name', 'emergency_contact_phone', 'emergency_contact_relation',
        'address_line1', 'address_line2', 'city', 'state', 'pincode',
        'aadhaar_no', 'photo_url', 'birth_certificate_url',
        'photo_consent', 'data_consent',
        'medical_conditions', 'allergies', 'previous_school', 'tc_number',
        'status'
    ];

    $fields = [];
    $params = [':id' => $studentId];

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
        $sql = "UPDATE students SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = :id";
        $db->query($sql);

        foreach ($params as $key => $value) {
            $db->bind($key, $value);
        }

        $db->execute();

        echo json_encode([
            'success' => true,
            'message' => 'Student updated successfully'
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update student: ' . $e->getMessage()]);
    }
    exit;
}

// DELETE /students/:id - Soft delete (change status to inactive)
if ($method === 'DELETE' && !empty($segments[0])) {
    $user = requirePermission('students', 'delete');
    $studentId = $segments[0];

    $db = Database::getInstance();

    try {
        $db->query("UPDATE students SET status = 'inactive', updated_at = NOW() WHERE id = :id");
        $db->bind(':id', $studentId);
        $db->execute();

        if ($db->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(['error' => 'Student not found']);
            exit;
        }

        echo json_encode([
            'success' => true,
            'message' => 'Student deleted successfully'
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete student: ' . $e->getMessage()]);
    }
    exit;
}

// GET /students/:id/fees - Get fee summary for student
if ($method === 'GET' && !empty($segments[0]) && isset($segments[1]) && $segments[1] === 'fees') {
    $user = requireAuth();
    $studentId = $segments[0];

    // Check access
    if ($user['user_type'] === 'parent') {
        if (!PermissionsHelper::canAccessEntity($user['user_id'], 'students', $studentId)) {
            http_response_code(403);
            echo json_encode(['error' => 'Access denied']);
            exit;
        }
    }

    $db = Database::getInstance();
    $result = $db->callProcedure('get_student_fee_summary', [$studentId]);

    if (empty($result)) {
        http_response_code(404);
        echo json_encode(['error' => 'Student not found']);
        exit;
    }

    echo json_encode(['success' => true, 'data' => $result[0]]);
    exit;
}

// Invalid endpoint
http_response_code(404);
echo json_encode(['error' => 'Students endpoint not found']);
