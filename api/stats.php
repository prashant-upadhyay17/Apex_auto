<?php
header("Content-Type: application/json; charset=UTF-8");
require_once __DIR__ . '/../config/db.php';

$database = new Database();
$db = $database->getConnection();

if ($db) {
    try {
        $carCount = $db->query("SELECT COUNT(*) FROM cars")->fetchColumn();
        $brandCount = $db->query("SELECT COUNT(*) FROM companies")->fetchColumn();
        $avgPrice = $db->query("SELECT AVG(base_price) FROM cars")->fetchColumn();
        $maxSpeed = $db->query("SELECT MAX(top_speed) FROM cars")->fetchColumn();
        $maxHP = $db->query("SELECT MAX(horsepower) FROM cars")->fetchColumn();

        echo json_encode([
            "status" => "success",
            "source" => "mysql",
            "data" => [
                "total_models" => intval($carCount),
                "total_brands" => intval($brandCount),
                "avg_price" => round(floatval($avgPrice), 2),
                "max_speed_mph" => intval($maxSpeed),
                "max_horsepower" => intval($maxHP)
            ]
        ]);
        exit();
    } catch (PDOException $e) {}
}

echo json_encode([
    "status" => "success",
    "source" => "offline_fallback",
    "data" => [
        "total_models" => 10,   
        "total_brands" => 5, 
        "avg_price" => 237236.00,
        "max_speed_mph" => 217,
        "max_horsepower" => 1020
    ]
]);
?>
