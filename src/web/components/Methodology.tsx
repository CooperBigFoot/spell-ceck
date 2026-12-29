import { TYPO_CORPUS } from "../../core";
import { UerChart } from "./UerChart";

interface ReferenceEntry {
  readonly id: string;
  readonly number: number;
  readonly authors: string;
  readonly title: string;
  readonly venue: string;
  readonly role: string;
}

const REFERENCES: readonly ReferenceEntry[] = [
  {
    id: "ref-1",
    number: 1,
    authors: "Kobak, González-Márquez, Horvát & Lause (2025)",
    title:
      "Delving into LLM-assisted writing in biomedical publications through excess vocabulary.",
    venue: "Science Advances (corroborated by Liang et al., ICML 2024).",
    role: "Stage 1 lexical swaps.",
  },
  {
    id: "ref-2",
    number: 2,
    authors: "Lunsford & Lunsford (2008)",
    title: "Mistakes Are a Fact of Life: A National Comparative Study.",
    venue: "College Composition and Communication, 59(4), 781–806.",
    role: "Stage 2 Top-20 punctuation and apostrophe lapses.",
  },
  {
    id: "ref-3",
    number: 3,
    authors: "Dhakal, Feit, Kristensson & Oulasvirta (2018)",
    title: "Observations on Typing from 136 Million Keystrokes.",
    venue:
      "Proceedings of the ACM CHI Conference on Human Factors in Computing Systems.",
    role: "Stage 3 workweek UER calibration.",
  },
  {
    id: "ref-4",
    number: 4,
    authors: "Hagiwara & Mita (2020)",
    title:
      "GitHub Typo Corpus: A Large-Scale Multilingual Dataset of Misspellings and Grammatical Errors.",
    venue: "Proceedings of LREC 2020.",
    role: "Stage 4 attested word-level misspellings and operation weights.",
  },
  {
    id: "ref-5",
    number: 5,
    authors: "Kukich (1992)",
    title: "Techniques for Automatically Correcting Words in Text.",
    venue:
      "ACM Computing Surveys, 24(4), 377–439 (synthesizing Damerau 1964 and Pollock & Zamora 1983/1984).",
    role: "Stage 4 QWERTY Damerau-Levenshtein motor-slip fallback and 3.3% first-letter cap.",
  },
];

function InlineDiff({ before, after }: { before: string; after: string }) {
  return (
    <span className="inline-diff">
      <del>{before}</del>
      <span aria-hidden="true"> → </span>
      <ins>{after}</ins>
    </span>
  );
}

function Citation({ num }: { num: number }) {
  return (
    <a className="cite-ref" href={`#ref-${num}`}>
      [{num}]
    </a>
  );
}

export function Methodology() {
  const { meta, operationWeights } = TYPO_CORPUS;

  return (
    <section id="methodology" className="section-block">
      <div className="methodology-paper">
        <header className="section-header paper-header">
          <span className="section-kicker">01 / Methodology</span>
          <h2 className="section-title">
            Five peer-reviewed papers for one dumb joke.
          </h2>
          <p className="paper-abstract">
            Uniform random typos look synthetic because human errors follow
            measurable patterns. Every rate in <code>spell-ceck</code> comes
            from five published studies or from an offline script that distills
            GitHub typo commits.
          </p>
        </header>

        <section className="paper-section" aria-labelledby="stage-0-heading">
          <p className="paper-stage-kicker">Stage 0 · Prose Shield</p>
          <h3 id="stage-0-heading" className="paper-heading">
            Protect code and markup before mutating prose
          </h3>
          <p>
            Stage 0 segments the input before any edit runs. It shields Markdown
            syntax, fenced and inline code, URLs, file paths,{" "}
            <code>@mentions</code>, and <code>#hashtags</code> as immutable
            spans. Downstream stages modify only the remaining prose.
          </p>
        </section>

        <section className="paper-section" aria-labelledby="stage-1-2-heading">
          <p className="paper-stage-kicker">
            Stages 1 &amp; 2 · Lexical Tells &amp; Mechanical Lapses
          </p>
          <h3 id="stage-1-2-heading" className="paper-heading">
            Replace LLM tells and add mechanical lapses
          </h3>
          <p>
            Stage 1 replaces words that rose in frequency after 2023 in
            LLM-assisted papers, drawing on Kobak et al. <Citation num={1} />{" "}
            (corroborated by Liang et al., ICML 2024). The engine swaps these
            tells for plainer wording, such as{" "}
            <InlineDiff before="delve" after="dig" /> or{" "}
            <InlineDiff before="meticulous" after="careful" />. Swap
            probabilities scale with the active workweek preset.
          </p>
          <p>
            Stage 2 adds mechanical slips weighted by Lunsford &amp;
            Lunsford&rsquo;s study of 877 student essays <Citation num={2} />.
            Its Top-20 error categories cover omitted introductory commas (
            <InlineDiff before="However," after="However" />
            ), dropped contraction apostrophes (
            <InlineDiff before="don't" after="dont" />
            ), unnecessary or nonrestrictive commas, comma splices, and hyphen
            slips.
          </p>
          <aside className="heuristic-note" aria-label="Explicit heuristic note">
            <span className="heuristic-note-label">Explicit heuristics</span>
            <p>
              Two rule sets do not come from a paper.{" "}
              <strong>Formatting heuristics</strong> downgrade em dashes and
              flatten smart quotes. <strong>Punctuation heuristics</strong>{" "}
              downgrade semicolons and introduce colon capitalization slips.
              Every tooltip and JSON trace tags these edits{" "}
              <span className="inline-badge-heuristic">heuristic</span> so they
              remain distinct from paper-backed rules.
            </p>
          </aside>
        </section>

        <section className="paper-section" aria-labelledby="stage-3-heading">
          <p className="paper-stage-kicker">Stage 3 · Workweek Calibration</p>
          <h3 id="stage-3-heading" className="paper-heading">
            Calibrate error rates to 136 million keystrokes
          </h3>
          <p>
            Dhakal et al. <Citation num={3} /> measured 168,000 typists across
            136 million keystrokes to characterize character-level Uncorrected
            Error Rate (UER), defined in Equation (1). Figure 1 maps the three
            workweek presets onto that right-skewed distribution.{" "}
            <code>Monday 9am</code> targets careful typing at{" "}
            <strong>0.55%</strong>. <code>Wednesday 2pm</code> matches the{" "}
            <strong>1.17%</strong> population mean (SD 1.43%), and{" "}
            <code>Friday 5pm</code> reaches the <strong>2.66%</strong> 90th
            percentile.
          </p>

          <div className="equation-block">
            <div className="equation-row">
              <math
                display="block"
                aria-label="UER equals character edits divided by prose characters"
              >
                <mrow>
                  <mi mathvariant="normal">UER</mi>
                  <mo>=</mo>
                  <mfrac>
                    <mtext>character edits</mtext>
                    <mtext>prose characters</mtext>
                  </mfrac>
                </mrow>
              </math>
              <span className="equation-num">(1)</span>
            </div>
            <p className="equation-caption">
              Stage 4 divides Levenshtein character edits by mutable prose
              characters to measure realized UER.
            </p>
          </div>

          <UerChart />
        </section>

        <section className="paper-section" aria-labelledby="stage-4-heading">
          <p className="paper-stage-kicker">
            Stage 4 · Real Typos, Motor Slips &amp; First-Letter Ceiling
          </p>
          <h3 id="stage-4-heading" className="paper-heading">
            Sample real misspellings and QWERTY motor slips
          </h3>
          <p>
            Stage 4 converts the preset UER target into a per-word typo
            probability in Equation (2). Longer words have more characters to
            mistype, so probability grows with word length{" "}
            <math aria-label="word length">
              <mrow>
                <mo>|</mo>
                <mi>w</mi>
                <mo>|</mo>
              </mrow>
            </math>{" "}
            and scales inversely with each word&rsquo;s expected character
            edits.
          </p>

          <div className="equation-block">
            <div className="equation-row">
              <math
                display="block"
                aria-label="Probability of typo given word w is approximately the minimum of 0.65 and target UER times word length divided by expected edits"
              >
                <mrow>
                  <mi>P</mi>
                  <mrow>
                    <mo>(</mo>
                    <mtext>typo</mtext>
                    <mo lspace="0.28em" rspace="0.28em">|</mo>
                    <mi>w</mi>
                    <mo>)</mo>
                  </mrow>
                  <mo lspace="0.32em" rspace="0.32em">≈</mo>
                  <mi mathvariant="normal">min</mi>
                  <mrow>
                    <mo stretchy="true">(</mo>
                    <mn>0.65</mn>
                    <mo>,</mo>
                    <mspace width="0.3em" />
                    <mfrac>
                      <mrow>
                        <msub>
                          <mi mathvariant="normal">UER</mi>
                          <mtext>target</mtext>
                        </msub>
                        <mo lspace="0.22em" rspace="0.22em">×</mo>
                        <mo>|</mo>
                        <mi>w</mi>
                        <mo>|</mo>
                      </mrow>
                      <mtext>expected edits</mtext>
                    </mfrac>
                    <mo stretchy="true">)</mo>
                  </mrow>
                </mrow>
              </math>
              <span className="equation-num">(2)</span>
            </div>
            <p className="equation-caption">
              A bounded factor (up to 1.6) accounts for spaces, punctuation, and
              locked tokens. Expected edits floor at 1, and per-word probability
              caps at 65%.
            </p>
          </div>

          <p>
            When a word appears in Hagiwara &amp; Mita&rsquo;s GitHub Typo
            Corpus <Citation num={4} />, Stage 4 blends attested misspellings
            with QWERTY motor slips in Equation (3). Synthetic slips follow
            Kukich <Citation num={5} /> and Damerau (1964), sampling single
            adjacent-key substitutions, omissions, insertions, and
            transpositions such as <InlineDiff before="human" after="humna" />.
          </p>

          <div className="equation-block">
            <div className="equation-row">
              <math
                display="block"
                aria-label="Typo of w equals 0.90 times GitHub corpus plus 0.10 times QWERTY slip"
              >
                <mrow>
                  <mtext>typo</mtext>
                  <mo>(</mo>
                  <mi>w</mi>
                  <mo>)</mo>
                  <mo>=</mo>
                  <mn>0.90</mn>
                  <mo>·</mo>
                  <mtext>GitHub corpus</mtext>
                  <mo>(</mo>
                  <mi>w</mi>
                  <mo>)</mo>
                  <mo>+</mo>
                  <mn>0.10</mn>
                  <mo>·</mo>
                  <mtext>QWERTY slip</mtext>
                  <mo>(</mo>
                  <mi>w</mi>
                  <mo>)</mo>
                </mrow>
              </math>
              <span className="equation-num">(3)</span>
            </div>
            <p className="equation-caption">
              On the non-first-letter path, attested words draw 90% from GitHub
              commit pairs and 10% from QWERTY slips. Unattested words use 100%
              QWERTY slips.
            </p>
          </div>

          <p>
            Human typists rarely mistype a word&rsquo;s opening letter.
            Following Pollock &amp; Zamora (1983/1984), as synthesized in Kukich{" "}
            <Citation num={5} />, Stage 4 bounds combined attested and synthetic
            output by Equation (4). On that rare first-letter path, the engine
            picks an attested first-letter variant when available and falls back
            to a QWERTY slip otherwise.
          </p>

          <div className="equation-block">
            <div className="equation-row">
              <math
                display="block"
                aria-label="Probability that first letter is changed given a typo is at most 3.3 percent"
              >
                <mrow>
                  <mi>P</mi>
                  <mrow>
                    <mo>(</mo>
                    <mtext>first letter changed</mtext>
                    <mo lspace="0.28em" rspace="0.28em">|</mo>
                    <mtext>typo</mtext>
                    <mo>)</mo>
                  </mrow>
                  <mo lspace="0.32em" rspace="0.32em">≤</mo>
                  <mn>3.3</mn>
                  <mo>%</mo>
                </mrow>
              </math>
              <span className="equation-num">(4)</span>
            </div>
            <p className="equation-caption">
              At most 3.3% of Stage 4 spelling typos alter a word&rsquo;s first
              character.
            </p>
          </div>
        </section>

        <section
          className="paper-section corpus-note"
          aria-labelledby="corpus-heading"
        >
          <p className="paper-stage-kicker">Reproducible Corpus</p>
          <h3 id="corpus-heading" className="paper-heading">
            Compile the corpus offline and ship it statically
          </h3>
          <p>
            The script{" "}
            <a
              href="https://github.com/CooperBigFoot/spell-ceck/blob/main/scripts/build-corpus.py"
              target="_blank"
              rel="noreferrer"
            >
              <code>scripts/build-corpus.py</code>
            </a>{" "}
            builds the embedded lookup table offline from{" "}
            <strong>{meta.totalCommitsScanned.toLocaleString()}</strong> GitHub
            typo-fix commits. It extracts{" "}
            <strong>{meta.extractedWordPairs.toLocaleString()}</strong> English
            single-word typo pairs and distills them into{" "}
            <strong>{meta.uniqueTargetWords.toLocaleString()}</strong> target
            words. Measured single-edit frequencies from that corpus set the
            QWERTY fallback weights below.
          </p>
          <dl className="corpus-weights">
            <div>
              <dt>Substitution</dt>
              <dd>{(operationWeights.substitution * 100).toFixed(1)}%</dd>
            </div>
            <div>
              <dt>Omission</dt>
              <dd>{(operationWeights.omission * 100).toFixed(1)}%</dd>
            </div>
            <div>
              <dt>Transposition</dt>
              <dd>{(operationWeights.transposition * 100).toFixed(1)}%</dd>
            </div>
            <div>
              <dt>Insertion</dt>
              <dd>{(operationWeights.insertion * 100).toFixed(1)}%</dd>
            </div>
          </dl>
        </section>

        <section
          className="paper-section paper-references-block"
          aria-labelledby="references-heading"
        >
          <h3 id="references-heading" className="paper-references-heading">
            References
          </h3>
          <ol className="paper-references">
            {REFERENCES.map((ref) => (
              <li key={ref.id} id={ref.id}>
                <span className="ref-num">[{ref.number}]</span>
                <span className="ref-body">
                  <strong>{ref.authors}.</strong> &ldquo;{ref.title}&rdquo;{" "}
                  <em>{ref.venue}</em>{" "}
                  <span className="ref-role">{ref.role}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}
