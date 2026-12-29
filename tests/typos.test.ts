import { describe, expect, it } from "vitest";
import { levenshteinDistance } from "../src/core/levenshtein";
import { createRng } from "../src/core/prng";
import { segmentProse } from "../src/core/shield";
import { collectSpellingEdits } from "../src/core/typos";
import type { TypoCorpusData } from "../src/core/types";

const MINI_CORPUS: TypoCorpusData = {
  meta: {
    source: "Test Fixture",
    paper: "Hagiwara & Mita (LREC 2020)",
    sourceUrl: "https://example.com",
    archiveUrl: "https://example.com",
    totalCommitsScanned: 100,
    englishTypoEditsScanned: 50,
    extractedWordPairs: 40,
    singleEditPairs: 38,
    uniqueTargetWords: 3,
    totalConfusionEntries: 5,
    measuredFirstLetterRate: 0.033,
    measuredQwertyAdjacentSubRate: 0.65,
    minPairCount: 2,
    generatedBy: "test",
  },
  operationWeights: {
    substitution: 0.35,
    omission: 0.3,
    transposition: 0.2,
    insertion: 0.15,
  },
  words: {
    the: [
      ["teh", 100],
      ["hte", 80],
    ],
    receive: [["recieve", 50]],
    separate: [["seperate", 40]],
  },
};

function makeLongProse(repetitions: number): string {
  const paragraph =
    "The software engineers receive separate documentation updates every afternoon while reviewing production services and testing distributed systems across ordinary workstations.";
  return Array.from({ length: repetitions }, () => paragraph).join(" ");
}

describe("Stage 4 spelling typo generation", () => {
  it("computes exact character-level Levenshtein distance", () => {
    expect(levenshteinDistance("human", "humna")).toBe(2);
    expect(levenshteinDistance("check", "ceck")).toBe(1);
    expect(levenshteinDistance("receive", "recieve")).toBe(2);
    expect(levenshteinDistance("hello", "hallo")).toBe(1);
    expect(levenshteinDistance("same", "same")).toBe(0);
  });

  it("uses attested lookup with casing preservation and motor-slip fallback with paper citations", () => {
    const prose = makeLongProse(40);
    const spans = segmentProse(prose);
    const edits = collectSpellingEdits(spans, createRng(123), 0.0266, [], MINI_CORPUS);

    const attested = edits.filter((e) => e.operation === "attested-typo");
    const motor = edits.filter((e) => e.operation !== "attested-typo");

    expect(attested.length).toBeGreaterThan(5);
    expect(motor.length).toBeGreaterThan(10);

    for (const edit of attested) {
      expect(edit.citation).toContain("Hagiwara & Mita (2020)");
      expect(edit.attributionKind).toBe("paper");
    }
    for (const edit of motor) {
      expect(edit.citation).toContain("Kukich (1992)");
      expect(edit.attributionKind).toBe("paper");
    }

    const capitalizedThe = attested.find((e) => e.original === "The");
    if (capitalizedThe) {
      expect(capitalizedThe.replacement[0]).toBe(
        capitalizedThe.replacement[0]!.toUpperCase(),
      );
    }
  });

  it("enforces the combined ~3.3% Pollock & Zamora first-letter cap even when attested table has high first-letter confusion weight", () => {
    const prose = makeLongProse(250);
    const spans = segmentProse(prose);
    const edits = collectSpellingEdits(spans, createRng(999), 0.0266, [], MINI_CORPUS);

    expect(edits.length).toBeGreaterThan(200);
    const firstLetterChanges = edits.filter(
      (e) =>
        e.original[0]?.toLowerCase() !== e.replacement[0]?.toLowerCase(),
    );
    const rate = firstLetterChanges.length / edits.length;
    expect(rate).toBeLessThanOrEqual(0.048);
    expect(rate).toBeGreaterThan(0.01);
  });

  it("calibrates Stage 4 character-level Levenshtein UER to Dhakal et al. (2018) targets without forcing edits on short strings", () => {
    const prose = makeLongProse(300);
    const spans = segmentProse(prose);
    const mutableChars = spans
      .filter((s) => !s.protected)
      .reduce((acc, s) => acc + s.text.length, 0);

    const measureUer = (target: number, seed: number): number => {
      const edits = collectSpellingEdits(spans, createRng(seed), target, [], MINI_CORPUS);
      const dist = edits.reduce(
        (acc, e) => acc + levenshteinDistance(e.original, e.replacement),
        0,
      );
      return dist / mutableChars;
    };

    const monday = measureUer(0.0055, 7);
    const wednesday = measureUer(0.0117, 7);
    const friday = measureUer(0.0266, 7);

    expect(monday).toBeGreaterThan(0.004);
    expect(monday).toBeLessThan(0.0072);
    expect(wednesday).toBeGreaterThan(0.0095);
    expect(wednesday).toBeLessThan(0.014);
    expect(friday).toBeGreaterThan(0.024);
    expect(friday).toBeLessThan(0.03);
    expect(monday).toBeLessThan(wednesday);
    expect(wednesday).toBeLessThan(friday);

    const shortSpans = segmentProse("Hello.");
    let zeroEditSeeds = 0;
    for (let s = 1; s <= 50; s += 1) {
      const shortEdits = collectSpellingEdits(
        shortSpans,
        createRng(s),
        0.0117,
        [],
        MINI_CORPUS,
      );
      if (shortEdits.length === 0) {
        zeroEditSeeds += 1;
      }
    }
    expect(zeroEditSeeds).toBeGreaterThan(35);
  });

  it("does not split straight or curly-apostrophe contractions into standalone Stage 4 typo targets", () => {
    const prose = Array.from(
      { length: 80 },
      () =>
        "We're sure they're happy, you've seen it's working, and don't worry. We\u2019re sure they\u2019re ready, you\u2019ve seen it\u2019s fine, and don\u2019t panic.",
    ).join(" ");
    const spans = segmentProse(prose);
    const edits = collectSpellingEdits(spans, createRng(42), 0.08, [], MINI_CORPUS);

    for (const edit of edits) {
      expect(["we", "they", "you", "it", "don", "re", "ve", "ll", "nt"]).not.toContain(
        edit.original.toLowerCase(),
      );
    }
  });
});
