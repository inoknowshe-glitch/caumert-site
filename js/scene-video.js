/* CAUMERT — application-scene video layer.
   Load policy: nothing loads on first paint. Once the scene grid is within
   200px of the viewport, the low-bitrate renditions are fetched in idle time.
   Hover (or touch start) plays immediately if the buffer is ready; leaving
   pauses and returns to the first frame.
   Degradation: save-data, 2G/3G, <=640px viewports or reduced-motion keep the
   still image with a light 1.02 ken-burns drift. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conn = navigator.connection || {};
  var weak = !!(conn.saveData || /2g|slow-2g/.test(conn.effectiveType || ''));
  var small = window.innerWidth <= 640;
  var stillOnly = reduce || weak || small;

  var cards = [].slice.call(document.querySelectorAll('.cm-app-media'));
  if (!cards.length) return;

  cards.forEach(function (box) {
    var slug = box.getAttribute('data-scene');
    if (!slug) return;
    var v = document.createElement('video');
    v.className = 'cm-app-video';
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = 'none';
    v.setAttribute('muted', '');
    v.setAttribute('aria-hidden', 'true');
    v.dataset.slug = slug;
    box.appendChild(v);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cm-app-sound';
    btn.setAttribute('aria-label', 'Sound');
    btn.innerHTML = '<span aria-hidden="true"></span>';
    box.appendChild(btn);
  });

  function fileFor(slug) {
    var w = window.innerWidth <= 900 ? 1280 : 1920;
    return '/media/scenes/' + slug + '-' + (w === 1280 ? '720' : '1080') + '.mp4';
  }

  var ready = {};

  function prepare(card) {
    var v = card.querySelector('.cm-app-video');
    var slug = v.dataset.slug;
    if (ready[slug] === 'missing' || v.dataset.done) return;
    v.preload = 'auto';
    v.src = fileFor(slug);
    v.addEventListener('loadeddata', function () {
      ready[slug] = 'ok';
      v.dataset.done = '1';
      card.classList.add('is-video');
    }, { once: true });
    v.addEventListener('error', function () {
      ready[slug] = 'missing';
      v.removeAttribute('src');
      card.classList.remove('is-video');
    }, { once: true });
    v.load();
  }

  /* 1 · when the grid approach is 200px away, warm every card's metadata */
  var grid = document.querySelector('.cm-app-grid');
  if (grid && 'IntersectionObserver' in window && !stillOnly) {
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      var idle = window.requestIdleCallback || function (fn) { setTimeout(fn, 300); };
      idle(function () { cards.forEach(prepare); });
    }, { rootMargin: '200px 0px' });
    io.observe(grid);
  }

  /* 2 · hover: play within 100ms, pause and rewind on leave */
  var soundOn = localStorage.getItem('cm-scene-sound') === '1';
  cards.forEach(function (card) {
    var v = card.querySelector('.cm-app-video');
    var btn = card.querySelector('.cm-app-sound');
    if (!v) return;

    function play() {
      if (stillOnly) { card.classList.add('is-still'); return; }
      if (!v.src) prepare(card);
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
    function stop() {
      try { v.pause(); v.currentTime = 0; } catch (e) {}
    }
    card.addEventListener('pointerenter', play);
    card.addEventListener('pointerleave', stop);
    card.addEventListener('touchstart', function () { play(); }, { passive: true });

    if (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var on = !soundOn;
        soundOn = on;
        localStorage.setItem('cm-scene-sound', on ? '1' : '0');
        cards.forEach(function (c) {
          var vv = c.querySelector('.cm-app-video');
          if (vv) { vv.muted = !on; }
          var bb = c.querySelector('.cm-app-sound');
          if (bb) bb.classList.toggle('is-on', on);
        });
      });
      btn.classList.toggle('is-on', soundOn);
    }
    v.muted = !soundOn;
  });

  /* 3 · weak connections: strip video sources that may already be attached */
  if (stillOnly) {
    cards.forEach(function (c) {
      c.classList.add('is-still');
      var v = c.querySelector('.cm-app-video');
      if (v && v.src) { v.removeAttribute('src'); v.load(); }
    });
  }
})();
