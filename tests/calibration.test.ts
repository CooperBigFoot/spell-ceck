import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { TYPO_CORPUS, humanize } from "../src/core";
import { SAMPLE_PROMPTS } from "../src/web/examples";

const LARGE_PROSE_CORPUS = Array.from(
  { length: 320 },
  () =>
    "Software teams write release notes, design reviews, architecture proposals, and incident summaries every single week. Even careful engineers leave occasional typos when typing quickly between meetings, reviewing pull requests, or answering questions in shared channels. Standard keyboard layouts create predictable finger slips alongside common spelling confusions found across public repositories.",
).join(" ");

describe("Compiled empirical corpus and Dhakal / Pollock-Zamora calibration", () => {
  it("bundles a compact empirical JSON table under 150 KB gzipped with verified metadata", () => {
    const rawJson = readFileSync(
      resolve(process.cwd(), "src/data/typo-corpus.json"),
    );
    const gzippedKb = gzipSync(rawJson).byteLength / 1024;

    expect(gzippedKb).toBeLessThanOrEqual(150);
    expect(TYPO_CORPUS.meta.totalCommitsScanned).toBeGreaterThan(10000);
    expect(TYPO_CORPUS.meta.extractedWordPairs).toBeGreaterThan(5000);
    expect(TYPO_CORPUS.meta.uniqueTargetWords).toBeGreaterThan(500);
    expect(Object.keys(TYPO_CORPUS.words).length).toBe(
      TYPO_CORPUS.meta.uniqueTargetWords,
    );
  });

  it("matches recalibrated Dhakal et al. (2018) Stage 4 character UER targets across presets", () => {
    const monday = humanize(LARGE_PROSE_CORPUS, {
      level: "monday-9am",
      seed: 42,
      toggles: { spelling: true, punctuation: false, aiTells: false },
    });
    const wednesday = humanize(LARGE_PROSE_CORPUS, {
      level: "wednesday-2pm",
      seed: 42,
      toggles: { spelling: true, punctuation: false, aiTells: false },
    });
    const friday = humanize(LARGE_PROSE_CORPUS, {
      level: "friday-5pm",
      seed: 42,
      toggles: { spelling: true, punctuation: false, aiTells: false },
    });

    expect(monday.stats.stage4Uer).toBeGreaterThan(0.0012);
    expect(monday.stats.stage4Uer).toBeLessThan(0.003);

    expect(wednesday.stats.stage4Uer).toBeGreaterThan(0.0038);
    expect(wednesday.stats.stage4Uer).toBeLessThan(0.0065);

    expect(friday.stats.stage4Uer).toBeGreaterThan(0.0095);
    expect(friday.stats.stage4Uer).toBeLessThan(0.014);

    expect(monday.stats.stage4Uer).toBeLessThan(wednesday.stats.stage4Uer);
    expect(wednesday.stats.stage4Uer).toBeLessThan(friday.stats.stage4Uer);
  });

  it("holds combined Stage 4 first-letter error rate near Pollock & Zamora 3.3% bound", () => {
    const friday = humanize(LARGE_PROSE_CORPUS, {
      level: "friday-5pm",
      seed: 1337,
      toggles: { spelling: true, punctuation: false, aiTells: false },
    });

    expect(friday.stats.stage4WordEdits).toBeGreaterThan(800);
    const rate =
      friday.stats.stage4FirstLetterEdits / friday.stats.stage4WordEdits;
    expect(rate).toBeLessThanOrEqual(0.045);
    expect(rate).toBeGreaterThan(0.015);
  });

  it("produces gentle, well-ordered edit counts on the default 71-word LinkedIn sample", () => {
    const sample = SAMPLE_PROMPTS[0]!.text;
    const meanEdits = (level: "monday-9am" | "wednesday-2pm" | "friday-5pm") => {
      let total = 0;
      for (let seed = 1; seed <= 100; seed += 1) {
        total += humanize(sample, { level, seed }).edits.length;
      }
      return total / 100;
    };

    const mondayMean = meanEdits("monday-9am");
    const wednesdayMean = meanEdits("wednesday-2pm");
    const fridayMean = meanEdits("friday-5pm");

    expect(mondayMean).toBeGreaterThanOrEqual(1.5);
    expect(mondayMean).toBeLessThanOrEqual(4.8);

    expect(wednesdayMean).toBeGreaterThanOrEqual(4.5);
    expect(wednesdayMean).toBeLessThanOrEqual(9.5);

    expect(fridayMean).toBeGreaterThanOrEqual(10);
    expect(fridayMean).toBeLessThanOrEqual(17);

    expect(mondayMean).toBeLessThan(wednesdayMean);
    expect(wednesdayMean).toBeLessThan(fridayMean);
  });

  it("preserves pure statistical sampling without artificial minEdits>=1 floors on short text", () => {
    let zeroEditRuns = 0;
    for (let seed = 1; seed <= 40; seed += 1) {
      const res = humanize("Quick note.", { level: "wednesday-2pm", seed });
      if (res.edits.length === 0) {
        zeroEditRuns += 1;
      }
    }
    expect(zeroEditRuns).toBeGreaterThan(25);
  });
});
