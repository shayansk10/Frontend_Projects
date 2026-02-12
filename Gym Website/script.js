
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.innerHTML = navLinks.classList.contains('active')
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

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

const fadeElements = document.querySelectorAll('.fade-in');

const fadeInOnScroll = () => {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
};

window.addEventListener('load', fadeInOnScroll);
window.addEventListener('scroll', fadeInOnScroll);

const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const plan = document.getElementById('plan').value;

    alert(`Thank you ${name}! Your booking request for the ${plan} plan has been received. We will contact you at ${email} to confirm your appointment.`);

    bookingForm.reset();
});

function initMap() {
    loadGoogleMapsAPI();
}

function showMapFallback() {
    const mapElement = document.getElementById('map');
    mapElement.innerHTML = `
                <div style="width:100%; height:100%; background-color: #1a1a1a; border-radius: 10px; display:flex; align-items:center; justify-content:center; flex-direction:column; color: #d4af37; padding:20px; text-align:center;">
                    <i class="fas fa-map-marker-alt" style="font-size:3rem; margin-bottom:20px;"></i>
                    <h3 style="color:#d4af37; margin-bottom:10px;">EliteFit Luxury Gym</h3>
                    <p style="color:#ccc; margin-bottom:15px;">123 Luxury Avenue, Fitness District</p>
                    <p style="color:#ccc;">New York, NY 10001</p>
                    <p style="color:#aaa; margin-top:20px; font-size:0.9rem;">Google Maps requires an API key to display. To enable the interactive map, please add a valid Google Maps API key to the script.</p>
                </div>
            `;
}

function loadGoogleMapsAPI() {
    const apiKey = 'YOUR_API_KEY_HERE';

    if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
        console.warn('Google Maps API key is not set. Using fallback map display.');
        showMapFallback();
        return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initGoogleMap`;
    script.defer = true;
    script.async = true;

    script.onerror = () => {
        console.error('Failed to load Google Maps API');
        showMapFallback();
    };

    document.head.appendChild(script);
}

function initGoogleMap() {
    try {
        const location = { lat: 40.7128, lng: -74.0060 };

        const map = new google.maps.Map(document.getElementById('map'), {
            zoom: 15,
            center: location,
            styles: [
                {
                    "featureType": "all",
                    "elementType": "labels.text.fill",
                    "stylers": [
                        { "color": "#ffffff" }
                    ]
                },
                {
                    "featureType": "all",
                    "elementType": "labels.text.stroke",
                    "stylers": [
                        { "visibility": "on" },
                        { "color": "#000000" },
                        { "weight": 2 },
                        { "gamma": "0.84" }
                    ]
                },
                {
                    "featureType": "all",
                    "elementType": "labels.icon",
                    "stylers": [
                        { "visibility": "off" }
                    ]
                },
                {
                    "featureType": "administrative",
                    "elementType": "geometry",
                    "stylers": [
                        { "weight": 0.6 },
                        { "color": "#000000" }
                    ]
                },
                {
                    "featureType": "landscape",
                    "elementType": "geometry",
                    "stylers": [
                        { "color": "#1a1a1a" }
                    ]
                },
                {
                    "featureType": "poi",
                    "elementType": "geometry",
                    "stylers": [
                        { "color": "#1a1a1a" }
                    ]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "geometry",
                    "stylers": [
                        { "color": "#2c2c2c" }
                    ]
                },
                {
                    "featureType": "road.arterial",
                    "elementType": "geometry",
                    "stylers": [
                        { "color": "#2c2c2c" }
                    ]
                },
                {
                    "featureType": "road.local",
                    "elementType": "geometry",
                    "stylers": [
                        { "color": "#2c2c2c" }
                    ]
                },
                {
                    "featureType": "transit",
                    "elementType": "geometry",
                    "stylers": [
                        { "color": "#000000" }
                    ]
                },
                {
                    "featureType": "water",
                    "elementType": "geometry",
                    "stylers": [
                        { "color": "#000000" }
                    ]
                }
            ]
        });

        new google.maps.Marker({
            position: location,
            map: map,
            title: 'EliteFit Luxury Gym',
            icon: {
                url: 'https://maps.google.com/mapfiles/ms/icons/gold-dot.png'
            }
        });
    } catch (error) {
        console.error('Error initializing Google Map:', error);
        showMapFallback();
    }
}

window.addEventListener('load', initMap);

document.getElementById('date').min = new Date().toISOString().split("T")[0];

