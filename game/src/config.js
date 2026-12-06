// config.js — every constant of The Lantern Keeper's Last Light in one place:
// canvas size, palette, hotspot rectangles, inventory items and win text.
(function () {
  'use strict';

  var W = 1280;
  var H = 720;

  // The painted scene is drawn on this canvas size; the page shows it 1:1.
  var VIEW = { width: W, height: H };

  var PALETTE = {
    nightSkyTop: '#1b2b4d',
    nightSkyBottom: '#3c4a6b',
    dawnSkyTop: '#f7b267',
    dawnSkyBottom: '#f4845f',
    sea: '#22395e',
    seaDawn: '#e8804f',
    rock: '#2c3242',
    rockLight: '#454f66',
    tower: '#e8dcc3',
    towerShade: '#c9b896',
    towerRoof: '#8a3b2e',
    brass: '#c9a227',
    brassBright: '#ffe9a8',
    wood: '#6b4a2f',
    woodDark: '#4a3220',
    lampGlass: '#ffd97a',
    lampDark: '#5c5648',
    ink: '#1d2436',
    paper: '#f4ead2',
    panel: '#101827',
    panelEdge: '#c9a227',
    text: '#ffe9a8',
    textDim: '#d8c690',
    glow: 'rgba(255, 217, 122, 0.55)',
  };

  // Hotspots are rectangles in canvas space, checked topmost-first.
  // Each one names what the cursor says and what clicking it does.
  var HOTSPOTS = [
    { id: 'lamp', label: 'The great lamp', rect: { x: 555, y: 50, w: 170, h: 230 } },
    { id: 'window', label: 'The dawn window', rect: { x: 90, y: 105, w: 150, h: 195 } },
    { id: 'cabinet', label: 'The oil cabinet', rect: { x: 990, y: 260, w: 150, h: 180 } },
    { id: 'chest', label: 'The old sea chest', rect: { x: 180, y: 385, w: 170, h: 95 } },
    { id: 'bram', label: 'Bram, the old keeper', rect: { x: 820, y: 250, w: 130, h: 245 } },
  ];

  // Inventory items. Wren starts with the key and the notebook; the oil
  // can and the flint are found by playing. Every item has a tiny drawn icon.
  var ITEMS = {
    key: { id: 'key', name: 'Brass Key', blurb: 'Heavy, warm from Bram\u2019s pocket. It opens the old sea chest.' },
    notebook: { id: 'notebook', name: 'Keeper\u2019s Notebook', blurb: 'Bram\u2019s hand: \u201coil, then spark, then light \u2014 in that order, mind.\u2019' },
    oil: { id: 'oil', name: 'Oil Can', blurb: 'Whale oil, still half full. The lamp drinks it gladly.' },
    flint: { id: 'flint', name: 'Flint & Steel', blurb: 'One good strike and the wick will catch \u2014 if the lamp is oiled first.' },
  };

  var INVENTORY_SLOTS = [
    { x: 330, y: 636, w: 150, h: 64 },
    { x: 490, y: 636, w: 150, h: 64 },
    { x: 650, y: 636, w: 150, h: 64 },
    { x: 810, y: 636, w: 150, h: 64 },
  ];

  var DIALOGUE_BOX = { x: 40, y: 500, w: 1200, h: 118 };

  var WIN_TITLE = 'THE LAMP IS LIT';
  var WIN_TEXT = 'Dawn breaks over the grey sea, and the light turns, steady and gold, for one more night. Bram laughs like a boy of twenty. Wren is a keeper now.';

  window.LanternConfig = {
    VIEW: VIEW,
    PALETTE: PALETTE,
    HOTSPOTS: HOTSPOTS,
    ITEMS: ITEMS,
    INVENTORY_SLOTS: INVENTORY_SLOTS,
    DIALOGUE_BOX: DIALOGUE_BOX,
    WIN_TITLE: WIN_TITLE,
    WIN_TEXT: WIN_TEXT,
  };
})();
