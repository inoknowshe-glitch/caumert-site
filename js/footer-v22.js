(() => {
  const mq = window.matchMedia('(max-width: 767px)');
  const accs = Array.from(document.querySelectorAll('.hv-footer-acc'));
  if (!accs.length) return;
  const apply = () => accs.forEach((d) => { d.open = !mq.matches; });
  apply();
  if (mq.addEventListener) mq.addEventListener('change', apply);
  else if (mq.addListener) mq.addListener(apply);
})();
