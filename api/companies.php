<?php
header("Content-Type: application/json; charset=UTF-8");
require_once __DIR__ . '/../config/db.php';

$database = new Database();
$db = $database->getConnection();

if ($db) {
    try {
        $stmt = $db->query("SELECT comp.*, COUNT(c.id) AS total_models 
                            FROM companies comp 
                            LEFT JOIN cars c ON comp.id = c.company_id 
                            GROUP BY comp.id 
                            ORDER BY comp.name ASC");
        $companies = $stmt->fetchAll();
        echo json_encode([
            "status" => "success",
            "source" => "mysql",
            "count" => count($companies),
            "data" => $companies
        ]);
        exit();
    } catch (PDOException $e) {}
}

$fallbackCompanies = [
    ["id" => 1, "name" => "Porsche", "country" => "Germany", "founded_year" => 1931, "total_models" => 2, "logo" => "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=100&auto=format&fit=crop&q=80", "description" => "Precision engineering, iconic design, and motorsport heritage."],
    ["id" => 2, "name" => "Tesla", "country" => "USA", "founded_year" => 2003, "total_models" => 1, "logo" => "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=100&auto=format&fit=crop&q=80", "description" => "Sustainable electric vehicles with high performance."],
    ["id" => 3, "name" => "BMW", "country" => "Germany", "founded_year" => 1916, "total_models" => 1, "logo" => "https://images.unsplash.com/photo-1555215695-3004980adade?w=100&auto=format&fit=crop&q=80", "description" => "The Ultimate Driving Machine."],
    ["id" => 4, "name" => "Mercedes-Benz", "country" => "Germany", "founded_year" => 1926, "total_models" => 2, "logo" => "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=100&auto=format&fit=crop&q=80", "description" => "The best or nothing. World leading luxury and performance."],
    ["id" => 5, "name" => "Audi", "country" => "Germany", "founded_year" => 1909, "total_models" => 1, "logo" => "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=100&auto=format&fit=crop&q=80", "description" => "Vorsprung durch Technik - Progress through technology."],
    ["id" => 6, "name" => "Ferrari", "country" => "Italy", "founded_year" => 1939, "total_models" => 1, "logo" => "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=100&auto=format&fit=crop&q=80", "description" => "Italian passion and world-class supercar craftsmanship."],
    ["id" => 7, "name" => "Lamborghini", "country" => "Italy", "founded_year" => 1963, "total_models" => 1, "logo" => "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=100&auto=format&fit=crop&q=80", "description" => "Uncompromising luxury super sports cars."],
    ["id" => 8, "name" => "Ford", "country" => "USA", "founded_year" => 1903, "total_models" => 1, "logo" => "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=100&auto=format&fit=crop&q=80", "description" => "American muscle and classic automotive innovation."]
];

echo json_encode([
    "status" => "success",
    "source" => "offline_fallback",
    "count" => count($fallbackCompanies),
    "data" => $fallbackCompanies
]);
?>
