(function () {
  'use strict';

  var trigger = document.querySelector('[data-panorama-open]');
  var modal = document.getElementById('v2-pano-modal');
  if (!trigger || !modal) return;

  var canvasId = 'v2-panorama-canvas';
  var viewer = null;
  var lastFocus = null;

  function open(event) {
    if (event) event.preventDefault();
    if (!window.pannellum) return;
    lastFocus = document.activeElement;

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('is-open');
    document.body.classList.add('v2-pano-lock');

    if (!viewer) {
      viewer = window.pannellum.viewer(canvasId, {
        type: 'equirectangular',
        panorama: '/media/home-v2/factory-360.webp?v=2',
        autoLoad: true,
        autoRotate: -1.2,
        showControls: true,
        showFullscreenCtrl: true,
        mouseZoom: true,
        draggable: true,
        hfov: 104,
        minHfov: 45,
        maxHfov: 120,
        pitch: -8,
        yaw: 90,
        backgroundColor: [8, 18, 20]
      });
    }

    setTimeout(function () {
      var closeBtn = modal.querySelector('[data-panorama-close]');
      if (closeBtn) closeBtn.focus();
    }, 60);
  }

  function close() {
    if (modal.hidden) return;

    modal.classList.remove('is-open');
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('v2-pano-lock');

    if (viewer) {
      if (typeof viewer.destroy === 'function') viewer.destroy();
      else document.getElementById(canvasId).innerHTML = '';
      viewer = null;
    }

    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  trigger.addEventListener('click', open);

  modal.querySelectorAll('[data-panorama-close]').forEach(function (button) {
    button.addEventListener('click', close);
  });

  modal.addEventListener('click', function (event) {
    if (event.target === modal) close();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.hidden) close();
  });
})();











