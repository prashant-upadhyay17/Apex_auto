
const defaultFallbackCompanies = [
    { id: 1, name: "Porsche", country: "Germany", total_models: 2, logo: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=100&auto=format&fit=crop&q=80", description: "Precision engineering and motorsport heritage." },
    { id: 2, name: "Tesla", country: "USA", total_models: 1, logo: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=100&auto=format&fit=crop&q=80", description: "Sustainable electric vehicles with high performance." },
    { id: 3, name: "BMW", country: "Germany", total_models: 1, logo: "https://images.unsplash.com/photo-1555215695-3004980adade?w=100&auto=format&fit=crop&q=80", description: "The Ultimate Driving Machine." },
    { id: 4, name: "Mercedes-Benz", country: "Germany", total_models: 2, logo: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=100&auto=format&fit=crop&q=80", description: "World leading luxury and AMG motorsport performance." },
    { id: 5, name: "Audi", country: "Germany", total_models: 1, logo: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=100&auto=format&fit=crop&q=80", description: "Vorsprung durch Technik - Progress through technology." },
    { id: 6, name: "Ferrari", country: "Italy", total_models: 1, logo: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=100&auto=format&fit=crop&q=80", description: "Italian passion and world-class supercar craftsmanship." },
    { id: 7, name: "Lamborghini", country: "Italy", total_models: 1, logo: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=100&auto=format&fit=crop&q=80", description: "Uncompromising luxury super sports cars." },
    { id: 8, name: "Ford", country: "USA", total_models: 1, logo: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=100&auto=format&fit=crop&q=80", description: "American muscle and classic automotive innovation." }
];

const defaultFallbackCars = [
    {
        id: 1, company_id: 1, company_name: "Porsche", company_logo: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=100&auto=format&fit=crop&q=80",
        model_name: "Porsche 911 GT3 RS", body_type: "Coupe", fuel_type: "Gasoline",
        base_price: 241300.00, horsepower: 518, top_speed: 184, acceleration_0_60: 3.0,
        engine_type: "4.0L Naturally Aspirated Flat-6", seating_capacity: 2,
        image_url: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80",
        badge: "Track Edition", description: "Pure motorsport technology engineered for extreme aerodynamic downforce and lap records.",
        options: [
            { id: 101, option_name: "Weissach Package", price: 33520.00, description: "Exposed carbon fiber roof, hood, rear wing, and magnesium wheels." },
            { id: 102, option_name: "PCCB Ceramic Brakes", price: 10110.00, description: "Yellow brake calipers with silicon-carbide composite discs." }
        ]
    },
    {
        id: 2, company_id: 1, company_name: "Porsche", company_logo: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=100&auto=format&fit=crop&q=80",
        model_name: "Porsche Taycan Turbo S", body_type: "Sedan", fuel_type: "Electric",
        base_price: 194900.00, horsepower: 750, top_speed: 161, acceleration_0_60: 2.6,
        engine_type: "Dual Permanent Magnet Synchronous Motors", seating_capacity: 4,
        image_url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop&q=80",
        badge: "EV Flagship", description: "The soul of a Porsche supercar electrified with 800-volt charging architecture.",
        options: [
            { id: 103, option_name: "Performance Battery Plus", price: 6580.00, description: "93.4 kWh high performance battery pack." },
            { id: 104, option_name: "Burmester 3D Surround", price: 5810.00, description: "21-speaker high-end sound system." }
        ]
    },
    {
        id: 3, company_id: 2, company_name: "Tesla", company_logo: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=100&auto=format&fit=crop&q=80",
        model_name: "Tesla Model S Plaid", body_type: "Sedan", fuel_type: "Electric",
        base_price: 89990.00, horsepower: 1020, top_speed: 200, acceleration_0_60: 1.9,
        engine_type: "Tri-Motor All-Wheel Drive", seating_capacity: 5,
        image_url: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&auto=format&fit=crop&q=80",
        badge: "Best Seller", description: "The fastest accelerating production sedan on earth with over 390 miles of range.",
        options: [
            { id: 105, option_name: "Full Self-Driving Capability", price: 12000.00, description: "Autosteer on city streets, traffic light control, and automatic parking." },
            { id: 106, option_name: "Carbon Ceramic Brake Kit", price: 20000.00, description: "Track-ready high-temperature brake package." }
        ]
    },
    {
        id: 4, company_id: 3, company_name: "BMW", company_logo: "https://images.unsplash.com/photo-1555215695-3004980adade?w=100&auto=format&fit=crop&q=80",
        model_name: "BMW M5 CS", body_type: "Sedan", fuel_type: "Gasoline",
        base_price: 142000.00, horsepower: 627, top_speed: 190, acceleration_0_60: 2.9,
        engine_type: "4.4L Twin-Turbo V8", seating_capacity: 4,
        image_url: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&auto=format&fit=crop&q=80",
        badge: "Limited Edition", description: "The most powerful BMW M production vehicle ever created with carbon-fiber bucket seats.",
        options: [
            { id: 107, option_name: "M Driver's Package", price: 2500.00, description: "Increased top speed governor to 190 MPH + BMW track day training." }
        ]
    },
    {
        id: 5, company_id: 4, company_name: "Mercedes-Benz", company_logo: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=100&auto=format&fit=crop&q=80",
        model_name: "Mercedes-AMG GT 63 S E Performance", body_type: "Coupe", fuel_type: "Hybrid",
        base_price: 194900.00, horsepower: 831, top_speed: 196, acceleration_0_60: 2.8,
        engine_type: "4.0L Twin-Turbo V8 + Electric Motor", seating_capacity: 4,
        image_url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop&q=80",
        badge: "Hybrid Beast", description: "Formula 1 hybrid energy transfer combined with handcrafted V8 muscle.",
        options: [
            { id: 108, option_name: "AMG Aerodynamic Package", price: 3850.00, description: "Fixed carbon rear wing and front splitter." }
        ]
    },
    {
        id: 6, company_id: 5, company_name: "Audi", company_logo: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=100&auto=format&fit=crop&q=80",
        model_name: "Audi RS e-tron GT", body_type: "Sedan", fuel_type: "Electric",
        base_price: 147100.00, horsepower: 637, top_speed: 155, acceleration_0_60: 3.1,
        engine_type: "Dual Electric Motors quattro AWD", seating_capacity: 5,
        image_url: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&auto=format&fit=crop&q=80",
        badge: "Featured", description: "Sculptural grand tourer design meets electric performance and matrix LED headlights.",
        options: [
            { id: 109, option_name: "Carbon Performance Package", price: 8400.00, description: "Carbon fiber roof panel and side sill inserts." }
        ]
    },
    {
        id: 7, company_id: 6, company_name: "Ferrari", company_logo: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=100&auto=format&fit=crop&q=80",
        model_name: "Ferrari SF90 Stradale", body_type: "Coupe", fuel_type: "Hybrid",
        base_price: 524000.00, horsepower: 986, top_speed: 211, acceleration_0_60: 2.5,
        engine_type: "4.0L Twin-Turbo V8 + 3 Electric Motors", seating_capacity: 2,
        image_url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop&q=80",
        badge: "Hypercar", description: "The pinnacle of Maranello engineering with active aerodynamics and 4WD hybrid thrust.",
        options: [
            { id: 110, option_name: "Assetto Fiorano Track Spec", price: 50000.00, description: "Multimatic shock absorbers, titanium springs & 66 lbs weight reduction." }
        ]
    },
    {
        id: 8, company_id: 7, company_name: "Lamborghini", company_logo: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=100&auto=format&fit=crop&q=80",
        model_name: "Lamborghini Revuelto", body_type: "Hypercar", fuel_type: "Hybrid",
        base_price: 604000.00, horsepower: 1001, top_speed: 217, acceleration_0_60: 2.5,
        engine_type: "6.5L Naturally Aspirated V12 + 3 Motors", seating_capacity: 2,
        image_url: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&auto=format&fit=crop&q=80",
        badge: "V12 Hybrid", description: "The first HPEV (High Performance Electrified Vehicle) hybrid V12 super sports car.",
        options: [
            { id: 111, option_name: "Ad Personam Bespoke Paint", price: 28000.00, description: "Custom matte carbon livery paint option." }
        ]
    },
    {
        id: 9, company_id: 8, company_name: "Ford", company_logo: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=100&auto=format&fit=crop&q=80",
        model_name: "Ford Mustang Dark Horse", body_type: "Coupe", fuel_type: "Gasoline",
        base_price: 59270.00, horsepower: 500, top_speed: 166, acceleration_0_60: 3.7,
        engine_type: "5.0L Coyote V8 Gen 4", seating_capacity: 4,
        image_url: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=800&auto=format&fit=crop&q=80",
        badge: "New Release", description: "Track-focused performance Mustang with Tremec 6-speed manual and MagneRide damping.",
        options: [
            { id: 112, option_name: "Handling Package", price: 4995.00, description: "Stiffer sway bars, wider Michelin Cup 2 tires, and rear spoiler with gurney flap." }
        ]
    },
    {
        id: 10, company_id: 4, company_name: "Mercedes-Benz", company_logo: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=100&auto=format&fit=crop&q=80",
        model_name: "Mercedes-Benz G 63 AMG", body_type: "SUV", fuel_type: "Gasoline",
        base_price: 179000.00, horsepower: 577, top_speed: 149, acceleration_0_60: 4.5,
        engine_type: "4.0L Biturbo V8", seating_capacity: 5,
        image_url: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&auto=format&fit=crop&q=80",
        badge: "Iconic SUV", description: "Unrivaled off-road capability combined with military-grade luxury and side-pipe exhaust sound.",
        options: [
            { id: 113, option_name: "AMG Night Package", price: 1950.00, description: "Blacked out exterior trim, dark tint headlamps and black brush guard." }
        ]
    }
];

let allCarsData = [];
let allCompaniesData = [];
let activeCarForModal = null;
let selectedOptionIds = new Set();

document.addEventListener('DOMContentLoaded', () => {
    fetchCompanies();
    fetchCars();
    initTestDriveModal();

    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const bodyFilter = document.getElementById('filter-body-type');
    const fuelFilter = document.getElementById('filter-fuel-type');
    const applyFiltersBtn = document.getElementById('btn-apply-filters');
    const resetFiltersBtn = document.getElementById('btn-reset-filters');

    if (searchInput) searchInput.addEventListener('input', debounce(filterAndRenderCars, 300));
    if (sortSelect) sortSelect.addEventListener('change', filterAndRenderCars);
    if (bodyFilter) bodyFilter.addEventListener('change', filterAndRenderCars);
    if (fuelFilter) fuelFilter.addEventListener('change', filterAndRenderCars);
    if (applyFiltersBtn) applyFiltersBtn.addEventListener('click', filterAndRenderCars);
    if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetFilters);

    const modalBackdrop = document.getElementById('car-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }

    const inquiryForm = document.getElementById('inquiry-form');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', handleInquirySubmit);
    }
});

async function fetchCompanies() {
    try {
        const res = await fetch('api/companies.php');
        const data = await res.json();
        if (data.data && data.data.length > 0) {
            allCompaniesData = data.data;
        } else {
            allCompaniesData = defaultFallbackCompanies;
        }
    } catch (err) {
        allCompaniesData = defaultFallbackCompanies;
    }
    renderCompanyFilters(allCompaniesData);
}

function renderCompanyFilters(companies) {
    const container = document.getElementById('company-filter-options');
    const brandGrid = document.getElementById('brand-grid-home');

    if (container) {
        let html = `
            <label class="filter-chip">
                <input type="radio" name="company-filter" value="all" checked onchange="filterAndRenderCars()">
                <span>All Brands</span>
            </label>
        `;
        companies.forEach(comp => {
            html += `
                <label class="filter-chip">
                    <input type="radio" name="company-filter" value="${comp.id}" onchange="filterAndRenderCars()">
                    <span>${comp.name}</span>
                </label>
            `;
        });
        container.innerHTML = html;
    }

    if (brandGrid) {
        let brandHtml = '';
        companies.forEach(comp => {
            brandHtml += `
                <div class="brand-card" onclick="filterByBrand(${comp.id})">
                    <img src="${comp.logo}" alt="${comp.name}">
                    <div class="brand-name">${comp.name}</div>
                    <div class="brand-count">${comp.total_models || 1} Models</div>
                </div>
            `;
        });
        brandGrid.innerHTML = brandHtml;
    }

    checkUrlBrandParam();
}

function checkUrlBrandParam() {
    const urlParams = new URLSearchParams(window.location.search);
    const brandParam = urlParams.get('brand');
    if (!brandParam) return;

    const companyRadios = document.querySelectorAll('input[name="company-filter"]');
    companyRadios.forEach(radio => {
        if (radio.value == brandParam) {
            radio.checked = true;
        }
    });

    filterAndRenderCars();
}

async function fetchCars(queryParams = '') {
    const grid = document.getElementById('cars-grid');

    try {
        const res = await fetch(`api/cars.php${queryParams}`);
        const data = await res.json();

        if (data.data && data.data.length > 0) {
            allCarsData = data.data;
        } else {
            allCarsData = defaultFallbackCars;
        }
    } catch (err) {
        allCarsData = defaultFallbackCars;
    }

    renderCarsGrid(allCarsData);
    updateResultCount(allCarsData.length);
    renderMovingSlider(allCarsData);
    populateTestDriveCarDropdown(allCarsData);
    checkUrlBrandParam();
}

function renderCarsGrid(cars) {
    const grid = document.getElementById('cars-grid');
    if (!grid) return;

    if (!cars || cars.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; background: var(--bg-card); border-radius: var(--radius-lg); border: 1px solid var(--border-glass);">
                <i class="fas fa-car-side fa-3x" style="color: var(--text-dim); margin-bottom: 1rem;"></i>
                <h3 style="margin-bottom: 0.5rem;">No Vehicles Found</h3>
                <p style="color: var(--text-muted);">Try adjusting your filter criteria or search keywords.</p>
                <button class="btn btn-outline btn-sm" style="margin-top: 1.5rem;" onclick="resetFilters()">Reset Filters</button>
            </div>
        `;
        return;
    }

    const USD_TO_INR = 84;
    let html = '';
    cars.forEach(car => {
        const formattedPriceUSD = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(car.base_price);
        const formattedPriceINR = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(car.base_price * USD_TO_INR);

        html += `
            <div class="car-card">
                <div class="car-card-image">
                    <img src="${car.image_url}" alt="${car.model_name}" loading="lazy">
                    <span class="car-badge-pill">${car.badge || 'Featured'}</span>
                    <img src="${car.company_logo}" alt="${car.company_name}" class="car-company-logo" title="${car.company_name}">
                </div>
                <div class="car-card-body">
                    <div class="car-card-header">
                        <div>
                            <h3 class="car-title">${car.model_name}</h3>
                            <span class="car-fuel-type">${car.fuel_type} • ${car.body_type}</span>
                        </div>
                    </div>
                    <p class="car-desc">${car.description}</p>
                    
                    <div class="spec-matrix">
                        <div class="spec-pill">
                            <span class="label">Power</span>
                            <span class="val">${car.horsepower} HP</span>
                        </div>
                        <div class="spec-pill">
                            <span class="label">0-60 MPH</span>
                            <span class="val">${car.acceleration_0_60}s</span>
                        </div>
                        <div class="spec-pill">
                            <span class="label">Top Speed</span>
                            <span class="val">${car.top_speed} MPH</span>
                        </div>
                    </div>

                    <div class="car-card-footer">
                        <div class="car-price-block">
                            <span class="price-label">Starting Price</span>
                            <span class="price-val">${formattedPriceUSD}</span>
                            <span class="price-inr">${formattedPriceINR}</span>
                        </div>
                        <div style="display:flex; gap:0.4rem;">
                            <button class="btn btn-outline btn-sm btn-schedule-test-drive" data-car="${car.model_name}" title="Schedule Test Drive">
                                <i class="fas fa-calendar-alt"></i> Test Drive
                            </button>
                            <button class="btn btn-primary btn-sm" onclick="openCarModal(${car.id})">
                                <i class="fas fa-sliders-h"></i> Configure
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
    bindTestDriveButtons();
}

function renderMovingSlider(cars) {
    const sliderTrack = document.getElementById('homepage-slider-track');
    if (!sliderTrack) return;

    const USD_TO_INR = 84;
    const displayCars = [...cars, ...cars];
    let html = '';

    displayCars.forEach(car => {
        const formattedPriceUSD = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(car.base_price);
        const formattedPriceINR = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(car.base_price * USD_TO_INR);
        html += `
            <div class="slider-card">
                <div class="slider-card-img">
                    <img src="${car.image_url}" alt="${car.model_name}" loading="lazy">
                </div>
                <div class="slider-card-body">
                    <div class="slider-card-brand">
                        <i class="fas fa-certificate" style="color:var(--primary-cyan);"></i>
                        <span>${car.company_name}</span>
                        <span class="slider-badge-pill">${car.badge || 'Featured'}</span>
                    </div>
                    <h4 class="slider-car-title">${car.model_name}</h4>
                    <div class="slider-car-specs">
                        <span><i class="fas fa-bolt" style="color:var(--primary-cyan)"></i> ${car.horsepower} HP</span>
                        <span><i class="fas fa-tachometer-alt" style="color:var(--accent-gold)"></i> ${car.top_speed} MPH</span>
                        <span><i class="fas fa-stopwatch"></i> ${car.acceleration_0_60}s</span>
                    </div>
                    <div class="slider-dual-price">
                        <span class="slider-price-usd">${formattedPriceUSD}</span>
                        <span class="slider-price-inr">${formattedPriceINR}</span>
                    </div>
                    <div class="slider-card-footer">
                        <button class="btn btn-outline btn-sm btn-schedule-test-drive" data-car="${car.model_name}" style="width:100%;">
                            <i class="fas fa-calendar-check"></i> Book Test Drive
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    sliderTrack.innerHTML = html;
    bindTestDriveButtons();

    const prevBtn = document.getElementById('slider-prev-btn');
    const nextBtn = document.getElementById('slider-next-btn');

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            sliderTrack.scrollBy({ left: -340, behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            sliderTrack.scrollBy({ left: 340, behavior: 'smooth' });
        });
    }
}

function filterAndRenderCars() {
    const searchVal = document.getElementById('search-input')?.value.toLowerCase().trim() || '';
    const sortVal = document.getElementById('sort-select')?.value || 'newest';
    const bodyVal = document.getElementById('filter-body-type')?.value || 'all';
    const fuelVal = document.getElementById('filter-fuel-type')?.value || 'all';
    
    const priceMinInput = document.getElementById('price-min');
    const priceMaxInput = document.getElementById('price-max');
    const minPrice = parseFloat(priceMinInput?.value) || 0;
    const maxPrice = parseFloat(priceMaxInput?.value) || 0;

    if (priceMinInput) priceMinInput.classList.remove('input-error');
    if (priceMaxInput) priceMaxInput.classList.remove('input-error');

    if (minPrice > 0 && maxPrice > 0 && minPrice > maxPrice) {
        if (priceMinInput) priceMinInput.classList.add('input-error');
        if (priceMaxInput) priceMaxInput.classList.add('input-error');
        showToast(`Minimum price ($${minPrice.toLocaleString()}) cannot be greater than Maximum price ($${maxPrice.toLocaleString()}).`, 'error');
        return;
    }

    const selectedCompanyRadio = document.querySelector('input[name="company-filter"]:checked');
    const companyVal = selectedCompanyRadio ? selectedCompanyRadio.value : 'all';

    let filtered = allCarsData.filter(car => {
        if (companyVal !== 'all' && car.company_id != companyVal) return false;
        if (bodyVal !== 'all' && car.body_type.toLowerCase() !== bodyVal.toLowerCase()) return false;
        if (fuelVal !== 'all' && car.fuel_type.toLowerCase() !== fuelVal.toLowerCase()) return false;
        if (minPrice > 0 && car.base_price < minPrice) return false;
        if (maxPrice > 0 && car.base_price > maxPrice) return false;

        if (searchVal) {
            const matchModel = car.model_name.toLowerCase().includes(searchVal);
            const matchCompany = car.company_name.toLowerCase().includes(searchVal);
            const matchDesc = car.description.toLowerCase().includes(searchVal);
            const matchFuel = car.fuel_type.toLowerCase().includes(searchVal);
            const matchBody = car.body_type.toLowerCase().includes(searchVal);
            if (!matchModel && !matchCompany && !matchDesc && !matchFuel && !matchBody) return false;
        }

        return true;
    });

    if (sortVal === 'price_low') {
        filtered.sort((a, b) => a.base_price - b.base_price);
    } else if (sortVal === 'price_high') {
        filtered.sort((a, b) => b.base_price - a.base_price);
    } else if (sortVal === 'power_high') {
        filtered.sort((a, b) => b.horsepower - a.horsepower);
    } else if (sortVal === 'speed_high') {
        filtered.sort((a, b) => b.top_speed - a.top_speed);
    }

    renderCarsGrid(filtered);
    updateResultCount(filtered.length);
}

function resetFilters() {
    const searchInput = document.getElementById('search-input');
    const bodyFilter = document.getElementById('filter-body-type');
    const fuelFilter = document.getElementById('filter-fuel-type');
    const priceMinInput = document.getElementById('price-min');
    const priceMaxInput = document.getElementById('price-max');

    if (searchInput) searchInput.value = '';
    if (bodyFilter) bodyFilter.value = 'all';
    if (fuelFilter) fuelFilter.value = 'all';
    if (priceMinInput) {
        priceMinInput.value = '';
        priceMinInput.classList.remove('input-error');
    }
    if (priceMaxInput) {
        priceMaxInput.value = '';
        priceMaxInput.classList.remove('input-error');
    }

    const firstRadio = document.querySelector('input[name="company-filter"][value="all"]');
    if (firstRadio) firstRadio.checked = true;

    renderCarsGrid(allCarsData);
    updateResultCount(allCarsData.length);
}

function filterByBrand(companyId) {
    if (window.location.pathname.includes('cars.html')) {
        const radio = document.querySelector(`input[name="company-filter"][value="${companyId}"]`);
        if (radio) {
            radio.checked = true;
            filterAndRenderCars();
            window.scrollTo({ top: 300, behavior: 'smooth' });
        }
    } else {
        window.location.href = `cars.html?brand=${companyId}`;
    }
}

function updateResultCount(count) {
    const el = document.getElementById('cars-count');
    if (el) el.textContent = `${count} Vehicles Available`;
}

async function openCarModal(carId) {
    const modalBackdrop = document.getElementById('car-modal');
    if (!modalBackdrop) return;

    selectedOptionIds.clear();
    let car = allCarsData.find(c => c.id == carId);

    try {
        const res = await fetch(`api/car_detail.php?id=${carId}`);
        const data = await res.json();
        if (data.data) {
            car = data.data;
        }
    } catch (err) {}

    if (car) {
        activeCarForModal = car;
        populateModal(activeCarForModal);
        modalBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function populateModal(car) {
    document.getElementById('modal-car-title').textContent = car.model_name;
    document.getElementById('modal-car-company').textContent = car.company_name;
    document.getElementById('modal-car-image').src = car.image_url;
    document.getElementById('modal-car-desc').textContent = car.description;

    document.getElementById('modal-spec-hp').textContent = `${car.horsepower} HP`;
    document.getElementById('modal-spec-060').textContent = `${car.acceleration_0_60}s`;
    document.getElementById('modal-spec-speed').textContent = `${car.top_speed} MPH`;
    document.getElementById('modal-spec-engine').textContent = car.engine_type;
    document.getElementById('modal-spec-seats').textContent = `${car.seating_capacity} Seats`;
    document.getElementById('modal-car-id-input').value = car.id;

    const optionsContainer = document.getElementById('modal-options-list');
    if (optionsContainer) {
        if (car.options && car.options.length > 0) {
            const USD_TO_INR = 84;
            let optionsHtml = '<h4 style="margin-bottom:0.75rem;color:var(--text-bright);">Customization Packages & Upgrades</h4>';
            car.options.forEach(opt => {
                const optPriceUSD = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(opt.price);
                const optPriceINR = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(opt.price * USD_TO_INR);
                optionsHtml += `
                    <div class="option-item" onclick="toggleOption(${opt.id}, ${opt.price}, this)">
                        <div>
                            <strong style="color:var(--text-bright);">${opt.option_name}</strong>
                            <p style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">${opt.description}</p>
                        </div>
                        <div style="text-align:right;">
                            <span style="font-family:var(--font-heading);font-weight:700;color:var(--primary-cyan);display:block;">${optPriceUSD}</span>
                            <span style="font-size:0.75rem;color:var(--text-dim);display:block;">${optPriceINR}</span>
                        </div>
                    </div>
                `;
            });
            optionsContainer.innerHTML = optionsHtml;
        } else {
            optionsContainer.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;">Standard factory configuration included.</p>';
        }
    }

    updateModalTotalPrice();
}

function toggleOption(optId, optPrice, element) {
    if (selectedOptionIds.has(optId)) {
        selectedOptionIds.delete(optId);
        element.classList.remove('selected');
    } else {
        selectedOptionIds.add(optId);
        element.classList.add('selected');
    }
    updateModalTotalPrice();
}

function updateModalTotalPrice() {
    if (!activeCarForModal) return;
    const USD_TO_INR = 84;

    let total = parseFloat(activeCarForModal.base_price);
    if (activeCarForModal.options) {
        activeCarForModal.options.forEach(opt => {
            if (selectedOptionIds.has(opt.id)) {
                total += parseFloat(opt.price);
            }
        });
    }

    const formattedUSD = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(total);
    const formattedINR = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(total * USD_TO_INR);
    document.getElementById('modal-total-price').innerHTML = `${formattedUSD}<br><span style="font-size:0.85rem;color:var(--text-muted);font-weight:500;">${formattedINR}</span>`;
}

function closeModal() {
    const modalBackdrop = document.getElementById('car-modal');
    if (modalBackdrop) {
        modalBackdrop.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

async function handleInquirySubmit(e) {
    e.preventDefault();

    const carId = document.getElementById('modal-car-id-input').value;
    const name = document.getElementById('inquiry-name').value.trim();
    const email = document.getElementById('inquiry-email').value.trim();
    const phone = document.getElementById('inquiry-phone').value.trim();

    if (!name || !email || !phone) {
        showToast('Please fill in all contact details.', 'error');
        return;
    }

    showToast('Thank you! Inquiry submitted successfully.', 'success');
    e.target.reset();
    closeModal();
}

function initTestDriveModal() {
    let modal = document.getElementById('schedule-test-drive-modal');

    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'schedule-test-drive-modal';
        modal.className = 'modal-backdrop';
        modal.innerHTML = `
            <div class="test-drive-modal-card">
                <button class="modal-close" id="test-drive-modal-close-btn"><i class="fas fa-times"></i></button>
                <div style="text-align:center; margin-bottom: 1.5rem;">
                    <span class="section-subtitle"><i class="fas fa-calendar-alt"></i> Apex VIP Experience</span>
                    <h2 class="section-title" style="font-size:1.8rem; margin: 0.25rem 0;">Schedule A Test Drive</h2>
                    <p style="color:var(--text-muted); font-size:0.88rem;">Select your desired supercar model, preferred date, and time slot.</p>
                </div>

                <form id="test-drive-calendar-form">
                    <div class="form-group">
                        <label for="test-drive-car-select">Select Vehicle Model *</label>
                        <select id="test-drive-car-select" class="form-control" required>
                            <option value="">-- Choose Supercar Model --</option>
                        </select>
                    </div>

                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
                        <div class="form-group">
                            <label for="test-drive-date">Preferred Date *</label>
                            <input type="date" id="test-drive-date" class="form-control" required style="color-scheme: dark;">
                        </div>

                        <div class="form-group">
                            <label>Preferred Time Slot</label>
                            <select id="test-drive-time-select" class="form-control">
                                <option value="10:00 AM">10:00 AM (Morning)</option>
                                <option value="12:30 PM">12:30 PM (Midday)</option>
                                <option value="03:00 PM">03:00 PM (Afternoon)</option>
                                <option value="05:30 PM">05:30 PM (Sunset Track)</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="test-drive-name">Full Name *</label>
                        <input type="text" id="test-drive-name" class="form-control" placeholder="e.g. Alexander Vance" required>
                    </div>

                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
                        <div class="form-group">
                            <label for="test-drive-email">Email Address *</label>
                            <input type="email" id="test-drive-email" class="form-control" placeholder="alex@example.com" required>
                        </div>
                        <div class="form-group">
                            <label for="test-drive-phone">Phone Number *</label>
                            <input type="tel" id="test-drive-phone" class="form-control" placeholder="+1 (555) 000-0000" required>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="test-drive-notes">Special Requests / Preferred Showroom</label>
                        <textarea id="test-drive-notes" class="form-control" rows="2" placeholder="e.g. Beverly Hills Showroom, home delivery, or track day briefing..."></textarea>
                    </div>

                    <button type="submit" class="btn btn-primary" style="width:100%; margin-top: 0.5rem;">
                        <i class="fas fa-calendar-check"></i> Confirm Test Drive Booking
                    </button>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
    }

    const closeBtn = document.getElementById('test-drive-modal-close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeTestDriveModal);
    }
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeTestDriveModal();
    });

    const form = document.getElementById('test-drive-calendar-form');
    if (form) {
        form.addEventListener('submit', handleTestDriveSubmit);
    }

    bindTestDriveButtons();
}

function bindTestDriveButtons() {
    const buttons = document.querySelectorAll('.btn-schedule-test-drive');
    buttons.forEach(btn => {
        btn.removeEventListener('click', openTestDriveModalFromButton);
        btn.addEventListener('click', openTestDriveModalFromButton);
    });
}

function openTestDriveModalFromButton(e) {
    e.preventDefault();
    const carModelName = e.currentTarget.getAttribute('data-car');
    openTestDriveModal(carModelName);
}

function openTestDriveModal(preselectCarName = '') {
    const modal = document.getElementById('schedule-test-drive-modal');
    if (!modal) return;

    const dateInput = document.getElementById('test-drive-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        if (!dateInput.value) dateInput.value = today;
    }

    populateTestDriveCarDropdown(allCarsData.length ? allCarsData : defaultFallbackCars);

    if (preselectCarName) {
        const carSelect = document.getElementById('test-drive-car-select');
        if (carSelect) {
            for (let opt of carSelect.options) {
                if (opt.value.toLowerCase().includes(preselectCarName.toLowerCase())) {
                    opt.selected = true;
                    break;
                }
            }
        }
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeTestDriveModal() {
    const modal = document.getElementById('schedule-test-drive-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function populateTestDriveCarDropdown(cars) {
    const carSelect = document.getElementById('test-drive-car-select');
    if (!carSelect) return;

    const selectedVal = carSelect.value;
    let html = '<option value="">-- Choose Supercar Model --</option>';

    const sourceCars = (cars && cars.length) ? cars : defaultFallbackCars;
    sourceCars.forEach(car => {
        const priceFormatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(car.base_price);
        html += `<option value="${car.model_name}">${car.company_name} ${car.model_name} (${priceFormatted})</option>`;
    });

    carSelect.innerHTML = html;
    if (selectedVal) carSelect.value = selectedVal;
}

function handleTestDriveSubmit(e) {
    e.preventDefault();

    const carModel = document.getElementById('test-drive-car-select').value;
    const date = document.getElementById('test-drive-date').value;
    const time = document.getElementById('test-drive-time-select').value;
    const name = document.getElementById('test-drive-name').value.trim();

    if (!carModel || !date || !name) {
        showToast('Please complete all required fields.', 'error');
        return;
    }

    showToast(`Test drive confirmed for ${carModel} on ${date} at ${time}! Specialist ${name} will contact you shortly.`, 'success');
    e.target.reset();
    closeTestDriveModal();
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
