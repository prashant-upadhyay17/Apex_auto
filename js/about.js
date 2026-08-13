document.addEventListener('DOMContentLoaded', () => {
    initStatsCounters();
    initContactForm();
});

async function initStatsCounters() {
    const totalModelsEl = document.getElementById('stat-total-models');
    const totalBrandsEl = document.getElementById('stat-total-brands');
    const maxSpeedEl = document.getElementById('stat-max-speed');
    const maxHpEl = document.getElementById('stat-max-hp');

    try {
        const res = await fetch('api/stats.php');
        const json = await res.json();
        if (json.data) {
            const data = json.data;
            if (totalModelsEl) animateNumber(totalModelsEl, data.total_models || 10);
            if (totalBrandsEl) animateNumber(totalBrandsEl, data.total_brands || 8);
            if (maxSpeedEl) animateNumber(maxSpeedEl, data.max_speed_mph || 217);
            if (maxHpEl) animateNumber(maxHpEl, data.max_horsepower || 1020);
        }
    } catch (e) {
        if (totalModelsEl) animateNumber(totalModelsEl, 10);
        if (totalBrandsEl) animateNumber(totalBrandsEl, 8);
        if (maxSpeedEl) animateNumber(maxSpeedEl, 217);
        if (maxHpEl) animateNumber(maxHpEl, 1020);
    }
}

function animateNumber(element, target) {
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = current;
    }, 30);
}

function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thank you for reaching out! Our executive concierge will contact you within 24 hours.');
        contactForm.reset();
    });
}
