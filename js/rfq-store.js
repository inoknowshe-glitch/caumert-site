/* v80 — persistent quote list + add-to-quote interception */
(function () {
  var KEY = 'cmRFQv1';

  function read() {
    try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; }
    catch (e) { return []; }
  }
  function write(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }

  function add(code, qty) {
    code = (code || '').trim();
    if (!code) return read();
    var a = read(), i;
    for (i = 0; i < a.length; i++) {
      if ((a[i].code || '').toLowerCase() === code.toLowerCase()) {
        a[i].qty = (+a[i].qty || 0) + (+qty || 1);
        write(a); paint(); return a;
      }
    }
    a.push({ code: code, qty: +qty || 1, note: '' });
    write(a); paint(); return a;
  }
  function total(a) {
    return a.reduce(function (s, r) { return s + (+r.qty || 0); }, 0);
  }

  var pill, drawer, toastT;

  function paint() {
    var a = read();
    if (!pill) build();
    if (!a.length) { pill.classList.remove('is-on'); if (drawer) drawer.classList.remove('is-on'); return; }
    pill.classList.add('is-on');
    pill.querySelector('.cm-ql-n').textContent = a.length;
    var w = pill.querySelector('.cm-ql-word');
    if (w) w.textContent = a.length === 1 ? 'line' : 'lines';
    pill.querySelector('.cm-ql-sub').textContent = total(a) + ' pcs';
    if (drawer && drawer.classList.contains('is-on')) list(a);
  }

  function build() {
    pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'cm-ql';
    pill.innerHTML = '<span class="cm-ql-ico">▤</span><span class="cm-ql-txt"><b>Quote list</b>' +
      '<i><span class="cm-ql-n">0</span> <span class="cm-ql-word">lines</span> · <span class="cm-ql-sub">0 pcs</span></i></span><span class="cm-ql-go">→</span>';
    pill.addEventListener('click', function () { openDrawer(); });
    document.body.appendChild(pill);
  }

  function openDrawer() {
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.className = 'cm-ql-drawer';
      drawer.innerHTML = '<div class="cm-ql-panel" role="dialog" aria-label="Quote list">' +
        '<div class="cm-ql-head"><b>Quote list</b><button type="button" class="cm-ql-x" aria-label="Close">×</button></div>' +
        '<div class="cm-ql-rows"></div>' +
        '<div class="cm-ql-foot"><a class="cm-btn cm-btn--red" href="/rfq/">Open the quote builder →</a>' +
        '<p>Saved on this device. Nothing is sent until you submit the form.</p></div></div>';
      drawer.addEventListener('click', function (ev) { if (ev.target === drawer) drawer.classList.remove('is-on'); });
      drawer.querySelector('.cm-ql-x').addEventListener('click', function () { drawer.classList.remove('is-on'); });
      document.body.appendChild(drawer);
      document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') drawer.classList.remove('is-on'); });
    }
    drawer.classList.add('is-on');
    list(read());
  }

  function list(a) {
    var box = drawer.querySelector('.cm-ql-rows');
    if (!a.length) { box.innerHTML = '<p class="cm-ql-empty">Nothing saved yet.</p>'; return; }
    box.innerHTML = a.map(function (r, i) {
      return '<div class="cm-ql-row"><span class="cm-ql-code">' + esc(r.code) + '</span>' +
        '<input type="number" min="1" step="1" value="' + (+r.qty || 1) + '" data-q="' + i + '" aria-label="Quantity">' +
        '<span class="cm-ql-u">pcs</span>' +
        '<button type="button" class="cm-ql-del" data-x="' + i + '" aria-label="Remove">×</button></div>';
    }).join('');
    box.querySelectorAll('[data-q]').forEach(function (el) {
      el.addEventListener('change', function () {
        var arr = read(); arr[+el.dataset.q].qty = +el.value || 1; write(arr); paint();
      });
    });
    box.querySelectorAll('[data-x]').forEach(function (el) {
      el.addEventListener('click', function () {
        var arr = read(); arr.splice(+el.dataset.x, 1); write(arr); paint(); list(arr);
      });
    });
  }

  function esc(s) { return (s || '').replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function toast(msg) {
    var t = document.querySelector('.cm-ql-toast');
    if (!t) { t = document.createElement('div'); t.className = 'cm-ql-toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('is-on'); }, 2200);
  }

  function isRfqPage() { return /\/(zh\/)?rfq\//.test(location.pathname) || /\/(zh\/)?rfq$/.test(location.pathname); }

  // intercept "Add to quote" links (…/rfq/?add=…)
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!/\?.*(add|code)=/.test(href)) return;
    if (!/\/(zh\/)?rfq\//.test(href)) return;
    if (isRfqPage()) return;
    ev.preventDefault();
    var q;
    try { q = new URL(href, location.origin); } catch (e) { return; }
    var qty = q.searchParams.get('qty') || 1;
    var adds = q.searchParams.getAll('add');
    var one = q.searchParams.get('code');
    if (one) adds.push(one);
    if (!adds.length) return;
    adds.forEach(function (c) { add(c, qty); });
    toast('Added ' + (adds.length > 1 ? adds.length + ' lines' : adds[0]) + ' — ' + read().length + ' in your quote list');
  });

  document.addEventListener('DOMContentLoaded', paint);
  paint();

  window.CMQ = { read: read, add: add, count: function () { return read().length; } };
})();
