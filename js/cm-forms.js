/* S27 · shared front-end validation for the RFQ and contact forms.
   - blocks empty required fields before the network call
   - focuses the first error and prints one inline message per field
   - adds a honeypot + fill-time trap; delivery itself is handled by the
     page's relay and local mail-client fallback
*/
(function () {
  'use strict';

  function msg(form, key, fallback) {
    var v = form.getAttribute('data-msg-' + key);
    return v || fallback;
  }

  function wrap(el) {
    return el.closest('label') || el.closest('.field') || el.parentElement;
  }

  function clearError(el) {
    var w = wrap(el);
    if (w) w.classList.remove('is-error');
    el.removeAttribute('aria-invalid');
    var box = w && w.querySelector('.field__err[data-for="' + el.name + '"]');
    if (box) box.remove();
  }

  function setError(el, text) {
    var w = wrap(el);
    if (!w) return;
    w.classList.add('is-error');
    el.setAttribute('aria-invalid', 'true');
    var box = w.querySelector('.field__err[data-for="' + el.name + '"]');
    if (!box) {
      box = document.createElement('span');
      box.className = 'field__err';
      box.setAttribute('data-for', el.name);
      box.id = 'err-' + (el.id || el.name || 'field');
      w.appendChild(box);
    }
    box.textContent = text;
    if (!el.getAttribute('aria-describedby')) el.setAttribute('aria-describedby', box.id);
  }

  function firstError(form) {
    var listError = form.querySelector('[data-list-error]');
    if (listError) {
      listError.hidden = true;
      listError.textContent = '';
    }
    form.classList.remove('is-error');
    form.querySelectorAll('input, select, textarea').forEach(clearError);

    var first = null;
    form.querySelectorAll('[required]').forEach(function (el) {
      if (el.disabled || el.type === 'hidden' || el.type === 'file') return;
      var v = (el.value || '').trim();
      var min = parseInt(el.getAttribute('data-min') || '0', 10);
      if (!v) {
        setError(el, msg(form, 'required', 'This field is required.'));
        if (!first) first = el;
      } else if (min && v.length < min) {
        setError(el, msg(form, 'min', 'Please use at least {n} characters.').replace('{n}', min));
        if (!first) first = el;
      } else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        setError(el, msg(form, 'email', 'Enter a valid email address.'));
        if (!first) first = el;
      }
    });

    var listSel = form.getAttribute('data-list-rows');
    if (listSel) {
      var rows = document.querySelectorAll(listSel + ' tr');
      var listBox = form.querySelector('[data-list-error]');
      if (rows.length === 0) {
        if (listBox) {
          listBox.hidden = false;
          listBox.textContent = msg(form, 'list', 'Add at least one part or OE number.');
        }
        var newInput = form.querySelector('#rfqNew');
        if (!first && newInput) first = newInput;
      }
    }
    return first;
  }

  window.CMFormStatus = function (form, type, html) {
    var box = form.querySelector('[data-form-status]');
    if (!box) return;
    box.className = 'cm-form-status' + (type ? ' is-' + type : '');
    box.innerHTML = html || '';
    box.hidden = !html;
  };

  document.querySelectorAll('form.cm-form').forEach(function (form) {
    form.setAttribute('novalidate', '');
    var started = 0;
    form.addEventListener('input', function (e) {
      if (!started) started = Date.now();
      if (e.target && e.target.matches('input, select, textarea')) clearError(e.target);
    });
    form.addEventListener('change', function () { if (!started) started = Date.now(); });
    form.addEventListener('submit', function (e) {
      var honeypot = form.querySelector('input[name="_honey"]');
      if (honeypot && honeypot.value) {
        e.preventDefault();
        e.stopImmediatePropagation();
        CMFormStatus(form, 'err', '<b>' + msg(form, 'spam', 'Submission blocked. Please email quote@caumert.com.') + '</b>');
        return;
      }
      if (started && Date.now() - started < 1200) {
        e.preventDefault();
        e.stopImmediatePropagation();
        CMFormStatus(form, 'err', '<b>' + msg(form, 'time', 'Please take a moment and try again.') + '</b>');
        return;
      }
      var first = firstError(form);
      if (first) {
        e.preventDefault();
        e.stopImmediatePropagation();
        CMFormStatus(form, 'err', '<b>' + msg(form, 'check', 'Check the highlighted fields and try again.') + '</b>');
        try { first.focus({ preventScroll: false }); first.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err) { first.focus(); }
        return;
      }
      CMFormStatus(form, '', '');
      var btn = form.querySelector('button[type=submit]');
      if (btn) btn.setAttribute('aria-busy', 'true');
    }, true);
  });
})();
