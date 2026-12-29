import { matchCasing } from "./casing";
import type { Rng } from "./prng";
import type { CandidateEdit, TextSpan } from "./types";

const KOBAK_CITATION = "Kobak et al. (2025) · Science Advances";
const FORMATTING_EM_DASH_CITATION = "formatting heuristic · em-dash downgrade";
const FORMATTING_SMART_QUOTE_CITATION =
  "formatting heuristic · smart-quote flatten";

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
  showcase: ["show", "demo", "highlight"],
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
  paramount: ["top", "essential", "critical"],
  streamline: ["simplify", "speed up"],
  streamlines: ["simplifies", "speeds up"],
  streamlined: ["simplified", "cleaner"],
  streamlining: ["simplifying", "speeding up"],
  commendable: ["solid", "good"],
  noteworthy: ["notable", "worth noting"],
  elevate: ["raise", "improve", "lift"],
  elevates: ["raises", "improves"],
  elevated: ["raised", "improved"],
  elevating: ["raising", "improving"],
  seamless: ["smooth", "easy"],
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
const EM_DASH_RE = / ?\u2014 ?/g;
const SMART_QUOTE_RE = /[\u201c\u201d\u2018\u2019]/g;

function flattenSmartQuote(ch: string): string {
  return ch === "\u201c" || ch === "\u201d" ? '"' : "'";
}

export function collectAiTellEdits(
  spans: readonly TextSpan[],
  rng: Rng,
  lexicalProbability: number,
  formattingProbability: number,
): CandidateEdit[] {
  const edits: CandidateEdit[] = [];

  for (const span of spans) {
    if (span.protected) {
      continue;
    }

    if (lexicalProbability > 0) {
      WORD_RE.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = WORD_RE.exec(span.text)) !== null) {
        const word = match[0];
        const options = EXCESS_LLM_LEXICON[word.toLowerCase()];
        if (!options) {
          continue;
        }
        if (rng() >= lexicalProbability) {
          continue;
        }
        const picked = options[Math.floor(rng() * options.length)]!;
        const replacement = matchCasing(word, picked);
        edits.push({
          origStart: span.start + match.index,
          origEnd: span.start + match.index + word.length,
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
      EM_DASH_RE.lastIndex = 0;
      let dashMatch: RegExpExecArray | null;
      while ((dashMatch = EM_DASH_RE.exec(span.text)) !== null) {
        if (rng() >= formattingProbability) {
          continue;
        }
        const replacement = rng() < 0.72 ? " - " : ", ";
        edits.push({
          origStart: span.start + dashMatch.index,
          origEnd: span.start + dashMatch.index + dashMatch[0].length,
          original: dashMatch[0],
          replacement,
          category: "ai-tell",
          operation: "em-dash-downgrade",
          attributionKind: "heuristic",
          citation: FORMATTING_EM_DASH_CITATION,
          probability: Number(formattingProbability.toFixed(3)),
        });
      }

      SMART_QUOTE_RE.lastIndex = 0;
      let quoteMatch: RegExpExecArray | null;
      while ((quoteMatch = SMART_QUOTE_RE.exec(span.text)) !== null) {
        if (rng() >= formattingProbability) {
          continue;
        }
        edits.push({
          origStart: span.start + quoteMatch.index,
          origEnd: span.start + quoteMatch.index + 1,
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
