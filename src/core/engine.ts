import rawCorpus from "../data/typo-corpus.json";
import { runPipeline } from "./pipeline";
import type { HumanizeOptions, HumanizeResult, TypoCorpusData } from "./types";

export const TYPO_CORPUS: TypoCorpusData = rawCorpus as unknown as TypoCorpusData;

/**
 * Transform spotless AI-generated text into statistically realistic human prose
 * using the bundled empirical GitHub Typo Corpus and 5-paper methodology.
 */
export function humanize(
  input: string,
  options: HumanizeOptions = {},
): HumanizeResult {
  return runPipeline(input, options, TYPO_CORPUS);
}
