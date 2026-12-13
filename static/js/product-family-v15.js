/* CAUMERT product family dimension table — V15
   Client-side filtering only. Every row is pre-rendered from the verified
   dimension dataset; no model or length is generated in the browser. */
(function () {
  'use strict';
  var PAGE_SIZE = 50;

  function norm(s) {
    return (s || '').toString().toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function csvCell(v) {
    v = (v == null ? '' : String(v));
    return '"' + v.replace(/"/g, '""') + '"';
  }

  function initDB(db) {
    var table = db.querySelector('[data-pf-table]');
    if (!table) return;
    var tbody = table.tBodies[0];
    var rows = Array.prototype.slice.call(tbody.rows);
    var search = db.querySelector('[data-pf-search]');
    var seriesSelect = db.querySelector('[data-pf-series]');
    var familySelect = db.querySelector('[data-pf-family-filter]');
    var reset = db.querySelector('[data-pf-reset]');
    var load = db.querySelector('[data-pf-load]');
    var count = db.querySelector('[data-pf-count]');
    var csv = db.querySelector('[data-pf-csv]');
    var empty = db.querySelector('[data-pf-empty]');
    var tableWrap = db.querySelector('[data-pf-table-wrap]');
    var foot = db.querySelector('[data-pf-foot]');
    var status = db.querySelector('[data-pf-status]');
    var current = [];
    var shown = PAGE_SIZE;

    rows.forEach(function (r) {
      r.__search = norm(r.getAttribute('data-search'));
      r.__series = norm(r.getAttribute('data-series'));
      r.__family = norm(r.getAttribute('data-family'));
    });

    function apply() {
      var q = norm(search ? search.value : '');
      var series = seriesSelect ? norm(seriesSelect.value) : '';
      var family = familySelect ? norm(familySelect.value) : '';
      current = rows.filter(function (r) {
        if (family && r.__family !== family) return false;
        if (series && r.__series !== series) return false;
        if (q && r.__search.indexOf(q) === -1) return false;
        return true;
      });
      shown = PAGE_SIZE;
      paint();
    }

    function paint() {
      rows.forEach(function (r) { r.hidden = true; });
      current.slice(0, shown).forEach(function (r) { r.hidden = false; });
      var total = current.length;
      if (count) count.textContent = total;
      if (status) {
        status.textContent = total ? ('显示 ' + Math.min(shown, total) + ' / ' + total + ' 条') : '没有匹配记录';
      }
      if (empty) empty.hidden = total > 0;
      if (tableWrap) tableWrap.hidden = total === 0;
      if (foot) foot.hidden = total === 0;
      if (load) {
        load.hidden = shown >= total;
        load.textContent = '再显示 ' + Math.min(PAGE_SIZE, Math.max(0, total - shown)) + ' 条';
      }
    }

    function resetAll() {
      if (search) search.value = '';
      if (seriesSelect) seriesSelect.value = '';
      if (familySelect) familySelect.value = '';
      apply();
    }

    if (search) {
      var timer;
      search.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(apply, 100);
      });
    }
    if (seriesSelect) seriesSelect.addEventListener('change', apply);
    if (familySelect) familySelect.addEventListener('change', apply);
    if (reset) reset.addEventListener('click', resetAll);
    if (load) load.addEventListener('click', function () { shown += PAGE_SIZE; paint(); });

    if (csv) {
      csv.addEventListener('click', function () {
        var head = ['产品族','系列','型号 / 目录标记','顶宽 bo (mm)','高度 h (mm)','Ld (mm)','Li (mm)','La (mm)','Lp (mm)','Le (mm)','外周长 O.C. (in)','节距 P','齿数 Z','带宽 W (mm)','来源','依据','台账链接'];
        var lines = [head.map(csvCell).join(',')];
        rows.forEach(function (r) {
          lines.push([
            r.getAttribute('data-family-name') || r.getAttribute('data-family'),
            r.getAttribute('data-series'),
            r.getAttribute('data-model'),
            r.getAttribute('data-top'),
            r.getAttribute('data-height'),
            r.getAttribute('data-ld'),
            r.getAttribute('data-li'),
            r.getAttribute('data-la'),
            r.getAttribute('data-lp'),
            r.getAttribute('data-le'),
            r.getAttribute('data-oc'),
            r.getAttribute('data-pitch'),
            r.getAttribute('data-teeth'),
            r.getAttribute('data-width'),
            r.getAttribute('data-source'),
            r.getAttribute('data-basis'),
            r.getAttribute('data-url')
          ].map(csvCell).join(','));
        });
        var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = (db.getAttribute('data-pf-family') || 'caumert') + '-model-dimensions.csv';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 250);
      });
    }

    // Deep link: /family/?series=SPB#model-data
    var qp = new URLSearchParams(location.search);
    var qSeries = qp.get('series');
    var qFamily = qp.get('family');
    if (qFamily && familySelect) {
      var fOpt = Array.prototype.slice.call(familySelect.options).filter(function (o) { return norm(o.value) === norm(qFamily); })[0];
      if (fOpt) familySelect.value = fOpt.value;
    }
    if (qSeries) {
      if (seriesSelect) {
        var opt = Array.prototype.slice.call(seriesSelect.options).filter(function (o) { return norm(o.value) === norm(qSeries); })[0];
        if (opt) seriesSelect.value = opt.value;
        else if (search) search.value = qSeries;
      } else if (search) {
        search.value = qSeries;
      }
    }
    apply();

    if (location.hash === '#model-data' || location.hash.indexOf('series-') === 0) {
      // let the browser land on the section first, then focus search only if
      // this URL is filtered by a specific series.
      if (qSeries && search) setTimeout(function () { try { search.focus({ preventScroll: true }); } catch (e) {} }, 120);
    }
  }

  function ready() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-pf-db]'), initDB);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
