/* Nav scroll state, back-to-top, magnetic hero CTA */
(function () {
    const nav = document.getElementById('nav');
    const backToTop = document.getElementById('backToTop');
    const exploreBtn = document.getElementById('exploreBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            nav.classList.add('is-scrolled');
        } else {
            nav.classList.remove('is-scrolled');
        }
    }, { passive: true });

    backToTop && backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Magnetic button effect (desktop only, respects reduced motion)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none)').matches;

    if (exploreBtn && !reduceMotion && !isTouch) {
        exploreBtn.addEventListener('mousemove', (e) => {
            const rect = exploreBtn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            exploreBtn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });
        exploreBtn.addEventListener('mouseleave', () => {
            exploreBtn.style.transform = 'translate(0, 0)';
        });
    }
})();