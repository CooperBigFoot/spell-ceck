import { matchCasing } from "./casing";
import { levenshteinDistance } from "./levenshtein";
import type { Rng } from "./prng";
import { sampleQwertyNeighbor } from "./qwerty";
import type {
  CandidateEdit,
  EditOperation,
  TextSpan,
  TypoCorpusData,
} from "./types";

interface LockedRange {
  start: number;
  end: number;
}

interface WordToken {
  word: string;
  lower: string;
  start: number;
  end: number;
}

export const POLLOCK_ZAMORA_FIRST_LETTER_RATE = 0.033;

const ATTESTED_MIX_WEIGHT = 0.9;
const WORD_RE = /(?<![A-Za-z'\u2018\u2019])\b[A-Za-z]{2,}\b(?![A-Za-z'\u2018\u2019])/g;

function overlapsLocked(
  start: number,
  end: number,
  locked: readonly LockedRange[],
): boolean {
  return locked.some((range) => start < range.end && end > range.start);
}

function sampleWeightedVariant(
  variants: readonly [string, number][],
  rng: Rng,
): [string, number] {
  let total = 0;
  for (const [, count] of variants) {
    total += count;
  }
  let roll = rng() * total;
  for (const entry of variants) {
    roll -= entry[1];
    if (roll <= 0) {
      return entry;
    }
  }
  return variants[variants.length - 1]!;
}

function expectedMotorEditDistance(corpus: TypoCorpusData): number {
  const { substitution, omission, transposition, insertion } =
    corpus.operationWeights;
  const total = substitution + omission + transposition + insertion || 1;
  return (substitution + omission + insertion + 2 * transposition) / total;
}

function expectedWordEditDistance(
  lower: string,
  corpus: TypoCorpusData,
  motorExpected: number,
): number {
  const entries = corpus.words[lower];
  if (!entries || entries.length === 0) {
    return motorExpected;
  }
  const sameFirst = entries.filter(([variant]) => variant[0] === lower[0]);
  if (sameFirst.length === 0) {
    return motorExpected;
  }
  let totalWeight = 0;
  let weightedDist = 0;
  for (const [variant, count] of sameFirst) {
    totalWeight += count;
    weightedDist += count * levenshteinDistance(lower, variant);
  }
  const attestedMean = weightedDist / totalWeight;
  return (
    ATTESTED_MIX_WEIGHT * attestedMean + (1 - ATTESTED_MIX_WEIGHT) * motorExpected
  );
}

function sampleOperation(
  weights: TypoCorpusData["operationWeights"],
  rng: Rng,
): "substitution" | "omission" | "transposition" | "insertion" {
  const ops: ReadonlyArray<
    ["substitution" | "omission" | "transposition" | "insertion", number]
  > = [
    ["substitution", weights.substitution],
    ["omission", weights.omission],
    ["transposition", weights.transposition],
    ["insertion", weights.insertion],
  ];
  let total = 0;
  for (const [, w] of ops) {
    total += w;
  }
  let roll = rng() * (total || 1);
  for (const [op, w] of ops) {
    roll -= w;
    if (roll <= 0) {
      return op;
    }
  }
  return "substitution";
}

function applyMotorSlip(
  lower: string,
  allowFirstLetter: boolean,
  weights: TypoCorpusData["operationWeights"],
  rng: Rng,
): { typo: string; operation: EditOperation } | null {
  const len = lower.length;
  if (len < 2) {
    return null;
  }

  let op = sampleOperation(weights, rng);
  if (allowFirstLetter) {
    if (op === "omission" && len < 3) {
      op = "substitution";
    }
    if (op === "transposition" && lower[0] === lower[1]) {
      op = "substitution";
    }

    if (op === "substitution") {
      const replacement = sampleQwertyNeighbor(lower[0]!, rng);
      if (replacement !== lower[0]) {
        return { typo: replacement + lower.slice(1), operation: "substitution" };
      }
      return null;
    }
    if (op === "omission") {
      const typo = lower.slice(1);
      if (typo[0] !== lower[0]) {
        return { typo, operation: "omission" };
      }
      const replacement = sampleQwertyNeighbor(lower[0]!, rng);
      return replacement !== lower[0]
        ? { typo: replacement + lower.slice(1), operation: "substitution" }
        : null;
    }
    if (op === "transposition") {
      return {
        typo: lower[1]! + lower[0]! + lower.slice(2),
        operation: "transposition",
      };
    }
    const inserted = sampleQwertyNeighbor(lower[0]!, rng);
    if (inserted !== lower[0]) {
      return { typo: inserted + lower, operation: "insertion" };
    }
    return null;
  }

  if (op === "transposition" && len < 3) {
    op = "substitution";
  }
  if (op === "omission" && len < 3) {
    op = "substitution";
  }

  if (op === "transposition") {
    const validPositions: number[] = [];
    for (let i = 1; i < len - 1; i += 1) {
      if (lower[i] !== lower[i + 1]) {
        validPositions.push(i);
      }
    }
    if (validPositions.length > 0) {
      const idx =
        validPositions[Math.floor(rng() * validPositions.length)]!;
      return {
        typo:
          lower.slice(0, idx) +
          lower[idx + 1]! +
          lower[idx]! +
          lower.slice(idx + 2),
        operation: "transposition",
      };
    }
    op = "substitution";
  }

  if (op === "omission") {
    const idx = 1 + Math.floor(rng() * (len - 1));
    return {
      typo: lower.slice(0, idx) + lower.slice(idx + 1),
      operation: "omission",
    };
  }

  if (op === "insertion") {
    const anchorIdx = Math.floor(rng() * len);
    const neighbor = sampleQwertyNeighbor(lower[anchorIdx]!, rng);
    const insertAt = anchorIdx + 1;
    return {
      typo: lower.slice(0, insertAt) + neighbor + lower.slice(insertAt),
      operation: "insertion",
    };
  }

  const idx = 1 + Math.floor(rng() * (len - 1));
  const neighbor = sampleQwertyNeighbor(lower[idx]!, rng);
  if (neighbor === lower[idx]) {
    return null;
  }
  return {
    typo: lower.slice(0, idx) + neighbor + lower.slice(idx + 1),
    operation: "substitution",
  };
}

export function collectSpellingEdits(
  spans: readonly TextSpan[],
  rng: Rng,
  targetUer: number,
  lockedRanges: readonly LockedRange[],
  corpus: TypoCorpusData,
): CandidateEdit[] {
  if (targetUer <= 0) {
    return [];
  }

  const tokens: WordToken[] = [];
  let mutableCharCount = 0;

  for (const span of spans) {
    if (span.protected) {
      continue;
    }
    mutableCharCount += span.text.length;
    WORD_RE.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = WORD_RE.exec(span.text)) !== null) {
      const word = match[0];
      const start = span.start + match.index;
      const end = start + word.length;
      if (overlapsLocked(start, end, lockedRanges)) {
        continue;
      }
      tokens.push({
        word,
        lower: word.toLowerCase(),
        start,
        end,
      });
    }
  }

  if (tokens.length === 0 || mutableCharCount === 0) {
    return [];
  }

  const eligibleWordChars = tokens.reduce((acc, tok) => acc + tok.word.length, 0);
  const charScale = Math.min(1.6, mutableCharCount / Math.max(1, eligibleWordChars));
  const motorExpected = expectedMotorEditDistance(corpus);

  const edits: CandidateEdit[] = [];

  for (const tok of tokens) {
    const expectedDist = expectedWordEditDistance(tok.lower, corpus, motorExpected);
    const triggerProb = Math.min(
      0.65,
      (targetUer * tok.word.length * charScale) / Math.max(1, expectedDist),
    );
    if (rng() >= triggerProb) {
      continue;
    }

    const allowFirstLetter = rng() < POLLOCK_ZAMORA_FIRST_LETTER_RATE;
    const attestedEntries = corpus.words[tok.lower];

    if (attestedEntries && attestedEntries.length > 0) {
      const filtered = attestedEntries.filter(([variant]) =>
        allowFirstLetter
          ? variant[0] !== tok.lower[0]
          : variant[0] === tok.lower[0],
      );
      if (filtered.length > 0 && (allowFirstLetter || rng() < ATTESTED_MIX_WEIGHT)) {
        const [variant, count] = sampleWeightedVariant(filtered, rng);
        const totalForWord = filtered.reduce((acc, [, c]) => acc + c, 0);
        const replacement = matchCasing(tok.word, variant);
        if (replacement !== tok.word) {
          edits.push({
            origStart: tok.start,
            origEnd: tok.end,
            original: tok.word,
            replacement,
            category: "spelling",
            operation: "attested-typo",
            attributionKind: "paper",
            citation: allowFirstLetter
              ? "Hagiwara & Mita (2020) · Pollock & Zamora (1983) 3.3% cap"
              : "Hagiwara & Mita (2020) · GitHub Typo Corpus",
            probability: Number(
              (triggerProb * (count / Math.max(1, totalForWord))).toFixed(4),
            ),
          });
          continue;
        }
      }
    }

    const motorResult = applyMotorSlip(
      tok.lower,
      allowFirstLetter,
      corpus.operationWeights,
      rng,
    );
    if (!motorResult) {
      continue;
    }
    const replacement = matchCasing(tok.word, motorResult.typo);
    if (replacement === tok.word) {
      continue;
    }
    edits.push({
      origStart: tok.start,
      origEnd: tok.end,
      original: tok.word,
      replacement,
      category: "spelling",
      operation: motorResult.operation,
      attributionKind: "paper",
      citation: allowFirstLetter
        ? "Kukich (1992) · Pollock & Zamora (1983) 3.3% cap"
        : "Kukich (1992) · Damerau (1964) QWERTY motor slip",
      probability: Number(triggerProb.toFixed(4)),
    });
  }

  return edits;
}
