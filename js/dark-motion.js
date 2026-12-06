/* CAUMERT — pinned horizontal band + material wipe.
   Behaviour contract (no third-party runtime): the rail is pinned while the
   section scrolls, cards scale/brighten by distance to the centre line,
   damping fixed at 0.12. Desktop only; phones keep native scroll. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1 · pinned rail ---------- */
  function band() {
    var rail = document.getElementById('cmFamRail');
    if (!rail || reduce || window.innerWidth < 1024) return;
    var sec = rail.closest('.cm-fam');
    if (!sec) return;
    var cards = [].slice.call(rail.querySelectorAll('.cm-fam-card'));
    if (cards.length < 4) return;

    var travel = 0, targetX = 0, curX = 0, running = false, active = false;

    rail.style.willChange = 'transform';
    rail.style.overflow = 'visible';
    rail.style.scrollSnapType = 'none';

    function measure() {
      travel = Math.max(0, rail.scrollWidth - window.innerWidth + 72);
      sec.style.height = travel ? (window.innerHeight + travel) + 'px' : '';
      rail.style.position = travel ? 'sticky' : '';
      rail.style.top = travel ? '72px' : '';
      rail.style.transform = travel ? 'translate3d(0,0,0)' : '';
    }

    function paint() {
      var r = rail.getBoundingClientRect();
      var cx = window.innerWidth / 2;
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i].getBoundingClientRect();
        var d = Math.min(1, Math.abs((c.left + c.width / 2) - cx) / (window.innerWidth * 0.62));
        var b = 1.10 - d * 0.25;               /* 1.10 centre → 0.85 edge */
        cards[i].style.filter = 'brightness(' + b.toFixed(3) + ')';
        cards[i].style.opacity = (1 - d * 0.22).toFixed(3);
      }
    }

    function frame() {
      curX += (targetX - curX) * 0.12;        /* damping 0.12 */
      rail.style.transform = 'translate3d(' + (-curX).toFixed(2) + 'px,0,0)';
      paint();
      if (Math.abs(targetX - curX) > 0.4) { requestAnimationFrame(frame); }
      else { running = false; }
    }

    function onScroll() {
      var r = sec.getBoundingClientRect();
      var vh = window.innerHeight;
      if (r.top > vh || r.bottom < 0) { active = false; return; }
      active = true;
      var total = sec.offsetHeight - vh;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      targetX = p * travel;
      if (!running) { running = true; requestAnimationFrame(frame); }
    }

    measure();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { curX = targetX = 0; measure(); onScroll(); }, 160);
    });
  }

  /* ---------- 2 · material wipe: 900ms ease-in-out + 0.2s brightness ---------- */
  function mats() {
    var host = document.querySelector('.cm-compound');
    if (!host) return;
    var tabs = [].slice.call(host.querySelectorAll('[data-compound],[data-mat],button[role="tab"]'));
    var panels = [].slice.call(host.querySelectorAll('.cm-compound-panel,[data-panel]'));
    if (tabs.length < 2) return;

    panels.forEach(function (p) {
      p.style.transition = 'clip-path 900ms ease-in-out, opacity 900ms ease-in-out, filter 200ms linear';
      p.style.clipPath = 'circle(0% at 50% 50%)';
      p.style.filter = 'brightness(.82)';
    });

    function show(i) {
      panels.forEach(function (p, k) {
        var on = k === i;
        p.style.clipPath = on ? 'circle(150% at 50% 50%)' : 'circle(0% at 50% 50%)';
        p.style.opacity = on ? '1' : '0';
        setTimeout(function () { p.style.filter = on ? 'brightness(1)' : 'brightness(.82)'; }, on ? 0 : 700);
      });
      tabs.forEach(function (t, k) { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function (e) { e.preventDefault(); show(i); });
    });
    show(0);
  }

  function boot() { band(); mats(); }
  if (document.readyState !== 'loading') boot();
  else document.addEventListener('DOMContentLoaded', boot);
})();
