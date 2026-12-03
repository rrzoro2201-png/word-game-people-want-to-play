// The ladder graph: dictionary words as nodes, one-letter changes as edges.
// Builds wildcard buckets for fast neighbour lookups, BFS shortest paths
// (par + hints), pair generation for rounds, and move validation.

import { WORDS_3, WORDS_4, WORDS_5 } from './words.js';
import { rngInt, rngPick } from './rng.js';

const LISTS = { 3: WORDS_3, 4: WORDS_4, 5: WORDS_5 };

export const DEPTHS = {
  3: { name: 'Shallows', minDistance: 4, maxDistance: 6, riseRate: 0.052 },
  4: { name: 'Rapids', minDistance: 5, maxDistance: 7, riseRate: 0.068 },
  5: { name: 'Abyss', minDistance: 6, maxDistance: 8, riseRate: 0.084 },
};

const graphs = new Map();

function buildGraph(length) {
  const words = LISTS[length].split(/\s+/).filter((w) => w.length === length);
  const wordSet = new Set(words);
  const buckets = new Map();
  for (const word of words) {
    for (let i = 0; i < length; i += 1) {
      const key = `${word.slice(0, i)}*${word.slice(i + 1)}`;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(word);
    }
  }
  return { words, wordSet, buckets };
}

export function graphFor(length) {
  if (!graphs.has(length)) graphs.set(length, buildGraph(length));
  return graphs.get(length);
}

export function neighboursOf(word) {
  const { buckets } = graphFor(word.length);
  const out = [];
  for (let i = 0; i < word.length; i += 1) {
    const key = `${word.slice(0, i)}*${word.slice(i + 1)}`;
    for (const other of buckets.get(key) ?? []) {
      if (other !== word) out.push(other);
    }
  }
  return out;
}

export function isWord(word) {
  if (!LISTS[word.length]) return false;
  return graphFor(word.length).wordSet.has(word);
}

export function letterDiff(a, b) {
  if (a.length !== b.length) return Infinity;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) diff += 1;
  }
  return diff;
}

/** BFS shortest path from start to target (inclusive), or null. */
export function shortestPath(start, target) {
  if (start === target) return [start];
  const prev = new Map([[start, null]]);
  const queue = [start];
  while (queue.length > 0) {
    const current = queue.shift();
    for (const next of neighboursOf(current)) {
      if (!prev.has(next)) {
        prev.set(next, current);
        if (next === target) {
          const path = [target];
          let node = current;
          while (node !== null) {
            path.unshift(node);
            node = prev.get(node);
          }
          return path;
        }
        queue.push(next);
      }
    }
  }
  return null;
}

/** BFS distances from start to every reachable word. */
export function distancesFrom(start) {
  const dist = new Map([[start, 0]]);
  const queue = [start];
  while (queue.length > 0) {
    const current = queue.shift();
    for (const next of neighboursOf(current)) {
      if (!dist.has(next)) {
        dist.set(next, dist.get(current) + 1);
        queue.push(next);
      }
    }
  }
  return dist;
}

/**
 * Pick a start/target pair for a round at the given depth: a random start
 * word and a target at a ladder distance inside the depth's band.
 * Returns { start, target, par }.
 */
export function makePair(rng, length) {
  const { words } = graphFor(length);
  const { minDistance, maxDistance } = DEPTHS[length];
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const start = rngPick(rng, words);
    const dist = distancesFrom(start);
    const candidates = [];
    for (const [word, d] of dist) {
      if (d >= minDistance && d <= maxDistance) candidates.push(word);
    }
    if (candidates.length === 0) continue;
    const target = candidates[rngInt(rng, candidates.length)];
    return { start, target, par: dist.get(target) };
  }
  // Fallback: any reachable pair at all.
  const start = words[0];
  const dist = distancesFrom(start);
  let farthest = start;
  for (const [word, d] of dist) {
    if (d > dist.get(farthest)) farthest = word;
  }
  return { start, target: farthest, par: dist.get(farthest) };
}

/**
 * Validate a proposed rung. Returns { ok } or { ok:false, reason } where
 * reason is 'same' | 'letters' | 'dictionary'.
 */
export function validateRung(current, draft) {
  if (draft === current) return { ok: false, reason: 'same' };
  if (letterDiff(current, draft) !== 1) return { ok: false, reason: 'letters' };
  if (!isWord(draft)) return { ok: false, reason: 'dictionary' };
  return { ok: true };
}

/** The next word on a shortest path from current to target (for hints). */
export function hintWord(current, target) {
  const path = shortestPath(current, target);
  return path && path.length > 1 ? path[1] : null;
}

export const RARE_LETTERS = new Set(['j', 'q', 'x', 'z']);

export function hasRareLetter(word) {
  for (const ch of word) {
    if (RARE_LETTERS.has(ch)) return true;
  }
  return false;
}
