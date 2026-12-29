import { describe, expect, it } from "vitest";
import { collectAiTellEdits } from "../src/core/aiTells";
import { createRng } from "../src/core/prng";
import { segmentProse } from "../src/core/shield";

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

    expect(emDashEdits.length).toBeGreaterThanOrEqual(1);
    expect(quoteEdits.length).toBeGreaterThanOrEqual(3);

    for (const edit of [...emDashEdits, ...quoteEdits]) {
      expect(edit.attributionKind).toBe("heuristic");
      expect(edit.citation.toLowerCase()).toContain("formatting heuristic");
      expect(edit.citation).not.toContain("Kobak");
      expect(edit.citation).not.toContain("Liang");
    }
  });
});
