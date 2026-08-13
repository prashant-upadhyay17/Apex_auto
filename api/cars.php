<?php
header("Content-Type: application/json; charset=UTF-8");
require_once __DIR__ . '/../config/db.php';

$database = new Database();
$db = $database->getConnection();

$company_id = isset($_GET['company_id']) ? trim($_GET['company_id']) : '';
$body_type  = isset($_GET['body_type'])  ? trim($_GET['body_type'])  : '';
$fuel_type  = isset($_GET['fuel_type'])  ? trim($_GET['fuel_type'])  : '';
$search     = isset($_GET['search'])     ? trim($_GET['search'])     : '';
$min_price  = isset($_GET['min_price'])  ? floatval($_GET['min_price']) : 0;
$max_price  = isset($_GET['max_price'])  ? floatval($_GET['max_price']) : 0;
$sort       = isset($_GET['sort'])      ? trim($_GET['sort'])      : 'newest';

if ($db) {
    try {
        $sql = "SELECT c.*, comp.name AS company_name, comp.logo AS company_logo, comp.country AS company_country 
                FROM cars c
                JOIN companies comp ON c.company_id = comp.id
                WHERE 1=1";
        
        $params = [];

        if (!empty($company_id) && $company_id !== 'all') {
            $sql .= " AND c.company_id = :company_id";
            $params[':company_id'] = $company_id;
        }

        if (!empty($body_type) && $body_type !== 'all') {
            $sql .= " AND c.body_type = :body_type";
            $params[':body_type'] = $body_type;
        }

        if (!empty($fuel_type) && $fuel_type !== 'all') {
            $sql .= " AND c.fuel_type = :fuel_type";
            $params[':fuel_type'] = $fuel_type;
        }

        if (!empty($search)) {
            $sql .= " AND (c.model_name LIKE :search OR comp.name LIKE :search OR c.description LIKE :search)";
            $params[':search'] = '%' . $search . '%';
        }

        if ($min_price > 0) {
            $sql .= " AND c.base_price >= :min_price";
            $params[':min_price'] = $min_price;
        }

        if ($max_price > 0) {
            $sql .= " AND c.base_price <= :max_price";
            $params[':max_price'] = $max_price;
        }

        switch ($sort) {
            case 'price_low':
                $sql .= " ORDER BY c.base_price ASC";
                break;
            case 'price_high':
                $sql .= " ORDER BY c.base_price DESC";
                break;
            case 'power_high':
                $sql .= " ORDER BY c.horsepower DESC";
                break;
            case 'speed_high':
                $sql .= " ORDER BY c.top_speed DESC";
                break;
            default:
                $sql .= " ORDER BY c.id DESC";
                break;
        }

        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        $cars = $stmt->fetchAll();

        echo json_encode([
            "status" => "success",
            "source" => "mysql",
            "count" => count($cars),
            "data" => $cars
        ]);
        exit();

    } catch (PDOException $e) {}
}

$fallbackCars = [
    [
        "id" => 1, "company_id" => 1, "company_name" => "Porsche", "company_logo" => "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=100&auto=format&fit=crop&q=80",
        "model_name" => "Porsche 911 GT3 RS", "body_type" => "Coupe", "fuel_type" => "Gasoline",
        "base_price" => 241300.00, "horsepower" => 518, "top_speed" => 184, "acceleration_0_60" => 3.0,
        "engine_type" => "4.0L Naturally Aspirated Flat-6", "seating_capacity" => 2,
        "image_url" => "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80",
        "badge" => "Track Edition", "description" => "Pure motorsport technology engineered for extreme aerodynamic downforce and lap records."
    ],
    [
        "id" => 2, "company_id" => 1, "company_name" => "Porsche", "company_logo" => "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=100&auto=format&fit=crop&q=80",
        "model_name" => "Porsche Taycan Turbo S", "body_type" => "Sedan", "fuel_type" => "Electric",
        "base_price" => 194900.00, "horsepower" => 750, "top_speed" => 161, "acceleration_0_60" => 2.6,
        "engine_type" => "Dual Permanent Magnet Synchronous Motors", "seating_capacity" => 4,
        "image_url" => "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop&q=80",
        "badge" => "EV Flagship", "description" => "The soul of a Porsche supercar electrified with 800-volt charging architecture."
    ],
    [
        "id" => 3, "company_id" => 2, "company_name" => "Tesla", "company_logo" => "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=100&auto=format&fit=crop&q=80",
        "model_name" => "Tesla Model S Plaid", "body_type" => "Sedan", "fuel_type" => "Electric",
        "base_price" => 89990.00, "horsepower" => 1020, "top_speed" => 200, "acceleration_0_60" => 1.9,
        "engine_type" => "Tri-Motor All-Wheel Drive", "seating_capacity" => 5,
        "image_url" => "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&auto=format&fit=crop&q=80",
        "badge" => "Best Seller", "description" => "The fastest accelerating production sedan on earth with over 390 miles of range."
    ],
    [
        "id" => 4, "company_id" => 3, "company_name" => "BMW", "company_logo" => "https://images.unsplash.com/photo-1555215695-3004980adade?w=100&auto=format&fit=crop&q=80",
        "model_name" => "BMW M5 CS", "body_type" => "Sedan", "fuel_type" => "Gasoline",
        "base_price" => 142000.00, "horsepower" => 627, "top_speed" => 190, "acceleration_0_60" => 2.9,
        "engine_type" => "4.4L Twin-Turbo V8", "seating_capacity" => 4,
        "image_url" => "https://images.unsplash.com/photo-1555215695-3004980adade?w=800&auto=format&fit=crop&q=80",
        "badge" => "Limited Edition", "description" => "The most powerful BMW M production vehicle ever created with carbon-fiber bucket seats."
    ],
    [
        "id" => 5, "company_id" => 4, "company_name" => "Mercedes-Benz", "company_logo" => "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=100&auto=format&fit=crop&q=80",
        "model_name" => "Mercedes-AMG GT 63 S E Performance", "body_type" => "Coupe", "fuel_type" => "Hybrid",
        "base_price" => 194900.00, "horsepower" => 831, "top_speed" => 196, "acceleration_0_60" => 2.8,
        "engine_type" => "4.0L Twin-Turbo V8 + Electric Motor", "seating_capacity" => 4,
        "image_url" => "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop&q=80",
        "badge" => "Hybrid Beast", "description" => "Formula 1 hybrid energy transfer combined with handcrafted V8 muscle."
    ],
    [
        "id" => 6, "company_id" => 5, "company_name" => "Audi", "company_logo" => "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=100&auto=format&fit=crop&q=80",
        "model_name" => "Audi RS e-tron GT", "body_type" => "Sedan", "fuel_type" => "Electric",
        "base_price" => 147100.00, "horsepower" => 637, "top_speed" => 155, "acceleration_0_60" => 3.1,
        "engine_type" => "Dual Electric Motors quattro AWD", "seating_capacity" => 5,
        "image_url" => "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&auto=format&fit=crop&q=80",
        "badge" => "Featured", "description" => "Sculptural grand tourer design meets electric performance and matrix LED headlights."
    ],
    [
        "id" => 7, "company_id" => 6, "company_name" => "Ferrari", "company_logo" => "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=100&auto=format&fit=crop&q=80",
        "model_name" => "Ferrari SF90 Stradale", "body_type" => "Coupe", "fuel_type" => "Hybrid",
        "base_price" => 524000.00, "horsepower" => 986, "top_speed" => 211, "acceleration_0_60" => 2.5,
        "engine_type" => "4.0L Twin-Turbo V8 + 3 Electric Motors", "seating_capacity" => 2,
        "image_url" => "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop&q=80",
        "badge" => "Hypercar", "description" => "The pinnacle of Maranello engineering with active aerodynamics and 4WD hybrid thrust."
    ],
    [
        "id" => 8, "company_id" => 7, "company_name" => "Lamborghini", "company_logo" => "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=100&auto=format&fit=crop&q=80",
        "model_name" => "Lamborghini Revuelto", "body_type" => "Hypercar", "fuel_type" => "Hybrid",
        "base_price" => 604000.00, "horsepower" => 1001, "top_speed" => 217, "acceleration_0_60" => 2.5,
        "engine_type" => "6.5L Naturally Aspirated V12 + 3 Motors", "seating_capacity" => 2,
        "image_url" => "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&auto=format&fit=crop&q=80",
        "badge" => "V12 Hybrid", "description" => "The first HPEV (High Performance Electrified Vehicle) hybrid V12 super sports car."
    ],
    [
        "id" => 9, "company_id" => 8, "company_name" => "Ford", "company_logo" => "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=100&auto=format&fit=crop&q=80",
        "model_name" => "Ford Mustang Dark Horse", "body_type" => "Coupe", "fuel_type" => "Gasoline",
        "base_price" => 59270.00, "horsepower" => 500, "top_speed" => 166, "acceleration_0_60" => 3.7,
        "engine_type" => "5.0L Coyote V8 Gen 4", "seating_capacity" => 4,
        "image_url" => "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=800&auto=format&fit=crop&q=80",
        "badge" => "New Release", "description" => "Track-focused performance Mustang with Tremec 6-speed manual and MagneRide damping."
    ],
    [
        "id" => 10, "company_id" => 4, "company_name" => "Mercedes-Benz", "company_logo" => "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=100&auto=format&fit=crop&q=80",
        "model_name" => "Mercedes-Benz G 63 AMG", "body_type" => "SUV", "fuel_type" => "Gasoline",
        "base_price" => 179000.00, "horsepower" => 577, "top_speed" => 149, "acceleration_0_60" => 4.5,
        "engine_type" => "4.0L Biturbo V8", "seating_capacity" => 5,
        "image_url" => "https://images.unsplash.com/photo-1520031441872-265e4ff70430?w=800&auto=format&fit=crop&q=80",
        "badge" => "Iconic SUV", "description" => "Unrivaled off-road capability combined with military-grade luxury and side-pipe exhaust sound."
    ]
];

$filteredCars = array_filter($fallbackCars, function($car) use ($company_id, $body_type, $fuel_type, $search, $min_price, $max_price) {
    if (!empty($company_id) && $company_id !== 'all' && $car['company_id'] != $company_id) return false;
    if (!empty($body_type) && $body_type !== 'all' && strtolower($car['body_type']) !== strtolower($body_type)) return false;
    if (!empty($fuel_type) && $fuel_type !== 'all' && strtolower($car['fuel_type']) !== strtolower($fuel_type)) return false;
    if ($min_price > 0 && $car['base_price'] < $min_price) return false;
    if ($max_price > 0 && $car['base_price'] > $max_price) return false;
    if (!empty($search)) {
        $q = strtolower($search);
        $matchModel = strpos(strtolower($car['model_name']), $q) !== false;
        $matchCompany = strpos(strtolower($car['company_name']), $q) !== false;
        $matchDesc = strpos(strtolower($car['description']), $q) !== false;
        if (!$matchModel && !$matchCompany && !$matchDesc) return false;
    }
    return true;
});

$filteredCars = array_values($filteredCars);
if ($sort === 'price_low') {
    usort($filteredCars, fn($a, $b) => $a['base_price'] <=> $b['base_price']);
} else if ($sort === 'price_high') {
    usort($filteredCars, fn($a, $b) => $b['base_price'] <=> $a['base_price']);
} else if ($sort === 'power_high') {
    usort($filteredCars, fn($a, $b) => $b['horsepower'] <=> $a['horsepower']);
} else if ($sort === 'speed_high') {
    usort($filteredCars, fn($a, $b) => $b['top_speed'] <=> $a['top_speed']);
}

echo json_encode([
    "status" => "success",
    "source" => "offline_fallback",
    "count" => count($filteredCars),
    "data" => $filteredCars
]);
?>
