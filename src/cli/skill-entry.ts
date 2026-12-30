import { readFileSync, writeFileSync } from "node:fs";
import { humanize } from "../core/engine";
import { DEFAULT_PRESET, PRESET_ORDER } from "../core/presets";
import type { FeatureToggles, HumanizeResult, PresetId } from "../core/types";

type OutputFormat = "text" | "json" | "diff";

interface CliArgs {
  level: PresetId;
  seed: number;
  format: OutputFormat;
  inputPath?: string;
  outputPath?: string;
  toggles: FeatureToggles;
  help: boolean;
}

const HELP_TEXT = `spell-ceck — deterministic reverse spell-check engine

Usage:
  node spell-ceck.mjs [options] < input.md
  node spell-ceck.mjs --input draft.md [options]

Options:
  --level <preset>     monday-9am | wednesday-2pm | friday-5pm (default: wednesday-2pm)
  --seed <integer>     Deterministic PRNG seed (default: 1337)
  --format <fmt>       text | json | diff (default: text)
  --input <path>       Read text from file instead of stdin
  --output <path>      Write output to file instead of stdout
  --no-spelling        Disable Stage 4 spelling typos
  --no-punctuation     Disable Stage 2 punctuation & micro-grammar slips
  --no-ai-tells        Disable Stage 1 AI-tell scrubbing
  -h, --help           Show this help message
`;

function parseArgs(argv: readonly string[]): CliArgs {
  const args: CliArgs = {
    level: DEFAULT_PRESET,
    seed: 1337,
    format: "text",
    toggles: {
      spelling: true,
      punctuation: true,
      aiTells: true,
    },
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]!;
    if (token === "-h" || token === "--help") {
      args.help = true;
      continue;
    }
    if (token === "--no-spelling") {
      args.toggles.spelling = false;
      continue;
    }
    if (token === "--no-punctuation") {
      args.toggles.punctuation = false;
      continue;
    }
    if (token === "--no-ai-tells") {
      args.toggles.aiTells = false;
      continue;
    }
    if (token === "--level") {
      const value = argv[++i];
      if (!value || !(PRESET_ORDER as readonly string[]).includes(value)) {
        throw new Error(
          `Invalid --level "${value ?? ""}". Expected one of: ${PRESET_ORDER.join(", ")}`,
        );
      }
      args.level = value as PresetId;
      continue;
    }
    if (token === "--seed") {
      const value = argv[++i];
      const parsed = Number(value);
      if (!value || !Number.isFinite(parsed) || !Number.isInteger(parsed)) {
        throw new Error(`Invalid --seed "${value ?? ""}". Expected an integer.`);
      }
      args.seed = parsed;
      continue;
    }
    if (token === "--format") {
      const value = argv[++i];
      if (value !== "text" && value !== "json" && value !== "diff") {
        throw new Error(
          `Invalid --format "${value ?? ""}". Expected text, json, or diff.`,
        );
      }
      args.format = value;
      continue;
    }
    if (token === "--input") {
      const value = argv[++i];
      if (!value) {
        throw new Error("Missing path after --input.");
      }
      args.inputPath = value;
      continue;
    }
    if (token === "--output") {
      const value = argv[++i];
      if (!value) {
        throw new Error("Missing path after --output.");
      }
      args.outputPath = value;
      continue;
    }
    throw new Error(`Unknown option: ${token}`);
  }

  return args;
}

function formatDiffOutput(result: HumanizeResult): string {
  const lines: string[] = [
    `--- original`,
    `+++ humanized (level=${result.level} seed=${result.seed} edits=${result.stats.editCount} mistakes=${result.stats.mistakeCount} ai-tells=${result.stats.aiTellCount})`,
  ];
  const origLines = result.input.split("\n");
  const outLines = result.output.split("\n");
  const maxLines = Math.max(origLines.length, outLines.length);

  for (let i = 0; i < maxLines; i += 1) {
    const before = origLines[i];
    const after = outLines[i];
    if (before === after) {
      lines.push(` ${before ?? ""}`);
    } else {
      if (before !== undefined) {
        lines.push(`-${before}`);
      }
      if (after !== undefined) {
        lines.push(`+${after}`);
      }
    }
  }

  if (result.edits.length > 0) {
    lines.push("");
    lines.push("Provenance:");
    for (const edit of result.edits) {
      lines.push(
        `  [${edit.start}:${edit.end}] ${JSON.stringify(edit.original)} -> ${JSON.stringify(edit.replacement)} (${edit.operation} | ${edit.citation} | p=${edit.probability})`,
      );
    }
  }

  return `${lines.join("\n")}\n`;
}

function main(): number {
  let parsed: CliArgs;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (err) {
    process.stderr.write(`${(err as Error).message}\n`);
    return 1;
  }

  if (parsed.help) {
    process.stdout.write(HELP_TEXT);
    return 0;
  }

  let input: string;
  try {
    input = parsed.inputPath
      ? readFileSync(parsed.inputPath, "utf8")
      : readFileSync(0, "utf8");
  } catch (err) {
    process.stderr.write(`Failed to read input: ${(err as Error).message}\n`);
    return 1;
  }

  const result = humanize(input, {
    level: parsed.level,
    seed: parsed.seed,
    toggles: parsed.toggles,
  });

  let rendered: string;
  if (parsed.format === "json") {
    rendered = `${JSON.stringify(result, null, 2)}\n`;
  } else if (parsed.format === "diff") {
    rendered = formatDiffOutput(result);
  } else {
    rendered = result.output;
  }

  if (parsed.outputPath) {
    writeFileSync(parsed.outputPath, rendered, "utf8");
  } else {
    process.stdout.write(rendered);
  }

  return 0;
}

process.exitCode = main();
