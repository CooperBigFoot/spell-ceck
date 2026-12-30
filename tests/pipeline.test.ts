import { describe, expect, it } from "vitest";
import { runPipeline } from "../src/core/pipeline";
import type { TypoCorpusData } from "../src/core/types";

const FIXTURE_CORPUS: TypoCorpusData = {
  meta: {
    source: "Fixture",
    paper: "Hagiwara & Mita (LREC 2020)",
    sourceUrl: "https://example.com",
    archiveUrl: "https://example.com",
    totalCommitsScanned: 10,
    englishTypoEditsScanned: 10,
    extractedWordPairs: 10,
    singleEditPairs: 10,
    uniqueTargetWords: 3,
    totalConfusionEntries: 4,
    measuredFirstLetterRate: 0.03,
    measuredQwertyAdjacentSubRate: 0.6,
    minPairCount: 2,
    generatedBy: "test",
  },
  operationWeights: {
    substitution: 0.38,
    omission: 0.28,
    transposition: 0.19,
    insertion: 0.15,
  },
  words: {
    the: [
      ["teh", 100],
      ["hte", 20],
    ],
    documentation: [["documetation", 40]],
    performance: [["performace", 30]],
  },
};

describe("Stage 5 full pipeline and provenance invariants", () => {
  it("returns an exact unmodified pass-through with 0 mistakes when all toggles are disabled", () => {
    const text =
      "However, let's delve into this meticulous documentation — it's crucial for performance.";
    const result = runPipeline(
      text,
      {
        level: "friday-5pm",
        seed: 42,
        toggles: { spelling: false, punctuation: false, aiTells: false },
      },
      FIXTURE_CORPUS,
    );

    expect(result.output).toBe(text);
    expect(result.edits).toEqual([]);
    expect(result.stats.editCount).toBe(0);
    expect(result.stats.mistakeCount).toBe(0);
    expect(result.stats.aiTellCount).toBe(0);
    expect(result.stats.stage4LevenshteinDistance).toBe(0);
    expect(result.stats.stage4Uer).toBe(0);
  });

  it("emits strictly non-overlapping output-indexed spans and separates mistakes from AI-tell edits in stats", () => {
    const text = [
      "However, we should delve into this meticulous real-time documentation \u2014 today it's crucial, and it showcases our performance.",
      "Actually, teams don't utilize intricate open-source pipelines; they want predictable builds.",
    ].join(" ");

    let sawSentenceSplit = false;

    for (let seed = 2025; seed < 2045; seed += 1) {
      const result = runPipeline(
        text,
        { level: "friday-5pm", seed },
        FIXTURE_CORPUS,
      );

      const expectedAiTells = result.edits.filter(
        (e) => e.category === "ai-tell",
      ).length;
      const expectedMistakes = result.edits.filter(
        (e) => e.category === "spelling" || e.category === "punctuation",
      ).length;

      expect(result.stats.editCount).toBe(result.edits.length);
      expect(result.stats.aiTellCount).toBe(expectedAiTells);
      expect(result.stats.mistakeCount).toBe(expectedMistakes);
      expect(result.stats.mistakeCount + result.stats.aiTellCount).toBe(
        result.stats.editCount,
      );

      let prevEnd = 0;
      for (const edit of result.edits) {
        expect(edit.start).toBeGreaterThanOrEqual(prevEnd);
        expect(edit.end).toBeGreaterThan(edit.start);
        expect(result.output.slice(edit.start, edit.end)).toBe(edit.replacement);
        expect(edit.seed).toBe(seed);
        if (
          edit.operation === "em-dash-downgrade" &&
          edit.replacement === ". Today"
        ) {
          sawSentenceSplit = true;
        }
        prevEnd = edit.end;
      }
    }

    expect(sawSentenceSplit).toBe(true);
  });

  it("leaves protected Markdown structures byte-identical while mutating surrounding prose", () => {
    const markdown = [
      "# Release Notes",
      "",
      "However, we should delve into `const meticulous = true;` and read [the meticulous guide](https://example.com/delve/meticulous.md) with and/or options.",
      "",
      "```ts",
      "export function delveIntoRealm(crucial: boolean) {",
      "  return crucial ? 'pivotal' : 'intricate';",
      "}",
      "```",
      "",
      "| Feature | Status |",
      "| --- | --- |",
      "| Real-time performance | Ready via `./src/core/engine.ts` for @cooper #launch |",
    ].join("\n");

    const result = runPipeline(
      markdown,
      { level: "friday-5pm", seed: 77 },
      FIXTURE_CORPUS,
    );

    expect(result.output).toContain("`const meticulous = true;`");
    expect(result.output).toContain("(https://example.com/delve/meticulous.md)");
    expect(result.output).toContain(
      "export function delveIntoRealm(crucial: boolean) {\n  return crucial ? 'pivotal' : 'intricate';\n}",
    );
    expect(result.output).toContain("| --- | --- |");
    expect(result.output).toContain("`./src/core/engine.ts`");
    expect(result.output).toContain("@cooper");
    expect(result.output).toContain("#launch");
    expect(result.edits.length).toBeGreaterThan(0);
  });

  it("produces byte-identical output and identical spans for identical inputs and seeds", () => {
    const text =
      "We leverage comprehensive documentation to showcase pivotal performance improvements across distributed teams.";
    const a = runPipeline(text, { level: "wednesday-2pm", seed: 555 }, FIXTURE_CORPUS);
    const b = runPipeline(text, { level: "wednesday-2pm", seed: 555 }, FIXTURE_CORPUS);
    const c = runPipeline(text, { level: "wednesday-2pm", seed: 556 }, FIXTURE_CORPUS);

    expect(a).toEqual(b);
    expect(a.seed).toBe(555);
    expect(c.seed).toBe(556);
  });
});
