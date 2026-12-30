import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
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
import {
  computeTooltipPosition,
  isAnchorInViewport,
  type TooltipPosition,
} from "../tooltipPosition";

function formatOperationLabel(operation: EditSpan["operation"]): string {
  return operation.replace(/-/g, " ");
}

function formatMistakeLabel(count: number): string {
  return count === 1 ? "1 mistake" : `${count} mistakes`;
}

function formatAiTellLabel(count: number): string {
  return count === 1 ? "1 AI tell" : `${count} AI tells`;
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
  const [hoveredEditIndex, setHoveredEditIndex] = useState<number | null>(null);
  const [focusedEditIndex, setFocusedEditIndex] = useState<number | null>(null);
  const [pinnedEditIndex, setPinnedEditIndex] = useState<number | null>(null);
  const [tooltipPos, setTooltipPos] = useState<TooltipPosition | null>(null);

  const tooltipId = useId();
  const outputRef = useRef<HTMLDivElement | null>(null);
  const tooltipRef = useRef<HTMLSpanElement | null>(null);
  const tokenRefs = useRef<Map<number, HTMLSpanElement>>(new Map());

  const result = useMemo(
    () => humanize(inputText, { level, seed, toggles }),
    [inputText, level, seed, toggles],
  );

  const clearInspection = useCallback(() => {
    setHoveredEditIndex(null);
    setFocusedEditIndex(null);
    setPinnedEditIndex(null);
    setTooltipPos(null);
  }, []);

  const inspectedIndex = useMemo(() => {
    if (hideChanges) {
      return null;
    }
    return hoveredEditIndex ?? focusedEditIndex ?? pinnedEditIndex;
  }, [hideChanges, hoveredEditIndex, focusedEditIndex, pinnedEditIndex]);

  const inspectedEdit =
    inspectedIndex !== null ? (result.edits[inspectedIndex] ?? null) : null;

  const updateTooltipPosition = useCallback(() => {
    if (inspectedIndex === null) {
      return;
    }
    const anchorEl = tokenRefs.current.get(inspectedIndex);
    const tooltipEl = tooltipRef.current;
    if (!anchorEl || !tooltipEl) {
      return;
    }

    const boundingRect = anchorEl.getBoundingClientRect();
    if (
      !isAnchorInViewport(boundingRect, window.innerWidth, window.innerHeight)
    ) {
      clearInspection();
      return;
    }

    const clientRects = Array.from(anchorEl.getClientRects());
    const tooltipRect = tooltipEl.getBoundingClientRect();
    const tooltipWidth = tooltipRect.width || tooltipEl.offsetWidth || 280;
    const tooltipHeight = tooltipRect.height || tooltipEl.offsetHeight || 68;
    const outputRect = outputRef.current?.getBoundingClientRect();
    const minTop =
      outputRect && outputRect.height > 0 ? outputRect.top : undefined;

    setTooltipPos(
      computeTooltipPosition({
        clientRects,
        boundingRect,
        tooltipWidth,
        tooltipHeight,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        minTop,
      }),
    );
  }, [inspectedIndex, clearInspection]);

  useLayoutEffect(() => {
    if (inspectedIndex === null || inspectedEdit === null) {
      setTooltipPos(null);
      return;
    }
    updateTooltipPosition();
  }, [inspectedIndex, inspectedEdit, updateTooltipPosition]);

  useEffect(() => {
    if (inspectedIndex === null || inspectedEdit === null) {
      return;
    }

    const handleReposition = () => {
      updateTooltipPosition();
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest(".edit-token")) {
        return;
      }
      clearInspection();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearInspection();
      }
    };

    window.addEventListener("scroll", handleReposition, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", handleReposition);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleReposition, { capture: true });
      window.removeEventListener("resize", handleReposition);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [inspectedIndex, inspectedEdit, updateTooltipPosition, clearInspection]);

  const handleTogglePin = (index: number) => {
    if (pinnedEditIndex === index) {
      clearInspection();
    } else {
      setPinnedEditIndex(index);
      setHoveredEditIndex((prev) => (prev === index ? prev : null));
      setFocusedEditIndex((prev) => (prev === index ? prev : null));
    }
  };

  const handleNextExample = () => {
    const nextIdx = (sampleIndex + 1) % SAMPLE_PROMPTS.length;
    setSampleIndex(nextIdx);
    setInputText(SAMPLE_PROMPTS[nextIdx]!.text);
    clearInspection();
  };

  const handleClear = () => {
    setInputText("");
    clearInspection();
  };

  const handleReroll = () => {
    setSeed((prev) => nextSeed(prev));
    clearInspection();
  };

  const handleToggleFeature = (key: keyof FeatureToggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
    clearInspection();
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

  const setTokenRef = (index: number) => (node: HTMLSpanElement | null) => {
    if (node) {
      tokenRefs.current.set(index, node);
    } else {
      tokenRefs.current.delete(index);
    }
  };

  const renderAnnotatedOutput = () => {
    if (result.output.length === 0) {
      return (
        <span className="output-placeholder">
          Paste AI prose on the left to inject peer-reviewed human mistakes.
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
          ref={setTokenRef(seg.index)}
          role="button"
          tabIndex={0}
          aria-describedby={isSelected ? tooltipId : undefined}
          className={`edit-token${isSelected ? " edit-token-active" : ""}`}
          data-category={seg.edit.category}
          onMouseEnter={() => {
            setHoveredEditIndex(seg.index);
          }}
          onMouseLeave={() => {
            setHoveredEditIndex((prev) => (prev === seg.index ? null : prev));
          }}
          onFocus={() => {
            setFocusedEditIndex(seg.index);
          }}
          onBlur={() => {
            setFocusedEditIndex((prev) => (prev === seg.index ? null : prev));
          }}
          onClick={() => handleTogglePin(seg.index)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleTogglePin(seg.index);
            }
          }}
        >
          {seg.edit.replacement}
        </span>
      );
    });
  };

  const tooltipStyle = useMemo<CSSProperties | undefined>(() => {
    if (!tooltipPos) {
      return {
        left: 0,
        top: 0,
        visibility: "hidden",
      };
    }
    return {
      left: `${tooltipPos.left}px`,
      top: `${tooltipPos.top}px`,
      maxWidth: `${tooltipPos.maxWidth}px`,
      "--tooltip-arrow-left": `${tooltipPos.arrowLeft}px`,
    } as CSSProperties;
  }, [tooltipPos]);

  return (
    <section
      className="workbench-wrapper"
      aria-label="Interactive reverse spell-check workbench"
    >
      <div className="workbench-card">
        <div className="workbench-panes">
          <div className="pane pane-left">
            <div className="pane-header">
              <div className="pane-title-group">
                <label htmlFor="ai-input" className="pane-label">
                  AI text
                </label>
                <span className="pane-meta" data-testid="word-count">
                  {result.stats.wordCount}{" "}
                  {result.stats.wordCount === 1 ? "word" : "words"}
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
                clearInspection();
              }}
              placeholder="Paste AI prose here..."
              spellCheck={false}
            />
          </div>

          <div className="pane pane-right">
            <div className="pane-header">
              <div className="pane-title-group">
                <span className="pane-label">Human text</span>
                <span className="edit-count-group" data-testid="edit-counts">
                  {result.stats.editCount === 0 ? (
                    <span className="count-pill count-pill-zero">0 edits</span>
                  ) : (
                    <>
                      <span
                        className="count-pill count-pill-mistake"
                        data-testid="mistake-count"
                      >
                        <span
                          className="count-swatch count-swatch-mistake"
                          aria-hidden="true"
                        />
                        {formatMistakeLabel(result.stats.mistakeCount)}
                      </span>
                      <span
                        className="count-pill count-pill-ai-tell"
                        data-testid="ai-tell-count"
                      >
                        <span
                          className="count-swatch count-swatch-ai-tell"
                          aria-hidden="true"
                        />
                        {formatAiTellLabel(result.stats.aiTellCount)}
                      </span>
                    </>
                  )}
                </span>
              </div>
              <div className="pane-actions">
                <button
                  type="button"
                  className={`btn-ghost${hideChanges ? " btn-ghost-active" : ""}`}
                  onClick={() => {
                    setHideChanges((prev) => !prev);
                    clearInspection();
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
              ref={outputRef}
              className="pane-output"
              data-testid="human-output"
              aria-live="polite"
            >
              {renderAnnotatedOutput()}
            </div>

            <div className="pane-hint">
              {hideChanges
                ? "Changes hidden for clean reading."
                : result.edits.length > 0
                  ? "Hover, focus, or click any highlighted edit to inspect its provenance."
                  : "No edits sampled at this seed and configuration."}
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
                      clearInspection();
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

      {inspectedEdit &&
        typeof document !== "undefined" &&
        createPortal(
          <span
            id={tooltipId}
            ref={tooltipRef}
            className="edit-tooltip"
            data-placement={tooltipPos?.placement ?? "top"}
            role="tooltip"
            style={tooltipStyle}
          >
            <span className="edit-tooltip-diff">
              <del>{inspectedEdit.original}</del>
              <span aria-hidden="true"> → </span>
              <ins>{inspectedEdit.replacement}</ins>
            </span>
            <span className="edit-tooltip-meta">
              <span className={`badge badge-${inspectedEdit.attributionKind}`}>
                {inspectedEdit.attributionKind}
              </span>{" "}
              {formatOperationLabel(inspectedEdit.operation)} ·{" "}
              {inspectedEdit.citation} · p={inspectedEdit.probability}
            </span>
          </span>,
          document.body,
        )}
    </section>
  );
}
