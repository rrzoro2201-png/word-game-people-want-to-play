// DOM rendering: ladder tiles, HUD, screens. The canvas sea (water.js)
// draws behind everything; this module publishes the ladder geometry so
// the water surface lines up with the rungs.

import { DEPTHS } from './ladder.js';
import { headroomSeconds, nextIsGolden, playerHeight, streakMultiplier } from './main.js';

export const STAGE_W = 1280;
export const STAGE_H = 800;
export const RUNG_H = 54;
export const PLATFORM_Y = 706;

let els = null;

export function buildDom() {
  els = {
    sea: document.getElementById('sea'),
    score: document.getElementById('hud-score'),
    total: document.getElementById('hud-total'),
    streak: document.getElementById('hud-streak'),
    par: document.getElementById('hud-par'),
    hints: document.getElementById('hud-hints'),
    depth: document.getElementById('hud-depth'),
    meterFill: document.getElementById('meter-fill'),
    meterLabel: document.getElementById('meter-label'),
    message: document.getElementById('message'),
    ladder: document.getElementById('ladder'),
    targetWord: document.getElementById('target-word'),
    campaign: document.getElementById('campaign-progress'),
    best: document.getElementById('best-score'),
    screens: {
      title: document.getElementById('screen-title'),
      win: document.getElementById('screen-win'),
      over: document.getElementById('screen-over'),
      champion: document.getElementById('screen-champion'),
    },
    winBody: document.getElementById('win-body'),
    overBody: document.getElementById('over-body'),
    championBody: document.getElementById('champion-body'),
    playUi: document.getElementById('play-ui'),
  };
  return els;
}

export function seaCanvas() {
  return els.sea;
}

function tileRow(word, { kind = 'rung', current = null, target = null, focus = -1, golden = false } = {}) {
  const row = document.createElement('div');
  row.className = `rung ${kind}${golden ? ' golden' : ''}`;
  const plank = document.createElement('div');
  plank.className = 'plank';
  row.appendChild(plank);
  const tiles = document.createElement('div');
  tiles.className = 'tiles';
  for (let i = 0; i < word.length; i += 1) {
    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.textContent = word[i].toUpperCase();
    tile.dataset.index = String(i);
    if (kind === 'draft') {
      if (current && word[i] !== current[i]) tile.classList.add('changed');
      if (i === focus) tile.classList.add('focused');
    }
    if (target && word[i] === target[i]) tile.classList.add('match');
    tiles.appendChild(tile);
  }
  row.appendChild(tiles);
  if (golden) {
    const tag = document.createElement('div');
    tag.className = 'golden-tag';
    tag.textContent = 'GOLDEN +50';
    row.appendChild(tag);
  }
  return row;
}

let lastLadderSignature = '';

function renderLadder(game) {
  const round = game.round;
  if (!round) {
    if (lastLadderSignature !== '') {
      els.ladder.innerHTML = '';
      lastLadderSignature = '';
    }
    return;
  }
  // Rebuild tiles only when something visible changed; the frame loop calls
  // renderGame 60x/s and rebuilding the DOM each time would break clicks.
  const signature = [
    round.ladder.join(','),
    round.draft,
    round.focus,
    nextIsGolden(round) ? 'gold' : '',
    game.screen,
  ].join('|');
  if (signature === lastLadderSignature) return;
  lastLadderSignature = signature;
  els.ladder.innerHTML = '';
  const current = round.ladder[round.ladder.length - 1];

  // Target plank at the top.
  const targetRow = tileRow(round.target, { kind: 'target', target: round.target });
  const targetLabel = document.createElement('div');
  targetLabel.className = 'rung-label';
  targetLabel.textContent = 'TARGET';
  targetRow.appendChild(targetLabel);
  els.ladder.appendChild(targetRow);

  // Draft row (the rung being built), directly under the target when close,
  // otherwise directly above the current top rung.
  const draftRow = tileRow(round.draft, {
    kind: 'draft',
    current,
    target: round.target,
    focus: round.focus,
    golden: nextIsGolden(round),
  });
  const draftLabel = document.createElement('div');
  draftLabel.className = 'rung-label';
  draftLabel.textContent = 'YOU';
  draftRow.appendChild(draftLabel);

  const words = round.ladder;
  const MAX_ROWS = 9;
  const rows = [];
  if (words.length <= MAX_ROWS) {
    for (let i = words.length - 1; i >= 0; i -= 1) rows.push(i);
  } else {
    for (let i = words.length - 1; i >= words.length - MAX_ROWS + 1; i -= 1) rows.push(i);
    rows.push(-1); // ellipsis marker
    rows.push(0);
  }
  let draftPlaced = false;
  for (const i of rows) {
    if (i === -1) {
      const gap = document.createElement('div');
      gap.className = 'rung-gap';
      gap.textContent = '⋮';
      els.ladder.appendChild(gap);
      continue;
    }
    if (!draftPlaced && i === words.length - 1) {
      els.ladder.appendChild(draftRow);
      draftPlaced = true;
    }
    const row = tileRow(words[i], {
      kind: i === 0 ? 'start' : 'rung',
      target: round.target,
    });
    if (i === 0) {
      const label = document.createElement('div');
      label.className = 'rung-label';
      label.textContent = 'START';
      row.appendChild(label);
    }
    els.ladder.appendChild(row);
  }
  if (!draftPlaced) els.ladder.appendChild(draftRow);
}

function breakdownRows(b) {
  const rows = [
    ['Rungs climbed', `${b.rungsUsed} (par ${b.par})`, b.rungPoints],
    ['Streak bonus', '', b.streakBonus],
    ['Golden rungs', '', b.goldenBonus],
    ['Lifebuoy hints', '', -b.hintCost],
    ['Time bonus', '', b.timeBonus],
    ['Perfect climb', b.perfectBonus ? 'in par!' : '', b.perfectBonus],
  ];
  return rows
    .map(([label, note, pts]) => `<div class="bd-row"><span>${label}${note ? ` <em>${note}</em>` : ''}</span><strong>${pts >= 0 ? '+' : ''}${pts}</strong></div>`)
    .join('') + `<div class="bd-row bd-total"><span>Round total</span><strong>${b.total}</strong></div>`;
}

function renderScreens(game) {
  for (const [name, el] of Object.entries(els.screens)) {
    el.style.display = game.screen === name ? 'flex' : 'none';
  }
  els.playUi.style.display = game.screen === 'title' ? 'none' : 'block';
  if (game.screen === 'win' && game.round?.breakdown) {
    const b = game.round.breakdown;
    els.winBody.innerHTML = `
      <h2>You reached ${game.round.target.toUpperCase()}!</h2>
      <div class="bd">${breakdownRows(b)}</div>
      <p class="screen-note">Campaign total: <strong>${game.totalScore}</strong> · Best: <strong>${game.bestScore}</strong></p>`;
  }
  if (game.screen === 'over' && game.round?.breakdown) {
    const b = game.round.breakdown;
    const path = (game.round.shortest ?? []).map((w) => w.toUpperCase()).join(' → ');
    const built = game.round.ladder.map((w) => w.toUpperCase()).join(' → ');
    els.overBody.innerHTML = `
      <h2>The flood caught you at ${game.round.ladder[game.round.ladder.length - 1].toUpperCase()}</h2>
      <div class="bd">${breakdownRows(b)}</div>
      <p class="screen-note">Your climb: ${built}</p>
      <p class="screen-note">A shortest path was: ${path}</p>
      <p class="screen-note">Campaign total: <strong>${game.totalScore}</strong> · Best: <strong>${game.bestScore}</strong></p>`;
  }
  if (game.screen === 'champion') {
    els.championBody.innerHTML = `
      <h2>Ladderfall Champion!</h2>
      <p class="screen-note">You out-climbed the flood at all three depths.</p>
      <div class="bd"><div class="bd-row bd-total"><span>Campaign total</span><strong>${game.totalScore}</strong></div></div>
      <p class="screen-note">Best score: <strong>${game.bestScore}</strong>. Endless mode awaits — the water only gets faster.</p>`;
  }
  els.best.textContent = `Best: ${game.bestScore}`;
}

function renderHud(game) {
  const round = game.round;
  if (!round) return;
  els.score.textContent = String(round.score);
  els.total.textContent = String(game.totalScore);
  const mult = streakMultiplier(round.streak);
  els.streak.textContent = round.streak > 1 ? `×${mult} (${round.streak} in a row)` : '—';
  els.par.textContent = `${round.ladder.length - 1} / ${round.par}`;
  els.hints.textContent = '●'.repeat(round.hintsLeft) || 'none';
  els.depth.textContent = `${DEPTHS[round.length].name} · ${round.length} letters`;
  els.targetWord.textContent = round.target.toUpperCase();
  const head = headroomSeconds(game);
  const danger = Math.min(1, Math.max(0, 1 - (playerHeight(round) - round.water) / 2.4));
  els.meterFill.style.height = `${Math.round(danger * 100)}%`;
  els.meterFill.style.background = danger > 0.75 ? '#ff5a4e' : danger > 0.45 ? '#ffb84e' : '#3ec6e0';
  els.meterLabel.textContent = game.screen === 'play' ? `${head.toFixed(0)}s of air` : '';
  const stages = ['Shallows', 'Rapids', 'Abyss'];
  els.campaign.innerHTML = game.mode === 'campaign'
    ? stages.map((name, i) => `<span class="stage${i < game.campaignStage ? ' done' : i === game.campaignStage ? ' current' : ''}">${name}</span>`).join('')
    : `<span class="stage current">Endless · round ${game.endlessRound + 1}</span>`;
}

function renderMessage(game) {
  if (!game.message) {
    els.message.textContent = '';
    els.message.className = 'message';
    return;
  }
  els.message.textContent = game.message.text;
  els.message.className = `message ${game.message.kind}`;
}

/** Water surface pixel Y + danger tint for the canvas. Water level 0 sits
 * at the top of rung 0's row, so the surface reaches the player's tiles
 * exactly when the game drowns them. */
export function waterGeometry(game) {
  const round = game.round;
  if (!round) return { surfaceY: STAGE_H - 60, danger: 0 };
  const surfaceY = PLATFORM_Y - (round.water + 1) * RUNG_H;
  const danger = Math.min(1, Math.max(0, 1 - (playerHeight(round) - round.water) / 2.4));
  return { surfaceY, danger };
}

export function renderGame(game) {
  renderScreens(game);
  if (game.round) {
    renderLadder(game);
    renderHud(game);
  }
  renderMessage(game);
  const shaking = game.now < game.shakeUntil;
  els.ladder.classList.toggle('shake', shaking);
}
