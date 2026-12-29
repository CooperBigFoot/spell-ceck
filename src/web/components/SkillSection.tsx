import { useState } from "react";

const INSTALL_CMD = "npx skills add CooperBigFoot/spell-ceck";

export function SkillSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="skill" className="section-block skill-section">
      <div className="section-header">
        <span className="section-kicker">02 / Get the Agent Skill</span>
        <h2 className="section-title">Install it directly into your coding agent.</h2>
        <p className="section-lead">
          Works with Claude Code, Codex, Cursor, Antigravity, and any Agent
          Skills compatible runtime. The skill bundles a zero-dependency Node
          script compiled from the same deterministic engine used on this page.
          Your host agent can also loosen stiff phrasing before running the
          error pipeline.
        </p>
      </div>

      <div className="command-box">
        <code className="command-code">
          <span className="command-prompt" aria-hidden="true">
            $
          </span>{" "}
          {INSTALL_CMD}
        </code>
        <button type="button" className="btn-primary" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <p className="skill-note">
        Stage 0 protects Markdown structure, fenced and inline code, URLs, file
        paths, HTML tags, and tables byte for byte.
      </p>
    </section>
  );
}
