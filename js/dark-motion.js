/* CAUMERT — site motion layer.
   GSAP + ScrollTrigger + Draggable for the horizontal product band, plus the
   material wipe, section reveals, counters and the reading-progress bar.
   Every module degrades to a static, readable layout if GSAP fails to load or
   the visitor prefers reduced motion. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  if (hasGSAP) { try { gsap.registerPlugin(ScrollTrigger); if (window.Draggable) gsap.registerPlugin(Draggable); } catch (e) {} }

  /* ---------- progress bar ---------- */
  function progress() {
    var bar = document.createElement('div');
    bar.id = 'cm-progress';
    document.body.appendChild(bar);
    var raf = false;
    function paint() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(1, window.scrollY / h) * 100 : 0) + '%';
      raf = false;
    }
    window.addEventListener('scroll', function () {
      if (!raf) { raf = true; requestAnimationFrame(paint); }
    }, { passive: true });
    paint();
  }

  /* ---------- reveals (one observer, shared easing in CSS) ---------- */
  function reveals() {
    if (reduce) return;
    var sel = '.cm-sec-head,.cm-app,.cm-wall-tile,.cm-fam-card,.cm-sec-card,.cm-kn-card,.cm-update-card,' +
              '.cm-film-steps > *,.cm-proc > *,.cm-compound-panel,.cm-mat-body';
    var els = [].slice.call(document.querySelectorAll(sel));
    if (!els.length || !('IntersectionObserver' in window)) return;
    els.forEach(function (el) { el.classList.add('mt-reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var sibs = el.parentNode ? [].slice.call(el.parentNode.children).indexOf(el) : 0;
        el.setAttribute('data-d', String(Math.min(3, sibs % 4)));
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
    /* safety net: nothing may stay invisible if the observer never fires */
    setTimeout(function () {
      els.forEach(function (el) { if (!el.classList.contains('is-in')) el.classList.add('is-in'); });
    }, 1800);
  }

  /* ---------- counters: 0 → value, 1.2s, staggered 100ms ---------- */
  function counters() {
    var hosts = [].slice.call(document.querySelectorAll('.cm-hero-stats,.cm-std,.cm-stats,.cm-compare-stats'));
    if (!hosts.length || !('IntersectionObserver' in window) || reduce) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var nums = [].slice.call(en.target.querySelectorAll('b')).slice(0, 6);
        nums.forEach(function (b, i) {
          var raw = b.textContent.trim();
          var m = raw.match(/^([^\d]*)([\d.,]+)(.*)$/);
          if (!m) return;
          var target = parseFloat(m[2].replace(/,/g, ''));
          if (!isFinite(target) || target > 100000) return;
          var dec = (m[2].split('.')[1] || '').length;
          var t0 = null, dur = 1200, delay = i * 100;
          function step(ts) {
            if (t0 === null) t0 = ts;
            var p = Math.min(1, Math.max(0, (ts - t0 - delay) / dur));
            var e = 1 - Math.pow(1 - p, 3);
            var v = target * e;
            b.textContent = m[1] + v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + m[3];
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      });
    }, { threshold: 0.4 });
    hosts.forEach(function (h) { io.observe(h); });
  }

  /* ---------- horizontal band: native rail + GSAP focus scaling ---------- */
  function band() {
    var rail = document.getElementById('cmFamRail');
    if (!rail || reduce || window.innerWidth < 1024) return;
    var cards = [].slice.call(rail.querySelectorAll('.cm-fam-card'));
    if (cards.length < 3) return;

    var setters = cards.map(function (c) {
      return { s: gsap.quickSetter(c, 'scale'), f: gsap.quickSetter(c, 'filter'),
               o: gsap.quickSetter(c, 'opacity'), el: c };
    });

    function centreOf(el) { return el.offsetLeft + el.offsetWidth / 2; }

    function paint() {
      var mid = rail.scrollLeft + rail.clientWidth / 2;
      var span = rail.clientWidth * 0.5;
      for (var i = 0; i < setters.length; i++) {
        var d = Math.min(1, Math.abs(centreOf(setters[i].el) - mid) / span);
        setters[i].s(1.08 - d * 0.14);                                 /* 1.08 → 0.94 */
        setters[i].f('brightness(' + (1 - d * 0.05).toFixed(3) + ')');  /* 1.0 → 0.95 */
        setters[i].o((1 - d * 0.15).toFixed(3));                        /* 1 → 0.85 */
      }
      var max = rail.scrollWidth - rail.clientWidth;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? rail.scrollLeft / max : 0) + ')';
    }

    /* progress bar for the rail */
    var bar = document.createElement('div');
    bar.className = 'cm-fam-progress';
    bar.innerHTML = '<i></i>';
    var fill = bar.firstChild;
    rail.parentNode.appendChild(bar);

    var ticking = false;
    rail.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { paint(); ticking = false; });
    }, { passive: true });

    /* vertical wheel over the rail drives it horizontally, with GSAP smoothing */
    rail.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      gsap.to(rail, { scrollLeft: rail.scrollLeft + e.deltaY * 1.15, duration: 0.45, ease: 'power2.out', overwrite: true });
    }, { passive: false });

    /* mouse drag */
    var down = false, startX = 0, startLeft = 0, moved = 0;
    rail.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;
      down = true; moved = 0; startX = e.clientX; startLeft = rail.scrollLeft;
      rail.setPointerCapture(e.pointerId);
    });
    rail.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      moved = Math.abs(dx);
      rail.scrollLeft = startLeft - dx;
    });
    rail.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      gsap.to(rail, { scrollLeft: rail.scrollLeft - (moved > 6 ? 0 : 0), duration: 0.5, ease: 'power3.out' });
    });

    /* click a card → centre it (suppressed after a drag) */
    cards.forEach(function (c) {
      c.addEventListener('click', function (e) {
        if (moved > 6) { e.preventDefault(); return; }
        var target = centreOf(c) - rail.clientWidth / 2;
        if (Math.abs(target - rail.scrollLeft) < 8) return;
        e.preventDefault();
        gsap.to(rail, { scrollLeft: target, duration: 0.6, ease: 'power3.out' });
      });
    });

    /* keyboard */
    rail.setAttribute('tabindex', '0');
    rail.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var step = cards[0].offsetWidth + 20;
      gsap.to(rail, { scrollLeft: rail.scrollLeft + (e.key === 'ArrowRight' ? step : -step),
                      duration: 0.45, ease: 'power2.out' });
      e.preventDefault();
    });

    paint();
    window.addEventListener('resize', function () { clearTimeout(band._t); band._t = setTimeout(paint, 150); });
  }

  /* ---------- material wipe: direction-aware, 420ms, feathered ---------- */
  function materials() {
    var host = document.querySelector('.cm-compound');
    if (!host) return;
    var panels = [].slice.call(host.querySelectorAll('.cm-compound-panel,[data-panel]'));
    var tabs = [].slice.call(host.querySelectorAll('[data-compound],[data-mat],button[role="tab"]'));
    if (panels.length < 2 || tabs.length < 2) return;

    var dirs = {
      up: 'to top', down: 'to bottom', left: 'to left', right: 'to right'
    };
    var current = 0;
    panels.forEach(function (p, k) {
      p.style.position = k === 0 ? 'relative' : 'absolute';
      if (k > 0) { p.style.inset = '0'; }
      p.style.pointerEvents = k === 0 ? 'auto' : 'none';
      p.style.transition = 'opacity 120ms linear';
      p.style.opacity = k === 0 ? '1' : '0';
      p.style.webkitMaskImage = p.style.maskImage = 'none';
    });

    function fromDir(panel, dir) {
      var g = dirs[dir] || 'to right';
      panel.style.webkitMaskImage = 'linear-gradient(' + g + ', rgba(0,0,0,0) 0px, rgba(0,0,0,1) 12px)';
      panel.style.maskImage = 'linear-gradient(' + g + ', rgba(0,0,0,0) 0px, rgba(0,0,0,1) 12px)';
      panel.style.webkitMaskSize = '100% 0%';
      panel.style.maskSize = '100% 0%';
      panel.style.webkitMaskRepeat = panel.style.maskRepeat = 'no-repeat';
    }

    function show(i, dir) {
      if (i === current) return;
      var out = panels[current], inn = panels[i];
      if (!inn) return;
      current = i;

      /* fallback degree: hard clip if mask unsupported */
      var supportsMask = ('maskImage' in document.documentElement.style) ||
                         ('webkitMaskImage' in document.documentElement.style);

      tabs.forEach(function (t, k) {
        t.classList.toggle('is-on', k === i);
        t.setAttribute('aria-selected', k === i ? 'true' : 'false');
      });

      if (supportsMask && window.gsap) {
        fromDir(inn, dir);
        inn.style.opacity = '1';
        inn.style.pointerEvents = 'auto';
        gsap.fromTo(inn,
          { webkitMaskSize: '100% 0%', maskSize: '100% 0%' },
          { webkitMaskSize: '100% 100%', maskSize: '100% 100%', duration: 0.42, ease: 'power3.out',
            onComplete: function () {
              out.style.opacity = '0';
              out.style.pointerEvents = 'none';
              inn.style.webkitMaskImage = inn.style.maskImage = 'none';
            } });
        gsap.fromTo(inn, { filter: 'brightness(.92)' }, { filter: 'brightness(1)', duration: 0.32, ease: 'power2.out' });
      } else {
        out.style.opacity = '0';
        out.style.pointerEvents = 'none';
        inn.style.opacity = '1';
        inn.style.pointerEvents = 'auto';
      }
    }

    /* direction from pointer relative to the host box, 120ms debounce */
    var deb = null;
    function dirFrom(ev) {
      var r = host.getBoundingClientRect();
      var dx = (ev.clientX - r.left) / r.width - 0.5;
      var dy = (ev.clientY - r.top) / r.height - 0.5;
      if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'right' : 'left';
      return dy > 0 ? 'down' : 'up';
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        clearTimeout(deb);
        var d = dirFrom(e);
        deb = setTimeout(function () { show(i, d); }, 120);
      });
      t.addEventListener('mouseenter', function (e) {
        t._dir = dirFrom(e);
      });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          clearTimeout(deb);
          deb = setTimeout(function () { show(i, t._dir || 'right'); }, 120);
        }
      });
    });
    show(0, 'right');
  }

  function boot() { progress(); reveals(); counters(); band(); materials(); }
  if (document.readyState !== 'loading') boot();
  else document.addEventListener('DOMContentLoaded', boot);
})();
