/* Animated count-up for achievement stats, triggered when scrolled into view */
(function () {
    const stats = document.querySelectorAll('.stat__value');
    if (!stats.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateCount(el) {
        const target = parseInt(el.getAttribute('data-count'), 10) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const numberSpan = el.querySelector('span');
        const emSpan = el.querySelector('em');

        if (reduceMotion) {
            numberSpan.textContent = target;
            if (emSpan) emSpan.textContent = suffix;
            return;
        }

        const duration = 1600;
        const start = performance.now();

        function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            numberSpan.textContent = Math.floor(eased * target);
            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                numberSpan.textContent = target;
            }
        }
        requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.4 }
    );

    stats.forEach((el) => observer.observe(el));
})();