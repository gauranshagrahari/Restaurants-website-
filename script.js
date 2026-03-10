// Mobile navigation toggle
const navToggle = document.querySelector('.mobile-nav-toggle');
const primaryNav = document.querySelector('.primary-nav');
const navLinks = document.querySelectorAll('.primary-nav a');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        const isVisible = primaryNav.getAttribute('data-visible') === 'true';
        primaryNav.setAttribute('data-visible', !isVisible);
        navToggle.setAttribute('aria-expanded', !isVisible);
        // toggle icon (bars / times)
        const icon = navToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
    });
}

// Close mobile menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            primaryNav.setAttribute('data-visible', 'false');
            navToggle.setAttribute('aria-expanded', 'false');
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        }
    });
});

// Reservation form handling (simulated)
const reservationForm = document.getElementById('reservation-form');
const formMessage = document.getElementById('form-message');

if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic validation (all required fields are already handled by HTML5)
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;

        if (name && email && date && time && guests) {
            formMessage.textContent = `Thank you, ${name}! Your table for ${guests} on ${date} at ${time} is reserved (demo).`;
            formMessage.style.color = '#2b6e4f';
            reservationForm.reset(); // optional
        } else {
            formMessage.textContent = 'Please fill in all required fields.';
            formMessage.style.color = '#c06e4e';
        }

        // Clear message after 4 seconds
        setTimeout(() => {
            formMessage.textContent = '';
        }, 4000);
    });
}