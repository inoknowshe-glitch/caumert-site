(function () {
  'use strict';

  var fab = document.getElementById('v2-rfq-fab');
  var trigger = document.getElementById('v2-rfq-open');
  var modal = document.getElementById('v2-rfq-modal');
  if (!fab || !trigger || !modal) return;

  var dialog = modal.querySelector('.v2-rfq-dialog');
  var form = document.getElementById('v2-rfq-form');
  var product = document.getElementById('v2-rfq-product');
  var qty = document.getElementById('v2-rfq-qty');
  var dest = document.getElementById('v2-rfq-dest');
  var contact = document.getElementById('v2-rfq-contact');
  var notes = document.getElementById('v2-rfq-notes');
  var err = document.getElementById('v2-rfq-err');
  var status = document.getElementById('v2-rfq-status');
  var wa = document.getElementById('v2-rfq-wa');
  var closeButtons = modal.querySelectorAll('[data-rfq-close]');
  var EMAIL = 'quote@caumert.com';
  var WA_BASE = 'https://wa.me/8615138931880';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bounds = null;
  var t = 0;
  var last = 0;
  var hovering = false;
  var focused = false;
  var open = false;

  function measure() {
    var vw = document.documentElement.clientWidth || window.innerWidth;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var w = fab.offsetWidth || 148;
    var h = fab.offsetHeight || 148;
    var mobile = vw <= 640;
    var margin = mobile ? 12 : 24;
    var maxLeft = mobile ? Math.min(vw - w - 78, 192) : Math.min(vw - w - margin, 380);
    var minTop = Math.max(180, vh - (mobile ? 330 : 380));
    var maxTop = Math.max(minTop, vh - h - (mobile ? 112 : 84));
    bounds = {
      cx: (margin + maxLeft) / 2,
      ax: Math.max(0, (maxLeft - margin) / 2),
      cy: (minTop + maxTop) / 2,
      ay: Math.max(0, (maxTop - minTop) / 2)
    };
  }

  function render(time) {
    if (!bounds) return;
    var x = bounds.cx + bounds.ax * Math.sin(time * 0.00021 - Math.PI / 2);
    var y = bounds.cy + bounds.ay * Math.sin(time * 0.00029 + Math.PI / 2);
    fab.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
  }

  function tick(now) {
    if (!last) last = now;
    var delta = Math.min(now - last, 48);
    last = now;
    if (!hovering && !focused && !open) t += delta;
    render(t);
    window.requestAnimationFrame(tick);
  }

  function syncMotion() {
    if (!reduceMotion && !window.__v2RfqRaf) {
      window.__v2RfqRaf = true;
      window.requestAnimationFrame(tick);
    }
    if (reduceMotion) render(17 * 1000);
  }

  function textLines() {
    return [
      'CAUMERT 快速询价',
      '产品 / 型号：' + (product.value.trim() || '待确认'),
      '数量：' + (qty.value.trim() || '待确认'),
      '国家 / 目的港：' + (dest.value.trim() || '待确认'),
      '联系方式：' + (contact.value.trim() || '待填写'),
      '备注：' + (notes.value.trim() || '无'),
      '来源：官网首页浮动询价'
    ];
  }

  function buildMailto() {
    var name = product.value.trim() || '产品询价';
    var subject = 'CAUMERT 询价 — ' + name;
    var body = textLines().join('\n');
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function buildWa() {
    return WA_BASE + '?text=' + encodeURIComponent(textLines().join('\n'));
  }

  function updateWa() {
    wa.href = buildWa();
  }

  function clearFeedback() {
    err.hidden = true;
    status.hidden = true;
  }

  function validate() {
    var productValue = product.value.trim();
    var contactValue = contact.value.trim();
    if (productValue.length < 2) {
      err.textContent = '请填写产品名称或型号，例如 SPB 2360、6PK 1620。';
      err.hidden = false;
      product.focus();
      return false;
    }
    if (contactValue.length < 4) {
      err.textContent = '请留下邮箱或 WhatsApp，方便我们回复规格与价格。';
      err.hidden = false;
      contact.focus();
      return false;
    }
    err.hidden = true;
    return true;
  }

  function openModal() {
    if (open) return;
    open = true;
    clearFeedback();
    updateWa();
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('is-open');
    fab.classList.add('is-off');
    trigger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('v2-rfq-lock');
    window.setTimeout(function () {
      product.focus({ preventScroll: true });
    }, 80);
  }

  function closeModal() {
    if (!open) return;
    open = false;
    modal.classList.remove('is-open');
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    fab.classList.remove('is-off');
    trigger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('v2-rfq-lock');
    trigger.focus({ preventScroll: true });
  }

  trigger.addEventListener('click', openModal);
  trigger.addEventListener('pointerenter', function () { hovering = true; });
  trigger.addEventListener('pointerleave', function () { hovering = false; });
  trigger.addEventListener('pointerdown', function (event) {
    if (event.pointerType === 'touch') hovering = true;
  });
  trigger.addEventListener('pointerup', function (event) {
    if (event.pointerType === 'touch') hovering = false;
  });
  trigger.addEventListener('pointercancel', function () { hovering = false; });
  trigger.addEventListener('focusin', function () { focused = true; });
  trigger.addEventListener('focusout', function () { focused = false; });

  Array.prototype.forEach.call(closeButtons, function (button) {
    button.addEventListener('click', closeModal);
  });

  modal.addEventListener('click', function (event) {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', function (event) {
    if (!open) return;
    if (event.key === 'Escape') {
      closeModal();
      return;
    }
    if (event.key !== 'Tab') return;
    var nodes = Array.prototype.filter.call(
      dialog.querySelectorAll('button, input, textarea, a[href]'),
      function (node) { return !node.disabled && node.offsetParent !== null; }
    );
    if (!nodes.length) return;
    var first = nodes[0];
    var lastNode = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      lastNode.focus();
    } else if (!event.shiftKey && document.activeElement === lastNode) {
      event.preventDefault();
      first.focus();
    }
  });

  [product, qty, dest, contact, notes].forEach(function (field) {
    field.addEventListener('input', function () {
      if (!err.hidden) err.hidden = true;
      updateWa();
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!validate()) return;
    var mailto = buildMailto();
    status.hidden = false;
    status.textContent = '已生成询价邮件，正在打开你的邮箱客户端。如果未弹出，可直接用下方 WhatsApp 发送。';
    window.location.href = mailto;
    updateWa();
  });

  window.addEventListener('resize', function () {
    measure();
    if (reduceMotion) render(17 * 1000);
  });
  document.addEventListener('visibilitychange', function () {
    last = 0;
  });

  measure();
  render(0);
  syncMotion();
})();