// Keyboard and mouse input: type to edit the draft rung, Enter to climb.

import { moveFocus, resetDraft, setDraftLetter, submitDraft } from './main.js';
import { soundClick, unlockAudio } from './audio.js';
import { splash } from './water.js';
import { PLATFORM_Y, RUNG_H } from './render.js';

export function attachInput(game, { onChange }) {
  const ladderEl = document.getElementById('ladder');

  function splashAtDraft() {
    const round = game.round;
    if (!round) return;
    const x = 640;
    const y = PLATFORM_Y - (round.ladder.length - 1) * RUNG_H - 10;
    splash(x, y, 18);
  }

  window.addEventListener('keydown', (event) => {
    unlockAudio();
    if (game.screen !== 'play') return;
    const round = game.round;
    if (!round) return;
    if (event.key === 'Enter') {
      const result = submitDraft(game);
      if (result?.ok) splashAtDraft();
      onChange();
      event.preventDefault();
      return;
    }
    if (event.key === 'Escape') {
      resetDraft(game);
      onChange();
      return;
    }
    if (event.key === 'ArrowLeft') {
      moveFocus(game, -1);
      onChange();
      event.preventDefault();
      return;
    }
    if (event.key === 'ArrowRight') {
      moveFocus(game, 1);
      onChange();
      event.preventDefault();
      return;
    }
    if (event.key === 'Backspace') {
      const current = round.ladder[round.ladder.length - 1];
      const index = Math.max(0, round.focus - (round.draft[round.focus] === current[round.focus] ? 1 : 0));
      setDraftLetter(game, index, current[index]);
      round.focus = index;
      onChange();
      event.preventDefault();
      return;
    }
    if (/^[a-zA-Z]$/.test(event.key)) {
      setDraftLetter(game, round.focus, event.key.toLowerCase());
      soundClick();
      onChange();
    }
  });

  ladderEl.addEventListener('click', (event) => {
    unlockAudio();
    if (game.screen !== 'play' || !game.round) return;
    const tile = event.target.closest('.tile');
    if (!tile) return;
    const row = tile.closest('.rung');
    if (!row?.classList.contains('draft')) return;
    game.round.focus = Number(tile.dataset.index);
    soundClick();
    onChange();
  });
}
