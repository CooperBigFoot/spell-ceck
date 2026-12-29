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
          Works with Claude Code, Codex, Cursor, Antigravity, and any Agent Skills
          compatible runtime. The skill ships a pre-bundled, zero-dependency Node
          script built from the exact same deterministic core engine as this page —
          while allowing your host agent to optionally loosen stiff prose before
          injecting calibrated human mistakes.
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
        Protected Markdown shield included: fenced code blocks, inline code, URLs,
        file paths, HTML tags, and tables stay byte-identical.
      </p>
    </section>
  );
}
