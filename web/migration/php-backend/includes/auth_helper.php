<?php
/**
 * Authentication Helper
 * JWT token generation and validation
 */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/db.php';

class AuthHelper {

    /**
     * Generate JWT token
     */
    public static function generateToken($userId, $username, $userType) {
        $issuedAt = time();
        $expire = $issuedAt + JWT_EXPIRY;

        $payload = [
            'iat' => $issuedAt,
            'exp' => $expire,
            'iss' => APP_URL,
            'data' => [
                'user_id' => $userId,
                'username' => $username,
                'user_type' => $userType
            ]
        ];

        return self::encode($payload);
    }

    /**
     * Encode JWT
     */
    private static function encode($payload) {
        $header = json_encode(['typ' => 'JWT', 'alg' => JWT_ALGORITHM]);
        $payload = json_encode($payload);

        $base64UrlHeader = self::base64UrlEncode($header);
        $base64UrlPayload = self::base64UrlEncode($payload);

        $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, JWT_SECRET, true);
        $base64UrlSignature = self::base64UrlEncode($signature);

        return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
    }

    /**
     * Decode and validate JWT
     */
    public static function validateToken($token) {
        try {
            $tokenParts = explode('.', $token);

            if (count($tokenParts) !== 3) {
                return false;
            }

            $header = base64_decode($tokenParts[0]);
            $payload = base64_decode($tokenParts[1]);
            $signatureProvided = $tokenParts[2];

            // Verify signature
            $base64UrlHeader = self::base64UrlEncode($header);
            $base64UrlPayload = self::base64UrlEncode($payload);
            $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, JWT_SECRET, true);
            $base64UrlSignature = self::base64UrlEncode($signature);

            if ($base64UrlSignature !== $signatureProvided) {
                return false;
            }

            // Check expiration
            $payloadData = json_decode($payload, true);
            if (isset($payloadData['exp']) && $payloadData['exp'] < time()) {
                return false;
            }

            return $payloadData['data'];

        } catch (Exception $e) {
            return false;
        }
    }

    /**
     * Get current authenticated user from Authorization header
     */
    public static function getCurrentUser() {
        $headers = getallheaders();
        $authHeader = isset($headers['Authorization']) ? $headers['Authorization'] : null;

        if (!$authHeader) {
            return null;
        }

        // Extract token from "Bearer <token>"
        $token = str_replace('Bearer ', '', $authHeader);
        return self::validateToken($token);
    }

    /**
     * Verify credentials
     */
    public static function verifyCredentials($username, $password) {
        $db = Database::getInstance();

        // Get user
        $db->query("
            SELECT u.*, s.full_name as staff_name, st.full_name as student_name
            FROM users u
            LEFT JOIN staff s ON u.staff_id = s.id
            LEFT JOIN students st ON u.student_id = st.id
            WHERE u.username = :username
        ");
        $db->bind(':username', $username);
        $user = $db->fetch();

        if (!$user) {
            return ['success' => false, 'message' => 'Invalid credentials'];
        }

        // Check if account is locked
        if ($user['status'] === 'locked' ||
            ($user['locked_until'] && strtotime($user['locked_until']) > time())) {
            return ['success' => false, 'message' => 'Account is locked'];
        }

        // Verify password
        if (!password_verify($password, $user['password_hash'])) {
            // Increment failed attempts
            self::incrementFailedAttempts($user['id']);
            return ['success' => false, 'message' => 'Invalid credentials'];
        }

        // Check status
        if ($user['status'] !== 'active') {
            return ['success' => false, 'message' => 'Account is inactive'];
        }

        // Success - update last login
        self::updateLastLogin($user['id']);

        // Generate token
        $token = self::generateToken($user['id'], $user['username'], $user['user_type']);

        return [
            'success' => true,
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'username' => $user['username'],
                'user_type' => $user['user_type'],
                'staff_id' => $user['staff_id'],
                'student_id' => $user['student_id'],
                'name' => $user['staff_name'] ?: $user['student_name'],
                'must_change_password' => (bool)$user['must_change_password']
            ]
        ];
    }

    /**
     * Increment failed login attempts
     */
    private static function incrementFailedAttempts($userId) {
        $db = Database::getInstance();

        $db->query("
            UPDATE users
            SET failed_login_attempts = failed_login_attempts + 1,
                locked_until = IF(
                    failed_login_attempts >= :max_attempts - 1,
                    DATE_ADD(NOW(), INTERVAL :lockout_duration SECOND),
                    NULL
                )
            WHERE id = :user_id
        ");
        $db->bind(':max_attempts', MAX_LOGIN_ATTEMPTS);
        $db->bind(':lockout_duration', LOCKOUT_DURATION);
        $db->bind(':user_id', $userId);
        $db->execute();
    }

    /**
     * Update last login timestamp
     */
    private static function updateLastLogin($userId) {
        $db = Database::getInstance();

        $db->query("
            UPDATE users
            SET last_login = NOW(),
                failed_login_attempts = 0,
                locked_until = NULL
            WHERE id = :user_id
        ");
        $db->bind(':user_id', $userId);
        $db->execute();
    }

    /**
     * Hash password
     */
    public static function hashPassword($password) {
        return password_hash($password, PASSWORD_BCRYPT);
    }

    /**
     * Validate password strength
     */
    public static function validatePassword($password) {
        $errors = [];

        if (strlen($password) < MIN_PASSWORD_LENGTH) {
            $errors[] = "Password must be at least " . MIN_PASSWORD_LENGTH . " characters";
        }

        if (REQUIRE_UPPERCASE && !preg_match('/[A-Z]/', $password)) {
            $errors[] = "Password must contain at least one uppercase letter";
        }

        if (REQUIRE_NUMBER && !preg_match('/[0-9]/', $password)) {
            $errors[] = "Password must contain at least one number";
        }

        if (REQUIRE_SPECIAL_CHAR && !preg_match('/[^A-Za-z0-9]/', $password)) {
            $errors[] = "Password must contain at least one special character";
        }

        return empty($errors) ? true : $errors;
    }

    /**
     * Change password
     */
    public static function changePassword($userId, $oldPassword, $newPassword) {
        // Validate new password
        $validation = self::validatePassword($newPassword);
        if ($validation !== true) {
            return ['success' => false, 'errors' => $validation];
        }

        $db = Database::getInstance();

        // Verify old password
        $db->query("SELECT password_hash FROM users WHERE id = :user_id");
        $db->bind(':user_id', $userId);
        $user = $db->fetch();

        if (!password_verify($oldPassword, $user['password_hash'])) {
            return ['success' => false, 'message' => 'Current password is incorrect'];
        }

        // Update password
        $newHash = self::hashPassword($newPassword);

        $db->query("
            UPDATE users
            SET password_hash = :password_hash,
                password_changed_at = NOW(),
                must_change_password = 0
            WHERE id = :user_id
        ");
        $db->bind(':password_hash', $newHash);
        $db->bind(':user_id', $userId);
        $db->execute();

        return ['success' => true, 'message' => 'Password changed successfully'];
    }

    /**
     * Base64 URL encode
     */
    private static function base64UrlEncode($text) {
        return str_replace(
            ['+', '/', '='],
            ['-', '_', ''],
            base64_encode($text)
        );
    }

    /**
     * Generate random string
     */
    public static function generateRandomString($length = 32) {
        return bin2hex(random_bytes($length / 2));
    }
}

/**
 * Middleware: Require authentication
 */
function requireAuth() {
    $user = AuthHelper::getCurrentUser();

    if (!$user) {
        http_response_code(401);
        echo json_encode(['error' => 'Unauthorized']);
        exit;
    }

    return $user;
}

/**
 * Middleware: Require specific user type
 */
function requireUserType($allowedTypes) {
    $user = requireAuth();

    if (!is_array($allowedTypes)) {
        $allowedTypes = [$allowedTypes];
    }

    if (!in_array($user['user_type'], $allowedTypes)) {
        http_response_code(403);
        echo json_encode(['error' => 'Forbidden']);
        exit;
    }

    return $user;
}
