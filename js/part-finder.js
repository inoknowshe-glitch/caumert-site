(function(){
  var INPUT = document.getElementById('pfInput');
  var RES = document.getElementById('pfResults');
  var SPEC = document.getElementById('pfSpec');
  var EMPTY = document.getElementById('pfEmpty');
  var COUNT = document.getElementById('pfCount');
  var INDEX = null, HAY = [];

  function norm(s){
    return String(s||'').toUpperCase()
      .replace(/×/g,'X')
      .replace(/[^0-9A-Z\u4e00-\u9fff]+/g,'');
  }

  function clip(s, n){
    s = String(s||'').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/[*`]/g,'').replace(/\s+/g,' ').trim();
    for (var g=0; g<3; g++){
      s = s.replace(/\s*[|/·]\s*[|/·—–-]*\s*$/,'').replace(/[\s|/·,;:—–-]+$/,'');
      s = s.replace(/\s*\|\s*[A-Z0-9]{1,3}\s*$/,'');
    }
    if (s.length <= n) return s;
    var cut = s.slice(0, n), sp = cut.lastIndexOf(' ');
    if (sp > n*0.6) cut = cut.slice(0, sp);
    return cut.replace(/[,;:.\-]+$/,'') + '…';
  }
  function hl(s, q){
    var t = String(s||'');
    if (!q) return t;
    var i = t.toUpperCase().indexOf(q);
    if (i < 0) return t;
    return t.slice(0,i) + '<mark>' + t.slice(i, i+q.length) + '</mark>' + t.slice(i+q.length);
  }  function parseCode(raw){
    var q = norm(raw);
    var m;
    if ((m = q.match(/^(\d{1,2})(PJ|PK|PL|PM|PH)(\d{3,5})$/))) {
      return {kind:'polyv', ribs:m[1], section:m[2], length:m[3],
              title:m[1]+m[2]+m[3], note:'Poly-V · '+m[1]+' ribs · '+m[2]+' section · '+m[3]+' mm pitch length'};
    }
    if ((m = q.match(/^(SPZ|SPA|SPB|SPC|3V|5V|8V|3L|4L|5L)(\d{3,5})$/))) {
      return {kind:'v', section:m[1], length:m[2], title:m[1]+m[2],
              note:'V-belt · '+m[1]+' section · '+m[2]+' mm'};
    }
    if ((m = q.match(/^(HTD|STD|GT|AT|T)?(3M|5M|8M|14M)[-\s]?(\d{1,3})$/))) {
      return {kind:'timing', pitch:m[2], width:m[3], title:(m[1]||'')+m[2]+'-'+m[3],
              note:'Synchronous · '+(m[1]||'HTD')+' '+m[2]+' pitch · '+m[3]+' mm width'};
    }
    if ((m = q.match(/^([ABCDE])(\d{1,4})$/))) {
      if (m[2].length >= 3) {
        return {kind:'v', section:m[1], length:m[2], title:m[1]+m[2],
                note:'V-belt · '+m[1]+' section · '+m[2]+' mm (metric length basis)'};
      }
      return {kind:'classic', section:m[1], inches:m[2], title:m[1]+m[2],
              note:'Classical V-belt · '+m[1]+' section · '+m[2]+' in (outside length basis)'};
    }
    if ((m = q.match(/^(HAA|HDD|HA|HB|HC|HD|SB|SC)(\d{2,3})$/))) {
      return {kind:'agri', section:m[1], inches:m[2], title:m[1]+' '+m[2],
              note:'Agricultural V-belt · '+m[1]+' section · '+m[2]+' in outside length'};
    }
    if ((m = q.match(/^(\d{3,4})(1[5-9]|2\d|30)(2[68]|3[0-2])$/))) {
      var ld = +m[1], wid = +m[2], ang = +m[3];
      if (ld >= 400 && ld <= 1200) {
        return {kind:'cvt', length:m[1], width:m[2], angle:m[3], title:m[1]+' × '+m[2]+' × '+m[3],
                note:'CVT / scooter belt · Ld '+m[1]+' mm · width '+m[2]+' mm · '+m[3]+'°'};
      }
    }
    return null;
  }

  function specHref(p){
    if (p.kind === 'agri') return PF_I18N.agri;
    if (p.kind === 'cvt') return PF_I18N.cvt;
    return findSection(p.section || p.pitch);
  }
  function specLabel(p){
    if (p.kind === 'agri') return PF_I18N.agriLabel;
    if (p.kind === 'cvt') return PF_I18N.cvtLabel;
    return PF_I18N.section;
  }

  function specCard(p, href, label, model){
    var rows = [];
    if (p.kind === 'polyv') rows = [['Section', p.section],['Ribs', p.ribs],['Pitch length', p.length + ' mm']];
    if (p.kind === 'v') {
      rows = [['Section', p.section],['Datum length Ld', p.length + ' mm']];
      if (model && model.s) {
        var li = /Li\s([0-9.]+)/.exec(model.s), la = /La\s([0-9.]+)/.exec(model.s);
        if (li) rows.push(['Inside length Li', li[1] + ' mm']);
        if (la) rows.push(['Outside length La', la[1] + ' mm']);
      }
      var sec = null, i0;
      for (i0 = 0; i0 < INDEX.length; i0++){
        if (INDEX[i0].k === 'spec' && INDEX[i0].c && norm(INDEX[i0].c) === norm(p.section)) { sec = INDEX[i0]; break; }
      }
      if (sec && sec.top && sec.h) rows.push(['Top / height', sec.top + ' / ' + sec.h]);
    }
    if (p.kind === 'timing') rows = [['Pitch', p.pitch],['Width', p.width + ' mm']];
    if (p.kind === 'classic') rows = [['Section', p.section],['Length (inches, outside)', p.inches]];
    if (p.kind === 'agri') rows = [['Section', p.section],['Length (inches, outside)', p.inches]];
    if (p.kind === 'cvt') rows = [['Length (Ld)', p.length + ' mm'],['Width', p.width + ' mm'],['Angle', p.angle + '°']];
    var h = '<div class="cm-spec-card"><div class="cm-spec-h"><span>'+p.note+'</span><b>'+p.title+'</b></div><dl>';
    rows.forEach(function(r){ h += '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>'; });
    h += '</dl>' + (href ? '<a class="cm-spec-link" href="'+href+'">'+(label || PF_I18N.section)+' →</a>' : '');
    h += '<a class="cm-spec-add" href="'+ PF_I18N.rfq +'?add='+encodeURIComponent(p.title)+'&qty=50">＋ '+ PF_I18N.add +'</a>';
    h += '</div>';
    return h;
  }

  var P_ISZH = document.documentElement.lang === 'zh' || document.documentElement.lang === 'zh-cn';

  function findSection(section){
    if (!INDEX || !section) return '';
    for (var i=0;i<INDEX.length;i++){
      var x = INDEX[i];
      if (x.k === 'spec' && x.c && norm(x.c) === norm(section) && x.u) {
        if (/\/poly-v\//.test(x.u) || /\/timing\//.test(x.u) || /\/sections\//.test(x.u)) return x.u;
      }
    }
    return '';
  }

  // model row is only relevant to a recognised code when its length is close
  function nearLen(x, p){
    if (!p || p.kind !== 'v' || !x.c) return true;
    var m = /(\d{3,5})/.exec(String(x.c).replace(norm(p.section), ''));
    if (!m) return true;
    var diff = Math.abs(+m[1] - +p.length);
    return diff <= Math.max(150, +p.length * 0.2);
  }

  function findModel(title){    if (!INDEX || !title) return null;
    var t = norm(title);
    for (var i=0;i<INDEX.length;i++){
      var x = INDEX[i];
      if (x.k === 'model' && x.c && norm(x.c) === t) return x;
    }
    return null;
  }

  function load(){
    return Promise.all([
      fetch('/data/part-index.json?v=' + Date.now()).then(function(r){ return r.json(); }),
      fetch('/data/content-index.json?v=' + Date.now()).then(function(r){ return r.json(); }).catch(function(){ return { r: [] }; })
    ]).then(function(res){
      INDEX = res[0].r.concat(res[1].r || []);
      HAY = INDEX.map(function(x){ return norm([x.c,x.t,x.o,x.q,x.b,x.s,x.y].join(' ')); });
    });
  }

  function search(raw){
    var q = norm(raw);
    if (!q) { SPEC.hidden = true; RES.innerHTML=''; EMPTY.hidden=false; COUNT.textContent=''; return; }
    var p = parseCode(raw);
    var specOn = false;
    var specModel = (p && p.kind === 'v') ? findModel(p.title) : null;
    if (p) { SPEC.innerHTML = specCard(p, specModel ? specModel.u : specHref(p), specModel ? PF_I18N.sizePage : specLabel(p), specModel); SPEC.hidden = false; specOn = true; } else { SPEC.hidden = true; }

    // always show the nearest stocked lengths in the same section, whether or not this one is listed
    if (p && p.kind === 'v') {
      var near = [];
      var want = +p.length;
      for (var j=0;j<INDEX.length;j++){
        var y = INDEX[j];
        if (y.k === 'model' && y.c && y.c.indexOf(norm(p.section)) === 0) {
          var m = /(\d{3,5})/.exec(y.c.replace(norm(p.section), ''));
          if (m) near.push([Math.abs(+m[1] - want), y]);
        }
      }
      near.sort(function(a,b){ return a[0]-b[0]; });
      if (specModel) near = near.filter(function(n){ return norm(n[1].c) !== norm(p.title); });
      if (near.length) {
        var nh = '<div class="cm-near"><span class="cm-near-h">'+PF_I18N.nearSizes+'</span><div class="cm-near-list">';
        near.slice(0, 4).forEach(function(n){ nh += '<a class="cm-near-a" href="'+n[1].u+'">'+n[1].t.replace(' V-belt','')+'</a>'; });
        nh += '</div></div>';
        SPEC.innerHTML = SPEC.innerHTML.replace(/<div class="cm-spec-card">/, '<div class="cm-spec-card">' + nh);
      }
    }

    var hits = [];
    var CONTENT_KINDS = {note:1, app:1, machine:1, product:1, news:1};
    for (var i=0;i<INDEX.length;i++){
      var x = INDEX[i];
      var score = 0;
      if (CONTENT_KINDS[x.k]) {
        // guide / application / machine / news pages: matched on title and front-matter summary
        var nt0 = norm(x.t), ns0 = norm(x.s);
        if (nt0 === q) score += 68;
        else if (nt0.indexOf(q) >= 0) score += 46;
        if (ns0 && ns0.indexOf(q) >= 0) score += 20;
        if (!score && HAY[i].indexOf(q) >= 0) score += 16;
        if (score) score += 3;
        if (score) hits.push([score, x]);
        continue;
      }
      if (x.o && norm(x.o) === q) score += 100;
      if (x.c && norm(x.c) === q) score += 90;
      if (x.k === 'model' && x.c && norm(x.c) === q) score += 8;
      if (x.t && norm(x.t).indexOf(q) >= 0) {
        score += 40;
        // numeric false positive: "A1000" must not rank "A10000" above an exact size
        var nt = norm(x.t), at = nt.indexOf(q);
        if (at >= 0 && /\d/.test(nt.charAt(at + q.length))) score -= 30;
      }
      if (!score && HAY[i].indexOf(q) >= 0) score += 12;
      if (score && (!specOn || score >= 30 || (x.k === 'model' && nearLen(x, p)))) hits.push([score, x]);
    }
    hits.sort(function(a,b){ return b[0]-a[0] || (a[1].k==='spec'?-1:1); });
    // a product-family page that repeats a size page already in the results adds nothing
    var modelKeys = {};
    hits.forEach(function(h){ if (h[1].k === 'model' && h[1].c) modelKeys[norm(h[1].c)] = 1; });
    hits = hits.filter(function(h){
      var x = h[1];
      if (x.k !== 'product' || !x.t) return true;
      var nt = norm(x.t);
      for (var k in modelKeys) { if (nt.indexOf(k) === 0) return false; }
      return true;
    });
    // part pages first, notes/applications second, news and catalogue copy last
    var KR = { oe: 0, model: 0, spec: 0, note: 1, app: 1, machine: 1, product: 2, news: 3 };
    hits.sort(function(a, b){
      var ka = KR[a[1].k] === undefined ? 4 : KR[a[1].k];
      var kb = KR[b[1].k] === undefined ? 4 : KR[b[1].k];
      if (ka !== kb) return ka - kb;
      return b[0] - a[0];
    });
    PF_STATE.raw = raw;
    PF_STATE.hits = hits;
    PF_STATE.specOn = specOn;
    PF_STATE.limit = 40;
    PF_STATE.type = 'all';
    renderResults();
  }

  function groupOf(x){
    if (x.k === 'spec' || x.k === 'model' || x.k === 'note' || x.k === 'app' || x.k === 'machine' || x.k === 'product' || x.k === 'news') return x.k;
    return x.p ? 'oe' : 'cat';
  }

  function renderResults(){
    var raw = PF_STATE.raw || '', hits = PF_STATE.hits || [], specOn = PF_STATE.specOn;
    var KIND_LABEL = {
      spec: PF_I18N.kSpec, model: PF_I18N.kModel, note: PF_I18N.kNote,
      app: PF_I18N.kApp, machine: PF_I18N.kMachine, product: PF_I18N.kProduct,
      news: PF_I18N.kNews, oe: PF_I18N.kOe, cat: PF_I18N.kCat
    };
    var visible = hits;
    if (PF_STATE.type !== 'all') {
      visible = hits.filter(function(h){ return groupOf(h[1]) === PF_STATE.type; });
    }
    var top = visible.slice(0, PF_STATE.limit);
    var noRows = top.length === 0;

    EMPTY.hidden = top.length > 0 || specOn;
    if (hits.length) {
      var shown = (PF_STATE.type === 'all' ? hits.length : visible.length + ' / ' + hits.length);
      COUNT.textContent = P_ISZH ? '共 ' + shown : shown + ' results';
    } else COUNT.textContent = '';

    var html = '';
    if (noRows && specOn) {
      html += '<div class="cm-res-none">'+ PF_I18N.noneSpec + ' <a href="'+PF_I18N.resultLink+'">'+PF_I18N.contact+'</a>'
        + '<a class="cm-res-rfq-btn" href="'+PF_I18N.rfq+'">'+PF_I18N.emptyCta+' →</a></div>';
    }
    var SUG = document.getElementById('pfSuggest');
    var HEAD = document.getElementById('pfEmptyHead');
    if (SUG) SUG.innerHTML = '';
    if (HEAD) HEAD.textContent = PF_I18N.emptyHead;
    if (noRows && !specOn && SUG) {
      var secHint = '';
      for (var j2=0;j2<INDEX.length;j2++){
        var z = INDEX[j2];
        if (z.k === 'spec' && z.c && norm(raw).indexOf(norm(z.c)) === 0) { secHint = '<a class="cm-none-a" href="'+z.u+'">'+z.c+' — '+PF_I18N.kSpec+'</a>'; break; }
      }
      HEAD.textContent = PF_I18N.noneHead;
      SUG.innerHTML = '<a class="cm-empty-rfq" href="'+PF_I18N.rfq+'">'+PF_I18N.emptyCta+' <span>→</span></a>'
        + '<a class="cm-none-a is-photo" href="'+PF_I18N.resultLink+'">'+PF_I18N.photo+' <span>→</span></a>'
        + secHint
        + '<a class="cm-none-a" href="'+PF_I18N.sectionsLink+'">'+PF_I18N.sectionsLabel+'</a>'
        + '<a class="cm-none-a" href="'+PF_I18N.partsLink+'">'+PF_I18N.partsLabel+'</a>';
    }

    if (hits.length) {
      // type filter: what the search actually returned, one chip per kind present
      var counts = {}, order = [];
      hits.forEach(function(h){
        var k = groupOf(h[1]);
        if (!counts[k]) { counts[k] = 0; order.push(k); }
        counts[k]++;
      });
      var orderRank = { oe:0, model:1, spec:2, note:3, app:4, machine:5, product:6, news:7, cat:8 };
      order.sort(function(a,b){ return (orderRank[a]||9) - (orderRank[b]||9); });
      var plural = function(k, n){
        if (k === 'oe') return n + (n > 1 ? ' OE pages' : ' OE page');
        if (k === 'model') return n + (n > 1 ? ' size pages' : ' size page');
        var base = KIND_LABEL[k] || PF_I18N.kCat;
        return n + ' ' + base.toLowerCase() + (n > 1 ? 's' : '');
      };
      var chips = '<button type="button" class="cm-ftab' + (PF_STATE.type === 'all' ? ' is-on' : '') + '" data-ftype="all">All <b>' + hits.length + '</b></button>';
      order.forEach(function(k){
        chips += '<button type="button" class="cm-ftab' + (PF_STATE.type === k ? ' is-on' : '') + '" data-ftype="' + k + '">'
          + (KIND_LABEL[k] || k) + ' <b>' + counts[k] + '</b></button>';
      });
      var total = visible.length + (visible.length > 1 ? ' matches' : ' match');
      html += '<div class="cm-res-h"><b>' + total + '</b>'
           + ' <em class="cm-res-kinds">' + order.map(function(k){ return plural(k, counts[k]); }).join(' · ') + '</em>'
           + ' <a class="cm-res-rfq" href="'+PF_I18N.rfq+'">'+PF_I18N.rfqLine+'</a></div>'
           + '<div class="cm-res-ftabs">' + chips + '</div><div class="cm-res-list">';
    }

    top.forEach(function(h){
      var x = h[1];
      html += '<div class="cm-res-cell">';
      if (x.k === 'note' || x.k === 'app' || x.k === 'machine' || x.k === 'product' || x.k === 'news') {
        html += '<a class="cm-res cm-res--doc" href="'+x.u+'">'
          + '<span class="cm-res-kind" data-k="'+x.k+'">'+ KIND_LABEL[x.k] +'</span>'
          + '<span class="cm-res-main"><b>'+ hl(x.t, norm(raw)) +'</b>'
          + '<i>'+ clip(x.s, 130) +'</i>'
          + '</span><span class="cm-res-go">→</span></a>';
      } else if (x.k === 'spec') {
        html += '<a class="cm-res" href="'+x.u+'">'
          + '<span class="cm-res-kind">'+PF_I18N.kSpec+'</span>'
          + '<span class="cm-res-main"><b>'+[x.c, x.t].filter(Boolean).join(' · ')+'</b>'
          + '<i>'+[x.fam, x.top, x.lr].filter(Boolean).join(' · ')+'</i>'
          + '</span><span class="cm-res-go">→</span></a>';
      } else if (x.k === 'model') {
        html += '<a class="cm-res" href="'+x.u+'">'
          + '<span class="cm-res-kind">'+PF_I18N.kModel+'</span>'
          + '<span class="cm-res-main"><b>'+ hl(x.t, norm(raw)) +'</b>'
          + '<i>'+[x.s, x.fam].filter(Boolean).join(' · ')+'</i>'
          + '</span><span class="cm-res-go">→</span></a>';
      } else {
        html += '<a class="cm-res cm-res--row" href="'+(x.p || x.u)+'">'
          + '<span class="cm-res-kind" data-k="'+(x.p ? 'oe' : 'cat')+'">'+(x.p ? PF_I18N.kOe : PF_I18N.kCat)+'</span>'
          + '<span class="cm-res-main"><b>'+ hl(x.t, norm(raw)) +'</b>'
          + '<i>'+ clip([x.y, x.o, x.s].filter(Boolean).join(' · '), 140) +'</i>'
          + '<u>'+x.b+'</u>'
          + (x.p ? '<em class="cm-res-cat">'+PF_I18N.rowLink+'</em>' : '')
          + '</span><span class="cm-res-go">→</span></a>';
      }
      html += '</div>';
    });
    if (top.length) html += '</div>';
    if (visible.length > top.length) {
      html += '<div class="cm-res-more"><button type="button" id="pfMore">'
        + PF_I18N.more.replace('{n}', Math.min(20, visible.length - top.length))
        + ' <span>↓</span></button>'
        + '<em>' + top.length + ' / ' + visible.length + '</em></div>';
    }
    RES.innerHTML = html;
  }

  var PF_STATE = { raw: '', hits: [], limit: 40, type: 'all', specOn: false };


  RES.addEventListener('click', function(ev){
    var b = ev.target.closest ? ev.target.closest('[data-ftype]') : null;
    if (b) {
      PF_STATE.type = b.getAttribute('data-ftype');
      PF_STATE.limit = 40;
      renderResults();
      var y = RES.getBoundingClientRect().top + window.pageYOffset - 156;
      window.scrollTo({ top: y, behavior: 'smooth' });
      return;
    }
    if (ev.target && ev.target.id === 'pfMore') {
      PF_STATE.limit += 20;
      renderResults();
    }
  });

  var t;
  INPUT.addEventListener('input', function(){
    clearTimeout(t);
    var v = INPUT.value;
    t = setTimeout(function(){ if (INDEX) search(v); }, 140);
  });
  function scrollToRes(){
    var el = COUNT && COUNT.parentNode ? COUNT.parentNode : RES;
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 156;
    if (y > window.pageYOffset + 40) window.scrollTo({ top: y, behavior: 'smooth' });
  }
  document.querySelectorAll('.cm-finder-chips button').forEach(function(b){
    b.addEventListener('click', function(){ INPUT.value = b.dataset.q; if (INDEX) search(b.dataset.q); INPUT.focus(); scrollToRes(); });
  });
  var pre = new URLSearchParams(location.search).get('q');
  if (pre) INPUT.value = pre;
  load().then(function(){ if (INPUT.value) { search(INPUT.value); setTimeout(scrollToRes, 500); } });
})();
