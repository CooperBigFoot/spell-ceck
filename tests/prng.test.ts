import { describe, expect, it } from "vitest";
import { createRng, nextSeed } from "../src/core/prng";

describe("seeded PRNG", () => {
  it("produces identical sequences for identical seeds", () => {
    const a = createRng(42);
    const b = createRng(42);

    const seqA = Array.from({ length: 20 }, () => a());
    const seqB = Array.from({ length: 20 }, () => b());

    expect(seqA).toEqual(seqB);
    for (const value of seqA) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });

  it("produces distinct sequences for different seeds", () => {
    const a = createRng(100);
    const b = createRng(101);

    const seqA = Array.from({ length: 10 }, () => a());
    const seqB = Array.from({ length: 10 }, () => b());

    expect(seqA).not.toEqual(seqB);
  });

  it("advances to a deterministic different positive integer seed", () => {
    const s1 = nextSeed(12345);
    const s2 = nextSeed(12345);
    const s3 = nextSeed(s1);

    expect(s1).toBe(s2);
    expect(s1).not.toBe(12345);
    expect(s3).not.toBe(s1);
    expect(Number.isInteger(s1)).toBe(true);
    expect(s1).toBeGreaterThan(0);
  });
});
