import { TYPO_CORPUS } from "../../core";
import { UerChart } from "./UerChart";

interface PaperEntry {
  index: string;
  authors: string;
  venue: string;
  title: string;
  stage: string;
  detail: string;
}

const PAPERS: readonly PaperEntry[] = [
  {
    index: "01",
    authors: "Kobak, González-Márquez, Horvát & Lause (2025)",
    venue: "Science Advances · corroborated by Liang et al. (ICML 2024)",
    title:
      "Delving into LLM-assisted writing in biomedical publications through excess vocabulary",
    stage: "Stage 1 · AI-tell scrubbing",
    detail:
      "Drives lexical replacement of empirically overrepresented LLM style words (delve, intricate, meticulous, pivotal, underscore, realm, showcase, crucial, leverage) with plain human wording.",
  },
  {
    index: "02",
    authors: "Lunsford & Lunsford (2008)",
    venue: "College Composition and Communication",
    title: "Mistakes Are a Fact of Life: A National Comparative Study",
    stage: "Stage 2 · Punctuation & micro-grammar",
    detail:
      "Weights mechanical lapses across verified Top-20 error categories from 877 student essays: missing introductory commas (#2), unnecessary commas (#7), nonrestrictive commas (#11), compound-sentence commas (#13), dropped contraction apostrophes (#14), comma splices (#16), and hyphen slips (#19).",
  },
  {
    index: "03",
    authors: "Dhakal, Feit, Kristensson & Oulasvirta (2018)",
    venue: "ACM CHI",
    title: "Observations on Typing from 136 Million Keystrokes",
    stage: "Stage 3 · Workweek UER calibration",
    detail:
      "Calibrates Stage 4 character-level Levenshtein Uncorrected Error Rate across 168,000 typists: Monday 9am (~0.55%), Wednesday 2pm population mean (1.17%, SD 1.43%), and Friday 5pm 90th percentile (2.66%).",
  },
  {
    index: "04",
    authors: "Hagiwara & Mita (2020)",
    venue: "LREC",
    title:
      "GitHub Typo Corpus: A Large-Scale Multilingual Dataset of Misspellings and Grammatical Errors",
    stage: "Stage 4 · Attested word confusions",
    detail:
      "Supplies distilled English word-level typo frequencies and measured single-edit operation weights compiled offline from 353,055 real GitHub typo-fix edits (>65M characters).",
  },
  {
    index: "05",
    authors: "Kukich (1992)",
    venue: "ACM Computing Surveys (synthesizing Damerau 1964 & Pollock & Zamora 1983/1984)",
    title: "Techniques for Automatically Correcting Words in Text",
    stage: "Stage 4 · Motor-slip fallback & first-letter cap",
    detail:
      "Governs single Damerau-Levenshtein QWERTY motor-slip fallback (substitution, omission, transposition, insertion) and enforces Pollock & Zamora's 3.3% first-letter error ceiling across all combined Stage 4 output.",
  },
];

export function Methodology() {
  const { meta, operationWeights } = TYPO_CORPUS;

  return (
    <section id="methodology" className="section-block">
      <div className="section-header">
        <span className="section-kicker">01 / Methodology</span>
        <h2 className="section-title">Five peer-reviewed papers for one dumb joke.</h2>
        <p className="section-lead">
          Random character noise looks like a broken keyboard, not a tired coworker.
          Every statistical rate in <code>spell-ceck</code> comes either from one of
          five published studies or from the offline GitHub Typo Corpus build script
          checked into this repository.
        </p>
      </div>

      <UerChart />

      <div className="paper-grid">
        {PAPERS.map((paper) => (
          <article key={paper.index} className="paper-card">
            <div className="paper-card-top">
              <span className="paper-stage">{paper.stage}</span>
              <span className="paper-num">{paper.index}</span>
            </div>
            <h3 className="paper-title">{paper.title}</h3>
            <p className="paper-citation">
              {paper.authors} — <em>{paper.venue}</em>
            </p>
            <p className="paper-detail">{paper.detail}</p>
          </article>
        ))}
      </div>

      <div className="methodology-footer-grid">
        <div className="callout-box">
          <h3>Explicit heuristics (never misattributed to a paper)</h3>
          <p>
            Two lightweight stylistic rules —{" "}
            <strong>formatting heuristics</strong> (em-dash downgrades and smart-quote
            flattening) and <strong>punctuation heuristics</strong> (semicolon
            downgrades and colon capitalization slips) — are labeled explicitly as
            heuristics in every tooltip and JSON trace rather than credited to Kobak
            et al. or Lunsford &amp; Lunsford.
          </p>
        </div>

        <div className="callout-box">
          <h3>Reproducible corpus pipeline</h3>
          <p>
            Compiled offline by{" "}
            <a
              href="https://github.com/CooperBigFoot/spell-ceck/blob/main/scripts/build-corpus.py"
              target="_blank"
              rel="noreferrer"
            >
              scripts/build-corpus.py
            </a>{" "}
            from {meta.totalCommitsScanned.toLocaleString()} commits (
            {meta.extractedWordPairs.toLocaleString()} English single-word typo pairs
            distilled into {meta.uniqueTargetWords.toLocaleString()} target words).
            Measured single-edit weights: substitution{" "}
            {(operationWeights.substitution * 100).toFixed(1)}%, omission{" "}
            {(operationWeights.omission * 100).toFixed(1)}%, transposition{" "}
            {(operationWeights.transposition * 100).toFixed(1)}%, insertion{" "}
            {(operationWeights.insertion * 100).toFixed(1)}%.
          </p>
        </div>
      </div>
    </section>
  );
}
