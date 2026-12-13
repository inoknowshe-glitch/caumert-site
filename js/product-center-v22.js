(() => {
  const page = document.getElementById('pr-page');
  if (!page) return;
  const cards = Array.from(page.querySelectorAll('.pc-product-grid .hv-product'));
  if (!cards.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finish = () => cards.forEach((card) => card.classList.add('is-in'));

  if (reduce || !('IntersectionObserver' in window)) {
    finish();
    return;
  }

  cards.forEach((card, index) => {
    card.style.setProperty('--d', `${(index % 4) * 60}ms`);
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  cards.forEach((card) => io.observe(card));
})();
