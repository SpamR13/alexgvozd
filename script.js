// Smooth scroll (если добавишь якоря)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

// Анимация кнопок
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => btn.style.transform = 'scale(1.05)');
    btn.addEventListener('mouseleave', () => btn.style.transform = 'scale(1)');
});

// Карусель
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-item');

function showSlides() {
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
    });
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].classList.add('active');
}

function moveSlide(n) {
    slideIndex += n;
    if (slideIndex > slides.length) { slideIndex = 1; }
    if (slideIndex < 1) { slideIndex = slides.length; }
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
    });
    slides[slideIndex - 1].classList.add('active');
}

// Автоматическая смена слайдов каждые 5 секунд
setInterval(showSlides, 5000);

// Инициализация
showSlides();