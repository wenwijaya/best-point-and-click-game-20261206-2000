// state.js — the whole game state in one small object, plus the verbs that
// change it: picking items up, selecting one, using one on a hotspot, and
// the win condition. Nothing here touches the canvas or the mouse.
(function () {
  'use strict';

  var cfg = window.LanternConfig;

  // Fresh state for a new playthrough. Wren starts with two objects, as the
  // inventory strip in the screenshots shows.
  function freshState() {
    return {
      started: false,
      won: false,
      moves: 0,
      hasOil: false,
      hasFlint: false,
      chestOpen: false,
      lampOiled: false,
      lampLit: false,
      talkedToBram: false,
      lookedOutWindow: false,
      inventory: ['key', 'notebook'],
      selected: null,
      dialogue: 'Night is ending. The great lamp is cold, and dawn is an hour away.',
      speaker: 'Wren',
      hint: 'Click the oil cabinet, the sea chest, the lamp, or Bram.',
    };
  }

  var state = freshState();

  function hasItem(id) {
    return state.inventory.indexOf(id) !== -1;
  }

  function addItem(id) {
    if (!hasItem(id)) state.inventory.push(id);
  }

  function selectItem(id) {
    state.selected = state.selected === id ? null : id;
    var item = cfg.ITEMS[id];
    state.dialogue = state.selected
      ? item.name + ' in hand. ' + item.blurb
      : 'Put the ' + item.name.toLowerCase() + ' away.';
    state.speaker = 'Wren';
  }

  function say(speaker, line, hint) {
    state.speaker = speaker;
    state.dialogue = line;
    if (hint) state.hint = hint;
  }

  // The one verb the puzzles run on: use the selected item on a hotspot.
  // Returns true when the pair did something, so the caller can play a sound.
  function useSelectedOn(hotspotId) {
    var item = state.selected;
    if (!item) return false;
    state.moves += 1;

    if (hotspotId === 'chest' && item === 'key') {
      if (state.chestOpen) {
        say('Wren', 'The chest is already open. The flint is in my pocket now.', null);
        state.selected = null;
        return true;
      }
      state.chestOpen = true;
      addItem('flint');
      state.hasFlint = true;
      state.selected = null;
      say('Wren', 'The brass key turns with a sigh. Inside, wrapped in oilcloth: flint and steel, still sharp.', 'The flint is yours. Now oil the lamp, then strike the spark.');
      return true;
    }

    if (hotspotId === 'lamp' && item === 'oil') {
      if (state.lampOiled) {
        say('Wren', 'The lamp is already oiled. It only wants a spark now.', null);
        state.selected = null;
        return true;
      }
      state.lampOiled = true;
      state.selected = null;
      say('Wren', 'Oil glugs into the reservoir, dark and sweet-smelling. The wick drinks it up.', 'The lamp is oiled. Strike the flint on it.');
      return true;
    }

    if (hotspotId === 'lamp' && item === 'flint') {
      if (!state.lampOiled) {
        say('Wren', 'Sparks spit and die on the dry wick. The lamp needs oil first \u2014 Bram\u2019s notebook said so.', 'Oil first, then the spark. The cabinet holds the oil.');
        state.selected = null;
        return true;
      }
      state.lampLit = true;
      state.won = true;
      state.selected = null;
      say('Bram', 'There she burns! Oh, Wren \u2014 look at her go. The light is lit, and so are you.', null);
      return true;
    }

    // A wrong pairing is still a story beat, never a dead end.
    var itemName = cfg.ITEMS[item].name;
    var place = hotspotName(hotspotId);
    say('Wren', 'The ' + itemName.toLowerCase() + ' does nothing at ' + place + '. Best try it elsewhere.', null);
    state.selected = null;
    return true;
  }

  function hotspotName(id) {
    var spots = cfg.HOTSPOTS;
    for (var i = 0; i < spots.length; i++) {
      if (spots[i].id === id) return spots[i].label.toLowerCase();
    }
    return 'here';
  }

  // Clicking a hotspot with empty hands: look, talk, or pick something up.
  function clickHotspot(id) {
    state.moves += 1;
    if (state.won) {
      if (id === 'bram') {
        // Bram still remembers, even after the win.
        window.LanternDialogue.talkToBram(state);
      } else {
        say('Bram', 'The lamp is lit and dawn is here. We did it, Wren. We did it.', null);
      }
      return;
    }
    if (id === 'lamp') {
      if (state.lampOiled) {
        say('Wren', 'The lamp is oiled and waiting. One spark from the flint and she will burn.', 'Use the flint on the lamp.');
      } else {
        say('Wren', 'The great lamp is cold and dry. Oil first, then a spark \u2014 Bram\u2019s notebook says so.', 'Find oil. The cabinet by the wall smells of it.');
      }
      return;
    }
    if (id === 'cabinet') {
      if (state.hasOil) {
        say('Wren', 'The cabinet is empty now, except for a rag and the smell of whale oil.', null);
      } else {
        state.hasOil = true;
        addItem('oil');
        say('Wren', 'Behind the tins and rags: a can of whale oil, still half full. This is what the lamp is thirsty for.', 'Oil can added. The lamp is waiting.');
      }
      return;
    }
    if (id === 'chest') {
      if (state.chestOpen) {
        say('Wren', 'The old sea chest gapes open, its oilcloth folded neatly. It held the flint for forty years.', null);
      } else {
        say('Wren', 'The old sea chest is locked fast. The brass key Bram gave me should fit it.', 'Use the Brass Key on the chest.');
      }
      return;
    }
    if (id === 'window') {
      state.lookedOutWindow = true;
      say('Wren', 'Past the glass the sea is still grey, but the east is paling. Dawn is coming whether the lamp burns or not.', 'An hour, maybe less. Light the lamp.');
      return;
    }
    if (id === 'bram') {
      state.talkedToBram = true;
      window.LanternDialogue.talkToBram(state);
      return;
    }
  }

  // Deterministic states for the maker's screenshots: the game's own code
  // renders each one in a browser, nothing is composited or edited.
  function applyShot(n) {
    if (n === 1) {
      say('Wren', 'Night is ending. The great lamp is cold, and dawn is an hour away.', 'Click the oil cabinet, the sea chest, the lamp, or Bram.');
    } else if (n === 2) {
      state.hasOil = true;
      addItem('oil');
      state.selected = 'oil';
      say('Wren', 'Behind the tins and rags: a can of whale oil, still half full. This is what the lamp is thirsty for.', 'Oil can added. The lamp is waiting.');
    } else if (n === 3) {
      state.hasOil = true;
      addItem('oil');
      state.chestOpen = true;
      addItem('flint');
      state.hasFlint = true;
      state.lampOiled = true;
      state.selected = 'flint';
      say('Bram', 'Oil in, wick wet \u2014 now the spark, girl. One good strike and she\u2019ll catch.', 'Use the flint on the lamp.');
    } else if (n === 4) {
      state.hasOil = true;
      addItem('oil');
      state.chestOpen = true;
      addItem('flint');
      state.hasFlint = true;
      state.lampOiled = true;
      state.lampLit = true;
      state.won = true;
      state.talkedToBram = true;
      say('Bram', 'There she burns! Oh, Wren \u2014 look at her go. The light is lit, and so are you.', null);
    }
  }

  window.LanternState = {
    state: state,
    freshState: freshState,
    hasItem: hasItem,
    addItem: addItem,
    selectItem: selectItem,
    say: say,
    useSelectedOn: useSelectedOn,
    clickHotspot: clickHotspot,
    applyShot: applyShot,
  };
})();
