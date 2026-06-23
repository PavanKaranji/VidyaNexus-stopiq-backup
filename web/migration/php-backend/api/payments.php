<?php
/**
 * Payments API
 * CRUD operations for payments
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// GET /payments - List all payments
if ($method === 'GET' && empty($segments[0])) {
    $user = requirePermission('payments', 'list');

    $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : DEFAULT_PAGE_SIZE;
    $invoice_id = isset($_GET['invoice_id']) ? $_GET['invoice_id'] : '';

    $offset = ($page - 1) * $limit;

    $db = Database::getInstance();

    $where = ["1=1"];
    $params = [];

    if (!empty($invoice_id)) {
        $where[] = "p.invoice_id = :invoice_id";
        $params[':invoice_id'] = $invoice_id;
    }

    $whereClause = implode(' AND ', $where);

    // Get payments with invoice details
    $db->query("
        SELECT
            p.id, p.payment_no, p.invoice_id, p.amount,
            p.payment_date, p.payment_mode, p.transaction_id,
            p.reference_no, p.notes, p.status, p.created_at,
            i.invoice_no, i.recipient_name
        FROM payments p
        INNER JOIN invoices i ON p.invoice_id = i.id
        WHERE $whereClause
        ORDER BY p.payment_date DESC
        LIMIT :limit OFFSET :offset
    ");

    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $db->bind(':limit', $limit, PDO::PARAM_INT);
    $db->bind(':offset', $offset, PDO::PARAM_INT);

    $payments = $db->fetchAll();

    // Get total count
    $db->query("SELECT COUNT(*) FROM payments p WHERE $whereClause");
    foreach ($params as $key => $value) {
        $db->bind($key, $value);
    }
    $total = $db->fetchColumn();

    echo json_encode([
        'success' => true,
        'data' => $payments,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'pages' => ceil($total / $limit)
        ]
    ]);
    exit;
}

// GET /payments/:id - Get single payment
if ($method === 'GET' && !empty($segments[0])) {
    $user = requirePermission('payments', 'read');
    $paymentId = $segments[0];

    $db = Database::getInstance();
    $db->query("
        SELECT
            p.*,
            i.invoice_no, i.recipient_name, i.recipient_type,
            i.total_amount as invoice_total
        FROM payments p
        INNER JOIN invoices i ON p.invoice_id = i.id
        WHERE p.id = :id
    ");
    $db->bind(':id', $paymentId);
    $payment = $db->fetch();

    if (!$payment) {
        http_response_code(404);
        echo json_encode(['error' => 'Payment not found']);
        exit;
    }

    echo json_encode(['success' => true, 'data' => $payment]);
    exit;
}

// POST /payments - Create new payment (record payment for invoice)
if ($method === 'POST' && empty($segments[0])) {
    $user = requirePermission('payments', 'create');
    $input = json_decode(file_get_contents('php://input'), true);

    // Validate required fields
    $required = ['invoice_id', 'amount', 'payment_date', 'payment_mode'];
    foreach ($required as $field) {
        if (!isset($input[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Missing required field: $field"]);
            exit;
        }
    }

    $db = Database::getInstance();

    // Check if invoice exists and get details
    $db->query("SELECT id, total_amount, paid_amount FROM invoices WHERE id = :invoice_id");
    $db->bind(':invoice_id', $input['invoice_id']);
    $invoice = $db->fetch();

    if (!$invoice) {
        http_response_code(404);
        echo json_encode(['error' => 'Invoice not found']);
        exit;
    }

    // Check if payment amount is valid
    $remainingAmount = $invoice['total_amount'] - $invoice['paid_amount'];
    if ($input['amount'] > $remainingAmount) {
        http_response_code(400);
        echo json_encode([
            'error' => 'Payment amount exceeds remaining balance',
            'remaining' => $remainingAmount
        ]);
        exit;
    }

    // Generate payment_no
    $paymentNo = 'PAY-' . date('Y') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);

    try {
        $db->beginTransaction();

        // Insert payment
        $db->query("
            INSERT INTO payments (
                id, payment_no, invoice_id, amount,
                payment_date, payment_mode, transaction_id, reference_no,
                notes, received_by, status, created_at
            ) VALUES (
                UUID(), :payment_no, :invoice_id, :amount,
                :payment_date, :payment_mode, :transaction_id, :reference_no,
                :notes, :received_by, 'completed', NOW()
            )
        ");

        $db->bind(':payment_no', $paymentNo);
        $db->bind(':invoice_id', $input['invoice_id']);
        $db->bind(':amount', $input['amount']);
        $db->bind(':payment_date', $input['payment_date']);
        $db->bind(':payment_mode', $input['payment_mode']);
        $db->bind(':transaction_id', $input['transaction_id'] ?? null);
        $db->bind(':reference_no', $input['reference_no'] ?? null);
        $db->bind(':notes', $input['notes'] ?? null);
        $db->bind(':received_by', $user['user_id']);

        $db->execute();
        $paymentId = $db->lastInsertId();

        // Update invoice paid_amount
        $newPaidAmount = $invoice['paid_amount'] + $input['amount'];
        $db->query("UPDATE invoices SET paid_amount = :paid_amount WHERE id = :invoice_id");
        $db->bind(':paid_amount', $newPaidAmount);
        $db->bind(':invoice_id', $input['invoice_id']);
        $db->execute();

        $db->commit();

        echo json_encode([
            'success' => true,
            'message' => 'Payment recorded successfully',
            'id' => $paymentId,
            'payment_no' => $paymentNo
        ]);

    } catch (Exception $e) {
        $db->rollback();
        http_response_code(500);
        echo json_encode(['error' => 'Failed to record payment: ' . $e->getMessage()]);
    }
    exit;
}

// PUT /payments/:id - Update payment (e.g., mark as failed)
if ($method === 'PUT' && !empty($segments[0])) {
    $user = requirePermission('payments', 'update');
    $paymentId = $segments[0];
    $input = json_decode(file_get_contents('php://input'), true);

    $db = Database::getInstance();

    // Get payment details
    $db->query("SELECT * FROM payments WHERE id = :id");
    $db->bind(':id', $paymentId);
    $payment = $db->fetch();

    if (!$payment) {
        http_response_code(404);
        echo json_encode(['error' => 'Payment not found']);
        exit;
    }

    // Only allow updating certain fields
    $allowedFields = ['status', 'notes', 'reference_no'];
    $fields = [];
    $params = [':id' => $paymentId];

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
        // If status is being changed to 'failed' or 'refunded', adjust invoice
        if (isset($input['status']) && in_array($input['status'], ['failed', 'refunded'])) {
            if ($payment['status'] === 'completed') {
                $db->beginTransaction();

                // Update payment
                $sql = "UPDATE payments SET " . implode(', ', $fields) . " WHERE id = :id";
                $db->query($sql);
                foreach ($params as $key => $value) {
                    $db->bind($key, $value);
                }
                $db->execute();

                // Reduce invoice paid_amount
                $db->query("
                    UPDATE invoices
                    SET paid_amount = paid_amount - :amount
                    WHERE id = :invoice_id
                ");
                $db->bind(':amount', $payment['amount']);
                $db->bind(':invoice_id', $payment['invoice_id']);
                $db->execute();

                $db->commit();
            }
        } else {
            // Normal update
            $sql = "UPDATE payments SET " . implode(', ', $fields) . " WHERE id = :id";
            $db->query($sql);
            foreach ($params as $key => $value) {
                $db->bind($key, $value);
            }
            $db->execute();
        }

        echo json_encode([
            'success' => true,
            'message' => 'Payment updated successfully'
        ]);

    } catch (Exception $e) {
        if ($db->getConnection()->inTransaction()) {
            $db->rollback();
        }
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update payment: ' . $e->getMessage()]);
    }
    exit;
}

// GET /payments/summary - Get payment summary
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'summary') {
    $user = requireAuth();

    $db = Database::getInstance();

    $db->query("
        SELECT
            COUNT(*) as total_payments,
            SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END) as total_collected,
            SUM(CASE WHEN DATE(payment_date) = CURDATE() THEN amount ELSE 0 END) as collected_today,
            SUM(CASE WHEN DATE(payment_date) >= CURDATE() - INTERVAL 7 DAY THEN amount ELSE 0 END) as collected_this_week,
            SUM(CASE WHEN DATE(payment_date) >= DATE_FORMAT(CURDATE(), '%Y-%m-01') THEN amount ELSE 0 END) as collected_this_month
        FROM payments
        WHERE status = 'completed'
    ");

    $summary = $db->fetch();

    echo json_encode(['success' => true, 'data' => $summary]);
    exit;
}

// Invalid endpoint
http_response_code(404);
echo json_encode(['error' => 'Payments endpoint not found']);
