export type PresetId = "monday-9am" | "wednesday-2pm" | "friday-5pm";

export type EditCategory = "ai-tell" | "punctuation" | "spelling";

export type EditOperation =
  | "lexical-swap"
  | "em-dash-downgrade"
  | "smart-quote-flatten"
  | "missing-intro-comma"
  | "unnecessary-comma"
  | "missing-nonrestrictive-comma"
  | "missing-compound-comma"
  | "dropped-apostrophe"
  | "comma-splice"
  | "hyphen-slip"
  | "semicolon-downgrade"
  | "colon-slip"
  | "attested-typo"
  | "substitution"
  | "omission"
  | "transposition"
  | "insertion";

export type AttributionKind = "paper" | "heuristic";

export interface EditSpan {
  original: string;
  replacement: string;
  start: number;
  end: number;
  category: EditCategory;
  operation: EditOperation;
  attributionKind: AttributionKind;
  citation: string;
  probability: number;
  seed: number;
}

export interface FeatureToggles {
  spelling: boolean;
  punctuation: boolean;
  aiTells: boolean;
}

export interface HumanizeOptions {
  level?: PresetId;
  seed?: number;
  toggles?: Partial<FeatureToggles>;
}

export interface HumanizeStats {
  editCount: number;
  mistakeCount: number;
  aiTellCount: number;
  wordCount: number;
  mutableCharCount: number;
  stage4LevenshteinDistance: number;
  stage4Uer: number;
  stage4WordEdits: number;
  stage4FirstLetterEdits: number;
}

export interface HumanizeResult {
  input: string;
  output: string;
  seed: number;
  level: PresetId;
  toggles: FeatureToggles;
  edits: EditSpan[];
  stats: HumanizeStats;
}

export interface PresetConfig {
  id: PresetId;
  label: string;
  shortDescription: string;
  targetUer: number;
  aiTellProbability: number;
  formattingHeuristicProbability: number;
  punctuationRateMultiplier: number;
  punctuationHeuristicProbability: number;
}

export interface TextSpan {
  start: number;
  end: number;
  text: string;
  protected: boolean;
  reason?: string;
}

export interface CandidateEdit {
  origStart: number;
  origEnd: number;
  original: string;
  replacement: string;
  category: EditCategory;
  operation: EditOperation;
  attributionKind: AttributionKind;
  citation: string;
  probability: number;
}

export interface TypoCorpusMeta {
  source: string;
  paper: string;
  sourceUrl: string;
  archiveUrl: string;
  totalCommitsScanned: number;
  englishTypoEditsScanned: number;
  extractedWordPairs: number;
  singleEditPairs: number;
  uniqueTargetWords: number;
  totalConfusionEntries: number;
  measuredFirstLetterRate: number;
  measuredQwertyAdjacentSubRate: number;
  minPairCount: number;
  generatedBy: string;
}

export interface TypoCorpusData {
  meta: TypoCorpusMeta;
  operationWeights: {
    substitution: number;
    omission: number;
    transposition: number;
    insertion: number;
  };
  words: Record<string, [string, number][]>;
}
