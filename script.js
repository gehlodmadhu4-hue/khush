// Particle Background Animation
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 5 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.002;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Initialize particles
for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
}

// Animate particles
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].opacity <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }

    // Add new particles occasionally
    if (Math.random() < 0.1) {
        particles.push(new Particle());
    }

    requestAnimationFrame(animateParticles);
}

animateParticles();

// Countdown Timer
function updateCountdown() {
    const anniversaryDate = new Date('2024-05-06').getTime();
    const now = new Date().getTime();
    const distance = now - anniversaryDate;

    const year = 365 * 24 * 60 * 60 * 1000;
    const month = 30 * 24 * 60 * 60 * 1000;
    const day = 24 * 60 * 60 * 1000;

    let years = Math.floor(distance / year);
    let months = Math.floor((distance % year) / month);
    let days = Math.floor(((distance % year) % month) / day);

    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Create floating hearts
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.position = 'absolute';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 100 + '%';
    heart.style.opacity = Math.random() * 0.5 + 0.5;
    heart.style.pointerEvents = 'none';
    heart.style.animation = `float ${Math.random() * 3 + 2}s ease-in-out infinite`;

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createFloatingHearts, 300);

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-content, .wish-card, .gallery-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    // Simulate form submission
    formMessage.textContent = '✨ Thank you for your wishes! Your message has been sent. ✨';
    formMessage.style.color = '#4caf50';
    formMessage.style.marginTop = '1rem';

    // Reset form
    this.reset();

    // Clear message after 3 seconds
    setTimeout(() => {
        formMessage.textContent = '';
    }, 3000);
});

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Add floating emojis effect
const emojis = ['💕', '💑', '💐', '🌹', '✨', '🎂', '💌'];

function createFloatingEmoji() {
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const el = document.createElement('div');
    el.innerHTML = emoji;
    el.style.position = 'fixed';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.top = '-10vh';
    el.style.fontSize = Math.random() * 30 + 20 + 'px';
    el.style.opacity = Math.random() * 0.8 + 0.2;
    el.style.pointerEvents = 'none';
    el.style.zIndex = '5';
    el.style.animation = `float ${Math.random() * 4 + 3}s ease-in forwards`;

    document.body.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, 5000);
}

// Occasionally create floating emojis
setInterval(createFloatingEmoji, 2000);

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('🎉 Anniversary Website Loaded! 🎉');