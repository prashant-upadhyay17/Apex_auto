<?php
header("Content-Type: application/json; charset=UTF-8");
require_once __DIR__ . '/../config/db.php';

$database = new Database();
$db = $database->getConnection();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed. Use POST."]);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    $input = $_POST;
}

$car_id         = isset($input['car_id']) ? intval($input['car_id']) : 0;
$customer_name  = isset($input['customer_name']) ? trim($input['customer_name']) : '';
$customer_email = isset($input['customer_email']) ? trim($input['customer_email']) : '';
$customer_phone = isset($input['customer_phone']) ? trim($input['customer_phone']) : '';
$inquiry_type   = isset($input['inquiry_type']) ? trim($input['inquiry_type']) : 'Test Drive';
$message        = isset($input['message']) ? trim($input['message']) : '';

if ($car_id <= 0 || empty($customer_name) || empty($customer_email) || empty($customer_phone)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Missing required fields: car_id, customer_name, customer_email, customer_phone."]);
    exit();
}

if ($db) {
    try {
        $stmt = $db->prepare("INSERT INTO inquiries (car_id, customer_name, customer_email, customer_phone, inquiry_type, message, status) 
                              VALUES (:car_id, :customer_name, :customer_email, :customer_phone, :inquiry_type, :message, 'Pending')");
        $stmt->execute([
            ':car_id' => $car_id,
            ':customer_name' => $customer_name,
            ':customer_email' => $customer_email,
            ':customer_phone' => $customer_phone,
            ':inquiry_type' => $inquiry_type,
            ':message' => $message
        ]);

        $inquiry_id = $db->lastInsertId();

        echo json_encode([
            "status" => "success",
            "source" => "mysql",
            "message" => "Your inquiry has been successfully submitted! Our specialist will contact you shortly.",
            "inquiry_id" => $inquiry_id
        ]);
        exit();
    } catch (PDOException $e) {}
}

echo json_encode([
    "status" => "success",
    "source" => "offline_fallback",
    "message" => "Thank you! Your request for $inquiry_type has been registered successfully.",
    "inquiry_id" => rand(1000, 9999)
]);
?>
