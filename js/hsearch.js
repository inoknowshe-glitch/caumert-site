/* v79 — inline suggestions for the header search (belt / OE / section) */
(function () {
  var DATA_URL = '/data/search-suggest.json';
  var data = null, loading = false, fail = false;
  var forms = [];

  function norm(s) {
    return (s || '').toUpperCase().replace(/[\s\-_.]/g, '');
  }

  function load(cb) {
    if (data || fail) { cb && cb(); return; }
    if (loading) return;
    loading = true;
    fetch(DATA_URL, { credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { data = j; loading = false; cb && cb(); })
      .catch(function () { fail = true; loading = false; });
  }

  function score(e, q) {
    var n = e.n || norm(e.a);
    if (n === q) return 0;
    if (n.indexOf(q) === 0) return 1;
    if (n.indexOf(q) > 0) return 2;
    return -1;
  }

  var LABEL = { section: 'Section', size: 'Size', oe: 'OE' };

  function render(f, q) {
    var box = f._cmBox;
    var list = [];
    if (q.length >= 2 && data) {
      for (var i = 0; i < data.length; i++) {
        var sc = score(data[i], q);
        if (sc >= 0) list.push({ e: data[i], s: sc + (data[i].k === 'oe' ? 0.4 : 0) });
      }
      list.sort(function (a, b) { return a.s - b.s; });
      // if the query starts with a section code (SPB2360), also offer the section page
      var secHit = null;
      for (var z = 0; z < data.length; z++) {
        if (data[z].k !== 'section') continue;
        if (q.indexOf(data[z].n) === 0 && data[z].n.length >= 2) { secHit = data[z]; break; }
      }
      if (secHit) {
        var dup = list.some(function (x) { return x.e === secHit; });
        if (!dup) list.push({ e: secHit, s: 3 });
      }
      list = list.slice(0, 7);
    }
    if (!q) { box.hidden = true; box.innerHTML = ''; return; }
    if (fail) { box.hidden = true; return; }
    if (!data) {
      box.hidden = false;
      box.innerHTML = '<div class="cm-hs-empty">Loading index…</div>';
      return;
    }
    if (!list.length) {
      box.hidden = false;
      box.innerHTML = '<div class="cm-hs-empty">No match for <b>' + esc(q) +
        '</b> — send it to us and we will identify it.</div>' +
        '<a class="cm-hs-all" href="/contact/">Send the number →</a>';
      f._cmIdx = -1;
      return;
    }
    var html = '';
    for (var j = 0; j < list.length; j++) {
      var e = list[j].e;
      html += '<a class="cm-hs-row" data-i="' + j + '" href="' + e.u + '">' +
        '<span class="cm-hs-tag cm-hs-tag--' + e.k + '">' + LABEL[e.k] + '</span>' +
        '<span class="cm-hs-main"><b>' + esc(e.a) + '</b><i>' + esc(e.b || '') + '</i></span>' +
        '<span class="cm-hs-go">→</span></a>';
    }
    var total = 0;
    if (data) for (var k = 0; k < data.length; k++) if (score(data[k], q) >= 0) total++;
    if (total > list.length) {
      html += '<a class="cm-hs-all" href="/part-finder/?q=' + encodeURIComponent(q) + '">' +
        'All ' + total + ' results for “' + esc(q) + '” →</a>';
    }
    box.hidden = false;
    box.innerHTML = html;
    f._cmIdx = -1;
    f._cmList = list.length;
  }

  function esc(s) {
    return (s || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function hilite(f, i) {
    var rows = f._cmBox.querySelectorAll('.cm-hs-row');
    for (var n = 0; n < rows.length; n++) rows[n].classList.toggle('is-on', n === i);
    f._cmIdx = i;
  }

  function bind(form) {
    if (form._cmBound) return;
    form._cmBound = true;
    var input = form.querySelector('input[name=q]');
    if (!input) return;
    var box = document.createElement('div');
    box.className = 'cm-hs-sug';
    box.hidden = true;
    form.appendChild(box);
    form._cmBox = box;

    var composing = false;
    input.addEventListener('compositionstart', function () { composing = true; });
    input.addEventListener('compositionend', function () { composing = false; upd(); });
    input.addEventListener('input', function () { if (!composing) upd(); });
    input.addEventListener('focus', function () { load(); if (input.value) upd(); });
    function upd() {
      load(function () { render(form, norm(input.value)); });
      render(form, norm(input.value));
    }

    input.addEventListener('keydown', function (ev) {
      if (box.hidden) return;
      var rows = box.querySelectorAll('.cm-hs-row');
      if (!rows.length) return;
      var i = form._cmIdx;
      if (ev.key === 'ArrowDown') { ev.preventDefault(); hilite(form, (i + 1) % rows.length); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); hilite(form, (i - 1 + rows.length) % rows.length); }
      else if (ev.key === 'Escape') { box.hidden = true; }
      else if (ev.key === 'Enter' && i >= 0) { ev.preventDefault(); rows[i].click(); }
    });

    form.addEventListener('focusout', function (ev) {
      if (!form.contains(ev.relatedTarget)) setTimeout(function () { box.hidden = true; }, 120);
    });

    form.addEventListener('submit', function (ev) {
      var v = norm(input.value);
      if (form._cmIdx >= 0) {
        var row = box.querySelectorAll('.cm-hs-row')[form._cmIdx];
        if (row) { ev.preventDefault(); window.location.href = row.getAttribute('href'); return; }
      }
      if (v) input.value = v;
    });
  }

  function init() {
    forms = [].slice.call(document.querySelectorAll('.cm-hsearch'));
    forms.forEach(bind);
  }

  document.addEventListener('DOMContentLoaded', init);
  // the header form is cloned in on DOMContentLoaded; retry once after it settles
  setTimeout(init, 60);

  // "/" focuses the first header search
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== '/') return;
    var t = ev.target;
    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    var inp = document.querySelector('.cm-hsearch input[name=q]');
    if (!inp || inp.offsetParent === null) return;
    ev.preventDefault();
    inp.focus();
  });
})();
