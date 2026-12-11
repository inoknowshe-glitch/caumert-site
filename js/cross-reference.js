(function(){
  'use strict';
  var DATA = window.CM_XREF || { sections: [], systems: [], brands: [], i18n: {} };
  var I = DATA.i18n;
  var form = document.getElementById('xrefForm');
  var input = document.getElementById('xrefInput');
  var btn = document.getElementById('xrefBtn');
  var status = document.getElementById('xrefStatus');
  var result = document.getElementById('xrefResult');
  var dflt = document.getElementById('xrefDefault');
  var index = null, loading = null;

  function norm(v){
    return String(v || '').toUpperCase()
      .replace(/×/g, 'X')
      .replace(/[^0-9A-Z\u4e00-\u9fff]+/g, '');
  }
  function esc(v){
    return String(v == null ? '' : v).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function codeTokens(v){
    return String(v || '').split('/').map(function(t){ return norm(t); }).filter(Boolean);
  }
  function sectionForSystem(sys){
    var st = codeTokens(sys.code);
    for (var i = 0; i < DATA.sections.length; i++) {
      var s = DATA.sections[i];
      var ct = codeTokens(s.code);
      for (var j = 0; j < st.length; j++) {
        if (ct.indexOf(st[j]) >= 0) return s;
      }
    }
    return null;
  }
  function systemForSection(sec){
    var ct = codeTokens(sec.code);
    for (var i = 0; i < DATA.systems.length; i++) {
      var st = codeTokens(DATA.systems[i].code);
      for (var j = 0; j < st.length; j++) {
        if (ct.indexOf(st[j]) >= 0) return DATA.systems[i];
      }
    }
    return null;
  }
  function specMatches(q){
    if (!index) return [];
    var out = [];
    index.forEach(function(x){
      if (!x || x.k !== 'spec') return;
      var c = norm(x.c), t = norm(x.t), hay = norm(x.q);
      var score = 0;
      if (c === q) score += 100;
      else if (c && c.length >= 2 && q.indexOf(c) >= 0) score += 65;
      if (t === q) score += 70;
      else if (t && t.indexOf(q) >= 0) score += 40;
      if (hay.indexOf(q) >= 0) score += 30;
      if (score) out.push({ score: score, x: x });
    });
    out.sort(function(a, b){ return b.score - a.score; });
    return out.slice(0, 3);
  }
  function dimMatches(raw){
    var clean = String(raw || '').toLowerCase().replace(/mm/g, '').replace(/[x×]/g, ' ');
    if (/[a-z]/.test(clean)) return [];
    var nums = (clean.match(/\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length < 2) return [];
    var out = [];
    DATA.sections.forEach(function(s){
      var top = parseFloat(s.top), h = parseFloat(s.h);
      if (!isFinite(top) || !isFinite(h)) return;
      var d1 = Math.abs(top - nums[0]) < 0.2 && Math.abs(h - nums[1]) < 0.2;
      var d2 = Math.abs(top - nums[1]) < 0.2 && Math.abs(h - nums[0]) < 0.2;
      if (d1 || d2) out.push({ score: 95, sec: s });
    });
    return out;
  }
  function sectionMatches(q){
    var out = [];
    DATA.sections.forEach(function(s){
      var hay = [s.code, s.name, s.design, s.top, s.h, s.angle, s.range].join(' ');
      var score = 0;
      if (norm(s.code) === q) score += 100;
      else if (norm(s.code).indexOf(q) >= 0) score += 70;
      if (norm(s.design).indexOf(q) >= 0) score += 75;
      if (norm(hay).indexOf(q) >= 0) score += 35;
      if (score) out.push({ score: score, sec: s });
    });
    out.sort(function(a, b){ return b.score - a.score; });
    return out;
  }
  function brandMatches(q){
    var out = [];
    DATA.brands.forEach(function(b){
      var hay = [b.b, b.s, b.ce, b.o, b.ue].join(' ');
      var score = 0;
      if (norm(b.s) === q) score += 95;
      if (norm(b.b) === q) score += 80;
      if (norm(b.b + ' ' + b.s).indexOf(q) >= 0) score += 65;
      if (norm(hay).indexOf(q) >= 0) score += 40;
      if (score) out.push({ score: score, b: b });
    });
    out.sort(function(a, b){ return b.score - a.score; });
    return out;
  }
  function exactSectionCode(q){
    for (var i = 0; i < DATA.sections.length; i++) {
      var s = DATA.sections[i];
      if (norm(s.code) === q) return true;
      var ds = String(s.design || '').split('/');
      for (var j = 0; j < ds.length; j++) if (norm(ds[j]) === q) return true;
    }
    return false;
  }
  function oeMatches(q){
    if (exactSectionCode(q)) return [];
    if (!index) return [];
    var out = [];
    index.forEach(function(x){
      if (!x || (x.k !== 'row' && x.k !== 'model')) return;
      var score = 0, dim = false;
      if (x.k === 'model') {
        if (x.c && norm(x.c) === q) score += 115;
        else if (x.c && norm(x.c).indexOf(q) >= 0) score += 80;
        else if (x.t && norm(x.t).indexOf(q) >= 0) score += 55;
      } else {
        if (x.o && norm(x.o) === q) score += 120;
        else if (x.o && norm(x.o).indexOf(q) >= 0) score += 85;
        if (x.t && norm(x.t) === q) score += 60;
        else if (x.t && norm(x.t).indexOf(q) >= 0) score += 35;
        if (x.s) {
          var sn = norm(x.s);
          if (sn.indexOf(q) === 0) { score += 80; dim = true; }
          else if (sn.indexOf(q) >= 0) score += 25;
        }
      }
      if (score) out.push({ score: score, x: x, dim: dim });
    });
    out.sort(function(a, b){ return b.score - a.score; });
    return out.slice(0, 8);
  }
  function loadIndex(){
    if (index) return Promise.resolve(index);
    if (loading) return loading;
    loading = fetch('/data/part-index.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function(r){ if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(j){ index = (j && j.r) || []; return index; });
    return loading;
  }
  function countLabel(n){ return n + ' ' + (n === 1 ? I.countOne : I.count); }
  function setStatus(text, state){
    status.textContent = text || '';
    status.className = 'cm-xr-status' + (state ? ' is-' + state : '');
  }
  function copyText(text){
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function(resolve, reject){
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.focus(); ta.select();
      try { document.execCommand('copy'); resolve(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  function actions(href, label, copy){
    return '<div class="cm-xr-hit-act">'
      + (href ? '<a class="cm-xr-open" href="' + esc(href) + '">' + label + ' <span aria-hidden="true">→</span></a>' : '')
      + '<button type="button" class="cm-xr-copy" data-copy="' + esc(copy) + '">' + esc(I.copy) + '</button>'
      + '</div>';
  }
  function specCard(x){
    var source = x.u || '';
    var text = [x.t || '', x.top || '', x.h || '', x.lr || '', x.fam || '', source].join(' | ');
    return '<article class="cm-xr-hit cm-xr-hit--spec">'
      + '<div class="cm-xr-hit-top"><span class="cm-xr-kind">' + esc(I.profileKind) + '</span><span class="cm-xr-badge is-oe">' + esc(x.c || '') + '</span></div>'
      + '<b>' + esc(x.t || '—') + '</b>'
      + '<p class="cm-xr-hit-meta"><span>' + esc(x.top || '') + '</span><span>' + esc(x.h || '') + '</span><span>' + esc(x.lr || '') + '</span></p>'
      + '<p class="cm-xr-source-line">' + esc(I.profileSource) + '</p>'
      + actions(source, I.open, text)
      + '</article>';
  }
  function sectionCard(sec, score){    var sys = systemForSection(sec);
    var code = sys ? sys.code : sec.code;
    var jis = sys ? sys.jis : '—';
    var rma = sys ? sys.rma : '—';
    var text = [sec.code, 'GB ' + code, 'JIS ' + jis, 'RMA/DIN ' + rma, sec.top + ' × ' + sec.h, sec.angle, sec.range].join(' | ');
    return '<article class="cm-xr-hit cm-xr-hit--sec">'
      + '<div class="cm-xr-hit-top"><span class="cm-xr-kind">' + esc(I.sectionKind) + '</span><span class="cm-xr-badge">' + esc(I.notEq) + '</span></div>'
      + '<b>' + esc(sec.code) + ' · ' + esc(sec.name) + '</b>'
      + '<dl class="cm-xr-eq">'
      + '<div><dt>GB</dt><dd>' + esc(code) + '</dd></div>'
      + '<div><dt>JIS</dt><dd>' + esc(jis) + '</dd></div>'
      + '<div><dt>RMA / DIN</dt><dd>' + esc(rma) + '</dd></div>'
      + '</dl>'
      + '<p class="cm-xr-hit-meta">' + esc(sec.top) + ' × ' + esc(sec.h) + ' · ' + esc(sec.angle) + ' · ' + esc(sec.range) + '</p>'
      + actions(sec.u, I.open, text)
      + '</article>';
  }
  function brandCard(b){
    var text = [b.b, b.s, b.ce, b.o, b.ue].join(' | ');
    return '<article class="cm-xr-hit cm-xr-hit--brand">'
      + '<div class="cm-xr-hit-top"><span class="cm-xr-kind">' + esc(I.brandKind) + '</span><span class="cm-xr-badge is-warn">' + esc(I.brandNote) + '</span></div>'
      + '<b>' + esc(b.b) + ' ' + esc(b.s) + '</b>'
      + '<p class="cm-xr-hit-meta"><span>' + esc(b.ce) + '</span><span>' + esc(b.o) + '</span><span>' + esc(b.ue) + '</span></p>'
      + actions(b.u, I.open, text)
      + '</article>';
  }
  function oeCard(x, exact, dim){
    var source = x.p || x.u || '';
    var isModel = x.k === 'model';
    var isDim = !isModel && dim;
    var kind = isModel ? I.modelKind : (isDim ? I.dimKind : (exact ? I.exact : I.partial));
    var sourceText = isModel ? I.modelSource : (isDim ? I.dimSource : I.sourceNote);
    var text = isModel ? [x.t, x.s, x.fam, source].join(' | ') : ['OE ' + (x.o || '—'), x.t || '', x.s || '', x.y || '', source].join(' | ');
    return '<article class="cm-xr-hit cm-xr-hit--oe">'
      + '<div class="cm-xr-hit-top"><span class="cm-xr-kind">' + esc(kind) + '</span><span class="cm-xr-badge is-oe">' + esc(isModel ? (x.c || '') : (x.o || '')) + '</span></div>'
      + '<b>' + esc(x.t || '—') + '</b>'
      + '<p class="cm-xr-hit-meta"><span>' + esc(isModel ? (x.s || '') : (x.o || '')) + '</span>'
      + (isModel ? '<span>' + esc(x.fam || '') + '</span>' : '<span>' + esc(x.s || '') + '</span><span>' + esc(x.y || '') + '</span>') + '</p>'
      + '<p class="cm-xr-source-line">' + esc(sourceText) + '</p>'
      + actions(source, I.open, text)
      + '</article>';
  }
  function emptyCard(){
    return '<div class="cm-xr-empty">'
      + '<span class="cm-xr-empty-k">' + esc(I.noneTitle) + '</span>'
      + '<p>' + esc(I.noneBody) + '</p>'
      + '<div class="cm-xr-empty-act">'
      + '<a class="cm-btn cm-btn--red" href="/contact/">' + esc(I.photo) + '</a>'
      + '<a class="cm-btn cm-btn--line" href="/rfq/">' + esc(I.rfq) + '</a>'
      + '</div></div>';
  }
  function errorCard(){
    return '<div class="cm-xr-empty is-err">'
      + '<span class="cm-xr-empty-k">' + esc(I.errorTitle) + '</span>'
      + '<p>' + esc(I.errorBody) + '</p>'
      + '<div class="cm-xr-empty-act"><a class="cm-btn cm-btn--red" href="/contact/">' + esc(I.photo) + '</a></div>'
      + '</div>';
  }
  function render(q){
    if (q.length < 2) {
      result.innerHTML = ''; result.appendChild(dflt); dflt.hidden = false;
      setStatus(I.short, 'warn');
      btn.disabled = false; btn.classList.remove('is-loading');
      return;
    }
    setStatus(I.loading, 'loading');
    loadIndex().then(function(){
      var secs = sectionMatches(q);
      var brands = brandMatches(q);
      var oes = oeMatches(q);
      var specs = specMatches(q);
      var dims = dimMatches(input.value);
      if (dims.length) {
        dims.forEach(function(d){
          var exists = secs.some(function(s){ return norm(s.sec.code) === norm(d.sec.code); });
          if (!exists) secs.push(d);
        });
        secs.sort(function(a, b){ return b.score - a.score; });
      }
      var html = '', count = 0;
      if (oes.length) {
        html += '<div class="cm-xr-result-h"><b>' + I.lookups + '</b><span>' + countLabel(oes.length) + '</span></div>';
        oes.forEach(function(o){
          html += oeCard(o.x, o.score >= 120, o.dim);
          count++;
        });
      }
      if (specs.length) {
        html += '<div class="cm-xr-result-h"><b>' + I.profileKind + '</b><span>' + countLabel(specs.length) + '</span></div>';
        specs.forEach(function(s){ html += specCard(s.x); count++; });
      }
      if (secs.length) {
        html += '<div class="cm-xr-result-h"><b>' + I.sectionKind + '</b><span>' + countLabel(secs.length) + '</span></div>';
        secs.slice(0, 5).forEach(function(s){ html += sectionCard(s.sec, s.score); count++; });
      }
      if (brands.length) {
        html += '<div class="cm-xr-result-h"><b>' + I.brandKind + '</b><span>' + countLabel(brands.length) + '</span></div>';
        brands.slice(0, 5).forEach(function(b){ html += brandCard(b.b); count++; });
      }
      if (!count) html = emptyCard();
      result.innerHTML = html;
      dflt.hidden = true;
      setStatus(count ? (countLabel(count) + ' · ' + input.value.trim()) : I.noneTitle, count ? 'ok' : 'warn');
      btn.disabled = false; btn.classList.remove('is-loading');
    }).catch(function(){
      result.innerHTML = errorCard(); dflt.hidden = true;
      setStatus(I.errorTitle, 'error');
      btn.disabled = false; btn.classList.remove('is-loading');
    });
  }
  function submit(raw){
    var q = norm(raw);
    if (!q) { setStatus('', ''); result.innerHTML = ''; result.appendChild(dflt); dflt.hidden = false; return; }
    btn.disabled = true; btn.classList.add('is-loading');
    render(q);
  }
  form.addEventListener('submit', function(ev){ ev.preventDefault(); submit(input.value); });
  input.addEventListener('input', function(){
    if (!input.value.trim()) {
      result.innerHTML = ''; result.appendChild(dflt); dflt.hidden = false; setStatus('', '');
    }
  });
  document.querySelectorAll('.cm-xr-chips [data-q]').forEach(function(b){
    b.addEventListener('click', function(){
      input.value = b.getAttribute('data-q');
      submit(input.value);
      input.focus();
    });
  });
  result.addEventListener('click', function(ev){
    var b = ev.target.closest ? ev.target.closest('.cm-xr-copy') : null;
    if (!b) return;
    var text = b.getAttribute('data-copy') || '';
    copyText(text).then(function(){
      b.textContent = I.copied; b.classList.add('is-done');
      setTimeout(function(){ b.textContent = I.copy; b.classList.remove('is-done'); }, 1800);
    }).catch(function(){ setStatus('Copy failed — select the text manually.', 'error'); });
  });
  var pre = new URLSearchParams(location.search).get('q');
  if (pre) { input.value = pre; submit(pre); }
})();
