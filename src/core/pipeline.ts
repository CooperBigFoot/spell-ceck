import { collectAiTellEdits } from "./aiTells";
import { levenshteinDistance } from "./levenshtein";
import { DEFAULT_PRESET, DEFAULT_TOGGLES, PRESETS } from "./presets";
import { createRng, normalizeSeed } from "./prng";
import { collectPunctuationEdits } from "./punctuation";
import { segmentProse } from "./shield";
import { collectSpellingEdits } from "./typos";
import type {
  CandidateEdit,
  EditSpan,
  FeatureToggles,
  HumanizeOptions,
  HumanizeResult,
  TypoCorpusData,
} from "./types";

interface LockedRange {
  start: number;
  end: number;
}

const DEFAULT_SEED = 1337;

function countWords(text: string): number {
  const matches = text.match(/\b[A-Za-z0-9']+\b/g);
  return matches ? matches.length : 0;
}

function acceptNonOverlapping(
  candidates: readonly CandidateEdit[],
  locked: LockedRange[],
  accepted: CandidateEdit[],
): void {
  const sorted = [...candidates].sort(
    (a, b) => a.origStart - b.origStart || a.origEnd - b.origEnd,
  );
  for (const edit of sorted) {
    if (edit.original === edit.replacement || edit.replacement.length === 0) {
      continue;
    }
    const overlaps = locked.some(
      (range) => edit.origStart < range.end && edit.origEnd > range.start,
    );
    if (overlaps) {
      continue;
    }
    locked.push({ start: edit.origStart, end: edit.origEnd });
    accepted.push(edit);
  }
}

export function runPipeline(
  input: string,
  options: HumanizeOptions,
  corpus: TypoCorpusData,
): HumanizeResult {
  const level = options.level ?? DEFAULT_PRESET;
  const preset = PRESETS[level];
  const seed = normalizeSeed(options.seed ?? DEFAULT_SEED);
  const toggles: FeatureToggles = {
    spelling: options.toggles?.spelling ?? DEFAULT_TOGGLES.spelling,
    punctuation: options.toggles?.punctuation ?? DEFAULT_TOGGLES.punctuation,
    aiTells: options.toggles?.aiTells ?? DEFAULT_TOGGLES.aiTells,
  };

  const spans = segmentProse(input);
  const wordCount = countWords(input);
  const mutableCharCount = spans
    .filter((span) => !span.protected)
    .reduce((acc, span) => acc + span.text.length, 0);

  if (!toggles.spelling && !toggles.punctuation && !toggles.aiTells) {
    return {
      input,
      output: input,
      seed,
      level,
      toggles,
      edits: [],
      stats: {
        editCount: 0,
        mistakeCount: 0,
        aiTellCount: 0,
        wordCount,
        mutableCharCount,
        stage4LevenshteinDistance: 0,
        stage4Uer: 0,
        stage4WordEdits: 0,
        stage4FirstLetterEdits: 0,
      },
    };
  }

  const locked: LockedRange[] = [];
  const accepted: CandidateEdit[] = [];

  if (toggles.aiTells) {
    const aiRng = createRng((seed ^ 0x243f6a88) >>> 0);
    const aiEdits = collectAiTellEdits(
      spans,
      aiRng,
      preset.aiTellProbability,
      preset.formattingHeuristicProbability,
    );
    acceptNonOverlapping(aiEdits, locked, accepted);
  }

  if (toggles.punctuation) {
    const punctRng = createRng((seed ^ 0x85a308d3) >>> 0);
    const punctEdits = collectPunctuationEdits(
      spans,
      punctRng,
      preset.punctuationRateMultiplier,
      preset.punctuationHeuristicProbability,
      locked,
    );
    acceptNonOverlapping(punctEdits, locked, accepted);
  }

  if (toggles.spelling) {
    const spellRng = createRng((seed ^ 0x13198a2e) >>> 0);
    const spellEdits = collectSpellingEdits(
      spans,
      spellRng,
      preset.targetUer,
      locked,
      corpus,
    );
    acceptNonOverlapping(spellEdits, locked, accepted);
  }

  accepted.sort((a, b) => a.origStart - b.origStart);

  let output = "";
  let inputCursor = 0;
  const outputEdits: EditSpan[] = [];
  let stage4LevenshteinDistance = 0;
  let stage4WordEdits = 0;
  let stage4FirstLetterEdits = 0;

  for (const edit of accepted) {
    output += input.slice(inputCursor, edit.origStart);
    const outStart = output.length;
    output += edit.replacement;
    const outEnd = output.length;
    inputCursor = edit.origEnd;

    outputEdits.push({
      original: edit.original,
      replacement: edit.replacement,
      start: outStart,
      end: outEnd,
      category: edit.category,
      operation: edit.operation,
      attributionKind: edit.attributionKind,
      citation: edit.citation,
      probability: edit.probability,
      seed,
    });

    if (edit.category === "spelling") {
      stage4WordEdits += 1;
      stage4LevenshteinDistance += levenshteinDistance(
        edit.original,
        edit.replacement,
      );
      if (
        edit.original[0]?.toLowerCase() !== edit.replacement[0]?.toLowerCase()
      ) {
        stage4FirstLetterEdits += 1;
      }
    }
  }

  output += input.slice(inputCursor);

  const stage4Uer =
    mutableCharCount > 0 ? stage4LevenshteinDistance / mutableCharCount : 0;
  const aiTellCount = outputEdits.filter(
    (edit) => edit.category === "ai-tell",
  ).length;
  const mistakeCount = outputEdits.length - aiTellCount;

  return {
    input,
    output,
    seed,
    level,
    toggles,
    edits: outputEdits,
    stats: {
      editCount: outputEdits.length,
      mistakeCount,
      aiTellCount,
      wordCount,
      mutableCharCount,
      stage4LevenshteinDistance,
      stage4Uer,
      stage4WordEdits,
      stage4FirstLetterEdits,
    },
  };
}
