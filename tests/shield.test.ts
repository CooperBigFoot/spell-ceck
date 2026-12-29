import { describe, expect, it } from "vitest";
import { segmentProse } from "../src/core/shield";

function protectedTexts(input: string): string[] {
  return segmentProse(input)
    .filter((span) => span.protected)
    .map((span) => span.text);
}

function mutableText(input: string): string {
  return segmentProse(input)
    .filter((span) => !span.protected)
    .map((span) => span.text)
    .join("");
}

describe("Stage 0 structure-aware prose shield", () => {
  it("reconstructs the exact original input from ordered contiguous spans", () => {
    const doc = [
      "# Heading Title",
      "",
      "Check `inline_code()` and [our docs](https://example.com/path/to/doc) for details.",
      "",
      "```ts",
      "const delve = 'meticulous';",
      "```",
      "",
      "Ordinary prose uses and/or, input/output, and 24/7 freely.",
    ].join("\n");

    const spans = segmentProse(doc);
    expect(spans.map((s) => s.text).join("")).toBe(doc);
    let cursor = 0;
    for (const span of spans) {
      expect(span.start).toBe(cursor);
      expect(span.end).toBe(cursor + span.text.length);
      cursor = span.end;
    }
  });

  it("protects fenced code blocks with backticks and tildes", () => {
    const doc = [
      "Before fence.",
      "```python",
      "def delve():",
      "    return 'intricate'",
      "```",
      "Between fences.",
      "~~~bash",
      "echo crucial",
      "~~~",
      "After fence.",
    ].join("\n");

    const mut = mutableText(doc);
    expect(mut).toContain("Before fence.");
    expect(mut).toContain("Between fences.");
    expect(mut).toContain("After fence.");
    expect(mut).not.toContain("def delve");
    expect(mut).not.toContain("echo crucial");
  });

  it("protects true Markdown indented code blocks after blank lines but not normal pasted prose", () => {
    const doc = [
      "Here is a code block:",
      "",
      "    const pivotal = true;",
      "    return pivotal;",
      "",
      "Back to prose.",
      "    Continued indented paragraph line without preceding blank line.",
    ].join("\n");

    const mut = mutableText(doc);
    expect(mut).not.toContain("const pivotal = true;");
    expect(mut).not.toContain("return pivotal;");
    expect(mut).toContain("Back to prose.");
    expect(mut).toContain("Continued indented paragraph line");
  });

  it("protects inline code, URLs, emails, real file paths, HTML tags, mentions, and hashtags", () => {
    const doc =
      "Email dev@example.com or visit https://cooperbigfoot.github.io/spell-ceck/docs and edit ./src/core/engine.ts or /etc/hosts with `npm run build` and <CodeBlock prop='x'>content</CodeBlock> cc @cooper #opensource.";

    const prot = protectedTexts(doc);
    expect(prot).toContain("dev@example.com");
    expect(prot).toContain("https://cooperbigfoot.github.io/spell-ceck/docs");
    expect(prot).toContain("./src/core/engine.ts");
    expect(prot).toContain("/etc/hosts");
    expect(prot).toContain("`npm run build`");
    expect(prot).toContain("<CodeBlock prop='x'>");
    expect(prot).toContain("</CodeBlock>");
    expect(prot).toContain("@cooper");
    expect(prot).toContain("#opensource");

    const mut = mutableText(doc);
    expect(mut).toContain("content");
  });

  it("keeps Markdown link labels mutable while protecting link URLs", () => {
    const doc = "Read [our meticulous technical guide](https://example.com/delve/guide) now.";
    const prot = protectedTexts(doc);
    const mut = mutableText(doc);

    expect(mut).toContain("our meticulous technical guide");
    expect(mut).not.toContain("https://example.com/delve/guide");
    expect(prot.some((p) => p.includes("https://example.com/delve/guide"))).toBe(true);
  });

  it("protects Markdown structural markers including headings, lists, blockquotes, and tables", () => {
    const doc = [
      "## Section Heading",
      "- Bullet item one",
      "1. Numbered item",
      "> Quoted prose here",
      "| Column A | Column B |",
      "| --- | --- |",
      "| Cell prose | Other cell |",
    ].join("\n");

    const mut = mutableText(doc);
    expect(mut).toContain("Section Heading");
    expect(mut).toContain("Bullet item one");
    expect(mut).toContain("Numbered item");
    expect(mut).toContain("Quoted prose here");
    expect(mut).toContain("Cell prose");
    expect(mut).not.toContain("## ");
    expect(mut).not.toContain("| --- | --- |");
  });

  it("does not falsely protect ordinary prose slashes such as and/or, input/output, and 24/7", () => {
    const doc = "Support and/or logic, input/output pipelines, and 24/7 reliability.";
    const mut = mutableText(doc);

    expect(mut).toContain("and/or");
    expect(mut).toContain("input/output");
    expect(mut).toContain("24/7");
  });

  it("protects parenthesized bare URLs and Markdown link targets while trimming unbalanced outer parens", () => {
    const doc =
      "See https://en.wikipedia.org/wiki/Python_(meticulous) and (visit https://example.com/delve/docs) plus [the guide](https://example.com/foo_(bar)/meticulous/delve).";
    const prot = protectedTexts(doc);
    const mut = mutableText(doc);

    expect(prot).toContain("https://en.wikipedia.org/wiki/Python_(meticulous)");
    expect(prot).toContain("https://example.com/delve/docs");
    expect(prot.some((p) => p.includes("https://example.com/foo_(bar)/meticulous/delve"))).toBe(true);
    expect(mut).toContain("the guide");
    expect(mut).not.toContain("meticulous");
    expect(mut).not.toContain("delve");
  });

  it("handles long unclosed Markdown links in linear time without catastrophic backtracking", () => {
    const unclosed = `[my link](https://example.com/${"a".repeat(2000)}`;
    const start = performance.now();
    const spans = segmentProse(unclosed);
    const elapsedMs = performance.now() - start;

    expect(elapsedMs).toBeLessThan(200);
    expect(spans.map((s) => s.text).join("")).toBe(unclosed);
    expect(spans.some((s) => s.protected && s.text.startsWith("https://example.com/"))).toBe(
      true,
    );
  });
});
