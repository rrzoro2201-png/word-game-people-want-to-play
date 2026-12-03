// Tiny WebAudio synth: splashes, dings and thuds. No audio files.
// The context is created on the first user gesture; before that every
// call is a no-op so screenshot scenes stay silent.

let ctx = null;
let muted = false;

export function unlockAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) ctx = new AC();
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(freq, seconds, { type = 'sine', gain = 0.12, slideTo = null, delay = 0 } = {}) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + seconds);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + seconds + 0.02);
}

function noiseBurst(seconds, { gain = 0.08, delay = 0, lowpass = 1200 } = {}) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + delay;
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = lowpass;
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
  source.connect(filter).connect(amp).connect(ctx.destination);
  source.start(t0);
}

export function soundRung(streak) {
  const base = 520 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, 0.16, { type: 'triangle', gain: 0.14 });
  tone(base * 1.5, 0.2, { type: 'sine', gain: 0.08, delay: 0.04 });
  noiseBurst(0.12, { gain: 0.05, lowpass: 900 });
}

export function soundGolden() {
  tone(880, 0.18, { type: 'triangle', gain: 0.14 });
  tone(1174, 0.22, { type: 'triangle', gain: 0.12, delay: 0.07 });
  tone(1568, 0.3, { type: 'sine', gain: 0.1, delay: 0.14 });
}

export function soundInvalid() {
  tone(160, 0.16, { type: 'square', gain: 0.06, slideTo: 90 });
  noiseBurst(0.1, { gain: 0.04, lowpass: 500 });
}

export function soundHint() {
  tone(660, 0.14, { type: 'sine', gain: 0.1 });
  tone(990, 0.2, { type: 'sine', gain: 0.08, delay: 0.08 });
}

export function soundWin() {
  [523, 659, 784, 1046].forEach((freq, i) => {
    tone(freq, 0.32, { type: 'triangle', gain: 0.13, delay: i * 0.11 });
  });
  noiseBurst(0.5, { gain: 0.03, lowpass: 2000, delay: 0.2 });
}

export function soundDrown() {
  tone(320, 0.9, { type: 'sine', gain: 0.12, slideTo: 55 });
  noiseBurst(0.8, { gain: 0.09, lowpass: 700 });
}

export function soundClick() {
  tone(740, 0.06, { type: 'triangle', gain: 0.07 });
}
