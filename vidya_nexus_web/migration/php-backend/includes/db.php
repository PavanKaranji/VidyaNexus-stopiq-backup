<?php
/**
 * Database Connection Handler
 * Uses PDO for secure database operations
 */

class Database {
    private static $instance = null;
    private $connection;
    private $statement;
    private $lastInsertId;

    private function __construct() {
        $this->connect();
    }

    /**
     * Get singleton instance
     */
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    /**
     * Establish database connection
     */
    private function connect() {
        try {
            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=%s',
                DB_HOST,
                DB_PORT,
                DB_NAME,
                DB_CHARSET
            );

            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES " . DB_CHARSET
            ];

            $this->connection = new PDO($dsn, DB_USER, DB_PASS, $options);

            if (LOG_SQL_QUERIES && is_debug_mode()) {
                $this->log('Database connected successfully');
            }

        } catch (PDOException $e) {
            $this->handleError('Connection failed: ' . $e->getMessage());
        }
    }

    /**
     * Get PDO connection
     */
    public function getConnection() {
        return $this->connection;
    }

    /**
     * Prepare SQL query
     */
    public function query($sql) {
        try {
            $this->statement = $this->connection->prepare($sql);

            if (LOG_SQL_QUERIES && is_debug_mode()) {
                $this->log('Query prepared: ' . $sql);
            }

            return $this;
        } catch (PDOException $e) {
            $this->handleError('Query preparation failed: ' . $e->getMessage(), $sql);
        }
    }

    /**
     * Bind parameter to prepared statement
     */
    public function bind($param, $value, $type = null) {
        if (is_null($type)) {
            switch (true) {
                case is_int($value):
                    $type = PDO::PARAM_INT;
                    break;
                case is_bool($value):
                    $type = PDO::PARAM_BOOL;
                    break;
                case is_null($value):
                    $type = PDO::PARAM_NULL;
                    break;
                default:
                    $type = PDO::PARAM_STR;
            }
        }

        $this->statement->bindValue($param, $value, $type);
        return $this;
    }

    /**
     * Execute prepared statement
     */
    public function execute() {
        try {
            $result = $this->statement->execute();
            $this->lastInsertId = $this->connection->lastInsertId();
            return $result;
        } catch (PDOException $e) {
            $this->handleError('Query execution failed: ' . $e->getMessage());
        }
    }

    /**
     * Fetch single row
     */
    public function fetch() {
        $this->execute();
        return $this->statement->fetch();
    }

    /**
     * Fetch all rows
     */
    public function fetchAll() {
        $this->execute();
        return $this->statement->fetchAll();
    }

    /**
     * Fetch single column
     */
    public function fetchColumn($column = 0) {
        $this->execute();
        return $this->statement->fetchColumn($column);
    }

    /**
     * Get row count
     */
    public function rowCount() {
        return $this->statement->rowCount();
    }

    /**
     * Get last insert ID
     */
    public function lastInsertId() {
        return $this->lastInsertId;
    }

    /**
     * Begin transaction
     */
    public function beginTransaction() {
        return $this->connection->beginTransaction();
    }

    /**
     * Commit transaction
     */
    public function commit() {
        return $this->connection->commit();
    }

    /**
     * Rollback transaction
     */
    public function rollback() {
        return $this->connection->rollBack();
    }

    /**
     * Call stored procedure
     */
    public function callProcedure($procedure, $params = []) {
        try {
            $placeholders = implode(',', array_fill(0, count($params), '?'));
            $sql = "CALL $procedure($placeholders)";

            $this->statement = $this->connection->prepare($sql);
            $this->statement->execute($params);

            return $this->statement->fetchAll();
        } catch (PDOException $e) {
            $this->handleError('Procedure call failed: ' . $e->getMessage(), $procedure);
        }
    }

    /**
     * Execute raw SQL (use with caution)
     */
    public function exec($sql) {
        try {
            return $this->connection->exec($sql);
        } catch (PDOException $e) {
            $this->handleError('Exec failed: ' . $e->getMessage(), $sql);
        }
    }

    /**
     * Error handler
     */
    private function handleError($message, $query = '') {
        if (is_debug_mode()) {
            error_log("Database Error: $message");
            if ($query) {
                error_log("Query: $query");
            }
            throw new Exception($message);
        } else {
            // In production, log error but show generic message
            error_log("Database Error: $message");
            throw new Exception('A database error occurred. Please try again later.');
        }
    }

    /**
     * Logger
     */
    private function log($message) {
        if (defined('LOG_PATH') && is_writable(LOG_PATH)) {
            $logFile = LOG_PATH . '/db_' . date('Y-m-d') . '.log';
            $timestamp = date('Y-m-d H:i:s');
            file_put_contents($logFile, "[$timestamp] $message\n", FILE_APPEND);
        }
    }

    /**
     * Prevent cloning
     */
    private function __clone() {}

    /**
     * Prevent unserialization
     */
    public function __wakeup() {
        throw new Exception("Cannot unserialize singleton");
    }
}

/**
 * Helper function to get database instance
 */
function db() {
    return Database::getInstance();
}
