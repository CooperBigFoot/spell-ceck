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
    venue: "Proceedings of the ACM CHI Conference on Human Factors in Computing Systems.",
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
            Random character noise looks like a broken keyboard, not a tired
            coworker. Every statistical rate in <code>spell-ceck</code> comes
            either from five published studies on real human writing and typing
            or from an offline corpus script checked into this repository. Below
            is the exact four-stage pipeline that turns spotless AI prose back
            into plausible human text.
          </p>
        </header>

        <section className="paper-section" aria-labelledby="stage-0-heading">
          <p className="paper-stage-kicker">Stage 0 · Prose Shield</p>
          <h3 id="stage-0-heading" className="paper-heading">
            Protect the parts humans never misspell on purpose
          </h3>
          <p>
            Before a single character changes, the engine segments the input and
            locks every token that would break code or markup if perturbed.
            Markdown structure, fenced and inline code, URLs, file paths,{" "}
            <code>@mentions</code>, and <code>#hashtags</code> are shielded as
            immutable spans so every downstream stage operates strictly on plain
            prose.
          </p>
        </section>

        <section className="paper-section" aria-labelledby="stage-1-2-heading">
          <p className="paper-stage-kicker">
            Stages 1 &amp; 2 · Lexical Tells &amp; Mechanical Lapses
          </p>
          <h3 id="stage-1-2-heading" className="paper-heading">
            Scrubbing LLM vocabulary and injecting real essay slips
          </h3>
          <p>
            Stage 1 targets vocabulary that spiked sharply after 2023 in
            LLM-assisted papers, using the excess-word analysis of Kobak et al.{" "}
            <Citation num={1} /> (corroborated by Liang et al., ICML 2024).
            Overrepresented stylistic tells are swapped for plainer everyday
            wording—turning <InlineDiff before="delve" after="dig" /> or{" "}
            <InlineDiff before="meticulous" after="careful" /> at rates that
            scale with the selected workweek preset.
          </p>
          <p>
            Stage 2 introduces mechanical punctuation lapses drawn from Lunsford
            &amp; Lunsford&rsquo;s nationwide study of 877 student essays{" "}
            <Citation num={2} />. Rather than inventing arbitrary punctuation
            bugs, the engine weights verified Top-20 failure modes: omitted
            introductory commas like{" "}
            <InlineDiff before="However," after="However" />, dropped
            contraction apostrophes such as{" "}
            <InlineDiff before="don't" after="dont" />, unnecessary or
            nonrestrictive commas, comma splices, and compound-word hyphen
            slips.
          </p>
          <aside className="heuristic-note" aria-label="Explicit heuristic note">
            <span className="heuristic-note-label">Explicit heuristics</span>
            <p>
              Two lightweight stylistic rules—
              <strong>formatting heuristics</strong> (em-dash downgrades and
              smart-quote flattening) and <strong>punctuation heuristics</strong>{" "}
              (semicolon downgrades and colon capitalization slips)—are not
              derived from any paper. Every tooltip and JSON trace tags them{" "}
              <span className="inline-badge-heuristic">heuristic</span> so they
              are never misattributed to Kobak et al. or Lunsford &amp;
              Lunsford.
            </p>
          </aside>
        </section>

        <section className="paper-section" aria-labelledby="stage-3-heading">
          <p className="paper-stage-kicker">Stage 3 · Workweek Calibration</p>
          <h3 id="stage-3-heading" className="paper-heading">
            Mapping presets to 136 million human keystrokes
          </h3>
          <p>
            How many typos should survive proofreading? Dhakal et al.{" "}
            <Citation num={3} /> measured 168,000 typists across 136 million
            keystrokes and found a right-skewed character-level Uncorrected
            Error Rate (UER) with a population mean of <strong>1.17%</strong>{" "}
            (SD 1.43%) and a 90th percentile of <strong>2.66%</strong>. Each
            workweek preset calibrates Stage 4 spelling noise directly against
            that curve: <code>Monday 9am</code> targets <strong>0.55%</strong>,{" "}
            <code>Wednesday 2pm</code> sits on the <strong>1.17%</strong>{" "}
            mean, and <code>Friday 5pm</code> climbs to the{" "}
            <strong>2.66%</strong> 90th percentile.
          </p>

          <div className="equation-block">
            <div className="equation-row">
              <math display="block" aria-label="UER equals character edits divided by prose characters">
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
              Stage 4 tracks Levenshtein character edits divided by mutable
              prose characters, targeting the preset&rsquo;s empirical UER from
              Dhakal et al.
            </p>
          </div>

          <UerChart />
        </section>

        <section className="paper-section" aria-labelledby="stage-4-heading">
          <p className="paper-stage-kicker">
            Stage 4 · Real Typos, Motor Slips &amp; First-Letter Ceiling
          </p>
          <h3 id="stage-4-heading" className="paper-heading">
            Making every typo look typed by fingers, not a random-number
            generator
          </h3>
          <p>
            To hit a character-level UER target without clustering noise on
            short words, the engine converts the preset target into a per-word
            typo probability proportional to word length{" "}
            <math aria-label="word length">
              <mrow>
                <mo>|</mo>
                <mi>w</mi>
                <mo>|</mo>
              </mrow>
            </math>
            , adjusted for spaces, punctuation, and other non-eligible
            characters in the prose and divided by the expected character edits
            of that word&rsquo;s candidate typos:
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
              Longer words have more keystrokes to slip on (with a modest
              scaling factor for spaces, punctuation, and already-edited tokens,
              and expected edits floored at 1), capped at 65% so no single long
              word turns into guaranteed noise.
            </p>
          </div>

          <p>
            Once a word is selected for a typo, Stage 4 blends two empirical
            sources. Words present in the distilled GitHub Typo Corpus of
            Hagiwara &amp; Mita <Citation num={4} /> draw from real misspellings
            mined from human commit histories, mixed with single-edit QWERTY
            Damerau-Levenshtein motor slips—adjacent-key substitutions,
            omissions, transpositions like{" "}
            <InlineDiff before="human" after="humna" />, and insertions—modeled
            after Kukich <Citation num={5} /> and Damerau (1964):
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
              For attested words on the main non-first-letter path, 90% of typos
              sample real GitHub misspellings and 10% synthesize a QWERTY motor
              slip. Words outside the corpus fall back to 100% keyboard slips.
            </p>
          </div>

          <p>
            Finally, human typists almost never mistype the opening character of
            a word. Following Pollock &amp; Zamora (1983/1984), as synthesized in
            Kukich <Citation num={5} />, Stage 4 enforces a strict first-letter
            ceiling across combined attested and synthetic spelling edits—using
            attested first-letter variants when available on that rare path and
            falling back to a QWERTY slip otherwise:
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
              At most ~3.3% of Stage 4 spelling typos alter a word&rsquo;s first
              character, keeping errors concentrated in the middle and tail
              where real fingers stumble.
            </p>
          </div>
        </section>

        <section
          className="paper-section corpus-note"
          aria-labelledby="corpus-heading"
        >
          <p className="paper-stage-kicker">Reproducible Corpus</p>
          <h3 id="corpus-heading" className="paper-heading">
            Built offline, shipped statically
          </h3>
          <p>
            The embedded typo lookup table is compiled offline by{" "}
            <a
              href="https://github.com/CooperBigFoot/spell-ceck/blob/main/scripts/build-corpus.py"
              target="_blank"
              rel="noreferrer"
            >
              <code>scripts/build-corpus.py</code>
            </a>{" "}
            from <strong>{meta.totalCommitsScanned.toLocaleString()}</strong>{" "}
            GitHub typo-fix commits, extracting{" "}
            <strong>{meta.extractedWordPairs.toLocaleString()}</strong> English
            single-word typo pairs distilled into{" "}
            <strong>{meta.uniqueTargetWords.toLocaleString()}</strong> target
            words. Measured single-edit operation weights from that corpus drive
            the QWERTY fallback directly:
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
