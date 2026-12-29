# Vision: `spell-ceck` — Web App and Agent Skill

## 1. Desired Outcome and Why It Matters

Build **spell-ceck**, a free, open-source, deadpan satirical developer tool that runs spell-check in reverse: it takes spotless, overly polished AI-generated prose and injects statistically realistic human typos, suboptimal punctuation/micro-grammar, and removes recognizable AI writing tells so the text reads like a real person typed it.

The project is built to land cleanly on **Hacker News** and **LinkedIn**. The comedic tension comes from pairing an unabashedly dumb, self-referential premise—deliberate typos in the brand name and hero motto (*"Make AI sound humna."*, *"Avoid watermark detection by..."*)—with a genuinely rigorous, peer-reviewed empirical methodology grounded in five published papers rather than random character corruption.

This is a standalone vision with no associated discussion issue.

---

## 2. Scope Boundaries and Explicit Exclusions

### In scope (one open-source repository: `CooperBigFoot/spell-ceck`)
1. **Static Web App (GitHub Pages):** A fast, zero-backend, 100% client-side landing page and interactive workbench hosted for free on GitHub Pages.
2. **Installable Agent Skill (`skills/spell-ceck/`):** Conforms to the Agent Skills open standard (`SKILL.md` + zero-dependency bundled script in `scripts/`), installable directly via `npx skills add CooperBigFoot/spell-ceck` for coding agents (Claude Code, Codex, Cursor, Antigravity, etc.).
3. **Shared Deterministic Core Engine & Reproducible Corpus Pipeline:** A strongly typed shared engine used identically by both the browser app and the skill's bundled script, backed by a checked-in offline data-preparation script that builds compact empirical JSON frequency tables from public research corpora.

### Explicit exclusions
- **No standalone CLI distribution:** Do not publish or maintain a standalone npm or PyPI CLI package (the bundled script inside `skills/spell-ceck/scripts/` serves the Agent Skill only).
- **No backend or hosted LLM inference:** The website must never require an API key, server, database, or paid hosting, and must survive a Hacker News traffic spike at $0 cost.
- **English + QWERTY only for v1:** Do not build multilingual corpora or alternative keyboard layouts (AZERTY/QWERTZ) in v1, though clean data separation is encouraged.
- **No heavy SaaS bloat on the landing page:** Keep the site super lean and focused (see Section 4).

---

## 3. Repository Facts Established Before Implementation

- Repository: `CooperBigFoot/spell-ceck` (public, MIT licensed, default branch `main`).
- Existing hero illustration: `assets/mascot.svg` is already committed on `main`—a custom, clean multi-layer 1930s rubber-hose cartoon mechanical keycap (`A`) mascot running right (`viewBox="0 0 1000 750"`), using soft near-black (`#191915`) outlines/limbs/speed lines, Alpine Teal (`#287C78` / `#185653`), Terracotta (`#D97550`), and Warm Ivory (`#FFF9EC`).
- Because `assets/mascot.svg` draws its limbs, speed lines, emphasis lines, and ground shadow in `#191915`, it is designed natively for a light warm-paper background (`#FAF9F2`).

---

## 4. Visual Identity, Tone, and Landing Page Structure

### Brand Aesthetic and Palette
Combine vintage 1930s rubber-hose editorial charm with a typography-conscious, minimalist developer tool: flat solid colors, crisp outlines, generous negative space, and **no** gradients, 3D rendering, glossy plastic effects, or dashboard clutter.

| Role | Color Name | Hex |
| --- | --- | --- |
| Page background | Warm paper white | `#FAF9F2` |
| Surfaces / cards / gloves | Warm ivory | `#FFF9EC` |
| Primary ink / outlines / borders | Soft near-black | `#191915` |
| Primary brand accent / links / framing | Alpine teal | `#287C78` |
| Accent hover / bevel / deep framing | Deep alpine teal | `#185653` |
| Primary CTA / active preset / error squiggles | Terracotta | `#D97550` |

- **Typography:** **JetBrains Mono** across brand marks, headings, controls, labels, and code snippets (paired cleanly with readable system/sans fallback only where appropriate for long-form prose if desired, keeping JetBrains Mono as the unmistakable voice of the site).
- **Assets:**
  - Embed `assets/mascot.svg` in the hero.
  - Provide a matching favicon and a LinkedIn/HN OpenGraph social preview card using the same palette, mascot, and headline motif so social link previews land the joke immediately.

### Lean Page Layout ("Paper & Playground")
Keep the landing page intentionally lean and scannable—four clean sections, no fake pricing tables or bloated marketing grids:

1. **Top Navigation Bar:**
   - Left: `spell-ceck` wordmark with a terracotta spell-check squiggly underline under `ceck`.
   - Right: `Methodology` anchor link and `</> Get the skill` button/anchor.
2. **Hero + Interactive Workbench (above the fold):**
   - Hero headline with deliberate self-inflicted typo and terracotta squiggle (e.g., **`Make AI sound humna.`** with terracotta squiggle under `humna.`), paired with a short satirical pun subtitle (*"Avoid watermark detection by..."*—exact final pun wording open to polish) and `assets/mascot.svg` alongside.
   - **Side-by-side Workbench Card:**
     - **Left pane (`AI text`):** Editable textarea, clear/trash button, live word count, and a `Try another example` button cycling through relatable AI-written samples (e.g., LinkedIn announcement, AI blog intro, Slack update, Markdown README snippet with code block to demonstrate structure-awareness).
     - **Right pane (`Human text`):** Live humanized output with terracotta squiggly underlines beneath every modified span, mistake counter (e.g., `6 mistakes added`), `Hide changes` toggle (hides underlines/highlights for clean reading), and one-click `Copy` button.
     - **Provenance Inspector:** Hovering or clicking any squiggly-underlined edit shows a crisp tooltip explaining *why* that edit happened—the edit type, citing paper, and sampled probability/rule (e.g., `transposition · Hagiwara & Mita (2020) · p=0.014` or `AI tell · Kobak et al. (2025)`).
     - **Controls bar:**
       - 3-step workweek preset selector: **`Monday 9am`** (subtle/fresh) | **`Wednesday 2pm`** (mean human) | **`Friday 5pm`** (checked out).
       - Collapsed-by-default **`Customize`** drawer revealing independent toggles for **Spelling typos**, **Punctuation slips**, and **AI-tell scrubbing**.
       - Primary terracotta CTA button: **`Humanize text →`**. Clicking it re-rolls a fresh statistically sampled set of mistakes via a new PRNG seed each click.
     - **Footer micro-copy directly below the workbench:** e.g., `Free forever. No sign-up. No spell check.` and `Your text stays in your browser.`
3. **01 / Methodology (5 Papers):**
   - Concise, deadpan, scientifically honest breakdown of the five peer-reviewed papers, a clean visual showing how `Monday 9am`, `Wednesday 2pm`, and `Friday 5pm` map onto the empirical Dhakal et al. (2018) uncorrected error rate distribution, and direct citations + link to the reproducible corpus pipeline in the repository.
4. **02 / Get the Agent Skill + Minimal Footer:**
   - Copyable one-liner: `npx skills add CooperBigFoot/spell-ceck` (plus short note explaining that the skill runs the same deterministic engine while allowing the host agent to apply optional prose judgment).
   - Minimal footer with MIT license and GitHub repository link.

---

## 5. Literature-Grounded 5-Paper Methodology and Engine

Rather than inventing ad-hoc probabilities, every transformation stage is anchored to published empirical literature, compiled via a reproducible offline script checked into the repository:

### Stage 0 — Structure-Aware Prose Shield
Parse Markdown and structured technical text into protected vs. mutable spans before any transformation runs. Never mutate:
- fenced code blocks (` ``` ` / `~~~`) and indented code blocks;
- inline code spans (`` `...` ``);
- URLs, email addresses, file paths, and Markdown link targets (`[label](url)`—only human label prose may be touched, never the URL);
- Markdown structural markers (heading `#`, list bullets, table pipes, blockquote `>`);
- HTML/JSX tags, `@mentions`, and `#hashtags`.

### Stage 1 — AI-Tell Scrubbing
- **Grounded in:**
  - **Kobak et al. (*Science Advances*, 2025)**, *"Delving into LLM-assisted writing in biomedical publications through excess vocabulary"*
  - **Liang et al. (*ICML*, 2024)**, *"Monitoring AI-Modified Content at Scale"*
- **Behavior:** Targets empirically documented excess LLM style vocabulary (e.g., *delve*, *intricate*, *meticulous*, *pivotal*, *underscore*, *realm*, *showcase*, *crucial*, *leverage*, *tapestry*, etc.) with plain human equivalents, and neutralizes mechanical AI formatting tells (downgrading em-dashes `—` to ` - ` or commas, flattening curly smart quotes `“`/`”`/`’` to straight ASCII quotes). Clearly labeled in provenance metadata and methodology as lexical/formatting AI-tell scrubbing.

### Stage 2 — Suboptimal Punctuation & Micro-Grammar
- **Grounded in:**
  - **Lunsford & Lunsford (*College Composition and Communication*, 2008)**, *"Mistakes Are a Fact of Life: A National Comparative Study"* (877 student papers; empirical Top-20 formal error ranking)
- **Behavior:** Samples punctuation and mechanical lapses weighted by Lunsford & Lunsford's empirical top-20 categories: missing comma after introductory elements (#2), unnecessary commas (#7), missing comma with nonrestrictive elements (#11), missing comma in compound sentences (#13), dropped apostrophes in high-frequency contractions like `don't`→`dont` / `it's`→`its` (#14), comma splices (#16), hyphen slips (#19), and suboptimal semicolon/colon usage (e.g., downgrading semicolons to commas or clumsy colons).

### Stage 3 — Preset Error-Rate Calibration
- **Grounded in:**
  - **Dhakal, Feit, Kristensson & Oulasvirta (*CHI*, 2018)**, *"Observations on Typing from 136 Million Keystrokes"* (168,000 typists: mean uncorrected error rate **1.17%**, $\sigma = 1.43\%$; 90th percentile **2.66%**)
- **Behavior:** Maps the three workweek presets onto empirical quantiles of human uncorrected error rate (UER):
  - **`Monday 9am`:** Below-mean careful typing (~0.5%–0.6% UER, mild punctuation/AI-tell pass).
  - **`Wednesday 2pm`:** Population mean (~1.17% UER, moderate punctuation/AI-tell pass).
  - **`Friday 5pm`:** Upper tail / P90+ (~2.66%+ UER, heavier punctuation/AI-tell pass).

### Stage 4 — Empirical Word Confusions & Motor-Slip Typo Generation
- **Grounded in:**
  - **Hagiwara & Mita (*LREC*, 2020)**, *"GitHub Typo Corpus: A Large-Scale Multilingual Dataset of Misspellings and Grammatical Errors"* (353,055 edits across 203,270 commits and 259,716 repos)
  - **Kukich (*ACM Computing Surveys*, 1992)**, *"Techniques for Automatically Correcting Words in Text"* (synthesizing **Damerau, 1964** single-edit dominance and **Pollock & Zamora, 1983**, finding only **3.3%** of errors occur on a word's first letter)
- **Behavior:** When a prose word is selected for typo injection:
  1. **Attested empirical lookup $P_{\text{GH}}(w' \mid w)$:** Draws from distilled English word-level typo frequency tables extracted from the GitHub Typo Corpus (optionally supplemented by public Wikipedia/Birkbeck misspellings) when the word has attested human misspellings (preserving original casing).
  2. **Empirical motor-slip fallback:** For words without an attested lookup (or by mixture weight), samples a single Damerau-Levenshtein edit operation $o \in \{\text{substitution}, \text{omission}, \text{transposition}, \text{insertion}\}$ using empirical operation frequencies measured from the corpus, enforces Pollock & Zamora's **3.3% first-letter error cap**, and weights key substitutions/insertions by physical **QWERTY key adjacency/distance**.

### Stage 5 — Structured Edit Provenance Output
The engine returns both the transformed string and a structured list of edit spans (`original`, `replacement`, `start`, `end`, `category`, `operation`, `citation`, `probability`, `seed`) so the web UI renders exact squiggles + hover tooltips without fragile post-hoc diff guessing, and the skill script can print clean diffs or JSON summaries.

---

## 6. Agent Skill Contract (`skills/spell-ceck/`)

- **Layout:** Follows the Agent Skills standard (`skills/spell-ceck/SKILL.md` + `skills/spell-ceck/scripts/...`) so `npx skills add CooperBigFoot/spell-ceck` installs it cleanly into supported agent harnesses.
- **Deterministic script:** A zero-dependency bundled script (compiled from the exact same core engine + bundled empirical JSON data as the web app) accepting target text/file input, `--level monday-9am|wednesday-2pm|friday-5pm`, optional feature toggles, and `--seed <n>` for reproducible output.
- **Hybrid agent workflow:** Unlike the strictly deterministic web app, `SKILL.md` instructs the host agent that it may optionally use its own AI judgment (when the user asks for deeper de-polishing) to loosen stiff LLM syntax/structure *before* invoking the deterministic statistical script, and should preserve code blocks/Markdown and show a diff or confirm before overwriting files unless explicitly asked to edit in place.

---

## 7. Constraints and Engineering Discretion

### Fixed constraints
- **Strongly typed language** throughout the engine and app (exact language/framework left to the implementing agent; strict TypeScript is a natural fit for sharing one zero-dependency engine between browser and Node skill script, with optional shadcn UI primitives if helpful).
- **Zero-cost static deployment** via GitHub Pages (including automated build/deploy configuration and correct base-path handling for `https://cooperbigfoot.github.io/spell-ceck/` as well as custom domains if added later).
- **Reproducible empirical data pipeline:** Checked-in offline script that fetches/processes the public corpus sources and emits the compact bundled JSON data file, with documented source counts and provenance.
- **Test coverage:** Automated tests covering the structure-aware Markdown/code shield, seeded reproducibility, Pollock & Zamora first-letter rate constraint, preset error-rate calibration (sanity-checking statistical convergence over large samples), punctuation/AI-tell rules, and skill script execution.

### Open to implementation
- Choice of frontend build tooling and UI primitives (e.g., strict TypeScript + Vite + React + Tailwind/shadcn UI or equivalent strongly typed static web stack).
- Exact PRNG implementation, corpus frequency cutoffs, and JSON size optimization (target fast initial page load—roughly <=150 KB gzipped for corpus data).
- Final wording of the satirical subtitle pun, curated `Try another example` snippets, and responsive mobile breakpoints.
- Exact visual styling of the methodology UER distribution chart (native SVG matching the `#FAF9F2` / `#191915` / `#287C78` / `#D97550` palette).

---

## 8. Externally Observable Evidence of Success

1. **Web app works completely offline / statically on GitHub Pages:** Loading the built site renders the warm-paper layout with `assets/mascot.svg`, JetBrains Mono styling, and zero external API calls.
2. **Workbench interactivity & re-rolling:** Pasting text (or cycling `Try another example`) and clicking `Humanize text →` produces humanized output with terracotta squiggles, accurate mistake counts, working `Hide changes` and `Copy` controls, working `Customize` toggles, distinct sampled outputs on repeated clicks, and hover tooltips citing the exact paper and mechanism for each edit.
3. **Statistical fidelity verified by tests:** Across large prose corpora:
   - `Monday 9am` < `Wednesday 2pm` (~1.17% UER) < `Friday 5pm` (~2.66%+ UER) error rates match their Dhakal et al. (2018) targets within statistical tolerance;
   - First-letter word errors stay near Pollock & Zamora's 3.3% bound;
   - Same input + same `--seed` produces byte-identical output across both browser engine and skill script.
4. **Structure-aware safety verified by tests:** Running the engine on rich Markdown containing fenced code blocks, inline code, URLs, file paths, HTML tags, and tables leaves all protected spans 100% byte-identical while mutating surrounding prose.
5. **Skill installability & execution:** `skills/spell-ceck/SKILL.md` has valid Agent Skills frontmatter and clear instructions for optional agent judgment + deterministic script invocation, and the bundled script runs cleanly with zero external runtime dependencies.

---

## 9. Material Risks and Uncertainties

- **GitHub Typo Corpus licensing & redistribution:** Individual source commits in the GitHub Typo Corpus carry their original repository licenses. To stay cleanly MIT-compatible and lightweight, the offline build script should extract and bundle only **aggregate statistical counts and single-word/short-token confusion frequencies** (facts/statistics, never raw multi-sentence code or documentation snippets from source repos), and document the exact download + rebuild command.
- **Browser bundle size vs. corpus richness:** The full GitHub Typo Corpus is large (~63M characters); distilling the top high-frequency English word confusions plus empirical edit-operation and QWERTY motor fallback keeps the browser payload tiny while preserving realistic coverage on rare words.
- **Citation accuracy:** Every numeric constant presented in the UI's Methodology section and hover tooltips must match either the cited paper's actual published figure or the measured output of the checked-in corpus build script—never rounded-up or fabricated numbers.
- **GitHub Pages pathing:** Relative asset/font paths and Vite/bundler `base` configuration must work under the `/spell-ceck/` subpath on GitHub Pages without broken `mascot.svg`, favicon, or OG image URLs.
