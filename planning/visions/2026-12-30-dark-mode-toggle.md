# Vision: Dark Mode Toggle

## 1. Desired Outcome and Why It Matters

Add a Light/Dark theme toggle to the `spell-ceck` static web app so visitors can switch seamlessly between the existing warm-paper light theme and a warm dark theme, while respecting OS dark-mode preference by default on first visit.

Every surface on the page — the top navigation, interactive workbench, highlighted typos, edit provenance tooltips, editorial methodology prose, Figure 1 (`UerChart`), Skill install box, and the hero mascot SVG — must feel deliberately designed in dark mode without altering the existing light-mode aesthetic.

This is a standalone vision with no associated GitHub issue.

---

## 2. Repository Facts Established Before Implementation

- **CSS custom properties & shared `--ink` coupling** ([src/web/styles.css](../../src/web/styles.css)):
  - `:root` defines `--bg-paper: #FAF9F2`, `--surface-ivory: #FFF9EC`, `--ink: #191915`, `--ink-muted: #525148`, `--hairline: rgba(25, 25, 21, 0.2)`, `--teal: #287C78`, `--teal-deep: #185653`, `--terracotta: #D97550`, `--terracotta-soft: #F7DFD3`, `--shadow-ink: 4px 4px 0 var(--ink)`, and `--shadow-ink-sm: 2px 2px 0 var(--ink)`.
  - `--ink` is currently reused across primary text, `2px` structural borders, neo-brutalist hard offset shadows (including inline hover/active shadows on `.nav-cta:hover`, `.btn-primary:hover`, and `.btn-primary:active`), and the `.edit-tooltip` background and `.edit-tooltip::after` arrow.
  - `--teal-deep` (`#185653`) is used for foreground text on five prominent surfaces: `a:hover`, `.nav-cta`, `.btn-ghost` (`Try another example`, `Hide changes`, `Customize`), `.paper-section .paper-stage-kicker`, and `.inline-diff ins`. Leaving `--teal-deep` unmapped in dark mode would yield ~1.7:1 contrast on `#191A18`/`#242522`.
  - Filled accent surfaces (`.btn-primary`, `.preset-btn-active`, `.badge-paper`, `.badge-heuristic`, `.nav-cta:hover`, `.btn-outline:hover`, `.inline-badge-heuristic`) currently use `color: var(--surface-ivory)`.
  - Several dark-mode-sensitive colors are hardcoded outside CSS variables: `.edit-token` resting background (`rgba(217, 117, 80, 0.14)`), and `.edit-tooltip` diff/meta colors (`#F7DFD3`, `#9CE0DC`, `#E5E2D4`).
- **Top navigation & hero mascot** ([src/web/App.tsx](../../src/web/App.tsx), [assets/mascot.svg](../../assets/mascot.svg)):
  - `.top-nav` renders the `spell-ceck` brand mark on the left and `.nav-links` (`Methodology` and `</> Get the skill`) on the right.
  - `App.tsx` currently loads `assets/mascot.svg` via `<img src={mascotUrl} ... />`, which cannot inherit document CSS theme variables or `data-theme` selectors.
  - `assets/mascot.svg` (`viewBox="0 0 1000 750"`) is cleanly layered with named elements: `#body-outline` (a single `#191915` outer silhouette path beneath the colored `#keycap`, `#face`, `#left-glove`, `#right-glove`, `#left-sneaker`, and `#right-sneaker` groups, reaching `x ≈ 978.5` within ~21.5 SVG units of the right edge), `#speed-lines` (3 horizontal motion dashes behind the mascot), `#emphasis-lines` (3 burst lines above the raised right hand), and `#shadow` (the flat ground shadow oval).
  - Note an existing label difference: `assets/mascot.svg` has `aria-label="spell-ceck rubber hose cartoon keycap mascot running right"`, whereas `App.tsx` sets `alt="spell-ceck rubber-hose cartoon mechanical keycap mascot sprinting right"`.
- **Methodology UER chart** ([src/web/components/UerChart.tsx](../../src/web/components/UerChart.tsx)):
  - Currently hardcodes `#191915`, `#287C78`, `#D97550`, and `#FAF9F2` on SVG strokes, fills, text labels, and preset markers.
- **Pre-paint entry & favicon** ([index.html](../../index.html), [public/favicon.svg](../../public/favicon.svg)):
  - `index.html` currently loads `/src/web/main.tsx` directly with no theme bootstrap script.
  - `public/favicon.svg` already has an opaque `#FAF9F2` rounded badge that remains legible on both light and dark browser tabs.
- **Existing frontend test assumption** ([tests/workbench.test.tsx](../../tests/workbench.test.tsx)):
  - The initial render test currently queries the mascot via `screen.getByAltText(/rubber-hose cartoon mechanical keycap mascot/i)`. If the mascot switches from `<img>` to an inline `<svg role="img" aria-label="...">` for theme styling, that query will need updating to match an accessible SVG image (`getByRole("img", ...)`).

---

## 3. Scope Boundaries and Explicit Exclusions

### In scope
- Theme initialization, `prefers-color-scheme` fallback/sync, `localStorage` persistence, and pre-paint FOUC prevention (`index.html`, web theme logic).
- Compact sun/moon theme toggle button in `.top-nav` (`src/web/App.tsx`, `src/web/styles.css`).
- Full dark-mode styling across all web sections, controls, typo highlights, borders, offset shadows, and edit tooltips (`src/web/styles.css`, `src/web/components/Workbench.tsx` if needed).
- Theme-aware hero mascot SVG treatment matching the settled dark-mode layers (`src/web/App.tsx` and/or dedicated mascot component, without hardcoding dark-mode fills/strokes into the standalone `assets/mascot.svg` file).
- Theme-aware Figure 1 chart (`src/web/components/UerChart.tsx`).
- Automated unit/component tests (`tests/`) and visual verification in both Light and Dark modes.

### Explicit exclusions
- **No changes to light-mode visual appearance.**
- **No changes to `src/core/*`, `src/cli/*`, `skills/spell-ceck/*`, or text humanization behavior.**
- **No changes to `public/favicon.svg`.**
- **No 3-state (`System` / `Light` / `Dark`) toggle UI.**
- **No new runtime dependencies or external assets.**

---

## 4. Settled Decisions and Requirements

### A. Initial Theme, OS Preference, and 2-State Toggle
- **First visit default:** When no valid explicit theme preference (`light` or `dark`) is stored in `localStorage` — including missing, empty, or unrecognized values — default to the OS preference (`prefers-color-scheme: dark` → Dark, otherwise Light). While no valid explicit user choice is saved, stay synced if the OS color scheme changes.
- **2-state toggle & persistence:** Clicking the toggle switches directly between Light and Dark and saves that explicit preference in `localStorage` so it persists across reloads.
- **No flash of wrong theme:** Apply the resolved theme attribute/class on `<html>` before first paint (via a small inline bootstrap script in `index.html`) so dark-mode visitors do not see a light-mode flash, while keeping React's OS-sync state aligned with whether a valid explicit preference exists in `localStorage`.
- **Native browser chrome:** Declare `color-scheme: light` and `color-scheme: dark` to match the active theme so scrollbars and native inputs harmonize.

### B. Toggle Placement and Style
- Place a compact **sun/moon icon button** on the right side of `.top-nav` alongside the navigation links, styled to match the existing neo-brutalist bordered icon controls so it stays immediately discoverable without crowding the nav bar on mobile viewports (`<= 520px`).
- Provide clear accessible semantics (descriptive `aria-label` / `title` reflecting the action or state, keyboard focusable).

### C. Dark Mode Color Palette
Use the following exact settled palette in dark mode:

| Element | Dark Hex |
| --- | --- |
| Background (`--bg-paper`) | `#191A18` |
| Editor / card surface (`--surface-ivory`) | `#242522` |
| Primary text (`--ink`) | `#FFF3DB` |
| Secondary text (`--ink-muted`) | `#B9B5A9` |
| Alpine teal (`--teal`) | `#72D5C4` |
| Terracotta (`--terracotta`) | `#F48A64` |
| Typo highlights / soft terracotta (`--terracotta-soft`) | `#523326` |

- **Secondary teal (`--teal-deep`) in dark mode:** Remap `--teal-deep` to a bright, high-contrast Alpine teal (`#72D5C4` or a slightly lighter hover variant) so `a:hover`, `.nav-cta`, `.btn-ghost`, `.paper-stage-kicker`, and `.inline-diff ins` all remain clearly legible against `#191A18` and `#242522`.
- **Contrast on filled accent controls:** Text and icons rendered on bright `#72D5C4` (Alpine teal) or `#F48A64` (Terracotta) fills — including primary buttons, active preset pills, `paper`/`heuristic` badges, inline heuristic badges, and accent hover fills — must use dark ink (`#191A18` or `#242522`) rather than light cream so contrast remains high.
- **Typo highlights:** Use `#523326` as the base typo-highlight/soft-terracotta fill paired with the `#F48A64` wavy underline so highlighted edits stand out clearly against `#242522` while keeping `#FFF3DB` text highly legible, with a distinct hover/focus/active state.

### D. Borders and Neo-Brutalist Shadows (Hybrid Chalk)
- Decouple primary text color from structural border and shadow tokens in dark mode.
- Use **crisp muted-cream / warm-stone borders** (around `#B9B5A9` or softer warm-stone) paired with **muted chalk offset shadows** so the signature neo-brutalist offset geometry remains clearly visible on cards and buttons without bright `#FFF3DB` shadows overpowering the workbench editor.

### E. Hero Mascot SVG in Dark Mode
- **Preserve internal artwork:** Keep all internal mascot fills and dark inner outlines identical to light mode (`#287C78` / `#185653` keycap, `#D97550` tongue and sneaker soles, `#FFF9EC` gloves/sneakers/letter `A`, `#191915` inner outlines, limbs, face, and glove creases).
- **Outer sticker border:** Add a warm-cream **`#FFF3DB`** die-cut outer border painted strictly outside `#body-outline` (e.g. via `paint-order: stroke fill` or a backing silhouette path) so the dark `#191915` rubber-hose silhouette and thin limbs keep their full thickness, separate crisply from `#191A18`, and do not clip against the `viewBox` edges.
- **Motion & emphasis lines:** Recolor both `#speed-lines` (behind the mascot) and `#emphasis-lines` (the 3 burst lines above the raised right hand) to **`#FFF3DB`**.
- **Ground shadow:** Recolor `#shadow` (the oval beneath the mascot) to **subtle translucent `#FFF3DB`** (~20% opacity) so it reads as a soft floor mark rather than a harsh solid white shape.

### F. Edit Provenance Tooltip in Dark Mode
- Render `.edit-tooltip` (including its `.edit-tooltip::after` pointer arrow for both `top` and `bottom` placements) as an **elevated dark popover** (e.g. `#191A18` or slightly lifted `#2E302C` surface) with `#FFF3DB` primary text, a crisp light border, a `#72D5C4` alpine-teal offset shadow, and legible dark-mode diff colors (`<del>`, `<ins>`, metadata) — rather than inverting to a bright cream popover.

### G. Methodology Figure 1 (`UerChart`)
- Replace all hardcoded hex colors in `src/web/components/UerChart.tsx` with theme-aware CSS custom properties so the density curve, shaded area, baseline, ticks, axis labels, marker circles (including their cutout stroke against the background), and all three preset markers (`Monday 9am`, `Wednesday 2pm`, `Friday 5pm`) adapt cleanly in dark mode.

---

## 5. Engineering Discretion (Open to Implementation)

- Exact CSS custom property names (for border, shadow, `--teal-deep` dark shade, on-accent text, tooltip surface/diff, and hairline tokens), `data-theme` attribute/class naming on `<html>`, `localStorage` key name, and inline bootstrap script structure in `index.html`.
- Exact mechanism for rendering the theme-aware mascot SVG (for example, an inline React SVG component or Vite `?raw` SVG import) without hardcoding dark-mode fills/strokes into the standalone `assets/mascot.svg` file, while preserving accessible image semantics (`role="img"` + descriptive `aria-label`).
- Fine-tuning exact muted-cream border and muted-chalk shadow shades within the hybrid chalk direction, mascot outer sticker stroke width (within the `viewBox` margin), dark-mode tooltip surface and `<del>`/`<ins>` shades, resting vs. hover/active edit highlight emphasis around `#523326`, and exact placement/landmark structure of the toggle button on the right side of `.top-nav`.
- Safe fallback handling when `localStorage` or `window.matchMedia` is unavailable or throws in restricted browser/test environments.

---

## 6. Externally Observable Evidence of Success

1. **OS preference & pre-paint behavior:**
   - With no saved preference and `prefers-color-scheme: dark`, initial page load renders in Dark mode before first paint with no light-mode flash.
   - With no saved preference and light OS preference, initial page load renders in Light mode unchanged.
   - Changing the OS `prefers-color-scheme` while no explicit choice is saved updates the active theme live.
2. **Toggle interaction & persistence:**
   - Clicking the compact sun/moon button in `.top-nav` switches between Light and Dark, updates the button's accessible label/icon, and persists the choice across reloads in `localStorage` (overriding OS preference until toggled again).
3. **Dark-mode visual verification:**
   - Page background (`#191A18`), editor surface (`#242522`), primary text (`#FFF3DB`), secondary text (`#B9B5A9`), Alpine teal (`#72D5C4`), terracotta (`#F48A64`), and typo highlights (`#523326`) match the settled palette with crisp contrast across all sections.
   - Filled teal and terracotta buttons/badges render with dark foreground text.
   - Cards and buttons show hybrid muted-cream borders and muted chalk offset shadows.
   - Hovering/clicking an edit renders an elevated dark provenance tooltip with a `#72D5C4` offset shadow and legible diff/metadata text.
   - Figure 1 (`UerChart`) curves, axes, labels, and all three preset markers are fully legible against `#191A18`.
   - Hero mascot preserves its light-mode internal colors and dark limbs/outlines while displaying a `#FFF3DB` outer sticker border, `#FFF3DB` speed and emphasis lines, and a translucent `#FFF3DB` (~20% opacity) ground shadow.
4. **Light-mode preservation & test suite:**
   - Light mode shows no visual regressions across desktop and mobile viewports.
   - `npm test`, TypeScript checks, `npm run build`, and `npm run check:skill-parity` all pass, including new tests covering OS-preference initialization, toggle persistence, live OS-change sync when unset, and accessible mascot/toggle behavior.
