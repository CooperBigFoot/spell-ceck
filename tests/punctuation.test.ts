import { describe, expect, it } from "vitest";
import { createRng } from "../src/core/prng";
import { collectPunctuationEdits } from "../src/core/punctuation";
import { segmentProse } from "../src/core/shield";

describe("Stage 2 suboptimal punctuation and micro-grammar", () => {
  it("applies Lunsford & Lunsford (2008) Top-20 punctuation lapses with paper attribution", () => {
    const text = [
      "However, we don't ship real-time pipelines without testing, and it's clear that open-source tools help.",
      "Actually, we can't ignore this, so they're testing end-to-end builds. It works well.",
      "Finally, the API, which runs locally, stays fast.",
    ].join(" ");
    const spans = segmentProse(text);
    const edits = collectPunctuationEdits(spans, createRng(42), 10.0, 0.0, []);

    const paperEdits = edits.filter((e) => e.attributionKind === "paper");
    expect(paperEdits.length).toBeGreaterThanOrEqual(4);

    for (const edit of paperEdits) {
      expect(edit.citation).toContain("Lunsford & Lunsford (2008)");
      expect(edit.category).toBe("punctuation");
    }

    const operations = new Set(paperEdits.map((e) => e.operation));
    expect(operations.has("missing-intro-comma")).toBe(true);
    expect(operations.has("dropped-apostrophe")).toBe(true);
    expect(operations.has("hyphen-slip")).toBe(true);
  });

  it("labels semicolon and colon sloppiness explicitly as punctuation heuristics, never Lunsford", () => {
    const text = "The build passed; the deploy waited. Next step: ship the release.";
    const spans = segmentProse(text);
    const edits = collectPunctuationEdits(spans, createRng(9), 0.0, 1.0, []);

    expect(edits.length).toBeGreaterThanOrEqual(1);
    for (const edit of edits) {
      expect(edit.attributionKind).toBe("heuristic");
      expect(edit.citation.toLowerCase()).toContain("punctuation heuristic");
      expect(edit.citation).not.toContain("Lunsford");
    }
  });

  it("never matches across paragraph breaks or newlines and handles curly-apostrophe contractions", () => {
    const multiParagraph = [
      "We shipped the open-source developer toolkit.",
      "",
      "It works well right away.",
      "",
      "However, building a truly seamless experience isn\u2019t easy.",
      "Next step:",
      "deploy the release.",
    ].join("\n");
    const spans = segmentProse(multiParagraph);
    const edits = collectPunctuationEdits(spans, createRng(8), 10.0, 1.0, []);

    for (const edit of edits) {
      expect(edit.original).not.toContain("\n");
      expect(edit.replacement).not.toContain("\n");
    }
    const curlyContraction = edits.find(
      (e) => e.operation === "dropped-apostrophe" && e.original === "isn\u2019t",
    );
    expect(curlyContraction).toBeDefined();
    expect(curlyContraction!.replacement).toBe("isnt");
  });
});
