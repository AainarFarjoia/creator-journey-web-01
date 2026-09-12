/* Draws the timeline spine as the section scrolls, and reveals each milestone */
(function () {
    const section = document.getElementById('timeline');
    const spineFill = document.getElementById('spineFill');
    const items = document.querySelectorAll('.timeline__item');
    if (!section || !spineFill) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updateSpine() {
        const rect = section.getBoundingClientRect();
        const viewportH = window.innerHeight;
        const total = rect.height + viewportH;
        const scrolled = viewportH - rect.top;
        const progress = Math.min(Math.max(scrolled / total, 0), 1);
        spineFill.style.height = `${progress * 100}%`;
    }

    if (reduceMotion) {
        spineFill.style.height = '100%';
    } else {
        window.addEventListener('scroll', updateSpine, { passive: true });
        window.addEventListener('resize', updateSpine);
        updateSpine();
    }

    const itemObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    const card = entry.target.querySelector('.timeline__card');
                    const media = entry.target.querySelector('.timeline__media');
                    if (card) {
                        card.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                        card.style.opacity = '1';
                        card.style.transform = 'translateX(0)';
                    }
                    if (media) {
                        media.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                        media.style.opacity = '1';
                        media.style.transform = 'translateX(0)';
                    }
                    itemObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    items.forEach((item, i) => {
        const card = item.querySelector('.timeline__card');
        const media = item.querySelector('.timeline__media');
        const dir = i % 2 === 0 ? 1 : -1;
        if (!reduceMotion) {
            if (card) {
                card.style.opacity = '0';
                card.style.transform = `translateX(${dir * 24}px)`;
            }
            if (media) {
                media.style.opacity = '0';
                media.style.transform = `translateX(${-dir * 24}px)`;
            }
        }
        itemObserver.observe(item);
    });
})();