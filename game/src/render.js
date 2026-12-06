// render.js — every pixel of the game is painted here with the canvas:
// the lamp room at dusk, the dawn window, Bram, Wren, the lamp, the
// cabinet, the chest, the dialogue box and the inventory strip. No images,
// no assets: shapes, gradients and type only, so the game loads nothing.
(function () {
  'use strict';

  var cfg = window.LanternConfig;
  var P = cfg.PALETTE;

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawStars(ctx, state) {
    if (state.won) return;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    var stars = [[120, 140], [170, 175], [210, 130], [140, 215], [200, 245], [110, 265], [230, 190]];
    for (var i = 0; i < stars.length; i++) {
      ctx.beginPath();
      ctx.arc(stars[i][0], stars[i][1], 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawWindow(ctx, state) {
    var dawn = state.won;
    var g = ctx.createLinearGradient(0, 105, 0, 300);
    if (dawn) {
      g.addColorStop(0, P.dawnSkyTop);
      g.addColorStop(1, P.dawnSkyBottom);
    } else {
      g.addColorStop(0, P.nightSkyTop);
      g.addColorStop(1, P.nightSkyBottom);
    }
    ctx.fillStyle = g;
    roundRect(ctx, 90, 105, 150, 195, 70);
    ctx.fill();
    drawStars(ctx, state);
    // The sea and a rising sun at dawn.
    ctx.fillStyle = dawn ? P.seaDawn : P.sea;
    ctx.fillRect(92, 250, 146, 50);
    ctx.strokeStyle = 'rgba(255, 233, 168, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(100, 270);
    ctx.lineTo(230, 270);
    ctx.moveTo(110, 288);
    ctx.lineTo(220, 288);
    ctx.stroke();
    if (dawn) {
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.arc(165, 232, 26, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#e8ecf5';
      ctx.beginPath();
      ctx.arc(195, 150, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    // Window frame.
    ctx.strokeStyle = P.woodDark;
    ctx.lineWidth = 10;
    roundRect(ctx, 90, 105, 150, 195, 70);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(165, 105);
    ctx.lineTo(165, 300);
    ctx.moveTo(90, 202);
    ctx.lineTo(240, 202);
    ctx.stroke();
    ctx.fillStyle = P.textDim;
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('the dawn window', 96, 320);
  }

  function drawLamp(ctx, state) {
    var cx = 640;
    // Glow when the lamp burns.
    if (state.lampLit) {
      var glow = ctx.createRadialGradient(cx, 150, 10, cx, 150, 260);
      glow.addColorStop(0, 'rgba(255, 217, 122, 0.85)');
      glow.addColorStop(1, 'rgba(255, 217, 122, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, 150, 260, 0, Math.PI * 2);
      ctx.fill();
    }
    // Brass housing and glass.
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(cx - 95, 228, 190, 16);
    ctx.fillStyle = P.brass;
    ctx.fillRect(cx - 80, 82, 160, 14);
    ctx.fillRect(cx - 80, 214, 160, 14);
    ctx.fillStyle = state.lampLit ? P.lampGlass : P.lampDark;
    ctx.fillRect(cx - 72, 96, 144, 118);
    // The wick and flame.
    ctx.fillStyle = '#3a2f1d';
    ctx.fillRect(cx - 6, 182, 12, 32);
    if (state.lampLit) {
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.moveTo(cx, 112);
      ctx.quadraticCurveTo(cx + 22, 144, cx, 180);
      ctx.quadraticCurveTo(cx - 22, 144, cx, 112);
      ctx.fill();
      ctx.fillStyle = '#ff9d00';
      ctx.beginPath();
      ctx.moveTo(cx, 134);
      ctx.quadraticCurveTo(cx + 12, 156, cx, 178);
      ctx.quadraticCurveTo(cx - 12, 156, cx, 134);
      ctx.fill();
    }
    // Roof cap and base.
    ctx.fillStyle = P.towerRoof;
    ctx.beginPath();
    ctx.moveTo(cx - 90, 82);
    ctx.lineTo(cx, 46);
    ctx.lineTo(cx + 90, 82);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = P.brass;
    ctx.fillRect(cx - 14, 244, 28, 32);
    ctx.fillStyle = P.textDim;
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('the great lamp', cx - 48, 296);
  }

  function drawCabinet(ctx, state) {
    ctx.fillStyle = P.wood;
    roundRect(ctx, 990, 260, 150, 180, 8);
    ctx.fill();
    ctx.strokeStyle = P.woodDark;
    ctx.lineWidth = 4;
    roundRect(ctx, 990, 260, 150, 180, 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1065, 260);
    ctx.lineTo(1065, 440);
    ctx.stroke();
    ctx.fillStyle = P.brass;
    ctx.beginPath();
    ctx.arc(1052, 350, 6, 0, Math.PI * 2);
    ctx.arc(1078, 350, 6, 0, Math.PI * 2);
    ctx.fill();
    // Tins and rags on the shelves, seen through the open doors.
    ctx.fillStyle = '#7a6a4f';
    ctx.fillRect(1002, 282, 56, 36);
    ctx.fillRect(1072, 282, 56, 36);
    ctx.fillStyle = '#8a94a6';
    ctx.fillRect(1002, 372, 56, 40);
    ctx.fillRect(1072, 372, 56, 40);
    ctx.fillStyle = P.textDim;
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('the oil cabinet', 1000, 458);
  }

  function drawChest(ctx, state) {
    ctx.fillStyle = state.chestOpen ? '#8a6a42' : P.wood;
    roundRect(ctx, 180, 385, 170, 95, 10);
    ctx.fill();
    ctx.strokeStyle = P.woodDark;
    ctx.lineWidth = 4;
    roundRect(ctx, 180, 385, 170, 95, 10);
    ctx.stroke();
    if (state.chestOpen) {
      ctx.fillStyle = '#2c2118';
      ctx.fillRect(196, 392, 138, 28);
      ctx.fillStyle = P.brassBright;
      ctx.font = '15px Georgia, serif';
      ctx.fillText('open', 206, 412);
    }
    ctx.fillStyle = P.brass;
    ctx.fillRect(258, 385, 14, 95);
    ctx.beginPath();
    ctx.arc(265, 432, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.ink;
    ctx.beginPath();
    ctx.arc(265, 432, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.textDim;
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('the old sea chest', 188, 496);
  }

  // Bram: tall, white beard, keeper's cap, blue coat, hands in pockets.
  function drawBram(ctx, state) {
    var x = 890;
    var y = 255;
    ctx.fillStyle = '#2e4a6b';
    roundRect(ctx, x - 42, y + 70, 84, 130, 20);
    ctx.fill();
    ctx.fillStyle = '#e8dcc3';
    ctx.beginPath();
    ctx.arc(x, y + 30, 26, 0, Math.PI * 2);
    ctx.fill();
    // White beard.
    ctx.fillStyle = '#f4f1e6';
    ctx.beginPath();
    ctx.moveTo(x - 24, y + 36);
    ctx.quadraticCurveTo(x, y + 96, x + 24, y + 36);
    ctx.quadraticCurveTo(x, y + 56, x - 24, y + 36);
    ctx.fill();
    // Eyes and cap.
    ctx.fillStyle = P.ink;
    ctx.beginPath();
    ctx.arc(x - 9, y + 26, 3, 0, Math.PI * 2);
    ctx.arc(x + 9, y + 26, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e4a6b';
    ctx.fillRect(x - 28, y - 2, 56, 12);
    ctx.fillRect(x - 28, y - 14, 56, 14);
    // Legs and boots.
    ctx.fillStyle = '#232a38';
    ctx.fillRect(x - 30, y + 196, 24, 34);
    ctx.fillRect(x + 6, y + 196, 24, 34);
    ctx.fillStyle = '#3a2c1c';
    ctx.fillRect(x - 34, y + 226, 32, 9);
    ctx.fillRect(x + 2, y + 226, 32, 9);
    ctx.fillStyle = P.textDim;
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Bram, the old keeper', x - 62, y + 243);
  }

  // Wren: the player, small, red scarf, dark hair in a bun, holding nothing.
  function drawWren(ctx, state) {
    var x = 470;
    var y = 300;
    ctx.fillStyle = '#5b3a6e';
    roundRect(ctx, x - 30, y + 60, 60, 96, 14);
    ctx.fill();
    ctx.fillStyle = '#e8c39a';
    ctx.beginPath();
    ctx.arc(x, y + 26, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2c2118';
    ctx.beginPath();
    ctx.arc(x, y + 12, 20, Math.PI, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y - 6, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b03a2e';
    ctx.fillRect(x - 26, y + 48, 52, 10);
    ctx.fillRect(x + 18, y + 48, 10, 34);
    ctx.fillStyle = P.ink;
    ctx.beginPath();
    ctx.arc(x - 7, y + 24, 2.5, 0, Math.PI * 2);
    ctx.arc(x + 7, y + 24, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#232a38';
    ctx.fillRect(x - 22, y + 152, 18, 40);
    ctx.fillRect(x + 4, y + 152, 18, 40);
    // No label under Wren: the dialogue box already names her as the speaker.
  }

  function drawItemIcon(ctx, id, x, y) {
    ctx.save();
    ctx.translate(x, y);
    if (id === 'key') {
      ctx.strokeStyle = P.brassBright;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(-8, 0, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(1, 0);
      ctx.lineTo(22, 0);
      ctx.moveTo(16, 0);
      ctx.lineTo(16, 8);
      ctx.moveTo(22, 0);
      ctx.lineTo(22, 8);
      ctx.stroke();
    } else if (id === 'notebook') {
      ctx.fillStyle = P.paper;
      ctx.fillRect(-14, -14, 28, 28);
      ctx.strokeStyle = P.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(-14, -14, 28, 28);
      ctx.beginPath();
      ctx.moveTo(-8, -5);
      ctx.lineTo(8, -5);
      ctx.moveTo(-8, 2);
      ctx.lineTo(8, 2);
      ctx.moveTo(-8, 9);
      ctx.lineTo(4, 9);
      ctx.stroke();
    } else if (id === 'oil') {
      ctx.fillStyle = '#8a94a6';
      ctx.fillRect(-12, -8, 24, 22);
      ctx.fillRect(-4, -16, 8, 8);
      ctx.fillStyle = P.brass;
      ctx.fillRect(12, -4, 10, 6);
      ctx.fillStyle = '#5c5648';
      ctx.font = 'bold 11px Georgia, serif';
      ctx.fillText('OIL', -10, 8);
    } else if (id === 'flint') {
      ctx.fillStyle = '#6b6f75';
      ctx.beginPath();
      ctx.moveTo(-14, 10);
      ctx.lineTo(-2, -12);
      ctx.lineTo(12, -6);
      ctx.lineTo(4, 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = P.brassBright;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(12, 8, 8, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawInventory(ctx, state) {
    ctx.fillStyle = '#1d2a44';
    roundRect(ctx, 300, 624, 680, 88, 10);
    ctx.fill();
    ctx.strokeStyle = P.panelEdge;
    ctx.lineWidth = 2;
    roundRect(ctx, 300, 624, 680, 88, 10);
    ctx.stroke();
    ctx.fillStyle = P.brassBright;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('SATCHEL', 312, 644);
    var slots = cfg.INVENTORY_SLOTS;
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i];
      var id = state.inventory[i];
      ctx.fillStyle = 'rgba(255, 233, 168, 0.16)';
      roundRect(ctx, s.x, s.y, s.w, s.h, 8);
      ctx.fill();
      ctx.strokeStyle = state.selected === id ? P.brassBright : 'rgba(201, 162, 39, 0.55)';
      ctx.lineWidth = state.selected === id ? 3 : 1;
      roundRect(ctx, s.x, s.y, s.w, s.h, 8);
      ctx.stroke();
      if (id) {
        drawItemIcon(ctx, id, s.x + 34, s.y + 32);
        ctx.fillStyle = P.text;
        ctx.font = '15px Georgia, serif';
        ctx.fillText(cfg.ITEMS[id].name, s.x + 62, s.y + 28);
        ctx.fillStyle = P.textDim;
        ctx.font = '12px Georgia, serif';
        ctx.fillText(state.selected === id ? 'in hand' : 'click to take', s.x + 62, s.y + 48);
      } else {
        ctx.fillStyle = 'rgba(216, 198, 144, 0.5)';
        ctx.font = 'italic 13px Georgia, serif';
        ctx.fillText('empty', s.x + 58, s.y + 38);
      }
    }
  }

  function drawDialogue(ctx, state) {
    var b = cfg.DIALOGUE_BOX;
    ctx.fillStyle = 'rgba(16, 24, 39, 0.94)';
    roundRect(ctx, b.x, b.y, b.w, b.h, 10);
    ctx.fill();
    ctx.strokeStyle = P.panelEdge;
    ctx.lineWidth = 2;
    roundRect(ctx, b.x, b.y, b.w, b.h, 10);
    ctx.stroke();
    ctx.fillStyle = P.brassBright;
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(state.speaker + ':', b.x + 24, b.y + 32);
    ctx.fillStyle = P.text;
    ctx.font = '19px Georgia, serif';
    wrapText(ctx, state.dialogue, b.x + 24, b.y + 60, b.w - 48, 24);
    ctx.fillStyle = P.textDim;
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText(state.hint, b.x + 24, b.y + 100);
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    var words = text.split(' ');
    var line = '';
    var yy = y;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, yy);
        line = words[i];
        yy += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, yy);
  }

  function drawTitle(ctx, state) {
    ctx.fillStyle = P.brassBright;
    ctx.font = 'bold 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE LANTERN KEEPER\u2019S LAST LIGHT', 640, 34);
    ctx.fillStyle = P.textDim;
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('a point and click tale in one room, one night, one lamp', 640, 56);
    ctx.textAlign = 'left';
    if (state.won) {
      ctx.fillStyle = 'rgba(16, 24, 39, 0.88)';
      roundRect(ctx, 300, 380, 680, 100, 10);
      ctx.fill();
      ctx.strokeStyle = P.panelEdge;
      ctx.lineWidth = 2;
      roundRect(ctx, 300, 380, 680, 100, 10);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 217, 122, 0.95)';
      ctx.font = 'bold 30px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(cfg.WIN_TITLE, 640, 418);
      ctx.font = 'italic 17px Georgia, serif';
      ctx.fillStyle = P.text;
      wrapText(ctx, cfg.WIN_TEXT, 340, 448, 600, 24);
      ctx.textAlign = 'left';
    }
  }

  function drawHover(ctx, hoverId) {
    if (!hoverId) return;
    var spots = cfg.HOTSPOTS;
    for (var i = 0; i < spots.length; i++) {
      if (spots[i].id === hoverId) {
        var r = spots[i].rect;
        ctx.strokeStyle = P.glow;
        ctx.lineWidth = 4;
        ctx.setLineDash([10, 6]);
        roundRect(ctx, r.x - 6, r.y - 6, r.w + 12, r.h + 12, 12);
        ctx.stroke();
        ctx.setLineDash([]);
        return;
      }
    }
  }

  function render(ctx, state, hoverId) {
    // Wall and floor.
    var wall = ctx.createLinearGradient(0, 0, 0, 720);
    wall.addColorStop(0, '#3a2f26');
    wall.addColorStop(0.7, '#2c241c');
    wall.addColorStop(1, '#1d1712');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, 1280, 720);
    ctx.fillStyle = '#241c15';
    ctx.fillRect(0, 470, 1280, 30);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 2;
    for (var fx = 0; fx < 1280; fx += 90) {
      ctx.beginPath();
      ctx.moveTo(fx, 470);
      ctx.lineTo(fx - 12, 500);
      ctx.stroke();
    }
    drawWindow(ctx, state);
    drawLamp(ctx, state);
    drawCabinet(ctx, state);
    drawChest(ctx, state);
    drawBram(ctx, state);
    drawWren(ctx, state);
    drawHover(ctx, hoverId);
    drawDialogue(ctx, state);
    drawInventory(ctx, state);
    drawTitle(ctx, state);
  }

  window.LanternRender = {
    render: render,
    drawItemIcon: drawItemIcon,
  };
})();
