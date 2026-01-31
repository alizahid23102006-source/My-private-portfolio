// Mobile Navigation Toggle
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth scroll console log (Optional)
console.log("Portfolio Loaded Successfully!");

// Project cards par simple animation effect
const cards = document.querySelectorAll('.project-card');
window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight / 5 * 4;
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < triggerBottom) {
            card.style.opacity = '1';
        }
    });
});