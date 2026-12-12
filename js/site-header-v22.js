/* Shared V2.2 header behavior for Chinese interior pages.
   Dropdowns are CSS hover/focus driven; this only adds mobile drawer,
   scroll shadow and body lock. */
(function () {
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
  function ready() { markActive(); init(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
