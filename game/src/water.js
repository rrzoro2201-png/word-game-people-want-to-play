// The flood: a canvas sea behind the ladder. Water height is expressed in
// rung units (0 = first rung's platform); the renderer maps rung units to
// pixels through the ladder geometry the render module publishes.

import { makeRng } from './rng.js';

const bubbles = [];
const droplets = [];
const bubbleRng = makeRng(20261203);
for (let i = 0; i < 46; i += 1) {
  bubbles.push({
    x: bubbleRng(),
    speed: 0.03 + bubbleRng() * 0.09,
    radius: 2 + bubbleRng() * 5,
    phase: bubbleRng() * Math.PI * 2,
  });
}

export function splash(x, y, count = 16) {
  for (let i = 0; i < count; i += 1) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
    const speed = 90 + Math.random() * 220;
    droplets.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.55 + Math.random() * 0.3,
      age: 0,
      radius: 2 + Math.random() * 3.5,
    });
  }
}

export function stepDroplets(dt) {
  for (let i = droplets.length - 1; i >= 0; i -= 1) {
    const d = droplets[i];
    d.age += dt;
    if (d.age >= d.life) {
      droplets.splice(i, 1);
      continue;
    }
    d.vy += 640 * dt;
    d.x += d.vx * dt;
    d.y += d.vy * dt;
  }
}

function waveY(x, baseY, time) {
  return (
    baseY +
    Math.sin(x * 0.012 + time * 1.7) * 5 +
    Math.sin(x * 0.03 - time * 2.6) * 3 +
    Math.sin(x * 0.005 + time * 0.8) * 7
  );
}

/**
 * Draw the sea. `surfaceY` is the pixel y of the water surface at rest,
 * `danger` (0..1) tints the water toward red as it nears the player.
 */
export function drawWater(ctx, width, height, surfaceY, time, danger) {
  ctx.clearRect(0, 0, width, height);

  // Deep background gradient.
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#0b2a4a');
  bg.addColorStop(0.55, '#0a3d5c');
  bg.addColorStop(1, '#062033');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Distant light rays.
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = '#9fd8ff';
  for (let i = 0; i < 4; i += 1) {
    const x = width * (0.18 + i * 0.22) + Math.sin(time * 0.3 + i) * 14;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 46, 0);
    ctx.lineTo(x + 150, height);
    ctx.lineTo(x + 40, height);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Water body.
  const tint = Math.min(1, Math.max(0, danger));
  const top = `rgb(${Math.round(24 + tint * 90)}, ${Math.round(120 - tint * 40)}, ${Math.round(170 - tint * 70)})`;
  const body = ctx.createLinearGradient(0, surfaceY, 0, height);
  body.addColorStop(0, top);
  body.addColorStop(1, '#04263f');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(0, height);
  for (let x = 0; x <= width; x += 8) {
    ctx.lineTo(x, waveY(x, surfaceY, time));
  }
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Foam crest.
  ctx.strokeStyle = 'rgba(220, 245, 255, 0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= width; x += 8) {
    const y = waveY(x, surfaceY, time);
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Bubbles below the surface.
  ctx.fillStyle = 'rgba(190, 230, 255, 0.5)';
  for (const b of bubbles) {
    const rise = ((time * b.speed + b.phase) % 1);
    const y = height - rise * Math.max(0, height - surfaceY - 8);
    if (y < surfaceY + 6) continue;
    const x = b.x * width + Math.sin(time * 1.3 + b.phase * 4) * 6;
    ctx.beginPath();
    ctx.arc(x, y, b.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Splash droplets.
  ctx.fillStyle = 'rgba(210, 240, 255, 0.9)';
  for (const d of droplets) {
    ctx.globalAlpha = 1 - d.age / d.life;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
