// main.js — boot and loop: grab the canvas, wire the input, and repaint the
// room every animation frame so hover glow and the lamp flame answer at
// once. Also reads ?shot=N for the maker's screenshots, a deterministic
// state the game's own code renders in a browser.
(function () {
  'use strict';

  function boot() {
    var canvas = document.getElementById('game');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var state = window.LanternState.state;

    // Screenshot states: ?shot=1..4 renders a fixed point of the story.
    try {
      var params = new URLSearchParams(window.location.search);
      var shot = parseInt(params.get('shot') || '', 10);
      if (shot >= 1 && shot <= 4) {
        window.LanternState.applyShot(shot);
      }
    } catch (e) {
      // A bad query string is never a reason to fail to boot.
    }

    window.LanternInput.bind(canvas);

    function frame() {
      try {
        window.LanternRender.render(ctx, state, window.LanternInput.getHover());
      } catch (e) {
        // Never leave a blank page: one bad frame is skipped, the next tries.
      }
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
