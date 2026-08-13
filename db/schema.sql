CREATE DATABASE IF NOT EXISTS car_dealer_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE car_dealer_db;

CREATE TABLE IF NOT EXISTS companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    logo VARCHAR(255),
    country VARCHAR(100),
    founded_year INT,
    description TEXT,
    website VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS cars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    model_name VARCHAR(150) NOT NULL,
    body_type ENUM('Sedan', 'SUV', 'Coupe', 'Convertible', 'Hypercar') NOT NULL,
    fuel_type ENUM('Electric', 'Hybrid', 'Gasoline') NOT NULL,
    base_price DECIMAL(12, 2) NOT NULL,
    horsepower INT NOT NULL,
    top_speed INT NOT NULL,
    acceleration_0_60 DECIMAL(3, 1) NOT NULL,
    engine_type VARCHAR(100) NOT NULL,
    seating_capacity INT DEFAULT 5,
    image_url VARCHAR(255),
    badge VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS car_options (
    id INT AUTO_INCREMENT PRIMARY KEY,
    car_id INT NOT NULL,
    option_category VARCHAR(50) NOT NULL,
    option_name VARCHAR(150) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    is_standard TINYINT(1) DEFAULT 0,
    description VARCHAR(255),
    FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS inquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    car_id INT NOT NULL,
    customer_name VARCHAR(150) NOT NULL,
    customer_email VARCHAR(150) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    inquiry_type ENUM('Test Drive', 'Price Quote', 'Customization', 'General Question') DEFAULT 'Test Drive',
    message TEXT,
    status ENUM('Pending', 'Contacted', 'Completed', 'Cancelled') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO companies (id, name, logo, country, founded_year, description, website) VALUES
(1, 'Porsche', 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=100&auto=format&fit=crop&q=80', 'Germany', 1931, 'Precision engineering, iconic design, and unmatched motorsport heritage.', 'https://www.porsche.com'),
(2, 'Tesla', 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=100&auto=format&fit=crop&q=80', 'USA', 2003, 'Accelerating the world transition to sustainable energy with high-performance EVs.', 'https://www.tesla.com'),
(3, 'BMW', 'https://images.unsplash.com/photo-1555215695-3004980adade?w=100&auto=format&fit=crop&q=80', 'Germany', 1916, 'The Ultimate Driving Machine delivering sheer driving pleasure.', 'https://www.bmw.com'),
(4, 'Mercedes-Benz', 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=100&auto=format&fit=crop&q=80', 'Germany', 1926, 'The best or nothing. Luxury, innovation, and supreme comfort.', 'https://www.mercedes-benz.com'),
(5, 'Audi', 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=100&auto=format&fit=crop&q=80', 'Germany', 1909, 'Vorsprung durch Technik - Progress through technology.', 'https://www.audi.com'),
(6, 'Ferrari', 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=100&auto=format&fit=crop&q=80', 'Italy', 1939, 'Italian passion, racing pedigree, and world-class supercar craftsmanship.', 'https://www.ferrari.com'),
(7, 'Lamborghini', 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=100&auto=format&fit=crop&q=80', 'Italy', 1963, 'Uncompromising luxury super sports cars born to defy conventions.', 'https://www.lamborghini.com'),
(8, 'Ford', 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=100&auto=format&fit=crop&q=80', 'USA', 1903, 'American muscle and classic automotive innovation.', 'https://www.ford.com')
ON DUPLICATE KEY UPDATE name=VALUES(name);

INSERT INTO cars (id, company_id, model_name, body_type, fuel_type, base_price, horsepower, top_speed, acceleration_0_60, engine_type, seating_capacity, image_url, badge, description) VALUES
(1, 1, 'Porsche 911 GT3 RS', 'Coupe', 'Gasoline', 241300.00, 518, 184, 3.0, '4.0L Naturally Aspirated Flat-6', 2, 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80', 'Track Edition', 'Pure motorsport technology engineered for extreme aerodynamic downforce and lap records.'),
(2, 1, 'Porsche Taycan Turbo S', 'Sedan', 'Electric', 194900.00, 750, 161, 2.6, 'Dual Permanent Magnet Synchronous Motors', 4, 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop&q=80', 'EV Flagship', 'The soul of a Porsche supercar electrified with 800-volt charging architecture.'),
(3, 2, 'Tesla Model S Plaid', 'Sedan', 'Electric', 89990.00, 1020, 200, 1.9, 'Tri-Motor All-Wheel Drive', 5, 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&auto=format&fit=crop&q=80', 'Best Seller', 'The fastest accelerating production sedan on earth with over 390 miles of range.'),
(4, 3, 'BMW M5 CS', 'Sedan', 'Gasoline', 142000.00, 627, 190, 2.9, '4.4L Twin-Turbo V8', 4, 'https://images.unsplash.com/photo-1555215695-3004980adade?w=800&auto=format&fit=crop&q=80', 'Limited Edition', 'The most powerful BMW M production vehicle ever created with carbon-fiber bucket seats.'),
(5, 4, 'Mercedes-AMG GT 63 S E Performance', 'Coupe', 'Hybrid', 194900.00, 831, 196, 2.8, '4.0L Twin-Turbo V8 + Electric Motor', 4, 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop&q=80', 'Hybrid Beast', 'Formula 1 hybrid energy transfer combined with handcrafted V8 muscle.'),
(6, 5, 'Audi RS e-tron GT', 'Sedan', 'Electric', 147100.00, 637, 155, 3.1, 'Dual Electric Motors quattro AWD', 5, 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&auto=format&fit=crop&q=80', 'Featured', 'Sculptural grand tourer design meets electric performance and matrix LED headlights.'),
(7, 6, 'Ferrari SF90 Stradale', 'Coupe', 'Hybrid', 524000.00, 986, 211, 2.5, '4.0L Twin-Turbo V8 + 3 Electric Motors', 2, 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop&q=80', 'Hypercar', 'The pinnacle of Maranello engineering with active aerodynamics and 4WD hybrid thrust.'),
(8, 7, 'Lamborghini Revuelto', 'Hypercar', 'Hybrid', 604000.00, 1001, 217, 2.5, '6.5L Naturally Aspirated V12 + 3 Motors', 2, 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&auto=format&fit=crop&q=80', 'V12 Hybrid', 'The first HPEV (High Performance Electrified Vehicle) hybrid V12 super sports car.'),
(9, 8, 'Ford Mustang Dark Horse', 'Coupe', 'Gasoline', 59270.00, 500, 166, 3.7, '5.0L Coyote V8 Gen 4', 4, 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=800&auto=format&fit=crop&q=80', 'New Release', 'Track-focused performance Mustang with Tremec 6-speed manual and MagneRide damping.'),
(10, 4, 'Mercedes-Benz G 63 AMG', 'SUV', 'Gasoline', 179000.00, 577, 149, 4.5, '4.0L Biturbo V8', 5, 'https://images.unsplash.com/photo-1520031441872-265e4ff70430?w=800&auto=format&fit=crop&q=80', 'Iconic SUV', 'Unrivaled off-road capability combined with military-grade luxury and side-pipe exhaust sound.')
ON DUPLICATE KEY UPDATE model_name=VALUES(model_name);

INSERT INTO car_options (car_id, option_category, option_name, price, is_standard, description) VALUES
(1, 'Performance', 'Weissach Package with Lightweight Carbon Elements', 33520.00, 0, 'Exposed carbon fiber roof, hood, mirror caps, rear wing and magnesium wheels.'),
(1, 'Braking', 'Porsche Ceramic Composite Brakes (PCCB)', 9210.00, 0, 'Yellow 6-piston front brake calipers with carbon-ceramic discs.'),
(1, 'Interior', 'Full Leather/Race-Tex Interior with Guards Red Stitching', 4230.00, 0, 'Sport bucket seats wrapped in Race-Tex microfiber.'),
(2, 'Performance', 'Porsche Dynamic Chassis Control Sport (PDCC Sport)', 3590.00, 0, 'Active roll stabilization system for razor-sharp handling.'),
(2, 'Tech', 'Burmester 3D High-End Surround Sound System', 5810.00, 0, '21 speakers with total output of 1,455 watts.'),
(3, 'Autopilot', 'Full Self-Driving Capability', 12000.00, 0, 'Navigate on Autopilot, Auto Lane Change, Autopark, and Summon features.'),
(3, 'Wheels', '21 inch Arachnid Wheels', 4500.00, 0, 'Performance forged wheels fitted with Michelin Pilot Sport Cup 2 tires.'),
(5, 'Braking', 'AMG Carbon Ceramic Braking System', 8950.00, 0, 'High temperature resistant ceramic rotors for fade-free track braking.'),
(7, 'Package', 'Assetto Fiorano Track Upgrade', 50000.00, 0, 'Multimatic shock absorbers, carbon fiber door panels, titanium springs, Michelin Cup 2 R tires.');

INSERT INTO inquiries (car_id, customer_name, customer_email, customer_phone, inquiry_type, message, status) VALUES
(1, 'Alexander Wright', 'alex.wright@example.com', '+1 (555) 234-5678', 'Test Drive', 'I would like to schedule a weekend track test drive for the 911 GT3 RS.', 'Pending'),
(3, 'Elena Rostova', 'elena.r@example.com', '+1 (555) 876-5432', 'Price Quote', 'Please send me financing options and home charger installation details for the Model S Plaid.', 'Contacted');
