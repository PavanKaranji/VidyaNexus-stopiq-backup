<?php
/**
 * Authentication API
 * Handles login, logout, password change
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// POST /auth/login
if ($method === 'POST' && (empty($segments[0]) || $segments[0] === 'login')) {
    $input = json_decode(file_get_contents('php://input'), true);

    if (!isset($input['username']) || !isset($input['password'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Username and password are required']);
        exit;
    }

    $result = AuthHelper::verifyCredentials($input['username'], $input['password']);

    if ($result['success']) {
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'token' => $result['token'],
            'user' => $result['user']
        ]);
    } else {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'error' => $result['message']
        ]);
    }
    exit;
}

// GET /auth/me - Get current user info
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'me') {
    $user = requireAuth();

    $db = Database::getInstance();
    $db->query("
        SELECT
            u.id,
            u.username,
            u.user_type,
            u.status,
            u.last_login,
            s.full_name as staff_name,
            s.role as staff_role,
            st.full_name as student_name,
            st.class as student_class
        FROM users u
        LEFT JOIN staff s ON u.staff_id = s.id
        LEFT JOIN students st ON u.student_id = st.id
        WHERE u.id = :user_id
    ");
    $db->bind(':user_id', $user['user_id']);
    $userData = $db->fetch();

    echo json_encode([
        'success' => true,
        'user' => $userData
    ]);
    exit;
}

// POST /auth/change-password
if ($method === 'POST' && isset($segments[0]) && $segments[0] === 'change-password') {
    $user = requireAuth();
    $input = json_decode(file_get_contents('php://input'), true);

    if (!isset($input['old_password']) || !isset($input['new_password'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Old password and new password are required']);
        exit;
    }

    $result = AuthHelper::changePassword($user['user_id'], $input['old_password'], $input['new_password']);

    if ($result['success']) {
        echo json_encode($result);
    } else {
        http_response_code(400);
        echo json_encode($result);
    }
    exit;
}

// POST /auth/logout
if ($method === 'POST' && isset($segments[0]) && $segments[0] === 'logout') {
    $user = requireAuth();

    // In a production system, you might want to blacklist the token
    // For now, we'll just return success as JWT is stateless

    echo json_encode([
        'success' => true,
        'message' => 'Logged out successfully'
    ]);
    exit;
}

// POST /auth/forgot-password
if ($method === 'POST' && isset($segments[0]) && $segments[0] === 'forgot-password') {
    $input = json_decode(file_get_contents('php://input'), true);

    if (!isset($input['email'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Email is required']);
        exit;
    }

    // TODO: Implement email-based password reset
    // 1. Generate reset token
    // 2. Store in database with expiry
    // 3. Send email with reset link
    // 4. Handle reset link verification

    echo json_encode([
        'success' => true,
        'message' => 'If the email exists, a password reset link has been sent'
    ]);
    exit;
}

// Invalid endpoint
http_response_code(404);
echo json_encode(['error' => 'Auth endpoint not found']);
