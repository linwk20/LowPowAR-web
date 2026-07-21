document.addEventListener('DOMContentLoaded', () => {
  const featuredResult = document.querySelector('#featured-result');
  const featuredImage = document.querySelector('#featured-result-image');
  const selectors = document.querySelectorAll('.result-selector');

  if (!featuredResult || !featuredImage || selectors.length === 0) {
    return;
  }

  selectors.forEach((selector) => {
    selector.addEventListener('click', () => {
      featuredImage.src = selector.dataset.image;
      featuredImage.alt = selector.dataset.alt;

      selectors.forEach((item) => item.removeAttribute('aria-current'));
      selector.setAttribute('aria-current', 'true');

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      featuredResult.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
      featuredResult.focus({ preventScroll: true });
    });
  });
});
