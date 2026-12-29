import type { FeatureToggles, PresetConfig, PresetId } from "./types";

export const PRESET_ORDER: readonly PresetId[] = [
  "monday-9am",
  "wednesday-2pm",
  "friday-5pm",
];

export const PRESETS: Readonly<Record<PresetId, PresetConfig>> = {
  "monday-9am": {
    id: "monday-9am",
    label: "Monday 9am",
    shortDescription: "Fresh coffee, careful typing (~0.55% UER)",
    targetUer: 0.0055,
    aiTellProbability: 0.55,
    formattingHeuristicProbability: 0.55,
    punctuationRateMultiplier: 0.45,
    punctuationHeuristicProbability: 0.25,
  },
  "wednesday-2pm": {
    id: "wednesday-2pm",
    label: "Wednesday 2pm",
    shortDescription: "Dhakal et al. population mean (~1.17% UER)",
    targetUer: 0.0117,
    aiTellProbability: 0.8,
    formattingHeuristicProbability: 0.8,
    punctuationRateMultiplier: 0.85,
    punctuationHeuristicProbability: 0.5,
  },
  "friday-5pm": {
    id: "friday-5pm",
    label: "Friday 5pm",
    shortDescription: "90th percentile, mentally logged off (~2.66% UER)",
    targetUer: 0.0266,
    aiTellProbability: 0.95,
    formattingHeuristicProbability: 0.95,
    punctuationRateMultiplier: 1.45,
    punctuationHeuristicProbability: 0.8,
  },
};

export const DEFAULT_PRESET: PresetId = "wednesday-2pm";

export const DEFAULT_TOGGLES: FeatureToggles = {
  spelling: true,
  punctuation: true,
  aiTells: true,
};
