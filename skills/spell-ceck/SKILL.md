---
name: spell-ceck
description: Run spell-check in reverse on polished AI-generated prose to inject peer-reviewed, statistically realistic human typos, suboptimal punctuation, and remove AI writing tells while preserving code blocks, Markdown structure, URLs, and file paths.
compatibility: Requires Node.js >= 18 to execute the zero-dependency bundled script in scripts/spell-ceck.mjs.
---

# spell-ceck

Use this skill when the user wants overly polished AI-generated text (posts, emails, announcements, docs, README prose, Slack messages) to read like a real human typed it, backed by five peer-reviewed papers rather than random character corruption.

## Workflow

1. **Choose the calibration level** (default `wednesday-2pm`):
   - `monday-9am`: light proofread, careful typing (~0.20% character UER, subtle scrubbing)
   - `wednesday-2pm`: casual draft, mild typos (~0.50% character UER)
   - `friday-5pm`: Dhakal et al. (2018) raw-typing population mean (~1.17% character UER)

2. **Optional host-agent prose judgment (only when requested or appropriate):**
   - If the user asks for deeper de-polishing beyond deterministic vocabulary/punctuation/typo injection, you may first loosen stiff LLM sentence rhythm, trim over-structured transitions, or soften corporate phrasing *before* running the deterministic script.
   - Never alter code blocks, inline code, URLs, file paths, command flags, or technical identifiers during manual loosening.

3. **Run the deterministic engine:**
   Execute the zero-dependency bundled script located alongside this skill (`scripts/spell-ceck.mjs`):

   ```bash
   node <skill-dir>/scripts/spell-ceck.mjs --level wednesday-2pm --seed 1337 < draft.md
   ```

   Useful flags:
   - `--input <path>`: read from a file instead of stdin
   - `--output <path>`: write transformed text to a file
   - `--level monday-9am|wednesday-2pm|friday-5pm`: select workweek calibration preset
   - `--seed <integer>`: reproduce or re-roll a specific sampled output
   - `--format text|json|diff`: emit plain text, full provenance JSON, or a line diff with paper citations
   - `--no-spelling`, `--no-punctuation`, `--no-ai-tells`: independently disable any stage

4. **Review safety before editing files:**
   - Preserve Markdown structure, fenced/indented code blocks, inline code, URLs, file paths, HTML/JSX tags, `@mentions`, and `#hashtags` (protected automatically by Stage 0).
   - When operating on existing files, show a diff (`--format diff`) or confirm with the user before overwriting files in place, unless the user explicitly asked to edit in place.
