import { TYPO_CORPUS } from "../../core";
import { UerChart } from "./UerChart";

function InlineDiff({ before, after }: { before: string; after: string }) {
  return (
    <span className="inline-diff">
      <del>{before}</del>
      <span aria-hidden="true"> → </span>
      <ins>{after}</ins>
    </span>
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
            Random typos look fake because real people make predictable
            mistakes. We skip a comma when rushing, hit a neighbor key, or
            repeat the same misspellings over and over. <code>spell-ceck</code>{" "}
            copies those habits in four quick passes, using rates from five
            published studies and a dataset of real GitHub commits.
          </p>
        </header>

        <section className="paper-section" aria-labelledby="step-1-heading">
          <p className="paper-stage-kicker">Step 1 · Hands off the code</p>
          <h3 id="step-1-heading" className="paper-heading">
            Leave code, links, and formatting untouched
          </h3>
          <p>
            Nobody wants a typo inside a URL, a file path, or a code snippet.
            Before anything changes, <code>spell-ceck</code> scans your text and
            locks Markdown formatting, code blocks, links,{" "}
            <code>@mentions</code>, and <code>#hashtags</code>. Everything else
            stays editable prose.
          </p>
        </section>

        <section className="paper-section" aria-labelledby="step-2-heading">
          <p className="paper-stage-kicker">
            Step 2 · Loosen the polish
          </p>
          <h3 id="step-2-heading" className="paper-heading">
            Drop AI favorite words and add small punctuation lapses
          </h3>
          <p>
            AI models lean on a handful of dramatic words that spiked in
            published writing after 2023, as shown in{" "}
            <a
              href="https://doi.org/10.1126/sciadv.adt3813"
              target="_blank"
              rel="noreferrer"
            >
              a study of 15 million biomedical abstracts
            </a>
            . <code>spell-ceck</code> replaces these tells with plainer words,
            such as <InlineDiff before="delve" after="dig" /> or{" "}
            <InlineDiff before="meticulous" after="careful" />.
          </p>
          <p>
            Real writers also drop small pieces of punctuation while drafting.
            Guided by{" "}
            <a
              href="https://www.jstor.org/stable/20457033"
              target="_blank"
              rel="noreferrer"
            >
              a national study of 877 student essays
            </a>
            , the tool adds common slips like skipping an introductory comma (
            <InlineDiff before="However," after="However" />
            ), dropping a contraction apostrophe (
            <InlineDiff before="don't" after="dont" />
            ), slipping in an extra comma, or loosening a hyphen.
          </p>
          <aside className="heuristic-note" aria-label="Explicit heuristic note">
            <span className="heuristic-note-label">Explicit heuristics</span>
            <p>
              Not every rule comes from a study.{" "}
              <strong>Formatting heuristics</strong> replace em dashes with
              non-dash punctuation (commas or sentence splits) and flatten smart
              quotes. <strong>Punctuation heuristics</strong> soften semicolons
              and occasionally shift capitalization after a colon. Hovering any
              edit shows a{" "}
              <span className="inline-badge-heuristic">heuristic</span> badge so
              you can tell them apart from study-backed changes.
            </p>
          </aside>
        </section>

        <section className="paper-section" aria-labelledby="step-3-heading">
          <p className="paper-stage-kicker">Step 3 · Set the fatigue level</p>
          <h3 id="step-3-heading" className="paper-heading">
            Pick how tired the typist is
          </h3>
          <p>
            Most typos disappear the moment you hit Backspace. What makes text
            feel human is the small share of mistakes that survive untouched.{" "}
            <a
              href="https://doi.org/10.1145/3173574.3174220"
              target="_blank"
              rel="noreferrer"
            >
              A study of 136 million keystrokes
            </a>{" "}
            across 168,000 typists measured that rate and found an average of{" "}
            <strong>1.17%</strong>, with a rushed tail reaching{" "}
            <strong>2.66%</strong> or higher.
          </p>
          <p>
            Timed transcription averages already feel rough once pasted into a
            real post, so the three presets stay on the careful-to-mean side of
            that curve. <code>Monday 9am</code> keeps errors sparse at{" "}
            <strong>0.20%</strong>, <code>Wednesday 2pm</code> sits at a casual{" "}
            <strong>0.50%</strong>, and <code>Friday 5pm</code> reaches the{" "}
            <strong>1.17%</strong> raw-typing average while the{" "}
            <strong>2.66%</strong> 90th percentile stays plotted as a reference.
          </p>

          <UerChart />
        </section>

        <section className="paper-section" aria-labelledby="step-4-heading">
          <p className="paper-stage-kicker">Step 4 · Mimic real fingers</p>
          <h3 id="step-4-heading" className="paper-heading">
            Make typos the way real fingers do
          </h3>
          <p>
            A ten-letter word gives your fingers far more chances to slip than a
            three-letter word. To spread errors evenly across a paragraph,
            longer words get a proportionally higher chance of a typo. The
            engine caps that chance at <strong>65%</strong> so no single long
            word turns into guaranteed noise.
          </p>
          <p>
            Most real typos repeat familiar habits. When a word appears in{" "}
            <a
              href="https://aclanthology.org/2020.lrec-1.835/"
              target="_blank"
              rel="noreferrer"
            >
              a dataset of GitHub typo fixes
            </a>
            , nine out of ten typos borrow a real misspelling from a commit. The
            other ten percent of the time, or for unlisted words, the engine
            simulates a single slip on a QWERTY keyboard. It hits a neighbor
            key, drops a letter, adds an extra one, or swaps two adjacent
            letters like <InlineDiff before="human" after="humna" />.
          </p>
          <p>
            According to{" "}
            <a
              href="https://doi.org/10.1145/146370.146380"
              target="_blank"
              rel="noreferrer"
            >
              classic research on spelling errors
            </a>
            , typists almost always get the first letter of a word right and
            stumble in the middle or near the end. <code>spell-ceck</code>{" "}
            follows that habit by letting at most <strong>3.3%</strong> of
            spelling typos touch the opening letter.
          </p>
        </section>

        <section
          className="paper-section corpus-note"
          aria-labelledby="corpus-heading"
        >
          <p className="paper-stage-kicker">Under the hood</p>
          <h3 id="corpus-heading" className="paper-heading">
            Where the typo table comes from
          </h3>
          <p>
            Everything runs locally in your browser using a compact table built
            offline by{" "}
            <a
              href="https://github.com/CooperBigFoot/spell-ceck/blob/main/scripts/build-corpus.py"
              target="_blank"
              rel="noreferrer"
            >
              <code>scripts/build-corpus.py</code>
            </a>
            . That script scanned{" "}
            <strong>{meta.totalCommitsScanned.toLocaleString()}</strong> GitHub
            typo-fix commits, pulled out{" "}
            <strong>{meta.extractedWordPairs.toLocaleString()}</strong> real
            English misspellings, and kept the top{" "}
            <strong>{meta.uniqueTargetWords.toLocaleString()}</strong> words.
            The keyboard fallback also matches the real mix of finger slips
            measured in those commits:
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
      </div>
    </section>
  );
}
