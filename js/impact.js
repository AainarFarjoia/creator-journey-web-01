/* Draws the Community Impact spine as the section scrolls */
(function () {
  const section = document.getElementById('impact');
  const spineFill = document.getElementById('impactSpineFill');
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
})();