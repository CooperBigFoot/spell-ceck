# Vision: Gentler Calibration, Em-Dash Fix, and Mistakes vs. AI-Tell UX

## 1. Desired Outcome and Why It Matters

Fix three usability and realism issues observed on `spell-ceck` (shared by both the static web app and the Agent Skill) so transformed prose reads like a believable human actually typed it rather than an over-edited caricature:

1. **Non-dash em-dash replacement:** Stop replacing em dashes (`—`) with another dash (`-`). Replacing `—` with ` - ` feels redundant and looks almost identical in JetBrains Mono; instead, replace em dashes with natural non-dash punctuation (commas, or sentence splits on unpaired dashes).
2. **Gentler calibration across all three stages and presets:** Currently even `Monday 9am` (the lightest preset) can inject ~15 edits into a 71-word paragraph, and `Wednesday 2pm` / `Friday 5pm` overwhelm short and long texts alike. Dial back spelling typos, punctuation slips, and AI-tell scrubbing across all presets — shifting left on Dhakal et al. (2018)'s curve so `Friday 5pm` caps at the study's `1.17%` raw-typing population mean — and clean up glaring awkward lexical swaps (`detailed details`, `a sign to`).
3. **Clear UX distinction between human mistakes and AI-tell edits:** Swapping `delve → dig` or replacing an em dash is an editorial cleanup, not a typing mistake. Distinguish **mistakes** (`spelling` + `punctuation`) from **AI-tell edits** (`ai-tell`) in both inline prose styling and the Workbench header counter.

This is a standalone vision with no associated discussion issue. It builds on [2026-12-29-spell-ceck-web-app-and-agent-skill.md](./2026-12-29-spell-ceck-web-app-and-agent-skill.md) and [2026-12-29-workbench-tooltip-fix-and-editorial-methodology-redesign.md](./2026-12-29-workbench-tooltip-fix-and-editorial-methodology-redesign.md).

---

## 2. Repository Facts Established Before Implementation

- **Em-dash downgrade & lexical swaps** ([src/core/aiTells.ts](../../src/core/aiTells.ts)):
  - `EM_DASH_RE = / ?\u2014 ?/g` currently replaces ` — ` with `" - "` 72% of the time and `", "` 28% of the time, attributed as `formatting heuristic · em-dash downgrade`.
  - Blind single-word lookup in `EXCESS_LLM_LEXICON` produced visible phrasing bugs on the default 71-word LinkedIn sample: `intricate details → detailed details` (`intricate: ["complex", "detailed", "tricky"]`) and `a testament to → a sign to` (`testament: ["proof", "sign"]`, where `"proof"` also produces ungrammatical `"a proof to"`). Other POS mismatches exist in the same lexicon (e.g., `streamlined: ["simplified", "cleaner"]` can turn `"we've streamlined the..."` into `"we've cleaner the..."`).
- **Current preset aggressiveness** ([src/core/presets.ts](../../src/core/presets.ts), [src/core/punctuation.ts](../../src/core/punctuation.ts)):
  - `monday-9am`: `targetUer: 0.0055`, `aiTellProbability: 0.55`, `formattingHeuristicProbability: 0.55`, `punctuationRateMultiplier: 0.45`, `punctuationHeuristicProbability: 0.25`.
  - `wednesday-2pm` (`DEFAULT_PRESET`): `targetUer: 0.0117`, `aiTellProbability: 0.80`, `formattingHeuristicProbability: 0.80`, `punctuationRateMultiplier: 0.85`, `punctuationHeuristicProbability: 0.50`.
  - `friday-5pm`: `targetUer: 0.0266`, `aiTellProbability: 0.95`, `formattingHeuristicProbability: 0.95`, `punctuationRateMultiplier: 1.45`, `punctuationHeuristicProbability: 0.80`.
  - `PRESETS[*].shortDescription` also surfaces as button `title` tooltips in `Workbench.tsx` and currently quotes the old UER figures.
  - On the 71-word (`467`-char) LinkedIn sample (`Monday 9am`, `seed #1172919363`), this produced **15 edits**: 10 Stage 1 AI-tell edits (9 lexical swaps + 1 em dash), 3 Stage 2 punctuation slips, and 2 Stage 4 spelling typos. At `Friday 5pm` (`2.66%` UER), the same 71-word paragraph averages ~26 edits across seeds.
- **Workbench rendering & stats** ([src/web/components/Workbench.tsx](../../src/web/components/Workbench.tsx), [src/web/styles.css](../../src/web/styles.css), [src/core/types.ts](../../src/core/types.ts), [src/core/pipeline.ts](../../src/core/pipeline.ts), [src/cli/skill-entry.ts](../../src/cli/skill-entry.ts)):
  - Each rendered `.edit-token` span already carries `data-category={seg.edit.category}` (`"spelling" | "punctuation" | "ai-tell"`).
  - Currently all `.edit-token` spans use the same terracotta wavy underline (`--terracotta: #D97550`), the header displays one `.mistake-pill` (`data-testid="mistake-count"`) labeled `"X mistakes added"`, and `.pane-hint` refers to `"any squiggly edit"`.
  - `HumanizeStats.mistakeCount` currently equals `outputEdits.length` (all categories combined); `src/cli/skill-entry.ts` uses it for `edits=...` in `--format diff`.
- **Methodology, README & Skill docs** ([src/web/components/Methodology.tsx](../../src/web/components/Methodology.tsx), [src/web/components/UerChart.tsx](../../src/web/components/UerChart.tsx), [skills/spell-ceck/SKILL.md](../../skills/spell-ceck/SKILL.md), [README.md](../../README.md)):
  - `Methodology.tsx` is currently an approachable plain-language prose guide with inline paper hyperlinks (no card grid, no MathML equations, no separate References list).
  - `Methodology.tsx` (Step 3), `UerChart.tsx` (including its `aria-label`), `SKILL.md`, and `README.md` currently describe the presets as `0.55%`, `1.17%` (mean), and `2.66%` (P90) on Dhakal et al. (2018)'s curve (`n = 168,000 typists · mean 1.17% · SD 1.43% · P90 2.66%`).
  - `skills/spell-ceck/scripts/spell-ceck.mjs` is compiled from `src/cli/skill-entry.ts` + `src/core` via `scripts/bundle-skill.mjs` and verified by `npm run check:skill-parity` and [tests/skill-parity.test.ts](../../tests/skill-parity.test.ts).

---

## 3. Scope Boundaries and Explicit Exclusions

### In scope
1. **Stage 1 em-dash replacement & lexical quality cleanup** (`src/core/aiTells.ts`).
2. **Preset recalibration across all stages** (`src/core/presets.ts`, plus any proportional adjustments needed in `src/core/punctuation.ts` if warranted, and `src/core/types.ts` / `src/core/pipeline.ts` / `src/cli/skill-entry.ts` for clean edit-vs-mistake stat reporting).
3. **Workbench Mistakes vs. AI-Tell UX** (`src/web/components/Workbench.tsx`, `src/web/styles.css`).
4. **Honest Methodology, UER chart, README, and Skill documentation + bundle updates** (`src/web/components/Methodology.tsx`, `src/web/components/UerChart.tsx`, `README.md`, `skills/spell-ceck/SKILL.md`, and re-bundled `skills/spell-ceck/scripts/spell-ceck.mjs`).
5. **Automated tests and visual verification** (`tests/calibration.test.ts`, `tests/aiTells.test.ts`, `tests/pipeline.test.ts`, `tests/workbench.test.tsx`, `tests/skill-parity.test.ts`).

### Explicit exclusions
- **No changes to Stage 0 Prose Shield, Stage 4 corpus data (`src/data/typo-corpus.json`), or `scripts/build-corpus.py`.**
- **No artificial short-text floors or caps** (e.g., no forced `minEdits >= 1` or hard-clamped edit counts that distort statistical calibration).
- **No redesign of Methodology layout or tooltip positioning architecture:** preserve the current plain-language prose Methodology structure (no cards, no MathML) and portal/viewport-clamped tooltip behavior.
- **No new runtime dependencies, external fonts, or backend services.**

---

## 4. Settled Decisions and Requirements

### A. Non-Dash Em-Dash Replacement (`src/core/aiTells.ts`)
- **Never downgrade `—` to another dash (`-`, `–`, `--`).**
- **Paired parenthetical em dashes** (e.g., `We built this — honestly — for real people`) must be **sampled atomically as a unit** (either both replaced with `, ` or both left unchanged) so parenthetical clauses never end up with broken mixed punctuation (`, ... —`).
- **Unpaired em dashes** (e.g., `chapter — today we're launching`) are replaced with a mix of comma (`, `) and sentence split (`. ` + capitalizing the following word when a lowercase word immediately follows within the same span; otherwise fall back to `, `).
- Keep attribution strictly as `attributionKind: "heuristic"` and `formatting heuristic · em-dash downgrade` (never attributed to Kobak or any paper).
- Ensure output-indexed provenance spans remain strictly non-overlapping and match `output.slice(edit.start, edit.end)` exactly (including any capitalized first word when splitting a sentence).

### B. Lexical Swap Quality Cleanup (`src/core/aiTells.ts`)
- Prevent glaring awkward, redundant, or ungrammatical single-word replacements observed in the default samples and lexicon:
  - Avoid repeating the stem/word of an immediately adjacent neighbor (e.g., `intricate details` must never become `detailed details`).
  - Avoid broken prepositional collocations and POS mismatches: `a testament to` must never become `a sign to` or `a proof to` (e.g., skip swapping `testament` before `to` or handle the collocation cleanly), and remove/guard obvious POS mismatches in `EXCESS_LLM_LEXICON` (such as `streamlined → cleaner` in `"we've streamlined the..."`).

### C. Gentler Calibration Across All Stages (`src/core/presets.ts`)
- Keep **`wednesday-2pm`** as `DEFAULT_PRESET` for both the web app and the Agent Skill CLI.
- Shift all three presets leftward on Dhakal et al. (2018)'s right-skewed distribution so `Friday 5pm` anchors to Dhakal's real `1.17%` raw-typing population mean, and dial back Stage 1 (AI tells) and Stage 2 (punctuation) proportionally:

| Preset | Stage 4 Target UER | AI-Tell & Formatting Prob | Punctuation Rate Multiplier | Expected feel on ~70-word AI-heavy paragraph |
| --- | --- | --- | --- | --- |
| **`Monday 9am`** (*light proofread*) | **`0.20%`** (`0.0020`) | **`~0.15`** | **`~0.15`** | ~2–4 total edits (~0–1 typo) |
| **`Wednesday 2pm`** (*casual draft*, default) | **`0.50%`** (`0.0050`) | **`~0.35`** | **`~0.35`** | ~6–8 total edits (~2 typos) |
| **`Friday 5pm`** (*Dhakal raw typing mean*) | **`1.17%`** (`0.0117`) | **`~0.65`** | **`~0.65`** | ~12–15 total edits (~4–5 typos) |

- Scale `punctuationHeuristicProbability` proportionally downward alongside `punctuationRateMultiplier` so semicolon/colon heuristics do not fire disproportionately on `Monday 9am` or `Wednesday 2pm`.
- Preserve Pollock & Zamora's combined Stage 4 `3.3%` first-letter error bound and pure statistical sampling on short inputs.

### D. Honest Documentation, UER Chart, README, and Skill Parity
- **Methodology & UER Chart** ([Methodology.tsx](../../src/web/components/Methodology.tsx), [UerChart.tsx](../../src/web/components/UerChart.tsx)):
  - Keep Dhakal et al. (2018)'s real published figures (`n = 168,000 typists`, `1.17%` mean, `1.43%` SD, `2.66%` P90) accurately cited and plotted on the curve (with `2.66%` P90 shown as a visually distinct non-preset reference marker).
  - Move the three preset markers on `UerChart.tsx` to **`0.20%`** (`Monday 9am`), **`0.50%`** (`Wednesday 2pm`), and **`1.17%`** (`Friday 5pm · mean`), update `UerChart.tsx`'s `aria-label` and `PRESETS[*].shortDescription` tooltips to match, and update Step 3 prose to explain honestly why published prose stays in the careful-to-mean region (raw timed transcription averages already read like Friday 5pm once pasted into a real post).
  - Ensure Step 2's heuristic note accurately reflects that em dashes are replaced with non-dash punctuation (commas or sentence splits).
- **README & Agent Skill** ([README.md](../../README.md), [skills/spell-ceck/SKILL.md](../../skills/spell-ceck/SKILL.md), [skills/spell-ceck/scripts/spell-ceck.mjs](../../skills/spell-ceck/scripts/spell-ceck.mjs)):
  - Update the preset UER descriptions in `README.md` and `SKILL.md` to reflect `0.20%`, `0.50%`, and `1.17%`.
  - Rebuild and commit `skills/spell-ceck/scripts/spell-ceck.mjs` so browser and skill remain byte-for-byte identical under `--seed`.

### E. Workbench UX: Mistakes vs. AI-Tell Edits (`Workbench.tsx`, `styles.css`)
- **Clear category distinction:**
  - **Mistakes** = `spelling` + `punctuation` edits.
  - **AI-tell edits** = `ai-tell` edits (`lexical-swap`, `em-dash-downgrade`, `smart-quote-flatten`).
- **Distinct inline underline styles** (using the existing brand palette and `data-category` attribute):
  - `spelling` and `punctuation` tokens retain the **terracotta wavy squiggle** (`#D97550` / soft terracotta tint).
  - `ai-tell` tokens use a calmer **Alpine Teal dashed or dotted underline** (`#287C78` / subtle teal tint, including teal hover/focus/active highlight rather than flashing terracotta) so editorial de-AI edits are immediately distinguishable from injected mistakes without looking like spell-check errors.
  - Hover, focus, active/pinned highlight states, and portal tooltips must work identically across both categories (preserving existing accessibility and keyboard/click/Escape/Hide-changes behavior).
- **Header counter breakdown:**
  - Stop lumping AI-tell edits into `"X mistakes added"`.
  - Show a concise, scannable header breakdown distinguishing mistakes from AI-tell edits (color-keyed to terracotta and Alpine Teal — e.g., compact split pills such as `2 mistakes` and `3 AI tells`, or `5 edits` paired with the color-coded split), with clean zero-edit handling when all toggles are disabled or no edits are sampled.
- **Pane hint copy:** Update `.pane-hint` so it refers naturally to highlighted edits (not solely "squiggly" edits).

---

## 5. Engineering Discretion (Open to Implementation)

- Exact `punctuationHeuristicProbability` values for each preset (proportional to the new `0.15 / 0.35 / 0.65` multipliers).
- Exact comma vs. period split probability for unpaired em dashes and the heuristic used to detect paired parenthetical em dashes within a span.
- Exact guard implementation for awkward lexical swaps (context-aware neighbor/preposition filtering and/or pruning problematic entries in `EXCESS_LLM_LEXICON`).
- Exact `HumanizeStats` schema evolution (e.g., adding `editCount` and `aiTellCount` alongside `mistakeCount` for `spelling + punctuation`, or updating `mistakeCount` consistently across `pipeline.ts`, `skill-entry.ts`, and tests) as long as CLI JSON/diff output and TypeScript types are clean and self-consistent.
- Exact visual details of the Alpine Teal `ai-tell` underline (dashed vs. dotted, tint opacity) and compact header counter layout (`X mistakes` · `Y AI tells` vs. `N edits` + split) within the existing `#FAF9F2` / `#FFF9EC` / `#191915` / `#287C78` / `#D97550` flat aesthetic.

---

## 6. Externally Observable Evidence of Success

1. **Em-dash behavior:** Across all seeds and presets, `em-dash-downgrade` never outputs `-` (or any dash); paired parenthetical em dashes are sampled atomically (either both become `, ` or both stay untouched), and unpaired em dashes become `, ` or `. ` + capitalized word (falling back to `, ` when no lowercase word follows), with accurate non-overlapping output spans and `formatting heuristic` attribution.
2. **Lexical quality:** On the default samples and targeted unit tests, `intricate details` never becomes `detailed details`, `a testament to` never becomes `a sign to` or `a proof to`, and verb-form `streamlined` never becomes `cleaner`.
3. **Statistical calibration:** Over large mutable-prose test corpora (`tests/calibration.test.ts`), Stage 4 spelling-typo UER matches the new targets within statistical tolerance:
   - `Monday 9am` centered near **`0.20%`** (e.g., `0.12%–0.30%`),
   - `Wednesday 2pm` centered near **`0.50%`** (e.g., `0.38%–0.65%`),
   - `Friday 5pm` centered near **`1.17%`** (e.g., `0.95%–1.40%`),
   - strictly ordered (`Monday 9am < Wednesday 2pm < Friday 5pm`), while Pollock & Zamora's combined Stage 4 first-letter rate remains near `3.3%` and short inputs preserve pure statistical sampling (zero-edit runs still occur naturally).
4. **Real-world feel on short prose:** On the 71-word LinkedIn sample, `Monday 9am` averages roughly ~2–4 total edits (instead of ~15), `Wednesday 2pm` roughly ~6–8, and `Friday 5pm` roughly ~12–15.
5. **Workbench UX distinction & docs:** In the rendered app, `spelling`/`punctuation` edits display the terracotta wavy squiggle, `ai-tell` edits display the distinct Alpine Teal editorial underline (including matching hover/active tint), the header counter clearly separates mistakes from AI-tell edits (and shows zero cleanly when all toggles are off), and `UerChart`, `Methodology`, `README.md`, and `SKILL.md` consistently show the updated `0.20%` / `0.50%` / `1.17%` presets alongside Dhakal's `1.17%` mean and `2.66%` P90 reference.
6. **Parity & full verification:** `npm run typecheck`, `npm test`, `npm run check:skill-parity`, and `npm run build` all pass, with `skills/spell-ceck/scripts/spell-ceck.mjs` rebuilt in parity with `src/core`, plus visual verification in a real browser confirming the terracotta-vs-teal inline styling, header pills, and updated UER chart.

---

## 7. Material Risks and Uncertainties

- **Low-UER variance on calibration tests:** At `0.20%` Stage 4 UER, sample variance on a medium test corpus is proportionally higher than at `0.55%` or `2.66%`. `tests/calibration.test.ts` may need a slightly larger test corpus (or multi-seed aggregation) so `Monday 9am` UER assertions and Pollock & Zamora's `3.3%` first-letter bound test (now run at `1.17%` instead of `2.66%`, yielding fewer word edits on a single pass) remain tight and non-flaky.
- **Label crowding on `UerChart.tsx`:** Moving the three preset markers closer together on the left side of the `0%–4.2%` axis (`0.20%`, `0.50%`, `1.17%` instead of `0.55%`, `1.17%`, `2.66%`) will cause the `Monday 9am` and `Wednesday 2pm` top text labels to collide horizontally if they stay at the same `labelY`. Adjust marker label layout (e.g., staggered heights, leader lines, or tighter horizontal axis range while still showing the `2.66%` P90 reference) and verify visually in a real browser.
- **Sentence-split span boundaries on unpaired em dashes:** When ` — today` becomes `. Today`, the edit span must include the capitalized first word (` — today` → `. Today`) and lock that word against later Stage 2/4 re-mutation so Stage 5 spans remain strictly non-overlapping and output-slice invariant holds.
- **Existing `stats.mistakeCount` callers/tests:** Changing what `mistakeCount` counts (mistakes-only vs. total edits) affects `tests/pipeline.test.ts`, `tests/workbench.test.tsx`, and `src/cli/skill-entry.ts` (`--format diff` / `--format json`); ensure `--format diff`'s `edits=...` header continues matching total edits (or an explicit split) rather than silently diverging from the `Provenance:` list below it, and keep stats semantics consistent across core, CLI, web UI, and tests.
