<?php
/**
 * Invoices API
 * CRUD operations for invoices and invoice items
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// GET /invoices - List all invoices
if ($method === 'GET' && empty($segments[0])) {
    $user = requirePermission('invoices', 'list');

    $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : DEFAULT_PAGE_SIZE;
    $status = isset($_GET['status']) ? $_GET['status'] : '';
    $recipient_type = isset($_GET['recipient_type']) ? $_GET['recipient_type'] : '';

    $offset = ($page - 1) * $limit;

    $db = Database::getInstance();

    // Build WHERE clause
    $where = ["1=1"];
    $params = [];

    if (!empty($status)) {
        $where[] = "status = :status";
        $params[':status'] = $status;
    }

    if (!empty($recipient_type)) {
        $where[] = "recipient_type = :recipient_type";
        $params[':recipient_type'] = $recipient_type;
    }

    $whereClause = implode(' AND ', $where);

    // Get invoices
    $db->query("
        SELECT
            id, invoice_no, recipient_type, recipient_name,
            total_amount, paid_amount,
            (total_amount - paid_amount) as balance,
            due_date, issue_date, status, payment_mode,
            created_at
        FROM invoices
        WHERE $whereClause
        ORDER BY created_at DESC
        LIMIT :limit OFFSET :offset
    ");

    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $db->bind(':limit', $limit, PDO::PARAM_INT);
    $db->bind(':offset', $offset, PDO::PARAM_INT);

    $invoices = $db->fetchAll();

    // Get total count
    $db->query("SELECT COUNT(*) FROM invoices WHERE $whereClause");
    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $total = $db->fetchColumn();

    echo json_encode([
        'success' => true,
        'data' => $invoices,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'pages' => ceil($total / $limit)
        ]
    ]);
    exit;
}

// GET /invoices/:id - Get single invoice with items
if ($method === 'GET' && !empty($segments[0])) {
    $user = requirePermission('invoices', 'read');
    $invoiceId = $segments[0];

    $db = Database::getInstance();

    // Get invoice
    $db->query("SELECT * FROM invoices WHERE id = :id");
    $db->bind(':id', $invoiceId);
    $invoice = $db->fetch();

    if (!$invoice) {
        http_response_code(404);
        echo json_encode(['error' => 'Invoice not found']);
        exit;
    }

    // Get invoice items
    $db->query("SELECT * FROM invoice_items WHERE invoice_id = :invoice_id ORDER BY created_at");
    $db->bind(':invoice_id', $invoiceId);
    $items = $db->fetchAll();

    $invoice['items'] = $items;

    echo json_encode(['success' => true, 'data' => $invoice]);
    exit;
}

// POST /invoices - Create new invoice with items
if ($method === 'POST' && empty($segments[0])) {
    $user = requirePermission('invoices', 'create');
    $input = json_decode(file_get_contents('php://input'), true);

    // Validate required fields
    $required = ['recipient_type', 'recipient_id', 'recipient_name', 'total_amount', 'due_date', 'academic_year_id'];
    foreach ($required as $field) {
        if (!isset($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit;
        }
    }

    // Generate invoice_no
    $invoiceNo = 'INV-' . date('Y') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);

    $db = Database::getInstance();

    try {
        $db->beginTransaction();

        // Insert invoice
        $db->query("
            INSERT INTO invoices (
                id, invoice_no, academic_year_id,
                recipient_type, recipient_id, recipient_name,
                total_amount, paid_amount, discount_amount, tax_amount,
                due_date, issue_date, status, payment_mode, notes,
                created_by, created_at
            ) VALUES (
                UUID(), :invoice_no, :academic_year_id,
                :recipient_type, :recipient_id, :recipient_name,
                :total_amount, 0, :discount_amount, :tax_amount,
                :due_date, CURDATE(), 'pending', :payment_mode, :notes,
                :created_by, NOW()
            )
        ");

        $db->bind(':invoice_no', $invoiceNo);
        $db->bind(':academic_year_id', $input['academic_year_id']);
        $db->bind(':recipient_type', $input['recipient_type']);
        $db->bind(':recipient_id', $input['recipient_id']);
        $db->bind(':recipient_name', $input['recipient_name']);
        $db->bind(':total_amount', $input['total_amount']);
        $db->bind(':discount_amount', $input['discount_amount'] ?? 0);
        $db->bind(':tax_amount', $input['tax_amount'] ?? 0);
        $db->bind(':due_date', $input['due_date']);
        $db->bind(':payment_mode', $input['payment_mode'] ?? null);
        $db->bind(':notes', $input['notes'] ?? null);
        $db->bind(':created_by', $user['user_id']);

        $db->execute();
        $invoiceId = $db->lastInsertId();

        // Insert invoice items if provided
        if (isset($input['items']) && is_array($input['items'])) {
            foreach ($input['items'] as $item) {
                $db->query("
                    INSERT INTO invoice_items (
                        id, invoice_id, description, quantity, unit_price, total_price, created_at
                    ) VALUES (
                        UUID(), :invoice_id, :description, :quantity, :unit_price, :total_price, NOW()
                    )
                ");

                $db->bind(':invoice_id', $invoiceId);
                $db->bind(':description', $item['description']);
                $db->bind(':quantity', $item['quantity'] ?? 1);
                $db->bind(':unit_price', $item['unit_price']);
                $db->bind(':total_price', $item['total_price']);
                $db->execute();
            }
        }

        $db->commit();

        echo json_encode([
            'success' => true,
            'message' => 'Invoice created successfully',
            'id' => $invoiceId,
            'invoice_no' => $invoiceNo
        ]);

    } catch (Exception $e) {
        $db->rollback();
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create invoice: ' . $e->getMessage()]);
    }
    exit;
}

// PUT /invoices/:id - Update invoice
if ($method === 'PUT' && !empty($segments[0])) {
    $user = requirePermission('invoices', 'update');
    $invoiceId = $segments[0];
    $input = json_decode(file_get_contents('php://input'), true);

    $db = Database::getInstance();

    // Check if invoice exists
    $db->query("SELECT id FROM invoices WHERE id = :id");
    $db->bind(':id', $invoiceId);
    if (!$db->fetch()) {
        http_response_code(404);
        echo json_encode(['error' => 'Invoice not found']);
        exit;
    }

    // Build UPDATE query
    $allowedFields = ['due_date', 'status', 'payment_mode', 'notes', 'discount_amount', 'tax_amount'];
    $fields = [];
    $params = [':id' => $invoiceId];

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
        $sql = "UPDATE invoices SET " . implode(', ', $fields) . ", updated_at = NOW() WHERE id = :id";
        $db->query($sql);

        foreach ($params as $key => $value) {
            $db->bind($key, $value);
        }

        $db->execute();

        echo json_encode([
            'success' => true,
            'message' => 'Invoice updated successfully'
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update invoice: ' . $e->getMessage()]);
    }
    exit;
}

// DELETE /invoices/:id - Cancel invoice
if ($method === 'DELETE' && !empty($segments[0])) {
    $user = requirePermission('invoices', 'delete');
    $invoiceId = $segments[0];

    $db = Database::getInstance();

    try {
        // Don't actually delete, just mark as cancelled
        $db->query("UPDATE invoices SET status = 'cancelled', updated_at = NOW() WHERE id = :id");
        $db->bind(':id', $invoiceId);
        $db->execute();

        if ($db->rowCount() === 0) {
            http_response_code(404);
            echo json_encode(['error' => 'Invoice not found']);
            exit;
        }

        echo json_encode([
            'success' => true,
            'message' => 'Invoice cancelled successfully'
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to cancel invoice: ' . $e->getMessage()]);
    }
    exit;
}

// GET /invoices/summary - Get invoice summary/statistics
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'summary') {
    $user = requireAuth();

    $db = Database::getInstance();

    $db->query("
        SELECT
            COUNT(*) as total_invoices,
            SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_invoices,
            SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) as paid_invoices,
            SUM(CASE WHEN status = 'overdue' THEN 1 ELSE 0 END) as overdue_invoices,
            SUM(total_amount) as total_amount,
            SUM(paid_amount) as total_paid,
            SUM(total_amount - paid_amount) as total_outstanding
        FROM invoices
        WHERE status != 'cancelled'
    ");

    $summary = $db->fetch();

    echo json_encode(['success' => true, 'data' => $summary]);
    exit;
}

// Invalid endpoint
http_response_code(404);
echo json_encode(['error' => 'Invoices endpoint not found']);
