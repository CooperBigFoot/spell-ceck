# spell-ceck

**Make AI sound humna.**

`spell-ceck` runs spell-check in reverse: it takes spotless, overly polished AI-generated prose and injects statistically realistic human typos, suboptimal punctuation, and removes recognizable AI writing tells — backed by five peer-reviewed papers, running 100% client-side with zero backend or API keys.

- **Web App:** `https://cooperbigfoot.github.io/spell-ceck/`
- **Agent Skill:** `npx skills add CooperBigFoot/spell-ceck`

## Five-Paper Methodology

1. **Kobak et al. (*Science Advances*, 2025)** — Excess LLM vocabulary replacement (*delve, intricate, meticulous, pivotal, underscore, realm, showcase, crucial, leverage*, etc.), corroborated by Liang et al. (*ICML*, 2024).
2. **Lunsford & Lunsford (*CCC*, 2008)** — Punctuation and mechanical lapses weighted by Top-20 empirical error categories (missing introductory/compound/nonrestrictive commas, dropped contraction apostrophes, comma splices, hyphen slips).
3. **Dhakal, Feit, Kristensson & Oulasvirta (*CHI*, 2018)** — Character-level Uncorrected Error Rate calibration anchored to 136M keystrokes (mean 1.17%, P90 2.66%): `Monday 9am` (~0.20% light proofread), `Wednesday 2pm` (~0.50% casual draft), `Friday 5pm` (1.17% raw-typing mean).
4. **Hagiwara & Mita (*LREC*, 2020)** — Distilled English word-level typo confusions and measured single-edit operation weights built from the GitHub Typo Corpus.
5. **Kukich (*ACM Computing Surveys*, 1992)** — QWERTY motor-slip fallback (Damerau 1964) and Pollock & Zamora's (1983/1984) 3.3% combined first-letter error cap.

Formatting heuristics (replacing em dashes with commas or sentence splits, flattening smart quotes) and punctuation heuristics (semicolon/colon slips) are explicitly separated and labeled as heuristics rather than attributed to any paper.

## Agent Skill

Install into Claude Code, Codex, Cursor, Antigravity, or any Agent Skills compatible tool:

```bash
npx skills add CooperBigFoot/spell-ceck
```

The skill ships a committed, zero-dependency script (`skills/spell-ceck/scripts/spell-ceck.mjs`, Node ≥ 18) compiled from the exact same core engine and empirical corpus as the web app:

```bash
node skills/spell-ceck/scripts/spell-ceck.mjs --level wednesday-2pm --seed 1337 < draft.md
```

## Development

```bash
npm install
npm test
npm run typecheck
npm run build
```

To rebuild the distilled empirical JSON corpus from the GitHub Typo Corpus v1.0.0:

```bash
npm run corpus:build
npm run build:skill
```

## License

MIT
