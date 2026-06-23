<?php
/**
 * Complaints/Ticketing API
 * CRUD operations for complaints
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// GET /complaints - List all complaints
if ($method === 'GET' && empty($segments[0])) {
    $user = requireAuth();

    $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : DEFAULT_PAGE_SIZE;
    $status = isset($_GET['status']) ? $_GET['status'] : '';
    $category = isset($_GET['category']) ? $_GET['category'] : '';
    $priority = isset($_GET['priority']) ? $_GET['priority'] : '';

    $offset = ($page - 1) * $limit;

    $db = Database::getInstance();

    // Parents can only see their own complaints
    $where = ["1=1"];
    $params = [];

    if ($user['user_type'] === 'parent') {
        $where[] = "raised_by = :user_id";
        $params[':user_id'] = $user['user_id'];
    }

    if (!empty($status)) {
        $where[] = "status = :status";
        $params[':status'] = $status;
    }

    if (!empty($category)) {
        $where[] = "category = :category";
        $params[':category'] = $category;
    }

    if (!empty($priority)) {
        $where[] = "priority = :priority";
        $params[':priority'] = $priority;
    }

    $whereClause = implode(' AND ', $where);

    // Get complaints
    $db->query("
        SELECT
            c.id, c.ticket_no, c.title, c.description,
            c.category, c.priority, c.status,
            c.raised_by_name, c.raised_by_type,
            c.assigned_to, s.full_name as assigned_to_name,
            c.created_at, c.resolved_at
        FROM complaints c
        LEFT JOIN staff s ON c.assigned_to = (SELECT staff_id FROM users WHERE id = c.assigned_to)
        WHERE $whereClause
        ORDER BY
            CASE priority
                WHEN 'Critical' THEN 1
                WHEN 'High' THEN 2
                WHEN 'Medium' THEN 3
                WHEN 'Low' THEN 4
            END,
            created_at DESC
        LIMIT :limit OFFSET :offset
    ");

    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $db->bind(':limit', $limit, PDO::PARAM_INT);
    $db->bind(':offset', $offset, PDO::PARAM_INT);

    $complaints = $db->fetchAll();

    // Get total count
    $db->query("SELECT COUNT(*) FROM complaints WHERE $whereClause");
    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $total = $db->fetchColumn();

    echo json_encode([
        'success' => true,
        'data' => $complaints,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'pages' => ceil($total / $limit)
        ]
    ]);
    exit;
}

// GET /complaints/:id - Get single complaint
if ($method === 'GET' && !empty($segments[0])) {
    $user = requireAuth();
    $complaintId = $segments[0];

    $db = Database::getInstance();
    $db->query("
        SELECT
            c.*,
            s.full_name as assigned_to_name
        FROM complaints c
        LEFT JOIN staff s ON c.assigned_to = (SELECT staff_id FROM users WHERE id = c.assigned_to)
        WHERE c.id = :id
    ");
    $db->bind(':id', $complaintId);
    $complaint = $db->fetch();

    if (!$complaint) {
        http_response_code(404);
        echo json_encode(['error' => 'Complaint not found']);
        exit;
    }

    // Parents can only view their own complaints
    if ($user['user_type'] === 'parent' && $complaint['raised_by'] !== $user['user_id']) {
        http_response_code(403);
        echo json_encode(['error' => 'Access denied']);
        exit;
    }

    echo json_encode(['success' => true, 'data' => $complaint]);
    exit;
}

// POST /complaints - Create new complaint
if ($method === 'POST' && empty($segments[0])) {
    $user = requireAuth();
    $input = json_decode(file_get_contents('php://input'), true);

    // Validate required fields
    $required = ['title', 'description', 'category'];
    foreach ($required as $field) {
        if (!isset($input[$field]) || empty($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit;
        }
    }

    // Generate ticket_no
    $ticketNo = 'COMP-' . date('Y') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);

    // Get user's name based on type
    $db = Database::getInstance();
    if ($user['user_type'] === 'staff' || $user['user_type'] === 'admin') {
        $db->query("SELECT full_name FROM staff WHERE id = (SELECT staff_id FROM users WHERE id = :user_id)");
        $db->bind(':user_id', $user['user_id']);
        $result = $db->fetch();
        $userName = $result ? $result['full_name'] : 'Unknown';
    } elseif ($user['user_type'] === 'parent') {
        $db->query("SELECT parent_name FROM students WHERE id = (SELECT student_id FROM users WHERE id = :user_id)");
        $db->bind(':user_id', $user['user_id']);
        $result = $db->fetch();
        $userName = $result ? $result['parent_name'] : 'Unknown Parent';
    } else {
        $userName = 'User';
    }

    try {
        $db->query("
            INSERT INTO complaints (
                id, ticket_no, title, description,
                category, priority, status,
                raised_by, raised_by_name, raised_by_type,
                assigned_to, created_at
            ) VALUES (
                UUID(), :ticket_no, :title, :description,
                :category, :priority, 'open',
                :raised_by, :raised_by_name, :raised_by_type,
                :assigned_to, NOW()
            )
        ");

        $db->bind(':ticket_no', $ticketNo);
        $db->bind(':title', $input['title']);
        $db->bind(':description', $input['description']);
        $db->bind(':category', $input['category']);
        $db->bind(':priority', $input['priority'] ?? 'Medium');
        $db->bind(':raised_by', $user['user_id']);
        $db->bind(':raised_by_name', $userName);
        $db->bind(':raised_by_type', $user['user_type']);
        $db->bind(':assigned_to', $input['assigned_to'] ?? null);

        $db->execute();
        $complaintId = $db->lastInsertId();

        echo json_encode([
            'success' => true,
            'message' => 'Complaint submitted successfully',
            'id' => $complaintId,
            'ticket_no' => $ticketNo
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create complaint: ' . $e->getMessage()]);
    }
    exit;
}

// PUT /complaints/:id - Update complaint (status, assignment, resolution)
if ($method === 'PUT' && !empty($segments[0])) {
    $user = requireAuth();
    $complaintId = $segments[0];
    $input = json_decode(file_get_contents('php://input'), true);

    $db = Database::getInstance();

    // Get complaint
    $db->query("SELECT * FROM complaints WHERE id = :id");
    $db->bind(':id', $complaintId);
    $complaint = $db->fetch();

    if (!$complaint) {
        http_response_code(404);
        echo json_encode(['error' => 'Complaint not found']);
        exit;
    }

    // Parents can only update their own complaints (and only certain fields)
    if ($user['user_type'] === 'parent') {
        if ($complaint['raised_by'] !== $user['user_id']) {
            http_response_code(403);
            echo json_encode(['error' => 'Access denied']);
            exit;
        }
        // Parents can only update description
        $allowedFields = ['description'];
    } else {
        // Staff/admin can update all fields
        $allowedFields = ['status', 'priority', 'assigned_to', 'resolution', 'category'];
    }

    $fields = [];
    $params = [':id' => $complaintId];

    foreach ($input as $key => $value) {
        if (in_array($key, $allowedFields)) {
            $fields[] = "$key = :$key";
            $params[":$key"] = $value;

            // If status is being set to 'resolved', set resolved_at
            if ($key === 'status' && $value === 'resolved') {
                $fields[] = "resolved_at = NOW()";
            }

            // If status is being set to 'closed', set closed_at
            if ($key === 'status' && $value === 'closed') {
                $fields[] = "closed_at = NOW()";
            }
        }
    }

    if (empty($fields)) {
        http_response_code(400);
        echo json_encode(['error' => 'No valid fields to update']);
        exit;
    }

    try {
        $sql = "UPDATE complaints SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = :id";
        $db->query($sql);

        foreach ($params as $key => $value) {
            $db->bind($key, $value);
        }

        $db->execute();

        echo json_encode([
            'success' => true,
            'message' => 'Complaint updated successfully'
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update complaint: ' . $e->getMessage()]);
    }
    exit;
}

// GET /complaints/summary - Get complaint statistics
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'summary') {
    $user = requireAuth();

    $db = Database::getInstance();

    $db->query("
        SELECT
            COUNT(*) as total_complaints,
            SUM(CASE WHEN status = 'open' THEN 1 ELSE 0 END) as open,
            SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress,
            SUM(CASE WHEN status = 'pending_info' THEN 1 ELSE 0 END) as pending_info,
            SUM(CASE WHEN status = 'resolved' THEN 1 ELSE 0 END) as resolved,
            SUM(CASE WHEN status = 'closed' THEN 1 ELSE 0 END) as closed,
            SUM(CASE WHEN priority = 'Critical' THEN 1 ELSE 0 END) as critical,
            SUM(CASE WHEN priority = 'High' THEN 1 ELSE 0 END) as high
        FROM complaints
    ");

    $summary = $db->fetch();

    echo json_encode(['success' => true, 'data' => $summary]);
    exit;
}

// Invalid endpoint
http_response_code(404);
echo json_encode(['error' => 'Complaints endpoint not found']);
