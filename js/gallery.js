/* Gallery hover + simple lightbox */
(function () {
  const items = document.querySelectorAll('.gallery__item');
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightboxClose');
  if (!items.length || !lightbox) return;

  items.forEach((item) => {
    item.addEventListener('click', () => {
      const imgEl = item.querySelector('img');
      const lightboxImg = document.getElementById('lightboxImg');
      if (imgEl && lightboxImg) {
        lightboxImg.src = imgEl.src;
        lightboxImg.alt = imgEl.alt;
      }
      lightbox.classList.add('is-open');
    });
  });

  function close() {
    lightbox.classList.remove('is-open');
  }

  lightboxClose && lightboxClose.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
})();