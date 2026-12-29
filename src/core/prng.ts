export type Rng = () => number;

export function normalizeSeed(seed: number): number {
  const normalized = Math.floor(Math.abs(seed)) >>> 0;
  return normalized === 0 ? 1 : normalized;
}

export function createRng(seed: number): Rng {
  let state = normalizeSeed(seed);
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function nextSeed(currentSeed: number): number {
  const mixed = Math.imul(normalizeSeed(currentSeed) ^ 0x9e3779b9, 0x85ebca6b) >>> 0;
  const candidate = ((mixed ^ (mixed >>> 13)) >>> 0) % 2147483647;
  const result = candidate === 0 ? 1 : candidate;
  return result === normalizeSeed(currentSeed) ? (result % 2147483646) + 1 : result;
}
