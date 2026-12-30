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
    shortDescription: "Light proofread, careful typing (~0.20% UER)",
    targetUer: 0.002,
    aiTellProbability: 0.15,
    formattingHeuristicProbability: 0.15,
    punctuationRateMultiplier: 0.15,
    punctuationHeuristicProbability: 0.08,
  },
  "wednesday-2pm": {
    id: "wednesday-2pm",
    label: "Wednesday 2pm",
    shortDescription: "Casual draft, mild typos (~0.50% UER)",
    targetUer: 0.005,
    aiTellProbability: 0.35,
    formattingHeuristicProbability: 0.35,
    punctuationRateMultiplier: 0.35,
    punctuationHeuristicProbability: 0.2,
  },
  "friday-5pm": {
    id: "friday-5pm",
    label: "Friday 5pm",
    shortDescription: "Dhakal et al. raw typing mean (~1.17% UER)",
    targetUer: 0.0117,
    aiTellProbability: 0.65,
    formattingHeuristicProbability: 0.65,
    punctuationRateMultiplier: 0.65,
    punctuationHeuristicProbability: 0.38,
  },
};

export const DEFAULT_PRESET: PresetId = "wednesday-2pm";

export const DEFAULT_TOGGLES: FeatureToggles = {
  spelling: true,
  punctuation: true,
  aiTells: true,
};
