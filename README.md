# Apex Auto - Luxury Supercar Showcase & Dealer Platform (PHP & MySQL)

Apex Auto is a high-end, responsive, and full-featured automotive web application for exploring car models, manufacturers, technical specifications, and optional packages with real-time price calculations and test drive booking functionality.

---

## 🌟 Key Features

1. **3 Complete Pages**:
   - **Home Page (`index.html`)**: Futuristic hero banner, live statistics counter, brand showcase, featured vehicles, innovation breakdown, and test drive CTA.
   - **Cars Catalog (`cars.html`)**: Multi-filter sidebar (by Manufacturer, Body Type, Powertrain/Fuel, Price Range slider & inputs), real-time search toolbar, sorting options (Price, Horsepower, Top Speed), and interactive vehicle grid.
   - **About Us Page (`about.html`)**: Company history, interactive milestone timeline (2015-2026), animated metrics counters, executive team showcase, and contact form.

2. **PHP REST API Backend & MySQL Database**:
   - `config/db.php`: Database connection class using `PDO`. Automatically creates `car_dealer_db` and seeds tables if schema does not exist yet.
   - `db/schema.sql`: Full SQL migration script defining `companies`, `cars`, `car_options`, and `inquiries` tables with rich seed data for Porsche, Tesla, BMW, Mercedes-Benz, Audi, Ferrari, Lamborghini, and Ford.
   - `api/cars.php`: REST endpoint for fetching filtered/searched cars.
   - `api/car_detail.php`: Endpoint for fetching car specifications & custom option packages.
   - `api/companies.php`: Endpoint for car manufacturers & model counts.
   - `api/inquiry.php`: Endpoint handling `POST` submissions for test drive & purchase requests into MySQL.
   - `api/stats.php`: Summary stats endpoint for metrics.

3. **Interactive Features & Effects**:
   - **Dynamic Price Calculator**: Toggle optional packages (Weissach Package, Carbon Ceramic Brakes, Full Self-Driving) inside the modal viewer to recalculate the total price live.
   - **Direct Inquiry Submission**: Submits customer contact details and test drive requests directly into the MySQL database.
   - **Live DB Status Indicator**: Header badge shows green when connected to MySQL, with fallback preview mode if MySQL service is offline.
   - **Luxury Dark Glassmorphism UI**: High-contrast theme (`#070a12`), electric cyan (`#00f2fe`), and amber gold accents with fluid typography (`Outfit` & `Inter`).

---

## 💻 How to Run the Website

### Method 1: Using XAMPP (Recommended)
1. Copy the project folder into your XAMPP `htdocs` directory (e.g. `C:\xampp\htdocs\static`).
2. Start **Apache** and **MySQL** in XAMPP Control Panel.
3. Open phpMyAdmin (`http://localhost/phpmyadmin`), create a database named `car_dealer_db`, and import `db/schema.sql`. (Or simply launch the app; `config/db.php` will attempt to auto-create and seed `car_dealer_db`).
4. Open your browser and go to:
   ```text
   http://localhost/static/index.html
   ```

### Method 2: Using PHP Built-In Web Server (CLI)
If XAMPP PHP is installed (located at `C:\xampp\php\php.exe`), run the built-in development server from the project root:

```powershell
& 'C:\xampp\php\php.exe' -S 127.0.0.1:8000
```

Then open your browser to:
```text
http://127.0.0.1:8000
```

---

## 🗄️ MySQL Database Schema Structure

- **`companies`**: `id`, `name`, `logo`, `country`, `founded_year`, `description`, `website`
- **`cars`**: `id`, `company_id`, `model_name`, `body_type`, `fuel_type`, `base_price`, `horsepower`, `top_speed`, `acceleration_0_60`, `engine_type`, `seating_capacity`, `image_url`, `badge`, `description`
- **`car_options`**: `id`, `car_id`, `option_category`, `option_name`, `price`, `is_standard`, `description`
- **`inquiries`**: `id`, `car_id`, `customer_name`, `customer_email`, `customer_phone`, `inquiry_type`, `message`, `status`, `created_at`

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Custom Variables, Flexbox, CSS Grid, Glassmorphism, Micro-animations), Vanilla ES6+ JavaScript.
- **Backend**: PHP 8.x (PDO Extension), RESTful JSON API.
- **Database**: MySQL Server (UTF-8 character set, InnoDB, Foreign Keys).
