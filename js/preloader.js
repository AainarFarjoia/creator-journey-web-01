/* Preloader — animates a loading percentage, then hides once ready */
(function () {
    const preloader = document.getElementById('preloader');
    const percentEl = document.getElementById('preloaderPercent');
    if (!preloader) return;

    const hide = () => {
        preloader.classList.add('is-hidden');
        document.body.style.overflow = '';
    };

    document.body.style.overflow = 'hidden';

    // Animate the percentage counter from 0 to 100
    if (percentEl) {
        let current = 0;
        const target = 100;
        const duration = 1800;
        const start = performance.now();

        function tickPercent(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            current = Math.floor(progress * target);
            percentEl.textContent = `${current}%`;
            if (progress < 1) {
                requestAnimationFrame(tickPercent);
            } else {
                percentEl.textContent = '100%';
            }
        }
        requestAnimationFrame(tickPercent);
    }

    window.addEventListener('load', () => {
        setTimeout(() => {
            hide();
        }, 1900);
    });

    // Safety fallback in case load takes too long
    setTimeout(hide, 3800);
})();