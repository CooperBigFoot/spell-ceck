import { useMemo, useState } from "react";
import {
  DEFAULT_PRESET,
  DEFAULT_TOGGLES,
  PRESETS,
  PRESET_ORDER,
  humanize,
  nextSeed,
} from "../../core";
import type { EditSpan, FeatureToggles, PresetId } from "../../core";
import { SAMPLE_PROMPTS } from "../examples";

function formatOperationLabel(operation: EditSpan["operation"]): string {
  return operation.replace(/-/g, " ");
}

function formatMistakeCount(count: number): string {
  return count === 1 ? "1 mistake added" : `${count} mistakes added`;
}

export function Workbench() {
  const [sampleIndex, setSampleIndex] = useState<number>(0);
  const [inputText, setInputText] = useState<string>(SAMPLE_PROMPTS[0]!.text);
  const [level, setLevel] = useState<PresetId>(DEFAULT_PRESET);
  const [seed, setSeed] = useState<number>(1337);
  const [toggles, setToggles] = useState<FeatureToggles>(DEFAULT_TOGGLES);
  const [customizeOpen, setCustomizeOpen] = useState<boolean>(false);
  const [hideChanges, setHideChanges] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeEditIndex, setActiveEditIndex] = useState<number | null>(null);
  const [pinnedEditIndex, setPinnedEditIndex] = useState<number | null>(null);

  const result = useMemo(
    () => humanize(inputText, { level, seed, toggles }),
    [inputText, level, seed, toggles],
  );

  const inspectedIndex = pinnedEditIndex ?? activeEditIndex;
  const inspectedEdit =
    inspectedIndex !== null ? (result.edits[inspectedIndex] ?? null) : null;

  const handleNextExample = () => {
    const nextIdx = (sampleIndex + 1) % SAMPLE_PROMPTS.length;
    setSampleIndex(nextIdx);
    setInputText(SAMPLE_PROMPTS[nextIdx]!.text);
    setActiveEditIndex(null);
    setPinnedEditIndex(null);
  };

  const handleClear = () => {
    setInputText("");
    setActiveEditIndex(null);
    setPinnedEditIndex(null);
  };

  const handleReroll = () => {
    setSeed((prev) => nextSeed(prev));
    setActiveEditIndex(null);
    setPinnedEditIndex(null);
  };

  const handleToggleFeature = (key: keyof FeatureToggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
    setActiveEditIndex(null);
    setPinnedEditIndex(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const renderAnnotatedOutput = () => {
    if (result.output.length === 0) {
      return (
        <span className="output-placeholder">
          Paste overly polished AI text on the left to inject peer-reviewed human mistakes.
        </span>
      );
    }

    if (hideChanges || result.edits.length === 0) {
      return result.output;
    }

    const segments: Array<
      | { kind: "text"; key: string; value: string }
      | { kind: "edit"; key: string; edit: EditSpan; index: number }
    > = [];

    let cursor = 0;
    result.edits.forEach((edit, index) => {
      if (edit.start > cursor) {
        segments.push({
          kind: "text",
          key: `t-${cursor}`,
          value: result.output.slice(cursor, edit.start),
        });
      }
      segments.push({
        kind: "edit",
        key: `e-${index}-${edit.start}`,
        edit,
        index,
      });
      cursor = edit.end;
    });

    if (cursor < result.output.length) {
      segments.push({
        kind: "text",
        key: `t-${cursor}`,
        value: result.output.slice(cursor),
      });
    }

    return segments.map((seg) => {
      if (seg.kind === "text") {
        return <span key={seg.key}>{seg.value}</span>;
      }
      const isSelected = inspectedIndex === seg.index;
      return (
        <span
          key={seg.key}
          role="button"
          tabIndex={0}
          className={`edit-token${isSelected ? " edit-token-active" : ""}`}
          data-category={seg.edit.category}
          onMouseEnter={() => setActiveEditIndex(seg.index)}
          onMouseLeave={() => setActiveEditIndex(null)}
          onFocus={() => setActiveEditIndex(seg.index)}
          onBlur={() => setActiveEditIndex(null)}
          onClick={() =>
            setPinnedEditIndex((prev) => (prev === seg.index ? null : seg.index))
          }
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setPinnedEditIndex((prev) =>
                prev === seg.index ? null : seg.index,
              );
            } else if (e.key === "Escape") {
              setPinnedEditIndex(null);
              setActiveEditIndex(null);
            }
          }}
        >
          {seg.edit.replacement}
          {isSelected && (
            <span className="edit-tooltip" role="tooltip">
              <span className="edit-tooltip-diff">
                <del>{seg.edit.original}</del>
                <span aria-hidden="true"> → </span>
                <ins>{seg.edit.replacement}</ins>
              </span>
              <span className="edit-tooltip-meta">
                <span className={`badge badge-${seg.edit.attributionKind}`}>
                  {seg.edit.attributionKind}
                </span>{" "}
                {formatOperationLabel(seg.edit.operation)} · {seg.edit.citation} · p=
                {seg.edit.probability}
              </span>
            </span>
          )}
        </span>
      );
    });
  };

  return (
    <section className="workbench-wrapper" aria-label="Interactive reverse spell-check workbench">
      <div className="workbench-card">
        <div className="workbench-panes">
          <div className="pane pane-left">
            <div className="pane-header">
              <div className="pane-title-group">
                <label htmlFor="ai-input" className="pane-label">
                  AI text
                </label>
                <span className="pane-meta" data-testid="word-count">
                  {result.stats.wordCount} {result.stats.wordCount === 1 ? "word" : "words"}
                </span>
              </div>
              <div className="pane-actions">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={handleNextExample}
                >
                  Try another example
                </button>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={handleClear}
                  aria-label="Clear input text"
                  title="Clear input"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                  </svg>
                </button>
              </div>
            </div>

            <textarea
              id="ai-input"
              className="pane-textarea"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setActiveEditIndex(null);
                setPinnedEditIndex(null);
              }}
              placeholder="Paste spotless AI prose here..."
              spellCheck={false}
            />
          </div>

          <div className="pane pane-right">
            <div className="pane-header">
              <div className="pane-title-group">
                <span className="pane-label">Human text</span>
                <span className="mistake-pill" data-testid="mistake-count">
                  {formatMistakeCount(result.stats.mistakeCount)}
                </span>
              </div>
              <div className="pane-actions">
                <button
                  type="button"
                  className={`btn-ghost${hideChanges ? " btn-ghost-active" : ""}`}
                  onClick={() => {
                    setHideChanges((prev) => !prev);
                    setActiveEditIndex(null);
                    setPinnedEditIndex(null);
                  }}
                  aria-pressed={hideChanges}
                >
                  {hideChanges ? "Show changes" : "Hide changes"}
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={handleCopy}
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            <div
              className="pane-output"
              data-testid="human-output"
              aria-live="polite"
            >
              {renderAnnotatedOutput()}
            </div>

            <div className="inspector-bar" data-testid="provenance-bar">
              {inspectedEdit ? (
                <span>
                  <strong>
                    {inspectedEdit.original} → {inspectedEdit.replacement}
                  </strong>{" "}
                  · {formatOperationLabel(inspectedEdit.operation)} ·{" "}
                  {inspectedEdit.citation} · p={inspectedEdit.probability}
                </span>
              ) : (
                <span className="inspector-hint">
                  {hideChanges
                    ? "Changes hidden for clean reading."
                    : result.edits.length > 0
                      ? "Hover or click any squiggly edit to inspect its paper or heuristic provenance."
                      : "No edits sampled at this seed and configuration."}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="controls-bar">
          <div className="controls-left">
            <div
              className="preset-group"
              role="radiogroup"
              aria-label="Workweek error-rate preset"
            >
              {PRESET_ORDER.map((presetId) => {
                const preset = PRESETS[presetId];
                const isActive = level === presetId;
                return (
                  <button
                    key={presetId}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    className={`preset-btn${isActive ? " preset-btn-active" : ""}`}
                    onClick={() => {
                      setLevel(presetId);
                      setActiveEditIndex(null);
                      setPinnedEditIndex(null);
                    }}
                    title={preset.shortDescription}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={`btn-ghost customize-btn${customizeOpen ? " btn-ghost-active" : ""}`}
              aria-expanded={customizeOpen}
              aria-controls="customize-drawer"
              onClick={() => setCustomizeOpen((prev) => !prev)}
            >
              Customize {customizeOpen ? "▴" : "▾"}
            </button>
          </div>

          <div className="controls-right">
            <span className="seed-tag" data-testid="active-seed">
              seed #{seed}
            </span>
            <button
              type="button"
              className="btn-primary"
              onClick={handleReroll}
            >
              Humanize text →
            </button>
          </div>
        </div>

        {customizeOpen && (
          <div id="customize-drawer" className="customize-drawer">
            <label className="toggle-item">
              <input
                type="checkbox"
                checked={toggles.spelling}
                onChange={() => handleToggleFeature("spelling")}
              />
              <span>
                <strong>Spelling typos</strong>
                <small>GitHub Typo Corpus + QWERTY motor slips</small>
              </span>
            </label>

            <label className="toggle-item">
              <input
                type="checkbox"
                checked={toggles.punctuation}
                onChange={() => handleToggleFeature("punctuation")}
              />
              <span>
                <strong>Punctuation slips</strong>
                <small>Lunsford Top-20 commas/apostrophes + heuristics</small>
              </span>
            </label>

            <label className="toggle-item">
              <input
                type="checkbox"
                checked={toggles.aiTells}
                onChange={() => handleToggleFeature("aiTells")}
              />
              <span>
                <strong>AI-tell scrubbing</strong>
                <small>Kobak et al. vocabulary + em-dash/quote heuristics</small>
              </span>
            </label>
          </div>
        )}
      </div>

      <p className="workbench-footnote">
        <span>Free forever. No sign-up. No spell check.</span>
        <span aria-hidden="true">·</span>
        <span>Your text stays in your browser.</span>
      </p>
    </section>
  );
}
