/* Product center V14.6 — filter, accordion and deep-link behaviour */
(function () {
  var root = document.getElementById('pc146-root');
  if (!root) return;

  var input = document.getElementById('pc146-search');
  var select = document.getElementById('pc146-family');
  var reset = document.getElementById('pc146-reset');
  var visibleEl = document.getElementById('pc146-visible');
  var empty = document.getElementById('pc146-empty');
  var grid = document.getElementById('pc146-grid');
  var cards = Array.prototype.slice.call(root.querySelectorAll('.pc146-card'));
  var total = cards.length;
  var focusCard = null;

  function norm(s) {
    return String(s || '').toUpperCase().replace(/[^0-9A-Z\u4e00-\u9fff]+/g, '');
  }

  function rowsOf(card) {
    return Array.prototype.slice.call(card.querySelectorAll('.pc146-series-row'));
  }

  function setOpen(card, open) {
    var d = card.querySelector('.pc146-details');
    if (!d) return;
    d.open = !!open;
    card.classList.toggle('is-open', !!open);
  }

  function syncFocus() {
    var target = focusCard;
    if (!target || !target.querySelector('.pc146-details').open) {
      target = cards.filter(function (c) { return c.querySelector('.pc146-details').open; })[0] || null;
    }
    if (!target) {
      cards.forEach(function (c) {
        c.classList.remove('is-focus-hidden');
        if (c.querySelector('.pc146-details')) c.querySelector('.pc146-details').open = false;
        c.classList.remove('is-open');
      });
      if (grid) grid.classList.remove('is-focus');
      return;
    }
    cards.forEach(function (c) {
      var d = c.querySelector('.pc146-details');
      if (c === target) {
        c.classList.remove('is-focus-hidden');
        c.classList.add('is-open');
      } else {
        if (d && d.open) d.open = false;
        c.classList.add('is-focus-hidden');
        c.classList.remove('is-open');
      }
    });
    if (grid) grid.classList.add('is-focus');
  }

  function applyFilter() {
    var q = norm(input && input.value);
    var fam = select ? select.value : '';
    var shown = 0;
    var onlyCard = null;
    var onlyHasSeriesHit = false;

    cards.forEach(function (card) {
      var rows = rowsOf(card);
      var famOk = !fam || card.getAttribute('data-family') === fam;
      var hay = norm(card.getAttribute('data-search'));
      var cardMatch = !q || hay.indexOf(q) > -1;
      var hitCount = 0;

      rows.forEach(function (row) {
        var rowHay = norm(row.getAttribute('data-series'));
        var hit = q.length >= 2 && rowHay.indexOf(q) > -1;
        row.classList.toggle('is-hit', hit);
        if (hit) hitCount++;
      });

      var show = famOk && cardMatch;
      card.hidden = !show;
      if (!show) setOpen(card, false);
      if (show) {
        shown++;
        onlyCard = card;
        onlyHasSeriesHit = hitCount > 0;
      }
    });

    if (visibleEl) visibleEl.textContent = String(shown);
    if (empty) empty.classList.toggle('is-on', shown === 0);
    if (grid) {
      var max = window.innerWidth > 1120 ? 3 : (window.innerWidth > 820 ? 2 : 1);
      grid.style.setProperty('--pc-cols', String(Math.min(max, Math.max(1, shown))));
    }

    if (shown === 1 && q.length >= 3 && onlyHasSeriesHit) {
      focusCard = onlyCard;
      setOpen(onlyCard, true);
    }
  }

  function closeAll() {
    focusCard = null;
    cards.forEach(function (card) { setOpen(card, false); });
    syncFocus();
  }

  if (input) {
    var timer;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        closeAll();
        applyFilter();
      }, 90);
    });
  }

  if (select) {
    select.addEventListener('change', function () {
      closeAll();
      applyFilter();
      if (select.value) {
        var card = root.querySelector('.pc146-card[data-family="' + select.value + '"]');
        if (card) {
          focusCard = card;
          setOpen(card, true);
          setTimeout(function () { card.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 60);
        }
      }
    });
  }

  if (reset) {
    reset.addEventListener('click', function () {
      if (input) input.value = '';
      if (select) select.value = '';
      closeAll();
      applyFilter();
      if (input) input.focus({ preventScroll: true });
    });
  }

  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d || !d.classList || !d.classList.contains('pc146-details')) return;
    var card = d.closest('.pc146-card');
    if (!card) return;
    card.classList.toggle('is-open', d.open);
    if (d.open) focusCard = card;
    else if (focusCard === card) focusCard = null;
    syncFocus();
    if (d.open) {
      setTimeout(function () {
        card.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }, 60);
    }
  }, true);

  function openHash() {
    var id = (location.hash || '').replace(/^#/, '');
    if (!id) return;
    var card = document.getElementById(id);
    if (!card || !card.classList.contains('pc146-card')) return;
    setOpen(card, true);
    setTimeout(function () { card.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 80);
  }

  window.addEventListener('hashchange', openHash);
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(applyFilter, 120);
  });
  openHash();
  applyFilter();
})();
