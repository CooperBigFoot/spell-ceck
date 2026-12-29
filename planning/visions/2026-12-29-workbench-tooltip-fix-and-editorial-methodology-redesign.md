# Vision: Workbench Tooltip Fix and Editorial Methodology Redesign

## 1. Desired Outcome and Why It Matters

Fix two usability and polish issues on the `spell-ceck` static web app so the site lands cleanly on Hacker News and LinkedIn:

1. **Reliable, unclipped mistake inspection in the interactive Workbench:** Hovering, focusing, or tapping any squiggly-underlined mistake in the `Human text` pane should show a crisp, readable provenance tooltip that is never sliced off at viewport or card edges, never obstructs controls awkwardly, and never gets stuck when switching between mistakes.
2. **A genuinely pleasant-to-read Methodology mini-paper:** Replace the current wall of bordered cards in `01 / Methodology` with a cohesive editorial mini-paper—pairing approachable prose, intuitive simplified math equations, inline before→after examples, the existing empirical UER chart, and improved reading typography—so the deadpan *"five peer-reviewed papers for one dumb joke"* pitch actually rewards reading.

This is a standalone vision with no associated discussion issue. It builds on the initial application established in [planning/visions/2026-12-29-spell-ceck-web-app-and-agent-skill.md](./2026-12-29-spell-ceck-web-app-and-agent-skill.md).

---

## 2. Repository Facts Established Before Implementation

- **Tooltip clipping & hover bugs observed in current code** ([src/web/components/Workbench.tsx](../../src/web/components/Workbench.tsx), [src/web/styles.css](../../src/web/styles.css)):
  - `.edit-tooltip` renders directly inside each inline `.edit-token` with `position: absolute; left: 0; bottom: calc(100% + 8px); width: max-content; max-width: 310px;`, while `.page-shell` sets `overflow-x: clip`. Because `.pane-right` sits on the right half of the desktop layout, hovering mistakes near the right side of a line pushes the tooltip past `.page-shell`'s right boundary and slices its text off cleanly.
  - Opening strictly upward (`bottom: calc(100% + 8px)`) overlaps `.pane-header` for mistakes on the top line of output.
  - `.edit-token` uses `display: inline`, so multi-word edits that wrap across line breaks can anchor an inline-absolute child inconsistently.
  - `const inspectedIndex = pinnedEditIndex ?? activeEditIndex;` causes hovering over other mistakes to stop updating once any single mistake has been clicked to pin it.
  - `.inspector-bar` at the bottom of `.pane-right` duplicates the provenance content already shown in the floating tooltip (minus the `paper`/`heuristic` badge).
- **Methodology layout & typography observed in current code** ([src/web/components/Methodology.tsx](../../src/web/components/Methodology.tsx), [src/web/components/UerChart.tsx](../../src/web/components/UerChart.tsx), [src/web/main.tsx](../../src/web/main.tsx), [src/web/styles.css](../../src/web/styles.css)):
  - `Methodology.tsx` renders 8 separate bordered boxes: 1 `UerChart` card, 5 `.paper-card` items in an uneven 3+2 grid, and 2 side-by-side `.callout-box` cards (`Explicit heuristics` and `Reproducible corpus pipeline`).
  - The entire document uses **JetBrains Mono** (`@fontsource/jetbrains-mono` imported in `src/web/main.tsx`), including multi-sentence methodology prose, which makes sustained reading cramped and tiring.
- **Actual engine formulas to reflect honestly** ([src/core/pipeline.ts](../../src/core/pipeline.ts), [src/core/typos.ts](../../src/core/typos.ts), [src/core/presets.ts](../../src/core/presets.ts)):
  - Stage 4 character-level UER is `stage4LevenshteinDistance / mutableCharCount`, with workweek preset targets `0.55%` (`Monday 9am`), `1.17%` (`Wednesday 2pm`), and `2.66%` (`Friday 5pm`).
  - Per-word typo trigger probability is `Math.min(0.65, (targetUer * wordLength * charScale) / Math.max(1, expectedDist))`: it scales with target UER, word length, mutable-to-eligible character ratio (`charScale`, capped at `1.6`), and inverse expected Levenshtein edit distance (floored at `1`), with the final per-word probability capped at `0.65`.
  - For words with attested misspellings in `TYPO_CORPUS`, Stage 4 mixes `90%` (`ATTESTED_MIX_WEIGHT = 0.9`) empirical GitHub Typo Corpus variants with `10%` QWERTY Damerau-Levenshtein motor-slip fallback on the non-first-letter path (~96.7% of triggers); on the ~3.3% first-letter path, it uses attested first-letter-changing variants whenever available and falls back to motor-slip otherwise (and uses 100% motor-slip fallback for unattested words).
  - First-letter word errors across combined Stage 4 output are bounded by `POLLOCK_ZAMORA_FIRST_LETTER_RATE = 0.033` (`3.3%`).
- **Testing reality:** Current frontend tests in [tests/workbench.test.tsx](../../tests/workbench.test.tsx) run in Vitest + jsdom (`getBoundingClientRect()` returns zeros), which checks DOM presence but cannot catch CSS `overflow-x: clip` clipping without dedicated clamping-geometry tests and real-browser verification.

---

## 3. Scope Boundaries and Explicit Exclusions

### In scope
1. **Workbench mistake-inspection fix** (`Workbench.tsx`, tooltip positioning helper, `styles.css`, and tests in `tests/`).
2. **Methodology editorial mini-paper redesign & typography upgrade** (`Methodology.tsx`, `UerChart.tsx` styling integration if needed, `main.tsx` self-hosted font imports, `styles.css`, and `package.json` if adding a self-hosted `@fontsource` body font).
3. **Frontend test updates and real-browser visual verification** of both the unclipped tooltip and the redesigned Methodology section.

### Explicit exclusions
- **No changes to core statistical behavior or Agent Skill:** Leave `src/core/*`, `src/data/*`, `scripts/build-corpus.py`, and `skills/spell-ceck/*` unchanged.
- **No beta UI library migration:** `@ui-sdk/react` (`0.1.0-beta`) was evaluated and explicitly deferred in favor of a lightweight, zero-extra-dependency React portal + viewport-clamped tooltip.
- **No third-party CDNs, backend services, or heavy math libraries:** Do not introduce external font CDNs, KaTeX, or MathJax; render math cleanly offline with native MathML and self-host any added editorial body font.
- **No unrelated landing-page rewrites:** Keep the top nav, hero + mascot, workbench controls/presets/customize drawer, and `02 / Get the Agent Skill` section intact aside from any subtle typographic harmony improvements.

---

## 4. Settled Design Decisions and Requirements

### A. Workbench Mistake Tooltip & Inspection UX
- **Portal + viewport-clamped positioning:** Render the active provenance tooltip outside ancestor `overflow-x: clip` containers (e.g., via a React portal to `document.body` with `position: fixed`). Compute placement from the active edit token's bounding box(es):
  - Clamp horizontally within the viewport with comfortable edge padding so right-edge or left-edge words never clip.
  - Default above the token, flipping cleanly below when there is insufficient room above (such as on the first line of output or near the top of the viewport).
  - Handle multi-line wrapped edit tokens reliably (anchoring cleanly to the token's client rects rather than relying on `position: relative` on an inline span).
  - Reposition or dismiss cleanly on scroll/resize so a pinned tooltip never drifts away from its word.
- **Remove the duplicate bottom `.inspector-bar`:** Eliminate the repeated provenance strip below the right pane. A subtle, quiet one-line hint (or clean empty footer) is fine when helpful, as long as provenance is not duplicated in two places at once.
- **Smooth hover, focus, and tap/click interaction:**
  - Mouse hover and keyboard focus preview any mistake immediately—even if another mistake was previously clicked/pinned (leaving the hovered token returns to the pinned token, if any, until dismissed).
  - Clicking or tapping a mistake pins its tooltip for touch users and steady reading; clicking the already-pinned mistake again dismisses the tooltip immediately (even while the pointer or focus remains on it, until the next hover/focus/click), and clicking outside or pressing `Escape` also dismisses the pin.
  - Preserve `role="tooltip"` and keyboard focusability, add `aria-describedby` wiring between the active `.edit-token` and its tooltip, and reset tooltip state cleanly when `Hide changes` is toggled or input/preset/seed changes.

### B. Editorial Mini-Paper Methodology Section
- **No cards:** Remove the 5-card `.paper-grid` and the 2 `.callout-box` cards. Structure `#methodology` as a cohesive, single-column editorial mini-paper (~62–68ch readable measure) that preserves the flat warm-paper aesthetic (`#FAF9F2` paper, `#FFF9EC` ivory, `#191915` ink, `#287C78` / `#185653` teal, `#D97550` terracotta — no gradients or SaaS chrome).
- **Chronological pipeline narrative with inline examples:**
  1. **Opening & Stage 0 (Prose Shield):** Explain why random character noise looks synthetic rather than human, and briefly note how Stage 0 protects Markdown syntax, fenced/inline code, URLs, file paths, `@mentions`, and `#hashtags` before any mutation runs.
  2. **Stage 1 (AI-Tell Scrubbing) & Stage 2 (Punctuation & Micro-Grammar):** Walk cleanly through Kobak et al. (2025) / Liang et al. (2024) lexical swaps and Lunsford & Lunsford (2008) Top-20 mechanical lapses, with brief inline before→after examples (e.g., `delve → dig`, `don't → dont`, `However, → However`). Explicitly call out the non-paper **formatting heuristics** (em-dash downgrade, smart-quote flattening) and **punctuation heuristics** (semicolon downgrade, colon capitalization slips) so heuristics are never misattributed to a paper.
  3. **Stage 3 (Workweek UER Calibration):** Explain how `Monday 9am` (`0.55%`), `Wednesday 2pm` (`1.17%` population mean), and `Friday 5pm` (`2.66%` P90) map onto Dhakal et al. (2018), integrating `UerChart` naturally as a lighter editorial `<figure>` inside this part of the narrative (replacing the heavy boxed `.uer-chart-card` chrome; exact hairline/rule framing left to implementation).
  4. **Stage 4 (Real Typos, Motor Slips & First-Letter Ceiling):** Explain the attested GitHub Typo Corpus lookup (Hagiwara & Mita 2020), QWERTY Damerau-Levenshtein motor-slip fallback (Kukich 1992 / Damerau 1964), and Pollock & Zamora's `3.3%` first-letter error cap, with concrete inline examples (e.g., `human → humna`).
  5. **Reproducible Corpus & Numbered References:** Include a concise editorial note linking `scripts/build-corpus.py` and displaying the live `TYPO_CORPUS` counts and measured single-edit operation weights, followed by a clean numbered academic **References** list `[1]`–`[5]` referenced inline throughout the prose.
- **Approachable, simplified math equations (native MathML):**
  - Include compact, well-spaced display equations rendered offline with native `<math>` (MathML) to illuminate the conceptual model for an educated non-mathematician audience.
  - Prioritize clarity and readability over dense formal notation—gentle simplification / light abuse of notation is explicitly welcome so long as it stays conceptually faithful to the real engine and is accompanied by a short plain-English explanation underneath:
    1. **Character-level UER:** e.g., character edits divided by total prose characters (`Dhakal et al.`).
    2. **Word-length typo risk:** why a longer word carries proportionally higher edit probability to hit the preset's target UER.
    3. **90 / 10 typo blend:** `90%` real GitHub misspellings + `10%` QWERTY keyboard-neighbor slips (falling back to `100%` keyboard slips when a word isn't in the table).
    4. **First-letter cap:** at most `~3.3%` of spelling typos touch a word's first letter (`Pollock & Zamora`).
- **Editorial typography:**
  - Follow editorial best practices: pair a self-hosted readable body font (bundled locally via `@fontsource`, zero external requests) for Methodology prose (and wherever else editorial prose benefits) with **JetBrains Mono** retained for headings, brand mark, workbench text/controls, code snippets, inline diffs, labels, and citations.
  - Establish clear typographic hierarchy, comfortable line length (~62–68ch), generous line-height, and clean hairline dividers/spacing so the section reads smoothly on both desktop and mobile.

---

## 5. Engineering Discretion (Open to Implementation)

- Exact self-hosted editorial body font selection (e.g., a crisp editorial serif such as Source Serif 4 / Newsreader or a clean humanist sans) and exact scale, spacing, and hairline styling.
- Exact implementation of the React portal + viewport-clamping geometry helper (offsets, flip threshold, scroll/resize listeners, optional small directional indicator).
- Final editorial phrasing of the mini-paper prose, inline examples, and exact simplified MathML markup (while keeping every paper figure, heuristic distinction, and `TYPO_CORPUS` stat strictly accurate).

---

## 6. Externally Observable Evidence of Success

1. **Zero tooltip clipping or overlap:** Hovering or tapping any mistake—including mistakes on the first line, near the far right edge of `.pane-right`, near the left edge, or wrapping across lines—displays the full tooltip cleanly inside the viewport without clipping from `.page-shell` or overlapping the pane header.
2. **Clean hover/pin/dismiss flow:** Hovering a new mistake immediately previews it even if another mistake was previously clicked; clicking outside or pressing `Escape` dismisses a pinned tooltip; the redundant bottom `.inspector-bar` is gone.
3. **Readable mini-paper Methodology:** `#methodology` renders as an editorial narrative with no paper/callout cards, integrating `UerChart`, approachable native-MathML equations with plain-English explanations, inline before→after examples, explicit heuristic separation, live `TYPO_CORPUS` provenance, numbered references `[1]`–`[5]`, and paired self-hosted editorial typography.
4. **Offline & static integrity:** Production build (`npm run build`) works under `/spell-ceck/` with zero external network/CDN requests and zero runtime errors.
5. **Automated & visual verification:**
   - `npm run typecheck`, `npm test`, `npm run check:skill-parity`, and `npm run build` all pass, with updated `tests/workbench.test.tsx` and dedicated unit tests for tooltip viewport clamping (right edge, left edge, top flip, scroll/viewport bounds).
   - Real-browser visual inspection confirms unclipped tooltips at desktop and narrow viewports and comfortable readability of the Methodology mini-paper and native MathML equations.

---

## 7. Material Risks and Uncertainties

- **Native MathML styling and TypeScript typing:** Safari, Chrome, and Firefox all support MathML Core natively, but default font metrics and fraction spacing can vary subtly; verify display equations in a real browser and keep the MathML markup simple (`<mfrac>`, `<mrow>`, `<mi>`, `<mo>`, `<mn>`, `<mtext>`) with explicit readable font styling. Additionally, `@types/react@19.0.8` under `strict: true` does not declare MathML tags in `JSX.IntrinsicElements`, so a small local TypeScript declaration augmentation (e.g., `src/web/mathml.d.ts`) is needed for `npm run typecheck`.
- **Bundle weight from an added self-hosted font:** Import only the Latin/Latin-ext weights actually needed (e.g., regular, italic, semibold) from `@fontsource/*` so the static bundle stays lean alongside `@fontsource/jetbrains-mono` and `typo-corpus.json`.
- **Existing test selectors:** `tests/workbench.test.tsx` currently queries `data-testid="provenance-bar"` (`.inspector-bar`) and asserts full author strings (`/Kobak, González-Márquez/i` and `/Dhakal, Feit, Kristensson/i`); preserve full author names in the numbered References `[1]`–`[5]` and update the provenance-bar assertion cleanly to test the new tooltip interaction, accessibility, and clamping contracts without weakening coverage.
