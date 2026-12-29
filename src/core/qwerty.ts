import type { Rng } from "./prng";

const QWERTY_COORDS: Readonly<Record<string, readonly [number, number]>> = {
  q: [0.0, 0.0],
  w: [1.0, 0.0],
  e: [2.0, 0.0],
  r: [3.0, 0.0],
  t: [4.0, 0.0],
  y: [5.0, 0.0],
  u: [6.0, 0.0],
  i: [7.0, 0.0],
  o: [8.0, 0.0],
  p: [9.0, 0.0],
  a: [0.25, 1.0],
  s: [1.25, 1.0],
  d: [2.25, 1.0],
  f: [3.25, 1.0],
  g: [4.25, 1.0],
  h: [5.25, 1.0],
  j: [6.25, 1.0],
  k: [7.25, 1.0],
  l: [8.25, 1.0],
  z: [0.75, 2.0],
  x: [1.75, 2.0],
  c: [2.75, 2.0],
  v: [3.75, 2.0],
  b: [4.75, 2.0],
  n: [5.75, 2.0],
  m: [6.75, 2.0],
};

interface WeightedKey {
  key: string;
  weight: number;
}

const NEIGHBOR_TABLE: Record<string, WeightedKey[]> = {};

for (const [keyA, [ax, ay]] of Object.entries(QWERTY_COORDS)) {
  const weighted: WeightedKey[] = [];
  for (const [keyB, [bx, by]] of Object.entries(QWERTY_COORDS)) {
    if (keyA === keyB) {
      continue;
    }
    const dist = Math.hypot(ax - bx, ay - by);
    if (dist <= 1.65) {
      weighted.push({ key: keyB, weight: 1 / (dist * dist) });
    }
  }
  NEIGHBOR_TABLE[keyA] = weighted;
}

export function sampleQwertyNeighbor(ch: string, rng: Rng): string {
  const lower = ch.toLowerCase();
  const candidates = NEIGHBOR_TABLE[lower];
  if (!candidates || candidates.length === 0) {
    return ch;
  }
  let total = 0;
  for (const entry of candidates) {
    total += entry.weight;
  }
  let roll = rng() * total;
  for (const entry of candidates) {
    roll -= entry.weight;
    if (roll <= 0) {
      return entry.key;
    }
  }
  return candidates[candidates.length - 1]!.key;
}
