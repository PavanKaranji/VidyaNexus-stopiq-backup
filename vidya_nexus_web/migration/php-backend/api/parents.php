<?php
/**
 * Parents Dashboard API
 * Data endpoints for parent users
 */

$method = $_SERVER['REQUEST_METHOD'];
$segments = array_slice(explode('/', trim($_SERVER['REQUEST_URI'], '/')), 1);

// GET /parents/dashboard - Get parent dashboard data
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'dashboard') {
    $user = requireUserType('parent');

    $db = Database::getInstance();

    // Get parent's student
    $db->query("SELECT student_id FROM users WHERE id = :user_id");
    $db->bind(':user_id', $user['user_id']);
    $result = $db->fetch();

    if (!$result || !$result['student_id']) {
        http_response_code(404);
        echo json_encode(['error' => 'No student linked to this parent account']);
        exit;
    }

    $studentId = $result['student_id'];

    // Get student details
    $db->query("
        SELECT
            id, student_id, full_name, class, section, roll_no,
            dob, blood_group, parent_phone, parent_email,
            status
        FROM students
        WHERE id = :student_id
    ");
    $db->bind(':student_id', $studentId);
    $student = $db->fetch();

    // Get fee summary
    $feeResult = $db->callProcedure('get_student_fee_summary', [$studentId]);
    $feeSummary = !empty($feeResult) ? $feeResult[0] : [
        'total_fees' => 0,
        'paid_amount' => 0,
        'pending_amount' => 0
    ];

    // Get recent attendance (last 30 days)
    $db->query("
        SELECT
            attendance_date, status, check_in_time, check_out_time
        FROM attendance
        WHERE student_id = :student_id
        AND attendance_date >= CURDATE() - INTERVAL 30 DAY
        ORDER BY attendance_date DESC
    ");
    $db->bind(':student_id', $studentId);
    $attendance = $db->fetchAll();

    // Calculate attendance percentage
    $totalDays = count($attendance);
    $presentDays = count(array_filter($attendance, fn($a) => $a['status'] === 'present'));
    $attendancePercentage = $totalDays > 0 ? round(($presentDays / $totalDays) * 100, 2) : 0;

    // Get upcoming holidays (next 30 days)
    $db->query("
        SELECT holiday_date, holiday_name, holiday_type
        FROM holidays
        WHERE holiday_date BETWEEN CURDATE() AND CURDATE() + INTERVAL 30 DAY
        ORDER BY holiday_date
        LIMIT 5
    ");
    $holidays = $db->fetchAll();

    // Get active complaints
    $db->query("
        SELECT
            id, ticket_no, title, category, priority, status, created_at
        FROM complaints
        WHERE raised_by = :user_id
        AND status NOT IN ('closed', 'resolved')
        ORDER BY created_at DESC
        LIMIT 5
    ");
    $db->bind(':user_id', $user['user_id']);
    $complaints = $db->fetchAll();

    echo json_encode([
        'success' => true,
        'data' => [
            'student' => $student,
            'fees' => $feeSummary,
            'attendance' => [
                'recent' => $attendance,
                'percentage' => $attendancePercentage,
                'total_days' => $totalDays,
                'present_days' => $presentDays
            ],
            'holidays' => $holidays,
            'complaints' => $complaints
        ]
    ]);
    exit;
}

// GET /parents/student - Get linked student details
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'student') {
    $user = requireUserType('parent');

    $db = Database::getInstance();

    $db->query("
        SELECT
            s.id, s.student_id, s.full_name, s.dob, s.gender,
            s.blood_group, s.class, s.section, s.roll_no,
            s.admission_date, s.parent_name, s.parent_phone, s.parent_email,
            s.address_line1, s.city, s.state, s.pincode,
            s.status
        FROM students s
        INNER JOIN users u ON s.id = u.student_id
        WHERE u.id = :user_id
    ");
    $db->bind(':user_id', $user['user_id']);
    $student = $db->fetch();

    if (!$student) {
        http_response_code(404);
        echo json_encode(['error' => 'No student found for this parent']);
        exit;
    }

    echo json_encode(['success' => true, 'data' => $student]);
    exit;
}

// GET /parents/timetable - Get student's timetable
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'timetable') {
    $user = requireUserType('parent');

    $db = Database::getInstance();

    // Get student's class and section
    $db->query("
        SELECT s.class, s.section
        FROM students s
        INNER JOIN users u ON s.id = u.student_id
        WHERE u.id = :user_id
    ");
    $db->bind(':user_id', $user['user_id']);
    $student = $db->fetch();

    if (!$student) {
        http_response_code(404);
        echo json_encode(['error' => 'No student found']);
        exit;
    }

    // Get timetable
    $db->query("
        SELECT
            t.day_of_week, t.period_number, t.start_time, t.end_time,
            t.subject, t.room_no,
            s.full_name as teacher_name
        FROM timetable_entries t
        LEFT JOIN staff s ON t.teacher_id = s.id
        WHERE t.class = :class
        AND t.section = :section
        ORDER BY
            FIELD(t.day_of_week, 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'),
            t.period_number
    ");
    $db->bind(':class', $student['class']);
    $db->bind(':section', $student['section']);
    $timetable = $db->fetchAll();

    echo json_encode(['success' => true, 'data' => $timetable]);
    exit;
}

// GET /parents/invoices - Get student's invoices
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'invoices') {
    $user = requireUserType('parent');

    $db = Database::getInstance();

    // Get student ID
    $db->query("SELECT student_id FROM users WHERE id = :user_id");
    $db->bind(':user_id', $user['user_id']);
    $result = $db->fetch();

    if (!$result || !$result['student_id']) {
        http_response_code(404);
        echo json_encode(['error' => 'No student linked']);
        exit;
    }

    $studentId = $result['student_id'];

    // Get invoices
    $db->query("
        SELECT
            i.id, i.invoice_no, i.total_amount, i.paid_amount,
            (i.total_amount - i.paid_amount) as balance,
            i.due_date, i.issue_date, i.status,
            i.created_at
        FROM invoices i
        WHERE i.recipient_type = 'student'
        AND i.recipient_id = :student_id
        ORDER BY i.created_at DESC
    ");
    $db->bind(':student_id', $studentId);
    $invoices = $db->fetchAll();

    echo json_encode(['success' => true, 'data' => $invoices]);
    exit;
}

// GET /parents/attendance - Get student's attendance
if ($method === 'GET' && isset($segments[0]) && $segments[0] === 'attendance') {
    $user = requireUserType('parent');

    $from_date = isset($_GET['from']) ? $_GET['from'] : date('Y-m-01'); // Default: current month
    $to_date = isset($_GET['to']) ? $_GET['to'] : date('Y-m-d');

    $db = Database::getInstance();

    // Get student ID
    $db->query("SELECT student_id FROM users WHERE id = :user_id");
    $db->bind(':user_id', $user['user_id']);
    $result = $db->fetch();

    if (!$result || !$result['student_id']) {
        http_response_code(404);
        echo json_encode(['error' => 'No student linked']);
        exit;
    }

    $studentId = $result['student_id'];

    // Get attendance records
    $db->query("
        SELECT
            attendance_date, status, check_in_time, check_out_time, notes
        FROM attendance
        WHERE student_id = :student_id
        AND attendance_date BETWEEN :from_date AND :to_date
        ORDER BY attendance_date DESC
    ");
    $db->bind(':student_id', $studentId);
    $db->bind(':from_date', $from_date);
    $db->bind(':to_date', $to_date);
    $attendance = $db->fetchAll();

    // Calculate statistics
    $total = count($attendance);
    $present = count(array_filter($attendance, fn($a) => $a['status'] === 'present'));
    $absent = count(array_filter($attendance, fn($a) => $a['status'] === 'absent'));
    $late = count(array_filter($attendance, fn($a) => $a['status'] === 'late'));

    echo json_encode([
        'success' => true,
        'data' => [
            'records' => $attendance,
            'statistics' => [
                'total' => $total,
                'present' => $present,
                'absent' => $absent,
                'late' => $late,
                'percentage' => $total > 0 ? round(($present / $total) * 100, 2) : 0
            ]
        ]
    ]);
    exit;
}

http_response_code(404);
echo json_encode(['error' => 'Parents endpoint not found']);
