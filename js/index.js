// سكريبت التأثير الحركي للعناصر عند التمرير وتأثير عداد الأرقام
document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------
    // 1. تأثير الظهور التدريجي للعناصر (Fade-in on scroll)
    // ----------------------------------------------------
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // ----------------------------------------------------
    // 2. تأثير عداد الأرقام في قسم "من نحن" (About Section Counter)
    // ----------------------------------------------------
    const counters = document.querySelectorAll('.stat-counter');
    const aboutSection = document.querySelector('.about');
    let hasAnimated = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    let current = 0;
                    const increment = target / 200;

                    const updateCounter = () => {
                        if (current < target) {
                            current += increment;
                            counter.innerText = '+' + Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = '+' + target;
                        }
                    };
                    updateCounter();
                });
                hasAnimated = true;
            }
        });
    }, {
        threshold: 0.5
    });

    if (aboutSection) {
        counterObserver.observe(aboutSection);
    }
});