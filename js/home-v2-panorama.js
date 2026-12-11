(function () {
  'use strict';

  var trigger = document.querySelector('[data-panorama-open]');
  var modal = document.getElementById('v2-pano-modal');
  if (!trigger || !modal) return;

  var canvas = document.getElementById('v2-panorama-canvas');
  var fallback = document.getElementById('v2-pano-fallback');
  var flat = document.getElementById('v2-pano-flat');
  var flatImg = document.getElementById('v2-pano-flat-img');
  var hintMobile = modal.querySelector('.v2-pano-hint-m');
  var footMobile = modal.querySelector('.v2-pano-foot-m');
  var titleMain = modal.querySelector('.v2-pano-title b');
  var viewer = null;
  var lastFocus = null;
  var fallbackOnly = false;
  var flatState = { x: 0, max: 0, drag: null };

  function isMobileView() {
    return window.matchMedia('(max-width: 820px)').matches;
  }

  function supportsWebp() {
    try {
      var probe = document.createElement('canvas');
      return probe.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    } catch (e) {
      return false;
    }
  }

  function supportsWebGL() {
    try {
      var probe = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (probe.getContext('webgl') || probe.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  function panoramaUrl() {
    var mobile = isMobileView();
    if (!supportsWebp()) {
      return mobile ? '/media/home-v2/factory-360-mobile.jpg?v=3' : '/media/home-v2/factory-360.jpg?v=3';
    }
    return mobile ? '/media/home-v2/factory-360-mobile.webp?v=3' : '/media/home-v2/factory-360.webp?v=3';
  }

  function showModal() {
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('is-open');
    document.body.classList.add('v2-pano-lock');
  }

  function focusClose() {
    window.setTimeout(function () {
      var closeBtn = modal.querySelector('[data-panorama-close]');
      if (closeBtn) closeBtn.focus();
    }, 60);
  }

  function layoutFlat() {
    if (!flat || !flatImg || fallback.hidden) return;
    var viewportWidth = flat.clientWidth;
    var renderedWidth = flatImg.getBoundingClientRect().width || flat.clientHeight * 2;
    flatState.max = Math.max(0, renderedWidth - viewportWidth);
    if (!flatState.max) {
      flatState.x = 0;
    } else {
      flatState.x = -flatState.max * 0.25;
    }
    flatImg.style.transform = 'translate3d(' + flatState.x.toFixed(1) + 'px,0,0)';
  }

  function showFallback() {
    if (!fallback || !flat || !flatImg) return;
    if (viewer) {
      try {
        if (typeof viewer.destroy === 'function') viewer.destroy();
      } catch (e) {}
      viewer = null;
    }
    canvas.innerHTML = '';
    flatState.drag = null;
    fallback.hidden = false;
    modal.classList.add('is-flat');
    if (titleMain) titleMain.textContent = '车间全景';
    if (hintMobile) hintMobile.textContent = '左右拖动查看';
    if (footMobile) footMobile.textContent = '平面模式';
    flatImg.src = panoramaUrl();
    window.requestAnimationFrame(function () {
      layoutFlat();
      window.setTimeout(layoutFlat, 120);
    });
  }

  function open(event) {
    if (event) event.preventDefault();
    lastFocus = document.activeElement;
    modal.classList.remove('is-flat');
    if (titleMain) titleMain.textContent = '车间 3D 全景';
    showModal();

    if (fallbackOnly || !window.pannellum || !supportsWebGL()) {
      showFallback();
      focusClose();
      return;
    }

    if (!viewer) {
      try {
        viewer = window.pannellum.viewer('v2-panorama-canvas', {
          type: 'equirectangular',
          panorama: panoramaUrl(),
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
          backgroundColor: [8, 18, 20],
          strings: { loadingLabel: '全景加载中…' }
        });
        if (viewer && typeof viewer.on === 'function') {
          viewer.on('error', function () {
            fallbackOnly = true;
            showFallback();
          });
        }
      } catch (e) {
        fallbackOnly = true;
        showFallback();
      }
    }

    focusClose();
  }

  function close() {
    if (modal.hidden) return;

    modal.classList.remove('is-open');
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('v2-pano-lock');
    if (fallback) fallback.hidden = true;
    flatState.drag = null;

    if (viewer) {
      try {
        if (typeof viewer.destroy === 'function') viewer.destroy();
        else canvas.innerHTML = '';
      } catch (e) {}
      viewer = null;
    } else if (canvas) {
      canvas.innerHTML = '';
    }

    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function moveFlat(delta) {
    if (fallback.hidden || !flatState.max) return;
    flatState.x = Math.max(-flatState.max, Math.min(0, flatState.x + delta));
    flatImg.style.transform = 'translate3d(' + flatState.x.toFixed(1) + 'px,0,0)';
  }

  if (flat) {
    flat.addEventListener('pointerdown', function (event) {
      if (fallback.hidden) return;
      flatState.drag = { id: event.pointerId, startX: event.clientX, originX: flatState.x };
      if (flat.setPointerCapture) flat.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    flat.addEventListener('pointermove', function (event) {
      if (!flatState.drag || flatState.drag.id !== event.pointerId) return;
      moveFlat(event.clientX - flatState.drag.startX);
      flatState.drag.startX = event.clientX;
      flatState.drag.originX = flatState.x;
    });
    flat.addEventListener('pointerup', function () { flatState.drag = null; });
    flat.addEventListener('pointercancel', function () { flatState.drag = null; });
    flat.addEventListener('wheel', function (event) {
      if (fallback.hidden) return;
      event.preventDefault();
      moveFlat(event.deltaY * 1.2);
    }, { passive: false });
  }

  window.addEventListener('resize', function () {
    if (!fallback || fallback.hidden) return;
    layoutFlat();
  });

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