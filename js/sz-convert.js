(function () {
  var wrap = document.getElementById('szConvWrap');
  if (!wrap) return;
  var form = document.getElementById('szConvForm');
  var unit = document.getElementById('szUnit');
  var len = document.getElementById('szLen');
  var out = document.getElementById('szOut');
  var list = document.getElementById('szList');
  if (!form || !unit || !len || !out || !list) return;

  var liLd = parseFloat(wrap.getAttribute('data-lild')) || 0;
  var ldLa = parseFloat(wrap.getAttribute('data-ldla')) || 0;
  var code = wrap.getAttribute('data-code') || '';
  var rows = [].slice.call(list.querySelectorAll('li')).map(function (li) {
    return { ld: +li.getAttribute('data-ld'), m: li.getAttribute('data-m'), u: li.getAttribute('data-u') };
  });
  rows.sort(function (a, b) { return a.ld - b.ld; });

  function nearest(ld) {
    var best = null;
    rows.forEach(function (r) {
      if (!best || Math.abs(r.ld - ld) < Math.abs(best.ld - ld)) best = r;
    });
    return best;
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var v = parseFloat(len.value);
    if (!v || v < 1) { len.focus(); return; }
    var ld = unit.value === 'li' ? v + liLd : v - ldLa;
    ld = Math.round(ld * 10) / 10;
    var ldTxt = (Math.round(ld) === ld ? String(ld) : ld.toFixed(1));
    var n = nearest(ld);
    var diff = n ? Math.round((ld - n.ld) * 10) / 10 : 0;
    var html = '<div class="cm-sz-conv-res"><span>' + unit.value.toUpperCase() + ' ' + v + ' mm</span>'
      + '<b>Ld ' + ldTxt + ' mm</b>';
    if (n) {
      var exact = Math.abs(diff) < 0.6;
      html += '<div class="cm-sz-conv-near">'
        + (exact ? '<em>Exact match — this is a listed model</em>' : '<em>Nearest listed model · ' + (diff > 0 ? '+' : '') + diff + ' mm Ld</em>')
        + '<a href="' + n.u + '">' + n.m + ' →</a></div>';
    }
    html += '<div class="cm-sz-conv-tail">'
      + '<span>' + code + ' is made to any datum length in this range — a length that is not listed is quoted as new, never as a substitute.</span>'
      + '<a href="/rfq/">Send this length for a quote →</a></div></div>';
    out.innerHTML = html;
    out.hidden = false;
  });

  len.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); form.dispatchEvent(new Event('submit')); }
  });

  // shareable / deep-linkable: ?li=2300 or ?la=2381
  var qs = new URLSearchParams(location.search);
  var pre = qs.get('li') || qs.get('la');
  if (pre) {
    unit.value = qs.get('la') ? 'la' : 'li';
    len.value = pre;
    form.dispatchEvent(new Event('submit'));
  }
})();
