// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '100%';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.flexDirection = 'column';
        navMenu.style.backgroundColor = '#0066cc';
        navMenu.style.zIndex = '999';
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Quiz interaction
const quizOptions = document.querySelectorAll('.option');
quizOptions.forEach(option => {
    option.addEventListener('click', () => {
        quizOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
    });
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for signing up! Check your email to start learning.');
        contactForm.reset();
    });
}

// Language card hover effects
const languageCards = document.querySelectorAll('.language-card');
languageCards.forEach(card => {
    const progressBar = card.querySelector('.progress');
    card.addEventListener('mouseenter', () => {
        if (progressBar) {
            progressBar.style.width = (parseFloat(progressBar.style.width) + 10) + '%';
        }
    });
});

// Animate stat numbers on scroll
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber) {
                const target = parseInt(statNumber.textContent);
                animateCounter(statNumber, target);
                observer.unobserve(entry.target);
            }
        }
    });
}, observerOptions);

const statCards = document.querySelectorAll('.stat-card');
statCards.forEach(card => observer.observe(card));

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 30;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// Add scroll animation for feature cards
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach((card, index) => {
    card.style.animation = `slideIn 0.5s ease-out ${index * 0.1}s both`;
});

const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Button interactions
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 100);
    });
});

// Language selection
const languageSelects = document.querySelectorAll('.language-card .btn-small');
languageSelects.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = btn.closest('.language-card');
        const language = card.querySelector('h3').textContent;
        console.log(`Started learning ${language}`);
        btn.textContent = 'Learning...';
        setTimeout(() => {
            btn.textContent = 'Continue';
        }, 2000);
    });
});

console.log('LinguaFlow website loaded successfully!');