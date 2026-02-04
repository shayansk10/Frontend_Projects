const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileToggle.querySelector('i').classList.toggle('fa-bars');
    mobileToggle.querySelector('i').classList.toggle('fa-times');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.querySelector('i').classList.add('fa-bars');
        mobileToggle.querySelector('i').classList.remove('fa-times');
    });
});

const bookingForm = document.querySelector('.booking-form');
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your booking request! We will contact you shortly to confirm your appointment.');
    bookingForm.reset();
});

let testimonialSlider = document.querySelector('.testimonial-slider');
let scrollPosition = 0;

function autoScrollTestimonials() {
    const cardWidth = document.querySelector('.testimonial-card').offsetWidth + 30;
    const maxScroll = testimonialSlider.scrollWidth - testimonialSlider.clientWidth;

    if (scrollPosition >= maxScroll) {
        scrollPosition = 0;
    } else {
        scrollPosition += cardWidth;
    }

    testimonialSlider.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
    });
}

setInterval(autoScrollTestimonials, 3000);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});