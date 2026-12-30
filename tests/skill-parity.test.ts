import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { humanize } from "../src/core";

const SKILL_SCRIPT = resolve(
  process.cwd(),
  "skills/spell-ceck/scripts/spell-ceck.mjs",
);
const SKILL_MD = resolve(process.cwd(), "skills/spell-ceck/SKILL.md");
const BUNDLE_CHECK_SCRIPT = resolve(process.cwd(), "scripts/bundle-skill.mjs");

const SAMPLE_MARKDOWN = [
  "# Weekly Engineering Update",
  "",
  "However, we should delve into our open-source architecture — it's crucial for real-time reliability and/or latency.",
  "",
  "```ts",
  "const meticulous = 'untouched';",
  "```",
  "",
  "See [the comprehensive docs](https://example.com/delve/docs) and `src/core/engine.ts`.",
].join("\n");

describe("Agent Skill package and core engine parity", () => {
  it("passes zero-drift bundle check against src/core", () => {
    const stdout = execFileSync("node", [BUNDLE_CHECK_SCRIPT, "--check"], {
      encoding: "utf8",
    });
    expect(stdout).toContain("parity check passed");
  });

  it("matches browser engine output and provenance spans byte-for-byte via stdin", () => {
    const expected = humanize(SAMPLE_MARKDOWN, {
      level: "friday-5pm",
      seed: 2026,
    });

    const cliJsonRaw = execFileSync(
      "node",
      [SKILL_SCRIPT, "--level", "friday-5pm", "--seed", "2026", "--format", "json"],
      {
        input: SAMPLE_MARKDOWN,
        encoding: "utf8",
      },
    );
    const cliResult = JSON.parse(cliJsonRaw);
    expect(cliResult).toEqual(expected);

    const cliText = execFileSync(
      "node",
      [SKILL_SCRIPT, "--level", "friday-5pm", "--seed", "2026"],
      {
        input: SAMPLE_MARKDOWN,
        encoding: "utf8",
      },
    );
    expect(cliText).toBe(expected.output);
  });

  it("supports file input, feature disable flags, and diff output non-interactively", () => {
    const dir = mkdtempSync(join(tmpdir(), "spell-ceck-test-"));
    try {
      const inputPath = join(dir, "draft.md");
      writeFileSync(inputPath, SAMPLE_MARKDOWN, "utf8");

      const passthrough = execFileSync(
        "node",
        [
          SKILL_SCRIPT,
          "--input",
          inputPath,
          "--no-spelling",
          "--no-punctuation",
          "--no-ai-tells",
        ],
        { encoding: "utf8" },
      );
      expect(passthrough).toBe(SAMPLE_MARKDOWN);

      const diffOut = execFileSync(
        "node",
        [
          SKILL_SCRIPT,
          "--input",
          inputPath,
          "--level",
          "wednesday-2pm",
          "--seed",
          "1337",
          "--format",
          "diff",
        ],
        { encoding: "utf8" },
      );
      expect(diffOut).toContain("--- original");
      expect(diffOut).toContain("+++ humanized");
      expect(diffOut).toMatch(/edits=\d+ mistakes=\d+ ai-tells=\d+/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("declares valid Agent Skills frontmatter, recalibrated presets, and Node >= 18 compatibility in SKILL.md", () => {
    const content = readFileSync(SKILL_MD, "utf8");
    expect(content).toMatch(/^---\n[\s\S]*?\n---/);
    expect(content).toContain("name: spell-ceck");
    expect(content).toMatch(/compatibility:.*Node\.js >= 18/);
    expect(content).toContain("scripts/spell-ceck.mjs");
    expect(content).toContain("0.20%");
    expect(content).toContain("0.50%");
    expect(content).toContain("1.17%");
    expect(content).not.toContain("0.55%");
    expect(content).not.toContain("2.66%");
  });
});
