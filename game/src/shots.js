// Screenshot scenes (?shot=start|play|play2|end&seed=1). Each scene plays
// the real rules forward with the game's own actions, then freezes the
// clock, so the same seed always renders the same frame.

import { shortestPath } from './ladder.js';
import { playerHeight, startCampaign, startRound, submitDraft } from './main.js';

function climbAlongPath(game, rungs, secondsPerRung = 2.2) {
  const round = game.round;
  const path = shortestPath(round.ladder[round.ladder.length - 1], round.target);
  if (!path) return;
  for (let i = 1; i <= Math.min(rungs, path.length - 1); i += 1) {
    game.now += secondsPerRung;
    round.draft = path[i];
    submitDraft(game);
    if (game.screen !== 'play') break;
  }
}

export function stageShot(name, game) {
  game.now = 0;
  if (name === 'start') {
    game.screen = 'title';
    game.round = null;
    return;
  }
  if (name === 'play') {
    startRound(game, 4, { seed: 7 });
    climbAlongPath(game, 3);
    const round = game.round;
    round.goldenAt = round.ladder.length + 1;
    const path = shortestPath(round.ladder[round.ladder.length - 1], round.target);
    if (path && path.length > 1) {
      round.draft = path[1];
      const current = round.ladder[round.ladder.length - 1];
      round.focus = path[1].split('').findIndex((ch, i) => ch !== current[i]);
    }
    round.water = playerHeight(round) - 1.15;
    game.message = { text: 'Next rung is GOLDEN — land a J, Q, X or Z word for +50!', kind: 'gold' };
    return;
  }
  if (name === 'play2') {
    startRound(game, 5, { seed: 11 });
    climbAlongPath(game, 5, 1.6);
    const round = game.round;
    const path = shortestPath(round.ladder[round.ladder.length - 1], round.target);
    if (path && path.length > 1) {
      round.draft = path[1];
      const current = round.ladder[round.ladder.length - 1];
      round.focus = path[1].split('').findIndex((ch, i) => ch !== current[i]);
    }
    round.water = playerHeight(round) - 0.55;
    game.message = { text: 'The flood is close — keep climbing!', kind: 'bad' };
    return;
  }
  if (name === 'end') {
    startCampaign(game);
    game.round = null;
    startRound(game, 4, { seed: 7 });
    game.totalScore = 0;
    const round = game.round;
    const path = shortestPath(round.start, round.target);
    for (let i = 1; i < path.length; i += 1) {
      game.now += 2.4;
      round.draft = path[i];
      submitDraft(game);
    }
    return;
  }
  game.screen = 'title';
}
