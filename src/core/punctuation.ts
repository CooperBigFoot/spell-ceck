import type { Rng } from "./prng";
import type { CandidateEdit, TextSpan } from "./types";

interface LockedRange {
  start: number;
  end: number;
}

const INTRO_PHRASES = [
  "However",
  "Meanwhile",
  "Finally",
  "Actually",
  "Fortunately",
  "Instead",
  "Therefore",
  "Furthermore",
  "Overall",
  "Ultimately",
  "Notably",
  "Historically",
  "Additionally",
  "Consequently",
  "In practice",
  "In addition",
  "In fact",
  "For example",
  "For instance",
  "On the other hand",
  "After all",
  "Of course",
  "As a result",
];

const INTRO_COMMA_RE = new RegExp(
  `(?:^|(?<=[.!?\\n][ \\t]*))(${INTRO_PHRASES.join("|")})(,)(?=[ \\t]+[A-Za-z])`,
  "g",
);

const COMPOUND_COMMA_RE = /(,)([ \t]+(?:and|but|so|yet)[ \t]+[A-Za-z])/g;

const NONRESTRICTIVE_COMMA_RE = /(,)([ \t]+(?:which|who)[ \t]+[^,.;!?\n]{4,60},)/g;

const CONTRACTION_RE =
  /\b(don['\u2019]t|doesn['\u2019]t|didn['\u2019]t|can['\u2019]t|won['\u2019]t|isn['\u2019]t|aren['\u2019]t|wasn['\u2019]t|weren['\u2019]t|haven['\u2019]t|hasn['\u2019]t|hadn['\u2019]t|wouldn['\u2019]t|couldn['\u2019]t|shouldn['\u2019]t|it['\u2019]s|that['\u2019]s|there['\u2019]s|here['\u2019]s|what['\u2019]s|let['\u2019]s|you['\u2019]re|we['\u2019]re|they['\u2019]re|I['\u2019]m|I['\u2019]ve|we['\u2019]ve|you['\u2019]ve|they['\u2019]ve)\b/gi;

const HYPHEN_COMPOUND_RE =
  /\b(well-known|real-time|open-source|client-side|server-side|end-to-end|high-level|low-level|long-term|short-term|built-in|up-to-date|fast-paced|user-friendly|production-ready|zero-dependency|peer-reviewed|self-hosted|side-by-side|one-click|full-stack|first-class|hands-on|large-scale|fine-tuned|word-level|character-level|cross-platform|out-of-the-box)\b/gi;

const COMMA_SPLICE_RE =
  /([a-z]{3,})(\.[ \t]+)(It|We|This|They|You|That|There|He|She|However)\b/g;

const UNNECESSARY_COMMA_RE = /\b([a-z]{5,})([ \t]+)(because|that)\b/g;

const SEMICOLON_RE = /(;)([ \t]+[a-z])/g;

const COLON_SLIP_RE = /(:)([ \t]+)([a-z][a-z]{3,})/g;

function overlapsLocked(
  start: number,
  end: number,
  locked: readonly LockedRange[],
): boolean {
  return locked.some((range) => start < range.end && end > range.start);
}

function clampProb(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function collectPunctuationEdits(
  spans: readonly TextSpan[],
  rng: Rng,
  rateMultiplier: number,
  heuristicProbability: number,
  lockedRanges: readonly LockedRange[],
): CandidateEdit[] {
  const edits: CandidateEdit[] = [];
  const workingLocked: LockedRange[] = [...lockedRanges];

  const tryPush = (edit: CandidateEdit): void => {
    if (overlapsLocked(edit.origStart, edit.origEnd, workingLocked)) {
      return;
    }
    workingLocked.push({ start: edit.origStart, end: edit.origEnd });
    edits.push(edit);
  };

  for (const span of spans) {
    if (span.protected) {
      continue;
    }

    if (rateMultiplier > 0) {
      const introProb = clampProb(0.32 * rateMultiplier);
      INTRO_COMMA_RE.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = INTRO_COMMA_RE.exec(span.text)) !== null) {
        if (rng() >= introProb) {
          continue;
        }
        const phrase = match[1]!;
        const start = span.start + match.index;
        const end = start + phrase.length + 1;
        tryPush({
          origStart: start,
          origEnd: end,
          original: `${phrase},`,
          replacement: phrase,
          category: "punctuation",
          operation: "missing-intro-comma",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) · Top-20 #2",
          probability: Number(introProb.toFixed(3)),
        });
      }

      const apostropheProb = clampProb(0.24 * rateMultiplier);
      CONTRACTION_RE.lastIndex = 0;
      while ((match = CONTRACTION_RE.exec(span.text)) !== null) {
        if (rng() >= apostropheProb) {
          continue;
        }
        const original = match[0];
        const replacement = original.replace(/['\u2019]/g, "");
        const start = span.start + match.index;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "dropped-apostrophe",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) · Top-20 #14",
          probability: Number(apostropheProb.toFixed(3)),
        });
      }

      const compoundProb = clampProb(0.22 * rateMultiplier);
      COMPOUND_COMMA_RE.lastIndex = 0;
      while ((match = COMPOUND_COMMA_RE.exec(span.text)) !== null) {
        if (rng() >= compoundProb) {
          continue;
        }
        const start = span.start + match.index;
        const tail = match[2]!;
        const nextWordMatch = /^\s+[A-Za-z]+/.exec(tail);
        if (!nextWordMatch) {
          continue;
        }
        const original = `,${nextWordMatch[0]}`;
        const replacement = nextWordMatch[0];
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "missing-compound-comma",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) · Top-20 #13",
          probability: Number(compoundProb.toFixed(3)),
        });
      }

      const nonrestrictiveProb = clampProb(0.2 * rateMultiplier);
      NONRESTRICTIVE_COMMA_RE.lastIndex = 0;
      while ((match = NONRESTRICTIVE_COMMA_RE.exec(span.text)) !== null) {
        if (rng() >= nonrestrictiveProb) {
          continue;
        }
        const start = span.start + match.index;
        const tail = match[2]!;
        const leadMatch = /^\s+(?:which|who)/.exec(tail);
        if (!leadMatch) {
          continue;
        }
        const original = `,${leadMatch[0]}`;
        const replacement = leadMatch[0];
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "missing-nonrestrictive-comma",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) · Top-20 #11",
          probability: Number(nonrestrictiveProb.toFixed(3)),
        });
      }

      const hyphenProb = clampProb(0.26 * rateMultiplier);
      HYPHEN_COMPOUND_RE.lastIndex = 0;
      while ((match = HYPHEN_COMPOUND_RE.exec(span.text)) !== null) {
        if (rng() >= hyphenProb) {
          continue;
        }
        const original = match[0];
        const replacement = original.replace(/-/g, " ");
        const start = span.start + match.index;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "hyphen-slip",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) · Top-20 #19",
          probability: Number(hyphenProb.toFixed(3)),
        });
      }

      const spliceProb = clampProb(0.11 * rateMultiplier);
      COMMA_SPLICE_RE.lastIndex = 0;
      while ((match = COMMA_SPLICE_RE.exec(span.text)) !== null) {
        if (rng() >= spliceProb) {
          continue;
        }
        const prevWord = match[1]!;
        const sep = match[2]!;
        const nextWord = match[3]!;
        const start = span.start + match.index + prevWord.length;
        const original = `${sep}${nextWord}`;
        const replacement = `, ${nextWord.toLowerCase()}`;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "comma-splice",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) · Top-20 #16",
          probability: Number(spliceProb.toFixed(3)),
        });
      }

      const unnecessaryProb = clampProb(0.08 * rateMultiplier);
      UNNECESSARY_COMMA_RE.lastIndex = 0;
      while ((match = UNNECESSARY_COMMA_RE.exec(span.text)) !== null) {
        if (rng() >= unnecessaryProb) {
          continue;
        }
        const word = match[1]!;
        const space = match[2]!;
        const conj = match[3]!;
        const start = span.start + match.index;
        const original = `${word}${space}${conj}`;
        const replacement = `${word},${space}${conj}`;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "unnecessary-comma",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) · Top-20 #7",
          probability: Number(unnecessaryProb.toFixed(3)),
        });
      }
    }

    if (heuristicProbability > 0) {
      SEMICOLON_RE.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = SEMICOLON_RE.exec(span.text)) !== null) {
        if (rng() >= heuristicProbability) {
          continue;
        }
        const start = span.start + match.index;
        tryPush({
          origStart: start,
          origEnd: start + 1,
          original: ";",
          replacement: ",",
          category: "punctuation",
          operation: "semicolon-downgrade",
          attributionKind: "heuristic",
          citation: "punctuation heuristic · semicolon downgrade",
          probability: Number(heuristicProbability.toFixed(3)),
        });
      }

      const colonProb = clampProb(heuristicProbability * 0.65);
      COLON_SLIP_RE.lastIndex = 0;
      while ((match = COLON_SLIP_RE.exec(span.text)) !== null) {
        if (rng() >= colonProb) {
          continue;
        }
        const colon = match[1]!;
        const space = match[2]!;
        const word = match[3]!;
        const start = span.start + match.index;
        const original = `${colon}${space}${word}`;
        const replacement = `${colon}${space}${word[0]!.toUpperCase()}${word.slice(1)}`;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "colon-slip",
          attributionKind: "heuristic",
          citation: "punctuation heuristic · colon capitalization slip",
          probability: Number(colonProb.toFixed(3)),
        });
      }
    }
  }

  return edits;
}
