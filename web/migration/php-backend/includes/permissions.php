<?php
/**
 * Permissions Helper
 * Role-based access control
 */

require_once __DIR__ . '/db.php';

class PermissionsHelper {

    private static $permissionsCache = [];

    /**
     * Check if user has permission
     */
    public static function hasPermission($userId, $resource, $action) {
        $userType = self::getUserType($userId);

        // Admin has all permissions
        if ($userType === 'admin') {
            return true;
        }

        // Get role-based permissions
        $permissions = self::getUserPermissions($userType);

        foreach ($permissions as $perm) {
            if ($perm['resource'] === $resource && $perm['action'] === $action) {
                return true;
            }
        }

        return false;
    }

    /**
     * Get user type
     */
    private static function getUserType($userId) {
        $db = Database::getInstance();
        $db->query("SELECT user_type FROM users WHERE id = :user_id");
        $db->bind(':user_id', $userId);
        $result = $db->fetch();

        return $result ? $result['user_type'] : null;
    }

    /**
     * Get user permissions based on role
     */
    private static function getUserPermissions($userType) {
        // Check cache
        if (isset(self::$permissionsCache[$userType])) {
            return self::$permissionsCache[$userType];
        }

        $db = Database::getInstance();

        $db->query("
            SELECT p.resource, p.action, p.conditions
            FROM permissions p
            JOIN roles r ON p.role_id = r.id
            WHERE r.role_name = :role_name
        ");
        $db->bind(':role_name', $userType);
        $permissions = $db->fetchAll();

        // Cache permissions
        self::$permissionsCache[$userType] = $permissions;

        return $permissions;
    }

    /**
     * Define permission matrix (used to seed permissions table)
     */
    public static function getPermissionMatrix() {
        return [
            'admin' => [
                ['resource' => '*', 'action' => '*']  // Full access
            ],
            'management_head' => [
                ['resource' => 'students', 'action' => 'read'],
                ['resource' => 'students', 'action' => 'list'],
                ['resource' => 'students', 'action' => 'update'],
                ['resource' => 'students', 'action' => 'create'],
                ['resource' => 'staff', 'action' => 'read'],
                ['resource' => 'staff', 'action' => 'list'],
                ['resource' => 'staff', 'action' => 'update'],
                ['resource' => 'staff', 'action' => 'create'],
                ['resource' => 'invoices', 'action' => 'read'],
                ['resource' => 'invoices', 'action' => 'list'],
                ['resource' => 'complaints', 'action' => 'read'],
                ['resource' => 'complaints', 'action' => 'list'],
                ['resource' => 'reports', 'action' => 'read']
            ],
            'principal' => [
                ['resource' => 'students', 'action' => 'read'],
                ['resource' => 'students', 'action' => 'list'],
                ['resource' => 'students', 'action' => 'update'],
                ['resource' => 'students', 'action' => 'create'],
                ['resource' => 'staff', 'action' => 'read'],
                ['resource' => 'staff', 'action' => 'list'],
                ['resource' => 'complaints', 'action' => '*']
            ],
            'teacher' => [
                ['resource' => 'students', 'action' => 'read'],
                ['resource' => 'students', 'action' => 'list'],
                ['resource' => 'attendance', 'action' => '*'],
                ['resource' => 'timetable', 'action' => 'read']
            ],
            'accounts' => [
                ['resource' => 'invoices', 'action' => '*'],
                ['resource' => 'payments', 'action' => '*'],
                ['resource' => 'fee_structures', 'action' => '*'],
                ['resource' => 'students', 'action' => 'read'],
                ['resource' => 'students', 'action' => 'list']
            ],
            'store_staff' => [
                ['resource' => 'stock_items', 'action' => '*'],
                ['resource' => 'assets', 'action' => '*'],
                ['resource' => 'vendors', 'action' => '*']
            ],
            'parent' => [
                ['resource' => 'students', 'action' => 'read', 'conditions' => ['own_children' => true]],
                ['resource' => 'invoices', 'action' => 'read', 'conditions' => ['own_invoices' => true]],
                ['resource' => 'attendance', 'action' => 'read', 'conditions' => ['own_children' => true]],
                ['resource' => 'complaints', 'action' => 'create'],
                ['resource' => 'complaints', 'action' => 'read', 'conditions' => ['own_complaints' => true]]
            ]
        ];
    }

    /**
     * Check multiple permissions
     */
    public static function hasAnyPermission($userId, $resource, array $actions) {
        foreach ($actions as $action) {
            if (self::hasPermission($userId, $resource, $action)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Check if user can perform action on specific entity
     */
    public static function canAccessEntity($userId, $resource, $entityId, $action = 'read') {
        $userType = self::getUserType($userId);

        // Admin can access everything
        if ($userType === 'admin' || $userType === 'management_head') {
            return true;
        }

        // Parent can only access their own children's data
        if ($userType === 'parent') {
            return self::isParentOfStudent($userId, $entityId, $resource);
        }

        // Check general permission
        return self::hasPermission($userId, $resource, $action);
    }

    /**
     * Check if user is parent of student
     */
    private static function isParentOfStudent($userId, $studentId, $resource) {
        if ($resource !== 'students') {
            return false;
        }

        $db = Database::getInstance();

        $db->query("
            SELECT COUNT(*) as count
            FROM users u
            WHERE u.id = :user_id
            AND u.user_type = 'parent'
            AND u.student_id = :student_id
        ");
        $db->bind(':user_id', $userId);
        $db->bind(':student_id', $studentId);
        $result = $db->fetch();

        return $result['count'] > 0;
    }

    /**
     * Get list of resources user can access
     */
    public static function getAccessibleResources($userId) {
        $userType = self::getUserType($userId);

        if ($userType === 'admin') {
            return ['*'];  // All resources
        }

        $permissions = self::getUserPermissions($userType);
        $resources = [];

        foreach ($permissions as $perm) {
            if (!in_array($perm['resource'], $resources)) {
                $resources[] = $perm['resource'];
            }
        }

        return $resources;
    }

    /**
     * Check if user can create entity
     */
    public static function canCreate($userId, $resource) {
        return self::hasPermission($userId, $resource, 'create');
    }

    /**
     * Check if user can update entity
     */
    public static function canUpdate($userId, $resource) {
        return self::hasPermission($userId, $resource, 'update');
    }

    /**
     * Check if user can delete entity
     */
    public static function canDelete($userId, $resource) {
        return self::hasPermission($userId, $resource, 'delete');
    }

    /**
     * Check if user can list entities
     */
    public static function canList($userId, $resource) {
        return self::hasPermission($userId, $resource, 'list');
    }
}

/**
 * Middleware: Require permission
 */
function requirePermission($resource, $action) {
    $user = requireAuth();

    if (!PermissionsHelper::hasPermission($user['user_id'], $resource, $action)) {
        http_response_code(403);
        echo json_encode(['error' => 'You do not have permission to perform this action']);
        exit;
    }

    return $user;
}
