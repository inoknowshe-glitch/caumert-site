(function () {
  'use strict';

  document.querySelectorAll('.v2-carousel-wrap').forEach(function (wrap) {
    var scroller = wrap.querySelector('.v2-carousel');
    var track = scroller && scroller.querySelector('.v2-track');
    if (!scroller || !track) return;

    /* Duplicate the set once so the auto-scroll can loop without a gap. */
    var original = track.innerHTML;
    track.innerHTML = original + original;

    var cards = Array.prototype.slice.call(track.children);
    var half = cards.length / 2;
    var loopWidth = cards[half] ? (cards[half].offsetLeft - cards[0].offsetLeft) : track.scrollWidth / 2;
    var gap = 16;
    var step = cards[0] ? cards[0].getBoundingClientRect().width + gap : 266;
    var dots = Array.prototype.slice.call(wrap.parentElement.querySelectorAll('.v2-dot'));

    var paused = false;
    var resumeTimer = null;
    var offset = scroller.scrollLeft;
    var last = 0;

    function pause() {
      paused = true;
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    }

    function resume() {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () {
        paused = false;
        last = 0;
      }, 1400);
    }

    function syncOffset() {
      offset = scroller.scrollLeft;
      last = 0;
    }

    function updateDots() {
      if (!dots.length || loopWidth <= 0) return;
      var progress = Math.min(0.999, Math.max(0, scroller.scrollLeft / loopWidth));
      var index = Math.floor(progress * dots.length);
      dots.forEach(function (dot, i) {
        dot.classList.toggle('v2-active', i === index);
      });
    }

    scroller.addEventListener('scroll', updateDots, { passive: true });

    wrap.addEventListener('mouseenter', pause);
    wrap.addEventListener('mouseleave', resume);
    wrap.addEventListener('focusin', pause);
    wrap.addEventListener('focusout', resume);

    function pointerPause() {
      pause();
      syncOffset();
    }
    function pointerResume() {
      resume();
      setTimeout(syncOffset, 260);
    }

    wrap.addEventListener('pointerdown', pointerPause);
    wrap.addEventListener('pointerup', pointerResume);
    wrap.addEventListener('touchstart', pointerPause, { passive: true });
    wrap.addEventListener('touchend', pointerResume, { passive: true });

    var left = wrap.querySelector('.v2-left');
    var right = wrap.querySelector('.v2-right');

    function nudge(direction) {
      pause();
      scroller.scrollBy({ left: direction * step, behavior: 'smooth' });
      setTimeout(syncOffset, 520);
      resume();
    }

    if (left) left.addEventListener('click', function () { nudge(-1); });
    if (right) right.addEventListener('click', function () { nudge(1); });

    updateDots();

    function tick(time) {
      if (!last) last = time;
      var elapsed = Math.min(48, time - last);
      last = time;

      if (!paused && document.visibilityState === 'visible') {
        offset += 0.9 * elapsed / 16;
        if (offset >= loopWidth) offset -= loopWidth;
        if (offset < 0) offset = 0;
        scroller.scrollLeft = offset;
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
})();

