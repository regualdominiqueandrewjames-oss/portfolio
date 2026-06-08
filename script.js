/* ========================================
   NEUMORPHIC PORTFOLIO - JAVASCRIPT
   ======================================== */

// ========== Navigation Highlighting ==========
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
});

// ========== Smooth Scroll Navigation ==========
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

// ========== Contact Form Handling ==========
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Validate form fields
        if (!name || !email || !subject || !message) {
            showAlert('Please fill in all fields', 'error');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAlert('Please enter a valid email address', 'error');
            return;
        }

        // Here you would typically send the form data to a server
        // For now, we'll just show a success message
        showAlert('Message sent successfully! I\'ll get back to you soon.', 'success');

        // Reset form
        contactForm.reset();
    });
}

// ========== Alert Function ==========
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 12px;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        backdrop-filter: blur(10px);
        max-width: 400px;
    `;

    if (type === 'success') {
        alertDiv.style.cssText += `
            background: linear-gradient(135deg, #64B5F6 0%, #D4AF37 100%);
            color: white;
            box-shadow: 0 8px 20px rgba(100, 181, 246, 0.3);
        `;
    } else {
        alertDiv.style.cssText += `
            background: #FF6B6B;
            color: white;
            box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
        `;
    }

    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => alertDiv.remove(), 300);
    }, 3000);
}

// ========== Scroll Animations ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards and elements for animation
document.querySelectorAll('.about-card, .skill-category, .project-card, .timeline-item, .contact-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ========== Animations CSS-in-JS (Fallback) ==========
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.7;
        }
    }
`;
document.head.appendChild(style);

// ========== Button Hover Effects ==========
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function () {
        this.style.cursor = 'pointer';
    });

    button.addEventListener('mousedown', function () {
        // Add active state
        this.style.transform = 'scale(0.98)';
    });

    button.addEventListener('mouseup', function () {
        this.style.transform = '';
    });
});

// ========== Skill Tags Interactive ==========
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('click', function () {
        this.style.animation = 'pulse 0.6s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 600);
    });
});

// ========== Mobile Menu Toggle (if needed) ==========
// This can be extended for mobile navigation if a hamburger menu is added

// ========== Parallax Effect ==========
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');

    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ========== Form Input Focus Effects ==========
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', function () {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// ========== Project Cards Hover Effect ==========
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        const img = this.querySelector('.project-image img');
        if (img) {
            img.style.filter = 'brightness(1.1)';
        }
    });

    card.addEventListener('mouseleave', function () {
        const img = this.querySelector('.project-image img');
        if (img) {
            img.style.filter = 'brightness(1)';
        }
    });
});

// ========== Loading Animation ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Add initial opacity
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// ========== Console Message ==========
console.log('%c Welcome to Michael Angelo\'s Portfolio! ', 'background: linear-gradient(135deg, #64B5F6 0%, #D4AF37 100%); color: white; font-weight: bold; padding: 10px; border-radius: 5px;');
console.log('%c Full Stack Developer | Mobile & Web Enthusiast ', 'color: #64B5F6; font-weight: bold;');
