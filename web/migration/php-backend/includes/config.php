<?php
/**
 * Vidyanexus Configuration
 *
 * IMPORTANT: This file contains placeholder values.
 * Copy this to config.php and update with your actual credentials.
 * NEVER commit config.php to version control!
 */

// Error reporting (disable in production)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Timezone
date_default_timezone_set('Asia/Kolkata');

// Database Configuration
define('DB_TYPE', 'mysql');
define('DB_HOST', 'localhost');  // or your cPanel MySQL host
define('DB_NAME', 'vidyanex_main');  // Your database name
define('DB_USER', 'vidyanex_user');  // Your database username
define('DB_PASS', 'YOUR_SECURE_PASSWORD_HERE');  // Your database password
define('DB_PORT', 3306);
define('DB_CHARSET', 'utf8mb4');

// Application Settings
define('APP_NAME', 'Vidyanexus');
define('APP_ENV', 'production');  // development, staging, production
define('APP_DEBUG', false);  // Set to false in production
define('APP_URL', 'https://yourdomain.com');  // Your domain

// Security Settings
define('JWT_SECRET', 'YOUR_RANDOM_SECRET_KEY_HERE');  // Generate: openssl rand -base64 32
define('JWT_ALGORITHM', 'HS256');
define('JWT_EXPIRY', 7200);  // 2 hours in seconds
define('SESSION_LIFETIME', 120);  // minutes
define('MAX_LOGIN_ATTEMPTS', 5);
define('LOCKOUT_DURATION', 1800);  // 30 minutes in seconds

// Password Policy
define('MIN_PASSWORD_LENGTH', 8);
define('REQUIRE_SPECIAL_CHAR', true);
define('REQUIRE_NUMBER', true);
define('REQUIRE_UPPERCASE', true);

// File Upload Settings
define('UPLOAD_MAX_SIZE', 10485760);  // 10MB in bytes
define('UPLOAD_PATH', '/home/username/uploads');  // Update with your path
define('UPLOAD_ALLOWED_TYPES', ['jpg', 'jpeg', 'png', 'pdf', 'doc', 'docx']);
define('UPLOAD_URL', APP_URL . '/uploads');

// Pagination
define('DEFAULT_PAGE_SIZE', 20);
define('MAX_PAGE_SIZE', 100);

// Email Configuration (for notifications)
define('SMTP_HOST', 'mail.yourdomain.com');
define('SMTP_PORT', 587);
define('SMTP_USERNAME', 'noreply@yourdomain.com');
define('SMTP_PASSWORD', 'YOUR_EMAIL_PASSWORD_HERE');
define('SMTP_FROM_NAME', 'Vidyanexus');
define('SMTP_FROM_EMAIL', 'noreply@yourdomain.com');

// API Rate Limiting
define('RATE_LIMIT_ENABLED', true);
define('RATE_LIMIT_REQUESTS', 100);  // requests
define('RATE_LIMIT_WINDOW', 60);  // seconds

// Currency Settings
define('CURRENCY_CODE', 'INR');
define('CURRENCY_SYMBOL', '₹');
define('CURRENCY_DECIMALS', 2);

// Feature Flags
define('ENABLE_REGISTRATION', false);  // Self-registration
define('ENABLE_TWO_FACTOR', false);  // 2FA
define('ENABLE_API_DOCS', false);  // Swagger/OpenAPI docs

// Logging
define('LOG_PATH', '/home/username/logs');
define('LOG_LEVEL', 'error');  // debug, info, warning, error
define('LOG_SQL_QUERIES', false);  // Log all SQL queries (debug only)

// Backup Settings
define('BACKUP_PATH', '/home/username/backups');
define('BACKUP_RETENTION_DAYS', 30);

// CORS Settings
define('CORS_ALLOWED_ORIGINS', [
    'https://yourdomain.com',
    'https://www.yourdomain.com'
]);
define('CORS_ALLOWED_METHODS', ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']);
define('CORS_ALLOWED_HEADERS', ['Content-Type', 'Authorization', 'X-Requested-With']);

// Helper Functions
function get_config($key, $default = null) {
    return defined($key) ? constant($key) : $default;
}

function is_production() {
    return APP_ENV === 'production';
}

function is_debug_mode() {
    return APP_DEBUG === true && APP_ENV !== 'production';
}

// Load environment-specific config if exists
$env_config = __DIR__ . '/config.' . APP_ENV . '.php';
if (file_exists($env_config)) {
    require_once $env_config;
}
