/* CAUMERT V10 · STEP 04 滚动入场（一次性，不重播）
   规则：淡入 + 上移 10px，420ms 上限；prefers-reduced-motion 或滚动容器不支持时保持静态。
   用法：模板上标 data-reveal，脚本自动加 .v8-reveal（隐藏）再在首次进入视口时加 .is-in。
   无 JS 时不加类 → 内容始终可见，符合“关闭动效仍完整”要求。 */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (mq && mq.matches) return;

  var nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });

  nodes.forEach(function (node) {
    // 首屏内已经可见的块不做入场，避免打开页面就闪一下
    var rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return;
    node.classList.add('v8-reveal');
    io.observe(node);
  });
})();

/* STEP 05 · Footer 回到顶部 */
(function () {
  var btn = document.querySelector('[data-cf-top]');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    var first = document.querySelector('.h-menu__a') || document.querySelector('.h-logo');
    if (first) { first.setAttribute('tabindex', '-1'); first.focus({ preventScroll: true }); }
  });
})();

/* STEP 07 · Footer 手机端折叠（桌面默认展开，展开态不遮挡正文） */
(function () {
  var mq = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;
  if (!mq) return;
  var cols = [].slice.call(document.querySelectorAll('.cf-col[data-acc]'));
  if (!cols.length) return;

  function setState(col, open) {
    var t = col.querySelector('.cf-col__t');
    col.classList.toggle('is-open', open);
    if (t) t.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function apply() {
    cols.forEach(function (col, i) {
      var t = col.querySelector('.cf-col__t');
      if (!t) return;
      if (mq.matches) {
        t.setAttribute('role', 'button');
        t.setAttribute('tabindex', '0');
        setState(col, false);
      } else {
        t.removeAttribute('role');
        t.removeAttribute('tabindex');
        t.removeAttribute('aria-expanded');
        col.classList.remove('is-open');
      }
    });
  }
  cols.forEach(function (col) {
    var t = col.querySelector('.cf-col__t');
    if (!t) return;
    function toggle() { if (mq.matches) setState(col, !col.classList.contains('is-open')); }
    t.addEventListener('click', toggle);
    t.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
  apply();
  if (mq.addEventListener) mq.addEventListener('change', apply);
  else if (mq.addListener) mq.addListener(apply);
})();
