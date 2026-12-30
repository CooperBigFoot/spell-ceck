import { matchCasing } from "./casing";
import type { Rng } from "./prng";
import type { CandidateEdit, TextSpan } from "./types";

const KOBAK_CITATION = "Kobak et al. (2025) · Science Advances";
const FORMATTING_EM_DASH_CITATION = "formatting heuristic · em-dash downgrade";
const FORMATTING_SMART_QUOTE_CITATION =
  "formatting heuristic · smart-quote flatten";
const UNPAIRED_SENTENCE_SPLIT_SHARE = 0.45;

const EXCESS_LLM_LEXICON: Readonly<Record<string, readonly string[]>> = {
  delve: ["dig", "look", "go"],
  delves: ["digs", "looks"],
  delved: ["dug", "looked"],
  delving: ["digging", "looking"],
  intricate: ["complex", "detailed", "tricky"],
  intricately: ["closely", "tightly"],
  meticulous: ["careful", "thorough"],
  meticulously: ["carefully", "closely"],
  pivotal: ["key", "major", "central"],
  underscore: ["highlight", "show", "stress"],
  underscores: ["highlights", "shows"],
  underscored: ["highlighted", "showed"],
  underscoring: ["highlighting", "showing"],
  realm: ["area", "field", "space"],
  realms: ["areas", "fields"],
  showcase: ["show", "highlight"],
  showcases: ["shows", "highlights"],
  showcased: ["showed", "highlighted"],
  showcasing: ["showing", "highlighting"],
  crucial: ["key", "important", "critical"],
  crucially: ["importantly", "mostly"],
  leverage: ["use", "rely on"],
  leverages: ["uses", "relies on"],
  leveraged: ["used", "relied on"],
  leveraging: ["using", "relying on"],
  tapestry: ["mix", "blend"],
  foster: ["build", "encourage", "support"],
  fosters: ["builds", "encourages", "supports"],
  fostered: ["built", "encouraged", "supported"],
  fostering: ["building", "encouraging", "supporting"],
  testament: ["proof", "sign"],
  nuanced: ["subtle", "detailed"],
  comprehensive: ["full", "complete", "broad"],
  multifaceted: ["varied", "complex"],
  transformative: ["major", "big"],
  groundbreaking: ["new", "major"],
  paramount: ["essential", "critical"],
  streamline: ["simplify", "speed up"],
  streamlines: ["simplifies", "speeds up"],
  streamlined: ["simplified", "tightened"],
  streamlining: ["simplifying", "speeding up"],
  commendable: ["solid", "good"],
  noteworthy: ["notable", "interesting"],
  elevate: ["raise", "improve", "lift"],
  elevates: ["raises", "improves"],
  elevated: ["raised", "improved"],
  elevating: ["raising", "improving"],
  seamless: ["smooth", "clean"],
  seamlessly: ["smoothly", "cleanly"],
  bolster: ["boost", "back up", "strengthen"],
  bolsters: ["boosts", "strengthens"],
  bolstered: ["boosted", "strengthened"],
  bolstering: ["boosting", "strengthening"],
  vibrant: ["lively", "active"],
  embark: ["start", "begin"],
  embarks: ["starts", "begins"],
  embarked: ["started", "began"],
  embarking: ["starting", "beginning"],
  utilize: ["use"],
  utilizes: ["uses"],
  utilized: ["used"],
  utilizing: ["using"],
  facilitate: ["help", "enable", "run"],
  facilitates: ["helps", "enables"],
  facilitated: ["helped", "enabled"],
  facilitating: ["helping", "enabling"],
  endeavor: ["effort", "project"],
  endeavors: ["efforts", "projects"],
  myriad: ["many", "tons of"],
  aforementioned: ["earlier", "previous"],
  vibrantly: ["actively", "clearly"],
  holistic: ["overall", "broad"],
  synergy: ["overlap", "fit"],
  beacon: ["example", "model"],
  demystify: ["explain", "unpack"],
  demystifying: ["explaining", "unpacking"],
};

const WORD_RE = /\b[A-Za-z]{4,}\b/g;
const EM_DASH_RE = /[ \t]*\u2014[ \t]*/g;
const SMART_QUOTE_RE = /[\u201c\u201d\u2018\u2019]/g;
const FOLLOWING_LOWER_WORD_RE = /^([a-z]+(?:'[a-z]+)?)(?![A-Za-z0-9_])/;
const SUFFIX_RE = /(?:ings?|ed|es|s|ly|er|est)$/;

interface ClaimedRange {
  start: number;
  end: number;
}

interface EmDashMatch {
  index: number;
  end: number;
  text: string;
}

function flattenSmartQuote(ch: string): string {
  return ch === "\u201c" || ch === "\u201d" ? '"' : "'";
}

function normalizeStem(word: string): string {
  const lower = word.toLowerCase();
  const stripped = lower.replace(SUFFIX_RE, "");
  return stripped.length >= 3 ? stripped : lower;
}

function findAdjacentWord(
  text: string,
  index: number,
  direction: "prev" | "next",
): string | null {
  if (direction === "prev") {
    const match = /([A-Za-z]+)[ \t]*$/.exec(text.slice(0, index));
    return match ? match[1]!.toLowerCase() : null;
  }
  const match = /^[ \t]*([A-Za-z]+)/.exec(text.slice(index));
  return match ? match[1]!.toLowerCase() : null;
}

function sharesStemWithNeighbor(
  candidate: string,
  prevWord: string | null,
  nextWord: string | null,
): boolean {
  const neighbors = [prevWord, nextWord].filter((w): w is string => w !== null);
  if (neighbors.length === 0) {
    return false;
  }
  const candidateWords = candidate.split(/\s+/);
  for (const word of candidateWords) {
    const lowerWord = word.toLowerCase();
    const wordStem = normalizeStem(lowerWord);
    for (const neighbor of neighbors) {
      if (lowerWord === neighbor || wordStem === normalizeStem(neighbor)) {
        return true;
      }
    }
  }
  return false;
}

function filterLexicalOptions(
  lowerWord: string,
  options: readonly string[],
  prevWord: string | null,
  nextWord: string | null,
): string[] {
  if (lowerWord === "testament" && nextWord === "to") {
    return [];
  }
  if (lowerWord === "myriad" && (prevWord === "a" || nextWord === "of")) {
    return [];
  }
  return options.filter((option) => {
    if (lowerWord === "testament" && prevWord === "a" && option === "proof") {
      return false;
    }
    return !sharesStemWithNeighbor(option, prevWord, nextWord);
  });
}

function overlapsClaimed(
  start: number,
  end: number,
  claimed: readonly ClaimedRange[],
): boolean {
  return claimed.some((range) => start < range.end && end > range.start);
}

function isParentheticalPair(
  text: string,
  first: EmDashMatch,
  second: EmDashMatch,
): boolean {
  const between = text.slice(first.end, second.index);
  return between.trim().length > 0 && !/[.!?\n]/.test(between);
}

export function collectAiTellEdits(
  spans: readonly TextSpan[],
  rng: Rng,
  lexicalProbability: number,
  formattingProbability: number,
): CandidateEdit[] {
  const edits: CandidateEdit[] = [];
  const claimed: ClaimedRange[] = [];

  for (const span of spans) {
    if (span.protected) {
      continue;
    }

    if (lexicalProbability > 0) {
      WORD_RE.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = WORD_RE.exec(span.text)) !== null) {
        const word = match[0];
        const lowerWord = word.toLowerCase();
        const options = EXCESS_LLM_LEXICON[lowerWord];
        if (!options) {
          continue;
        }
        const prevWord = findAdjacentWord(span.text, match.index, "prev");
        const nextWord = findAdjacentWord(
          span.text,
          match.index + word.length,
          "next",
        );
        const usableOptions = filterLexicalOptions(
          lowerWord,
          options,
          prevWord,
          nextWord,
        );
        if (usableOptions.length === 0) {
          continue;
        }
        if (rng() >= lexicalProbability) {
          continue;
        }
        const picked =
          usableOptions[Math.floor(rng() * usableOptions.length)]!;
        const replacement = matchCasing(word, picked);
        const origStart = span.start + match.index;
        const origEnd = origStart + word.length;
        claimed.push({ start: origStart, end: origEnd });
        edits.push({
          origStart,
          origEnd,
          original: word,
          replacement,
          category: "ai-tell",
          operation: "lexical-swap",
          attributionKind: "paper",
          citation: KOBAK_CITATION,
          probability: Number(lexicalProbability.toFixed(3)),
        });
      }
    }

    if (formattingProbability > 0) {
      const dashMatches: EmDashMatch[] = [];
      EM_DASH_RE.lastIndex = 0;
      let dashMatch: RegExpExecArray | null;
      while ((dashMatch = EM_DASH_RE.exec(span.text)) !== null) {
        dashMatches.push({
          index: dashMatch.index,
          end: dashMatch.index + dashMatch[0].length,
          text: dashMatch[0],
        });
      }

      for (let i = 0; i < dashMatches.length; i += 1) {
        const current = dashMatches[i]!;
        const next = dashMatches[i + 1];

        if (next && isParentheticalPair(span.text, current, next)) {
          i += 1;
          if (rng() >= formattingProbability) {
            continue;
          }
          for (const dash of [current, next]) {
            const origStart = span.start + dash.index;
            const origEnd = span.start + dash.end;
            if (overlapsClaimed(origStart, origEnd, claimed)) {
              continue;
            }
            claimed.push({ start: origStart, end: origEnd });
            edits.push({
              origStart,
              origEnd,
              original: dash.text,
              replacement: ", ",
              category: "ai-tell",
              operation: "em-dash-downgrade",
              attributionKind: "heuristic",
              citation: FORMATTING_EM_DASH_CITATION,
              probability: Number(formattingProbability.toFixed(3)),
            });
          }
          continue;
        }

        if (rng() >= formattingProbability) {
          continue;
        }

        const origStart = span.start + current.index;
        const commaEnd = span.start + current.end;
        const wantsSentenceSplit = rng() < UNPAIRED_SENTENCE_SPLIT_SHARE;
        const followingMatch =
          wantsSentenceSplit && origStart > 0
            ? FOLLOWING_LOWER_WORD_RE.exec(span.text.slice(current.end))
            : null;
        const followingWord = followingMatch ? followingMatch[1]! : null;
        const splitEnd = followingWord ? commaEnd + followingWord.length : commaEnd;

        if (
          followingWord &&
          !overlapsClaimed(origStart, splitEnd, claimed)
        ) {
          claimed.push({ start: origStart, end: splitEnd });
          edits.push({
            origStart,
            origEnd: splitEnd,
            original: `${current.text}${followingWord}`,
            replacement: `. ${followingWord[0]!.toUpperCase()}${followingWord.slice(1)}`,
            category: "ai-tell",
            operation: "em-dash-downgrade",
            attributionKind: "heuristic",
            citation: FORMATTING_EM_DASH_CITATION,
            probability: Number(formattingProbability.toFixed(3)),
          });
        } else if (!overlapsClaimed(origStart, commaEnd, claimed)) {
          claimed.push({ start: origStart, end: commaEnd });
          edits.push({
            origStart,
            origEnd: commaEnd,
            original: current.text,
            replacement: ", ",
            category: "ai-tell",
            operation: "em-dash-downgrade",
            attributionKind: "heuristic",
            citation: FORMATTING_EM_DASH_CITATION,
            probability: Number(formattingProbability.toFixed(3)),
          });
        }
      }

      SMART_QUOTE_RE.lastIndex = 0;
      let quoteMatch: RegExpExecArray | null;
      while ((quoteMatch = SMART_QUOTE_RE.exec(span.text)) !== null) {
        if (rng() >= formattingProbability) {
          continue;
        }
        const origStart = span.start + quoteMatch.index;
        const origEnd = origStart + 1;
        if (overlapsClaimed(origStart, origEnd, claimed)) {
          continue;
        }
        claimed.push({ start: origStart, end: origEnd });
        edits.push({
          origStart,
          origEnd,
          original: quoteMatch[0],
          replacement: flattenSmartQuote(quoteMatch[0]),
          category: "ai-tell",
          operation: "smart-quote-flatten",
          attributionKind: "heuristic",
          citation: FORMATTING_SMART_QUOTE_CITATION,
          probability: Number(formattingProbability.toFixed(3)),
        });
      }
    }
  }

  return edits;
}
