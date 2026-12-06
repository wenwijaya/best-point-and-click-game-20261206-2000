// input.js — the mouse and the keyboard: hover a hotspot and it glows with
// its name, click it to look or talk, click an inventory item to take it in
// hand and then click the scene to use it. Nothing here draws or stores
// story; it only routes the player's intent into LanternState.
(function () {
  'use strict';

  var cfg = window.LanternConfig;
  var state = window.LanternState.state;

  var hoverId = null;
  var mouseX = 0;
  var mouseY = 0;
  var tip = null;

  function inside(rect, x, y) {
    return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
  }

  function hotspotAt(x, y) {
    var spots = cfg.HOTSPOTS;
    for (var i = spots.length - 1; i >= 0; i--) {
      if (inside(spots[i].rect, x, y)) return spots[i];
    }
    return null;
  }

  function slotAt(x, y) {
    var slots = cfg.INVENTORY_SLOTS;
    for (var i = 0; i < slots.length; i++) {
      if (inside(slots[i], x, y)) return i;
    }
    return -1;
  }

  function canvasPos(canvas, event) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - r.left) * (canvas.width / r.width),
      y: (event.clientY - r.top) * (canvas.height / r.height),
    };
  }

  function showTip(canvas, spot) {
    if (!tip) tip = document.getElementById('tip');
    if (!tip) return;
    if (!spot) {
      tip.style.display = 'none';
      return;
    }
    var label = state.selected
      ? 'Use ' + cfg.ITEMS[state.selected].name + ' on ' + spot.label
      : spot.label;
    tip.textContent = label;
    tip.style.display = 'block';
    var stage = document.getElementById('stage');
    var sr = stage ? stage.getBoundingClientRect() : { left: 0, top: 0 };
    tip.style.left = (mouseX - sr.left + 18) + 'px';
    tip.style.top = (mouseY - sr.top + 16) + 'px';
  }

  function onMove(canvas, event) {
    var p = canvasPos(canvas, event);
    mouseX = event.clientX;
    mouseY = event.clientY;
    var spot = hotspotAt(p.x, p.y);
    hoverId = spot ? spot.id : null;
    canvas.style.cursor = spot ? 'pointer' : (slotAt(p.x, p.y) >= 0 ? 'pointer' : 'default');
    showTip(canvas, spot);
  }

  function onClick(canvas, event) {
    var p = canvasPos(canvas, event);
    var slot = slotAt(p.x, p.y);
    if (slot >= 0) {
      var id = state.inventory[slot];
      if (id) {
        window.LanternAudio.unlock();
        window.LanternState.selectItem(id);
        window.LanternAudio.playClick();
      }
      return;
    }
    var spot = hotspotAt(p.x, p.y);
    if (!spot) return;
    window.LanternAudio.unlock();
    if (state.selected) {
      var did = window.LanternState.useSelectedOn(spot.id);
      if (did) {
        if (state.won) window.LanternAudio.playLampLit();
        else if (spot.id === 'chest' && state.chestOpen) window.LanternAudio.playUnlock();
        else if (spot.id === 'lamp' && state.lampOiled) window.LanternAudio.playPickup();
        else window.LanternAudio.playClick();
      }
    } else {
      var before = state.moves;
      window.LanternState.clickHotspot(spot.id);
      if (spot.id === 'cabinet' && state.hasOil && state.moves > before) window.LanternAudio.playPickup();
      else if (spot.id === 'chest' && !state.chestOpen) window.LanternAudio.playLocked();
      else window.LanternAudio.playClick();
    }
  }

  function onKey(event) {
    if (event.key === 'Escape') {
      if (state.selected) {
        state.selected = null;
        window.LanternState.say('Wren', 'Put it away for now.', null);
      }
      return;
    }
    var n = parseInt(event.key, 10);
    if (n >= 1 && n <= 4) {
      var id = state.inventory[n - 1];
      if (id) window.LanternState.selectItem(id);
    }
  }

  function bind(canvas) {
    canvas.addEventListener('mousemove', function (e) { onMove(canvas, e); });
    canvas.addEventListener('click', function (e) { onClick(canvas, e); });
    document.addEventListener('keydown', onKey);
  }

  function getHover() {
    return hoverId;
  }

  window.LanternInput = {
    bind: bind,
    getHover: getHover,
    hotspotAt: hotspotAt,
    slotAt: slotAt,
  };
})();
