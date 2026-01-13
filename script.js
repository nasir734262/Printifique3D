document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // 1. Check saved theme on Load
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-theme');
        const icon = toggleBtn.querySelector('i');
        if(icon) {
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    }

    // 2. Theme Toggle Logic
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            const icon = toggleBtn.querySelector('i');
            
            if (body.classList.contains('dark-theme')) {
                localStorage.setItem('theme', 'dark');
                if(icon) icon.classList.replace('fa-moon', 'fa-sun');
            } else {
                localStorage.setItem('theme', 'light');
                if(icon) icon.classList.replace('fa-sun', 'fa-moon');
            }
        });
    }

    // 3. FAQ Accordion (Wahi purana code)
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const faqItem = button.parentElement;
            faqItem.classList.toggle('active');
        });
    });
});
// Poora page load hone ka intezar karein
window.addEventListener('DOMContentLoaded', (event) => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.onclick = function() {
            navLinks.classList.toggle('active');
            console.log("Menu toggle ho gaya!"); 
        };
    }
});
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
   
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// 2 Seconds Interval
setInterval(nextSlide, 2000);