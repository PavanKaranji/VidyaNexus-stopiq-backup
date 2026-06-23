<?php
/**
 * Vidyanexus API Router
 * Main entry point for all API requests
 */

// Load configuration and dependencies
require_once __DIR__ . '/../includes/config.php';
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth_helper.php';
require_once __DIR__ . '/../includes/permissions.php';

// Set headers
header('Content-Type: application/json');

// Handle CORS
if (isset($_SERVER['HTTP_ORIGIN']) && in_array($_SERVER['HTTP_ORIGIN'], CORS_ALLOWED_ORIGINS)) {
    header('Access-Control-Allow-Origin: ' . $_SERVER['HTTP_ORIGIN']);
    header('Access-Control-Allow-Methods: ' . implode(', ', CORS_ALLOWED_METHODS));
    header('Access-Control-Allow-Headers: ' . implode(', ', CORS_ALLOWED_HEADERS));
    header('Access-Control-Max-Age: 86400');
}

// Handle OPTIONS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Error handler
set_error_handler(function($errno, $errstr, $errfile, $errline) {
    if (is_debug_mode()) {
        echo json_encode([
            'error' => 'Internal server error',
            'debug' => [
                'message' => $errstr,
                'file' => $errfile,
                'line' => $errline
            ]
        ]);
    } else {
        echo json_encode(['error' => 'Internal server error']);
    }
    exit;
});

// Exception handler
set_exception_handler(function($exception) {
    http_response_code(500);

    if (is_debug_mode()) {
        echo json_encode([
            'error' => $exception->getMessage(),
            'trace' => $exception->getTraceAsString()
        ]);
    } else {
        echo json_encode(['error' => 'An unexpected error occurred']);
    }
    exit;
});

// Get request method and URI
$method = $_SERVER['REQUEST_METHOD'];
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = trim($uri, '/');

// Remove base path if present
$basePath = 'public';
if (strpos($uri, $basePath) === 0) {
    $uri = substr($uri, strlen($basePath));
    $uri = trim($uri, '/');
}

// Parse URI segments
$segments = explode('/', $uri);

// Route to appropriate API handler
if (empty($segments[0])) {
    // Root endpoint
    echo json_encode([
        'name' => APP_NAME,
        'version' => '1.0.0',
        'status' => 'running'
    ]);
    exit;
}

$endpoint = $segments[0];

// API routing
switch ($endpoint) {
    case 'auth':
        require_once __DIR__ . '/../api/auth.php';
        break;

    case 'students':
        require_once __DIR__ . '/../api/students.php';
        break;

    case 'staff':
        require_once __DIR__ . '/../api/staff.php';
        break;

    case 'parents':
        require_once __DIR__ . '/../api/parents.php';
        break;

    case 'invoices':
        require_once __DIR__ . '/../api/invoices.php';
        break;

    case 'payments':
        require_once __DIR__ . '/../api/payments.php';
        break;

    case 'stock':
        require_once __DIR__ . '/../api/stock.php';
        break;

    case 'assets':
        require_once __DIR__ . '/../api/assets.php';
        break;

    case 'vendors':
        require_once __DIR__ . '/../api/vendors.php';
        break;

    case 'complaints':
        require_once __DIR__ . '/../api/complaints.php';
        break;

    case 'uploads':
        require_once __DIR__ . '/../api/uploads.php';
        break;

    case 'test-db':
        // Test database connection
        try {
            $db = Database::getInstance();
            $result = $db->query("SELECT 1 as test")->fetch();
            echo json_encode([
                'status' => 'success',
                'message' => 'Database connection successful',
                'test' => $result
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode([
                'status' => 'error',
                'message' => 'Database connection failed',
                'error' => $e->getMessage()
            ]);
        }
        break;

    default:
        http_response_code(404);
        echo json_encode(['error' => 'Endpoint not found']);
        break;
}
