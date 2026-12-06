// audio.js — a tiny WebAudio synth: soft chimes for picking things up, a
// low thock for a locked chest, a warm swell when the lamp catches. No
// audio files, no network, and silence until the player first clicks.
(function () {
  'use strict';

  var ctx = null;

  function ensureContext() {
    try {
      if (!ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  function tone(freq, startAt, dur, type, vol) {
    var ac = ensureContext();
    if (!ac) return;
    try {
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, ac.currentTime + startAt);
      gain.gain.exponentialRampToValueAtTime(vol || 0.08, ac.currentTime + startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + startAt + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(ac.currentTime + startAt);
      osc.stop(ac.currentTime + startAt + dur + 0.05);
    } catch (e) {
      // Sound is garnish; a failure here must never break the game.
    }
  }

  function playClick() {
    tone(520, 0, 0.08, 'triangle', 0.05);
  }

  function playPickup() {
    tone(660, 0, 0.12, 'sine', 0.08);
    tone(880, 0.09, 0.18, 'sine', 0.08);
  }

  function playLocked() {
    tone(140, 0, 0.12, 'square', 0.05);
    tone(110, 0.1, 0.16, 'square', 0.05);
  }

  function playUnlock() {
    tone(392, 0, 0.1, 'triangle', 0.08);
    tone(523, 0.08, 0.1, 'triangle', 0.08);
    tone(659, 0.16, 0.22, 'triangle', 0.08);
  }

  function playLampLit() {
    var notes = [523, 659, 784, 1047];
    for (var i = 0; i < notes.length; i++) {
      tone(notes[i], i * 0.14, 0.5, 'sine', 0.09);
    }
    tone(131, 0, 1.2, 'sine', 0.05);
  }

  window.LanternAudio = {
    unlock: ensureContext,
    playClick: playClick,
    playPickup: playPickup,
    playLocked: playLocked,
    playUnlock: playUnlock,
    playLampLit: playLampLit,
  };
})();
