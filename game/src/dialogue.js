// dialogue.js — Bram, the old keeper, remembers what Wren has done.
// His lines change with the story: before the oil, after it, after the
// lamp is lit. He is the game's memory, and its heart.
(function () {
  'use strict';

  function talkToBram(state) {
    if (state.won) {
      state.speaker = 'Bram';
      state.dialogue = 'Forty years I kept this light, and tonight you kept it. Dawn can come now \u2014 we are ready for it.';
      state.hint = 'The lamp is lit. Dawn breaks over the sea.';
      return;
    }
    if (state.lampOiled && state.hasFlint) {
      state.speaker = 'Bram';
      state.dialogue = 'Oil in, flint in hand \u2014 you\u2019ve done the hard half, girl. Strike it on the lamp and watch her catch.';
      state.hint = 'Use the flint on the lamp.';
      return;
    }
    if (state.lampOiled) {
      state.speaker = 'Bram';
      state.dialogue = 'You oiled her yourself \u2014 good hands, steady hands. The flint sleeps in my old sea chest. The key is yours.';
      state.hint = 'The flint is in the sea chest. The Brass Key opens it.';
      return;
    }
    if (state.hasOil) {
      state.speaker = 'Bram';
      state.dialogue = 'You found the oil! I knew the cabinet still held some. Pour it in the lamp, then come back for the spark.';
      state.hint = 'Use the Oil Can on the lamp.';
      return;
    }
    if (state.chestOpen) {
      state.speaker = 'Bram';
      state.dialogue = 'The chest open already? You\u2019re quicker than I was at your age. Oil first, mind \u2014 the cabinet by the wall.';
      state.hint = 'Oil first, then the spark. The cabinet holds the oil.';
      return;
    }
    if (state.talkedToBram && state.lookedOutWindow) {
      state.speaker = 'Bram';
      state.dialogue = 'Aye, dawn is coming, and the lamp is cold \u2014 that\u2019s the whole of it. Oil in the cabinet, flint in my chest, key in your pocket. Go on.';
      state.hint = 'Oil in the cabinet, flint in the chest, key in your pocket.';
      return;
    }
    state.speaker = 'Bram';
    state.dialogue = 'Sixty years this lamp has burned, and tonight it falls to you, Wren. Oil first, then a spark \u2014 my notebook has it, if your memory fails you.';
    state.hint = 'Oil in the cabinet, flint in the chest, key in your pocket.';
  }

  window.LanternDialogue = {
    talkToBram: talkToBram,
  };
})();
