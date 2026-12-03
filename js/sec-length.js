/* Section page: type a datum length, land on the nearest listed model page. */
(function () {
  var input = document.getElementById('sfLen');
  var out = document.getElementById('sfOut');
  var list = document.getElementById('sfList');
  var go = document.getElementById('sfGo');
  var unit = document.getElementById('sfUnit');
  if (!input || !out || !list) return;

  var lild = parseFloat(input.getAttribute('data-lild')) || 0;
  var ldla = parseFloat(input.getAttribute('data-ldla')) || 0;

  var rows = [];
  Array.prototype.forEach.call(list.querySelectorAll('li'), function (li) {
    var ld = parseInt(li.getAttribute('data-ld'), 10);
    if (!isNaN(ld)) rows.push({ ld: ld, m: li.getAttribute('data-m'), u: li.getAttribute('data-u') });
  });
  var section = (document.querySelector('.cm-kicker') || {}).textContent || '';
  var rfq = '/rfq/';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function run() {
    var v = parseInt(input.value, 10);
    out.innerHTML = '';
    if (isNaN(v) || v <= 0) {
      out.hidden = true;
      return;
    }
    var basis = unit ? unit.value : 'ld';
    var ld = v;
    if (basis === 'li') ld = Math.round(v + lild);
    else if (basis === 'la') ld = Math.round(v - ldla);
    var best = null, bestDiff = Infinity;
    rows.forEach(function (r) {
      var d = Math.abs(r.ld - ld);
      if (d < bestDiff) { bestDiff = d; best = r; }
    });
    out.hidden = false;
    if (!best) {
      out.appendChild(el('p', 'cm-sf-none', 'No lengths indexed for this section yet — send the number and we will quote it.'));
      return;
    }
    var exact = bestDiff === 0;
    var head = el('div', 'cm-sf-h');
    head.appendChild(el('span', 'cm-sf-label', exact ? 'Listed length' : 'Closest listed'));
    head.appendChild(el('b', 'cm-sf-code', best.m));
    if (!exact) {
      var d = best.ld - ld;
      head.appendChild(el('em', 'cm-sf-delta', (d > 0 ? '+' : '−') + Math.abs(d) + ' mm Ld'));
    }
    out.appendChild(head);

    var acts = el('div', 'cm-sf-acts');
    var a = el('a', 'cm-btn cm-btn--red', 'Open ' + best.m);
    a.href = best.u;
    acts.appendChild(a);
    var q = el('a', 'cm-btn cm-btn--line', exact ? 'Quote this length' : 'Quote ' + ld + ' mm instead');
    q.href = rfq + '?add=' + encodeURIComponent(sectionCode() + ' ' + ld) + '&qty=100';
    acts.appendChild(q);
    out.appendChild(acts);

    var note = el('p', 'cm-sf-note');
    if (exact) {
      note.textContent = 'That length is listed, so the page carries the full data sheet and the packed quantity.';
    } else if (bestDiff <= 200) {
      note.textContent = 'A size ' + bestDiff + ' mm away can usually be fitted if the drive still has take-up — check the centre distance before ordering. A belt cannot be shortened to fit a worn drive.';
    } else {
      note.textContent = 'The nearest listed length is ' + bestDiff + ' mm away, so this is a made-to-order length: ' + ld + ' mm Ld is quoted as its own item, not as a substitute.';
    }
    out.appendChild(note);
  }

  function sectionCode() {
    var crumbs = document.querySelectorAll('.cm-crumbs em');
    return crumbs.length ? crumbs[crumbs.length - 1].textContent.trim() : '';
  }

  go.addEventListener('click', run);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); run(); } });

  if (unit) unit.addEventListener('change', run);

  var qs = new URLSearchParams(location.search);
  var pre = qs.get('ld') || qs.get('li') || qs.get('la');
  if (pre) {
    if (qs.get('li')) unit.value = 'li';
    else if (qs.get('la')) unit.value = 'la';
    input.value = pre;
    run();
  }
})();
