/* Shared V2.2 header behavior for Chinese interior pages.
   Dropdowns are CSS hover/focus driven; this only adds mobile drawer,
   scroll shadow and body lock. */
(function () {
/* V15_PRODUCT_FAMILIES_START */
  var PRODUCT_FAMILIES = [{"id":"classical","n":"普通包布 V 带","e":"CLASSICAL WRAPPED V-BELTS","c":"Y / Z / A / B / C","u":"/zh/products/classical-v-belts/","i":"01"},{"id":"narrow","n":"窄 V 带","e":"NARROW WEDGE V-BELTS","c":"SPZ / SPA / SPB / SPC / 3V","u":"/zh/products/narrow-v-belts/","i":"02"},{"id":"rawedge","n":"切边齿形 V 带","e":"RAW EDGE COGGED V-BELTS","c":"ZX / AX / BX / CX / DX","u":"/zh/products/raw-edge-v-belts/","i":"03"},{"id":"banded","n":"联组 V 带","e":"BANDED V-BELTS","c":"A banded / B banded / C banded / D banded / SPZ banded","u":"/zh/products/banded-v-belts/","i":"04"},{"id":"metric-timing","n":"公制梯形齿同步带","e":"METRIC TRAPEZOIDAL TIMING BELTS","c":"T2.5 / T5 / T10 / T20 / T30","u":"/zh/products/metric-timing-belts/","i":"05"},{"id":"imperial-timing","n":"英制梯形齿同步带","e":"IMPERIAL TRAPEZOIDAL TIMING BELTS","c":"MXL / XXL / XL / L / H","u":"/zh/products/imperial-timing-belts/","i":"06"},{"id":"curvilinear","n":"曲线齿同步带","e":"CURVILINEAR TIMING BELTS","c":"HTD 2M / HTD 3M / HTD 5M / HTD 8M / HTD 14M","u":"/zh/products/curvilinear-timing-belts/","i":"07"},{"id":"ribbed","n":"多楔带","e":"POLY-V / V-RIBBED BELTS","c":"PH / PJ / PK / PL / PM","u":"/zh/products/poly-v-belts/","i":"08"},{"id":"auto-timing","n":"汽车正时带","e":"AUTOMOTIVE TIMING BELTS","c":"MXL / XL / L / H / T","u":"/zh/products/automotive-timing-belts/","i":"09"},{"id":"accessory","n":"汽车附件 / 蛇形带","e":"AUTOMOTIVE ACCESSORY & SERPENTINE BELTS","c":"3PK / 4PK / 5PK / 6PK / 7PK","u":"/zh/products/automotive-accessory-belts/","i":"10"},{"id":"agri","n":"农业机械传动带","e":"AGRICULTURAL MACHINERY BELTS","c":"Harvester Classical / Harvester Narrow / Harvester Banded / Baler Wrapped / Baler Raw-edge","u":"/zh/products/agricultural-belts/","i":"11"},{"id":"conveyor","n":"输送及特殊带","e":"CONVEYOR & SPECIALTY BELTS","c":"Rubber fabric / Steel cord / Solid woven / Chevron / PVC","u":"/zh/products/conveyor-belts/","i":"12"},{"id":"powersports-cvt","n":"Powersports CVT 变速传动带","e":"POWERSPORTS CVT DRIVE BELTS","c":"HP / HPX / XTX / RPX / TRX","u":"/zh/products/powersports-cvt-belts/","i":"13"},{"id":"double-v","n":"双面 V 带 / 六角带","e":"DOUBLE-V / HEXAGONAL BELTS","c":"AA / BB / CC / DD / Wrapped Double-V","u":"/zh/products/double-v-belts/","i":"14"},{"id":"variable-speed","n":"变速 V 带","e":"VARIABLE-SPEED / VARIATOR V-BELTS","c":"Industrial Vari-speed / Variable-pitch / Agricultural Vari-speed / Wide V Variator / Reinforced Vari-speed","u":"/zh/products/variable-speed-belts/","i":"15"},{"id":"flat","n":"平皮带","e":"FLAT TRANSMISSION BELTS","c":"Rubberized Fabric Flat / Leather / Composite Flat / PU Flat / Polyamide Flat / Spindle / Tangential Flat","u":"/zh/products/flat-belts/","i":"16"},{"id":"round","n":"圆带 / O 形带","e":"ROUND BELTS / O-RING DRIVE BELTS","c":"PU Round / Rubber Round / O-Ring Drive / Welded Round","u":"/zh/products/round-belts/","i":"17"},{"id":"open-timing","n":"开口 / 定尺同步带","e":"OPEN-ENDED / CUT-TO-LENGTH TIMING BELTS","c":"Open T / AT / Open XL / L / H / Open HTD / STD / Open GT / RPP / Cut-to-length Timing","u":"/zh/products/open-end-timing-belts/","i":"18"},{"id":"elastic","n":"弹性传动带","e":"ELASTIC / STRETCH-FIT DRIVE BELTS","c":"Elastic V-Belt / Elastic Ribbed / Elastic Timing / Elastic Flat / Round","u":"/zh/products/elastic-belts/","i":"19"},{"id":"pu-timing","n":"聚氨酯同步带","e":"POLYURETHANE TIMING BELTS","c":"PU T / AT / PU XL / L / H / PU HTD / PU STD / STS / PU GT","u":"/zh/products/pu-timing-belts/","i":"20"},{"id":"link-v","n":"联结式 V 带","e":"LINK V-BELTS / MODULAR V-BELTS","c":"Classical Link V / Narrow Link V / Heavy-duty Link V","u":"/zh/products/link-v-belts/","i":"21"},{"id":"rope-drive","n":"绳芯 / 圆绳传动带","e":"ROPE DRIVE BELTS / ROUND ROPE DRIVES","c":"Round Rope Drive / Multi-rope Drive / Wedge Rope Drive","u":"/zh/products/rope-drive-belts/","i":"22"},{"id":"motorcycle-drive","n":"摩托车 / 踏板车传动带","e":"MOTORCYCLE / SCOOTER DRIVE BELTS","c":"Scooter CVT / Motorcycle CVT / Motorcycle Synchronous Drive / Motorcycle Final Drive","u":"/zh/products/motorcycle-drive-belts/","i":"23"}];
  /* V15_PRODUCT_FAMILIES_END */

  /* V15_MEGA_FUNCTIONS_START */
  function buildMega() {
    var item = document.querySelector('#hv-header .hv-nav-item.hv-nav-has-menu .hv-nav-link[href="/zh/products/"]');
    if (!item) return;
    var wrap = item.parentNode;
    var drop = wrap.querySelector('.hv-dropdown');
    if (!drop) return;
    var here = location.pathname;
    var html = [];
    html.push('<div class="hv-mega-head"><div><span class="hv-mega-kicker">PRODUCT CENTER / 23 FAMILIES</span><b>23 个产品族 · 218 个系列入口</b></div><a href="/zh/products/">全部产品中心 <span aria-hidden="true">→</span></a></div>');
    html.push('<div class="hv-mega-grid">');
    PRODUCT_FAMILIES.forEach(function (p) {
      html.push('<a class="hv-mega-item' + (here.indexOf(p.u) === 0 ? ' is-current' : '') + '" href="' + p.u + '">' +
        '<span class="hv-mega-num">' + p.i + '</span>' +
        '<span class="hv-mega-main">' + p.n + '</span>' +
        '<span class="hv-mega-en">' + p.e + '</span>' +
        '<span class="hv-mega-codes">' + p.c + '</span></a>');
    });
    html.push('</div>');
    html.push('<div class="hv-mega-foot"><span>CAUMERT / PRODUCT TAXONOMY</span><a href="/zh/part-finder/">按型号查询 <span aria-hidden="true">→</span></a><a href="/zh/products/model-database/">型号尺寸总库 <span aria-hidden="true">→</span></a><a href="/downloads/caumert-catalogue-2026.pdf">产品目录 ↓</a></div>');
    drop.classList.add('hv-mega');
    drop.innerHTML = html.join('');
    function megaOpen(){ drop.classList.add('is-open'); }
    function megaClose(){ drop.classList.remove('is-open'); }
    wrap.addEventListener('mouseenter', megaOpen);
    wrap.addEventListener('mouseleave', megaClose);
    drop.addEventListener('mouseenter', megaOpen);
    drop.addEventListener('mouseleave', megaClose);
    wrap.addEventListener('focusin', megaOpen);
    wrap.addEventListener('focusout', function(e){ if (!wrap.contains(e.relatedTarget)) megaClose(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') megaClose(); });
  }

  function buildMobileFamilies() {
    var menu = document.getElementById('hv-mobile-menu');
    if (!menu) return;
    var nav = menu.querySelector('.hv-mobile-nav');
    if (!nav) return;
    var old = nav.querySelector('.hv-mobile-families');
    if (old) old.parentNode.removeChild(old);
    var first = nav.querySelector('a[href="/zh/products/"]');
    if (!first) return;
    var box = document.createElement('details');
    box.className = 'hv-mobile-families';
    var links = PRODUCT_FAMILIES.map(function (p) {
      return '<a href="' + p.u + '"><span>' + p.n + '</span><span>' + p.i + '</span></a>';
    }).join('');
    box.innerHTML = '<summary><span>产品中心 · 23 个产品族</span><span>展开</span></summary><div class="hv-mobile-families-list">' + links + '</div>';
    first.parentNode.insertBefore(box, first.nextSibling);
  }
  /* V15_MEGA_FUNCTIONS_END */

  function init() {
    var header = document.getElementById('hv-header');
    var menu = document.getElementById('hv-mobile-menu');
    var burger = document.getElementById('hv-burger');
    var close = document.getElementById('hv-mobile-close');
    if (!header || !menu || !burger) return;

    var open = false;
    function setOpen(next) {
      open = next;
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('hv-lock', open);
      if (open && close) close.focus();
      else if (!open) burger.focus();
    }

    burger.addEventListener('click', function () { setOpen(!open); });
    if (close) close.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && open) setOpen(false);
    });
    [].forEach.call(menu.querySelectorAll('a'), function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && open) setOpen(false);
    }, { passive: true });

    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  function markActive() {
    var path = location.pathname;
    var rules = [
      ['/zh/products', '/zh/products/'],
      ['/zh/industries', '/zh/industries/'],
      ['/zh/applications', '/zh/industries/'],
      ['/zh/manufacturing', '/zh/manufacturing/quality-control/'],
      ['/zh/sizing', '/zh/manufacturing/quality-control/'],
      ['/zh/about', '/zh/about/'],
      ['/zh/distributor', '/zh/about/'],
      ['/zh/news', '/zh/about/'],
      ['/zh/contact', '/zh/contact/']
    ];
    for (var i = 0; i < rules.length; i++) {
      if (path.indexOf(rules[i][0]) === 0) {
        var link = document.querySelector('.hv-nav .hv-nav-link[href="' + rules[i][1] + '"]');
        if (link) link.classList.add('is-active');
        return;
      }
    }
  }
  function ready() { buildMega(); buildMobileFamilies(); markActive(); init(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
