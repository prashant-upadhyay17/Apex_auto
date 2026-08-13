<?php
header("Content-Type: application/json; charset=UTF-8");
require_once __DIR__ . '/../config/db.php';

$database = new Database();
$db = $database->getConnection();

$id = isset($_GET['id']) ? intval($_GET['id']) : 0;

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Invalid car ID provided"]);
    exit();
}

if ($db) {
    try {
        $stmt = $db->prepare("SELECT c.*, comp.name AS company_name, comp.logo AS company_logo, comp.country AS company_country, comp.website AS company_website 
                              FROM cars c
                              JOIN companies comp ON c.company_id = comp.id
                              WHERE c.id = :id");
        $stmt->execute([':id' => $id]);
        $car = $stmt->fetch();

        if ($car) {
            $optStmt = $db->prepare("SELECT * FROM car_options WHERE car_id = :id ORDER BY id ASC");
            $optStmt->execute([':id' => $id]);
            $options = $optStmt->fetchAll();

            $car['options'] = $options;

            echo json_encode([
                "status" => "success",
                "source" => "mysql",
                "data" => $car
            ]);
            exit();
        }
    } catch (PDOException $e) {}
}

$fallbackOptions = [
    1 => [
        ["id" => 101, "option_category" => "Performance", "option_name" => "Weissach Package with Carbon Roof & Wing", "price" => 33520.00, "is_standard" => 0, "description" => "Exposed carbon fiber roof, hood, mirror caps, and lightweight magnesium wheels."],
        ["id" => 102, "option_category" => "Braking", "option_name" => "Porsche Ceramic Composite Brakes (PCCB)", "price" => 9210.00, "is_standard" => 0, "description" => "Yellow 6-piston front brake calipers with carbon-ceramic discs."],
        ["id" => 103, "option_category" => "Interior", "option_name" => "Full Leather/Race-Tex Interior with Guards Red Stitching", "price" => 4230.00, "is_standard" => 0, "description" => "Sport bucket seats wrapped in Race-Tex microfiber."]
    ],
    2 => [
        ["id" => 201, "option_category" => "Performance", "option_name" => "Porsche Dynamic Chassis Control Sport (PDCC)", "price" => 3590.00, "is_standard" => 0, "description" => "Active roll stabilization system for razor-sharp handling."],
        ["id" => 202, "option_category" => "Audio", "option_name" => "Burmester 3D High-End Surround Sound", "price" => 5810.00, "is_standard" => 0, "description" => "21 speakers with total output of 1,455 watts."]
    ],
    3 => [
        ["id" => 301, "option_category" => "Autopilot", "option_name" => "Full Self-Driving Capability", "price" => 12000.00, "is_standard" => 0, "description" => "Navigate on Autopilot, Auto Lane Change, Autopark, and Summon features."],
        ["id" => 302, "option_category" => "Wheels", "option_name" => "21-inch Arachnid Performance Forged Wheels", "price" => 4500.00, "is_standard" => 0, "description" => "Fitted with Michelin Pilot Sport Cup 2 high-performance tires."]
    ]
];

$carsFile = __DIR__ . '/cars.php';
$_GET['company_id'] = 'all';
ob_start();
include $carsFile;
$carsJson = ob_get_clean();
$carsData = json_decode($carsJson, true);

$foundCar = null;
if (isset($carsData['data'])) {
    foreach ($carsData['data'] as $c) {
        if ($c['id'] == $id) {
            $foundCar = $c;
            break;
        }
    }
}

if ($foundCar) {
    $foundCar['options'] = isset($fallbackOptions[$id]) ? $fallbackOptions[$id] : [
        ["id" => 901, "option_category" => "Performance", "option_name" => "Sport Exhaust & Dynamic Track Package", "price" => 4500.00, "is_standard" => 0, "description" => "Enhanced throttle mapping and active titanium valve exhaust."],
        ["id" => 902, "option_category" => "Interior", "option_name" => "Premium Alcantara & Carbon Trim", "price" => 2800.00, "is_standard" => 0, "description" => "Hand-stitched leather steering wheel and carbon interior accents."]
    ];
    echo json_encode([
        "status" => "success",
        "source" => "offline_fallback",
        "data" => $foundCar
    ]);
} else {
    http_response_code(404);
    echo json_encode(["status" => "error", "message" => "Car not found"]);
}
?>
