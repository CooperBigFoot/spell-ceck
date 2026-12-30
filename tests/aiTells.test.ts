import { describe, expect, it } from "vitest";
import { collectAiTellEdits } from "../src/core/aiTells";
import { createRng } from "../src/core/prng";
import { segmentProse } from "../src/core/shield";

function applyCandidateEdits(
  text: string,
  edits: ReturnType<typeof collectAiTellEdits>,
): string {
  const sorted = [...edits].sort((a, b) => a.origStart - b.origStart);
  let out = "";
  let cursor = 0;
  for (const edit of sorted) {
    out += text.slice(cursor, edit.origStart) + edit.replacement;
    cursor = edit.origEnd;
  }
  return out + text.slice(cursor);
}

describe("Stage 1 AI-tell scrubbing", () => {
  it("replaces Kobak et al. (2025) excess LLM vocabulary while preserving capitalization", () => {
    const text = "Delve into this intricate, meticulous realm to showcase pivotal results.";
    const spans = segmentProse(text);
    const edits = collectAiTellEdits(spans, createRng(1), 1.0, 1.0);

    const lexicalEdits = edits.filter((e) => e.operation === "lexical-swap");
    expect(lexicalEdits.length).toBeGreaterThanOrEqual(5);

    const delveEdit = lexicalEdits.find((e) => e.original === "Delve");
    expect(delveEdit).toBeDefined();
    expect(delveEdit!.replacement[0]).toBe(delveEdit!.replacement[0]!.toUpperCase());
    expect(delveEdit!.attributionKind).toBe("paper");
    expect(delveEdit!.citation).toContain("Kobak et al. (2025)");
  });

  it("labels em-dash downgrades and smart-quote flattening explicitly as formatting heuristics", () => {
    const text = "We built this \u2014 honestly \u2014 for \u201creal people\u201d who don\u2019t care.";
    const spans = segmentProse(text);
    const edits = collectAiTellEdits(spans, createRng(7), 1.0, 1.0);

    const emDashEdits = edits.filter((e) => e.operation === "em-dash-downgrade");
    const quoteEdits = edits.filter((e) => e.operation === "smart-quote-flatten");

    expect(emDashEdits.length).toBe(2);
    expect(quoteEdits.length).toBeGreaterThanOrEqual(3);

    for (const edit of [...emDashEdits, ...quoteEdits]) {
      expect(edit.attributionKind).toBe("heuristic");
      expect(edit.citation.toLowerCase()).toContain("formatting heuristic");
      expect(edit.citation).not.toContain("Kobak");
      expect(edit.citation).not.toContain("Liang");
    }
  });

  it("replaces paired parenthetical em dashes atomically with commas and never emits dashes", () => {
    const text = "We built this \u2014 honestly \u2014 for real people.";
    const spans = segmentProse(text);
    let bothReplaced = 0;
    let neitherReplaced = 0;

    for (let seed = 1; seed <= 100; seed += 1) {
      const edits = collectAiTellEdits(spans, createRng(seed), 0, 0.5);
      const emEdits = edits.filter((e) => e.operation === "em-dash-downgrade");

      expect([0, 2]).toContain(emEdits.length);
      if (emEdits.length === 2) {
        bothReplaced += 1;
        for (const edit of emEdits) {
          expect(edit.replacement).toBe(", ");
          expect(edit.replacement).not.toMatch(/[-\u2013\u2014]/);
        }
        expect(applyCandidateEdits(text, edits)).toBe(
          "We built this, honestly, for real people.",
        );
      } else {
        neitherReplaced += 1;
      }
    }

    expect(bothReplaced).toBeGreaterThan(20);
    expect(neitherReplaced).toBeGreaterThan(20);
  });

  it("replaces unpaired em dashes with commas or capitalized sentence splits, falling back to commas when no lowercase word follows", () => {
    const lowerText = "We are starting a new chapter \u2014 today we're launching.";
    const lowerSpans = segmentProse(lowerText);
    let commaCount = 0;
    let splitCount = 0;

    for (let seed = 1; seed <= 100; seed += 1) {
      const edits = collectAiTellEdits(lowerSpans, createRng(seed), 0, 1.0);
      const emEdits = edits.filter((e) => e.operation === "em-dash-downgrade");
      expect(emEdits).toHaveLength(1);
      const edit = emEdits[0]!;
      expect(edit.replacement).not.toMatch(/[-\u2013\u2014]/);

      const out = applyCandidateEdits(lowerText, edits);
      if (edit.replacement === ", ") {
        commaCount += 1;
        expect(out).toBe("We are starting a new chapter, today we're launching.");
      } else {
        splitCount += 1;
        expect(edit.original).toBe(" \u2014 today");
        expect(edit.replacement).toBe(". Today");
        expect(out).toBe("We are starting a new chapter. Today we're launching.");
      }
    }

    expect(commaCount).toBeGreaterThan(20);
    expect(splitCount).toBeGreaterThan(20);

    const fallbackCases = [
      "We are starting a new chapter \u2014 Today we're launching.",
      "We are starting a new chapter \u2014 2025 is here.",
      "We are starting a new chapter \u2014 `npm test` runs fast.",
      "We are starting a new chapter \u2014 iOS support arrives.",
    ];
    for (const sample of fallbackCases) {
      const spans = segmentProse(sample);
      for (let seed = 1; seed <= 30; seed += 1) {
        const edits = collectAiTellEdits(spans, createRng(seed), 0, 1.0);
        const emEdits = edits.filter((e) => e.operation === "em-dash-downgrade");
        expect(emEdits).toHaveLength(1);
        expect(emEdits[0]!.replacement).toBe(", ");
      }
    }
  });

  it("emits strictly non-overlapping candidates when an unpaired em dash precedes a lexical swap word", () => {
    const text = "A new chapter \u2014 delving into systems quickly.";
    const spans = segmentProse(text);

    for (let seed = 1; seed <= 50; seed += 1) {
      const edits = collectAiTellEdits(spans, createRng(seed), 1.0, 1.0);
      const sorted = [...edits].sort((a, b) => a.origStart - b.origStart);
      for (let i = 1; i < sorted.length; i += 1) {
        expect(sorted[i]!.origStart).toBeGreaterThanOrEqual(sorted[i - 1]!.origEnd);
      }
    }
  });

  it("avoids awkward lexical collisions and part-of-speech mismatches", () => {
    const cases = [
      {
        input: "It is crucial to delve into the intricate details and nuanced details.",
        forbidden: /\bdetailed details\b/i,
      },
      {
        input: "This meticulous effort is a testament to what happens next.",
        forbidden: /\ba (?:sign|proof) to\b/i,
      },
      {
        input: "We've streamlined the end-to-end deployment pipeline.",
        forbidden: /\bwe've cleaner\b/i,
      },
      {
        input: "Understanding latency is paramount.",
        forbidden: /\bis top\b/i,
      },
    ];

    for (const testCase of cases) {
      const spans = segmentProse(testCase.input);
      for (let seed = 1; seed <= 100; seed += 1) {
        const edits = collectAiTellEdits(spans, createRng(seed), 1.0, 0);
        const out = applyCandidateEdits(testCase.input, edits);
        expect(out).not.toMatch(testCase.forbidden);
      }
    }
  });
});
