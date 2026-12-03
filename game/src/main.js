// Ladderfall game state and rules. The render module draws this state;
// input events call the actions exported here.

import { DEPTHS, hasRareLetter, hintWord, makePair, shortestPath, validateRung } from './ladder.js';
import { makeRng } from './rng.js';
import { soundDrown, soundGolden, soundHint, soundInvalid, soundRung, soundWin } from './audio.js';

export const PUSH_DOWN = 0.38;
export const GOLDEN_PUSH = 0.5;
export const INVALID_PENALTY = 0.12;
export const STREAK_WINDOW = 4;
export const HINT_COST = 25;
export const HINTS_PER_ROUND = 3;
export const GOLDEN_EVERY = 4;

export function streakMultiplier(streak) {
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function createGame() {
  return {
    screen: 'title',
    mode: 'campaign',
    campaignStage: 0,
    totalScore: 0,
    bestScore: loadBest(),
    now: 0,
    round: null,
    message: null,
    shakeUntil: -1,
    endlessRound: 0,
    rng: makeRng((Date.now() % 2147483647) || 7),
  };
}

function loadBest() {
  try {
    return Number(localStorage.getItem('ladderfall-best') || 0) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem('ladderfall-best', String(value));
  } catch {
    // Storage unavailable (sandbox): best score just stays in memory.
  }
}

export function startRound(game, length, { seed = null } = {}) {
  const rng = seed === null ? game.rng : makeRng(seed);
  const { start, target, par } = makePair(rng, length);
  game.round = {
    length,
    start,
    target,
    par,
    ladder: [start],
    draft: start,
    focus: 0,
    water: -1.7,
    score: 0,
    rungPoints: 0,
    streakBonus: 0,
    goldenBonus: 0,
    hintCost: 0,
    streak: 0,
    bestStreak: 0,
    lastRungAt: -Infinity,
    hintsLeft: HINTS_PER_ROUND,
    goldenAt: GOLDEN_EVERY,
    startedAt: game.now,
    breakdown: null,
    shortest: shortestPath(start, target),
  };
  game.screen = 'play';
  game.message = { text: `Climb from ${start.toUpperCase()} to ${target.toUpperCase()} — par ${par} rungs.`, kind: 'info' };
  return game.round;
}

export function startCampaign(game) {
  game.mode = 'campaign';
  game.campaignStage = 0;
  game.totalScore = 0;
  startRound(game, 3);
}

export function startEndless(game) {
  game.mode = 'endless';
  game.endlessRound = 0;
  game.totalScore = 0;
  startRound(game, 4);
}

export function playerHeight(round) {
  return round.ladder.length - 1;
}

export function riseRate(game) {
  const round = game.round;
  const base = DEPTHS[round.length].riseRate;
  const climbFactor = 1 + 0.07 * (round.ladder.length - 1);
  const endlessFactor = game.mode === 'endless' ? 1 + 0.1 * game.endlessRound : 1;
  return base * climbFactor * endlessFactor;
}

export function headroomSeconds(game) {
  const round = game.round;
  return Math.max(0, (playerHeight(round) - round.water) / riseRate(game));
}

export function nextIsGolden(round) {
  return round.ladder.length + 1 === round.goldenAt;
}

function setMessage(game, text, kind = 'info') {
  game.message = { text, kind };
}

export function setDraftLetter(game, index, letter) {
  const round = game.round;
  if (!round || game.screen !== 'play') return;
  const chars = round.draft.split('');
  chars[index] = letter;
  round.draft = chars.join('');
  round.focus = Math.min(index + 1, round.length - 1);
}

export function moveFocus(game, delta) {
  const round = game.round;
  if (!round) return;
  round.focus = Math.max(0, Math.min(round.length - 1, round.focus + delta));
}

export function resetDraft(game) {
  const round = game.round;
  if (!round) return;
  round.draft = round.ladder[round.ladder.length - 1];
  round.focus = 0;
}

export function submitDraft(game) {
  const round = game.round;
  if (!round || game.screen !== 'play') return null;
  const current = round.ladder[round.ladder.length - 1];
  const verdict = validateRung(current, round.draft);
  if (!verdict.ok) {
    round.water += INVALID_PENALTY;
    round.streak = 0;
    game.shakeUntil = game.now + 0.45;
    soundInvalid();
    if (verdict.reason === 'same') setMessage(game, 'That is the same word — change exactly one letter.', 'bad');
    else if (verdict.reason === 'letters') setMessage(game, 'Only ONE letter may change per rung.', 'bad');
    else setMessage(game, `${round.draft.toUpperCase()} is not in the word list.`, 'bad');
    return verdict;
  }

  const word = round.draft;
  const sinceLast = game.now - round.lastRungAt;
  round.streak = sinceLast <= STREAK_WINDOW ? round.streak + 1 : 1;
  round.bestStreak = Math.max(round.bestStreak, round.streak);
  round.lastRungAt = game.now;
  const mult = streakMultiplier(round.streak);
  const points = 10 * mult;
  round.rungPoints += 10;
  round.streakBonus += points - 10;
  round.score += points;
  round.ladder.push(word);
  round.water -= PUSH_DOWN;

  let golden = false;
  if (round.ladder.length === round.goldenAt) {
    round.goldenAt += GOLDEN_EVERY;
    if (hasRareLetter(word)) {
      golden = true;
      round.goldenBonus += 50;
      round.score += 50;
      round.water -= GOLDEN_PUSH;
    }
  }

  if (word === round.target) {
    winRound(game);
    return { ok: true, won: true, golden };
  }

  if (golden) {
    soundGolden();
    setMessage(game, `Golden rung! ${word.toUpperCase()} scores +50 and pushes the flood down.`, 'gold');
  } else {
    soundRung(round.streak);
    setMessage(
      game,
      nextIsGolden(round)
        ? `Next rung is GOLDEN — land a J, Q, X or Z word for +50!`
        : `${word.toUpperCase()} locked in. ${round.ladder.length - 1} of par ${round.par} rungs.`,
      nextIsGolden(round) ? 'gold' : 'good',
    );
  }
  round.draft = word;
  round.focus = 0;
  return { ok: true, won: false, golden };
}

export function useHint(game) {
  const round = game.round;
  if (!round || game.screen !== 'play' || round.hintsLeft <= 0) return null;
  const current = round.ladder[round.ladder.length - 1];
  const hint = hintWord(current, round.target);
  if (!hint) return null;
  round.hintsLeft -= 1;
  round.hintCost += HINT_COST;
  round.score = Math.max(0, round.score - HINT_COST);
  round.draft = hint;
  round.focus = 0;
  soundHint();
  setMessage(game, `Lifebuoy: ${hint.toUpperCase()} is on a shortest path (−${HINT_COST}). Press Enter.`, 'info');
  return hint;
}

function winRound(game) {
  const round = game.round;
  const timeBonus = Math.round(headroomSeconds(game)) * 2;
  const rungsUsed = round.ladder.length - 1;
  const perfectBonus = rungsUsed === round.par ? 100 : 0;
  round.score += timeBonus + perfectBonus;
  round.breakdown = {
    rungPoints: round.rungPoints,
    streakBonus: round.streakBonus,
    goldenBonus: round.goldenBonus,
    hintCost: round.hintCost,
    timeBonus,
    perfectBonus,
    rungsUsed,
    par: round.par,
    total: round.score,
  };
  game.totalScore += round.score;
  if (game.totalScore > game.bestScore) {
    game.bestScore = game.totalScore;
    saveBest(game.bestScore);
  }
  setMessage(game, `You reached ${round.target.toUpperCase()} — flood beaten!`, 'good');
  soundWin();
  game.screen = 'win';
}

function drownRound(game) {
  const round = game.round;
  round.breakdown = {
    rungPoints: round.rungPoints,
    streakBonus: round.streakBonus,
    goldenBonus: round.goldenBonus,
    hintCost: round.hintCost,
    timeBonus: 0,
    perfectBonus: 0,
    rungsUsed: round.ladder.length - 1,
    par: round.par,
    total: round.score,
  };
  game.totalScore += round.score;
  if (game.totalScore > game.bestScore) {
    game.bestScore = game.totalScore;
    saveBest(game.bestScore);
  }
  setMessage(game, `The flood caught you at ${round.ladder[round.ladder.length - 1].toUpperCase()}.`, 'bad');
  soundDrown();
  game.screen = 'over';
}

export function tick(game, dt) {
  game.now += dt;
  if (game.screen !== 'play' || !game.round) return;
  const round = game.round;
  round.water += riseRate(game) * dt;
  if (round.water >= playerHeight(round) - 0.02) {
    drownRound(game);
  }
}

export function nextAfterWin(game) {
  if (game.mode === 'single') {
    game.totalScore = 0;
    startRound(game, game.round.length);
    return;
  }
  if (game.mode === 'campaign') {
    game.campaignStage += 1;
    if (game.campaignStage >= 3) {
      game.screen = 'champion';
      return;
    }
    startRound(game, [3, 4, 5][game.campaignStage]);
  } else {
    game.endlessRound += 1;
    const lengths = [3, 4, 5, 4];
    startRound(game, lengths[game.endlessRound % lengths.length]);
  }
}

export function retryRound(game) {
  const length = game.round ? game.round.length : 4;
  // Endless keeps points already banked; campaign and single-depth rounds
  // restart clean so a retry never double-counts the round just played.
  if (game.mode !== 'endless') game.totalScore = Math.max(0, game.totalScore - (game.round?.score ?? 0));
  startRound(game, length);
}

export function toTitle(game) {
  game.screen = 'title';
  game.round = null;
  game.message = null;
}
