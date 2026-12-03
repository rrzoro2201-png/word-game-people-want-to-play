// Boot: build the DOM, wire buttons and input, run the frame loop.
// With ?shot=<scene> the game stages a deterministic screenshot scene
// and renders one frozen frame instead of animating.

import { createGame, nextAfterWin, retryRound, startCampaign, startEndless, startRound, tick, toTitle, useHint } from './main.js';
import { buildDom, renderGame, seaCanvas, STAGE_H, STAGE_W, waterGeometry } from './render.js';
import { drawWater, stepDroplets } from './water.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';
import { isMuted, setMuted, soundClick, unlockAudio } from './audio.js';

const game = createGame();
buildDom();
const sea = seaCanvas();
const seaCtx = sea.getContext('2d');

function fitStage() {
  const stage = document.getElementById('stage');
  const scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
}
window.addEventListener('resize', fitStage);
fitStage();

function drawSea(time) {
  const { surfaceY, danger } = waterGeometry(game);
  drawWater(seaCtx, STAGE_W, STAGE_H, surfaceY, time, danger);
}

function refresh() {
  renderGame(game);
}

function wire(id, action) {
  document.getElementById(id).addEventListener('click', () => {
    unlockAudio();
    soundClick();
    action();
    refresh();
  });
}

wire('btn-campaign', () => startCampaign(game));
wire('btn-endless', () => startEndless(game));
wire('btn-depth-3', () => { game.mode = 'single'; game.totalScore = 0; startRound(game, 3); });
wire('btn-depth-4', () => { game.mode = 'single'; game.totalScore = 0; startRound(game, 4); });
wire('btn-depth-5', () => { game.mode = 'single'; game.totalScore = 0; startRound(game, 5); });
wire('btn-hint', () => useHint(game));
wire('btn-restart', () => retryRound(game));
wire('btn-menu', () => toTitle(game));
wire('btn-next', () => nextAfterWin(game));
wire('btn-again', () => retryRound(game));
wire('btn-win-menu', () => toTitle(game));
wire('btn-over-retry', () => retryRound(game));
wire('btn-over-menu', () => toTitle(game));
wire('btn-champion-endless', () => startEndless(game));
wire('btn-champion-menu', () => toTitle(game));
wire('btn-mute', () => {
  setMuted(!isMuted());
  document.getElementById('btn-mute').textContent = isMuted() ? 'Sound: off' : 'Sound: on';
});

attachInput(game, { onChange: refresh });

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(shot, game);
  refresh();
  drawSea(12.34);
  document.title = `Ladderfall — ${shot}`;
} else {
  refresh();
  let last = performance.now();
  const frame = (nowMs) => {
    const dt = Math.min(0.05, (nowMs - last) / 1000);
    last = nowMs;
    tick(game, dt);
    stepDroplets(dt);
    refresh();
    drawSea(nowMs / 1000);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
