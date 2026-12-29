import type { TextSpan } from "./types";

interface ProtectedRange {
  start: number;
  end: number;
  reason: string;
}

const FENCE_OPEN_RE = /^ {0,3}(`{3,}|~{3,})/;
const TABLE_DELIMITER_RE =
  /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/;
const LINE_PREFIX_RE =
  /^(?:\s*(?:>+[ \t]*)+|\s*#{1,6}[ \t]+|\s*(?:[-*+]|\d+[.)])[ \t]+)/;

const INLINE_PATTERNS: ReadonlyArray<{ re: RegExp; reason: string }> = [
  { re: /https?:\/\/[^\s<>[\]"']+/g, reason: "url" },
  {
    re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    reason: "email",
  },
  {
    re: /<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[^<>]*)?\/?>/g,
    reason: "html-tag",
  },
  {
    re: /(?:\.\.?\/)[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*/g,
    reason: "file-path",
  },
  {
    re: /(?:^|(?<=[\s(["']))\/[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)+/g,
    reason: "file-path",
  },
  {
    re: /\b[A-Za-z0-9_-]+(?:\/[A-Za-z0-9._-]+)+\.[A-Za-z0-9]{1,8}\b/g,
    reason: "file-path",
  },
  {
    re: /\b[A-Za-z0-9_-]+(?:\/[A-Za-z0-9._-]+){2,}\b/g,
    reason: "file-path",
  },
  {
    re: /\b[A-Za-z]:\\[^\s<>"]+/g,
    reason: "file-path",
  },
  {
    re: /(?<![A-Za-z0-9._%+-])@[A-Za-z0-9_][A-Za-z0-9_-]*/g,
    reason: "mention",
  },
  {
    re: /(?<![A-Za-z0-9_#])#[A-Za-z][A-Za-z0-9_-]*/g,
    reason: "hashtag",
  },
];

function trimUrlTrailingPunctuation(raw: string): number {
  let end = raw.length;
  while (end > 0) {
    const ch = raw[end - 1];
    if (ch && ".,;:!?".includes(ch)) {
      end -= 1;
      continue;
    }
    if (ch === ")") {
      const openCount = (raw.slice(0, end).match(/\(/g) ?? []).length;
      const closeCount = (raw.slice(0, end).match(/\)/g) ?? []).length;
      if (closeCount > openCount) {
        end -= 1;
        continue;
      }
    }
    break;
  }
  return end;
}

function collectInlineProtectedRanges(
  line: string,
  lineOffset: number,
  bodyStart: number,
  isTableRow: boolean,
  out: ProtectedRange[],
): void {
  const codeRanges: Array<[number, number]> = [];
  let idx = bodyStart;
  while (idx < line.length) {
    if (line[idx] === "`") {
      let tickCount = 0;
      while (idx + tickCount < line.length && line[idx + tickCount] === "`") {
        tickCount += 1;
      }
      const closer = "`".repeat(tickCount);
      const closeIdx = line.indexOf(closer, idx + tickCount);
      if (closeIdx !== -1) {
        const end = closeIdx + tickCount;
        codeRanges.push([idx, end]);
        out.push({
          start: lineOffset + idx,
          end: lineOffset + end,
          reason: "inline-code",
        });
        idx = end;
        continue;
      }
      idx += tickCount;
      continue;
    }
    idx += 1;
  }

  const insideCode = (pos: number): boolean =>
    codeRanges.some(([s, e]) => pos >= s && pos < e);

  const linkRe = /(!?\[)([^\]]+)(\]\((?:[^()\n]+|\([^()\n]*\))+\))/g;
  linkRe.lastIndex = bodyStart;
  let linkMatch: RegExpExecArray | null;
  while ((linkMatch = linkRe.exec(line)) !== null) {
    if (insideCode(linkMatch.index)) {
      continue;
    }
    const openTok = linkMatch[1]!;
    const labelTok = linkMatch[2]!;
    const closeTok = linkMatch[3]!;
    const openStart = linkMatch.index;
    const openEnd = openStart + openTok.length;
    const closeStart = openEnd + labelTok.length;
    const closeEnd = closeStart + closeTok.length;
    out.push({
      start: lineOffset + openStart,
      end: lineOffset + openEnd,
      reason: "markdown-link-syntax",
    });
    out.push({
      start: lineOffset + closeStart,
      end: lineOffset + closeEnd,
      reason: "markdown-link-target",
    });
  }

  if (isTableRow) {
    for (let i = bodyStart; i < line.length; i += 1) {
      if (line[i] === "|" && !insideCode(i)) {
        out.push({
          start: lineOffset + i,
          end: lineOffset + i + 1,
          reason: "table-pipe",
        });
      }
    }
  }

  for (const { re, reason } of INLINE_PATTERNS) {
    re.lastIndex = bodyStart;
    let match: RegExpExecArray | null;
    while ((match = re.exec(line)) !== null) {
      if (insideCode(match.index)) {
        continue;
      }
      const matchLen =
        reason === "url"
          ? trimUrlTrailingPunctuation(match[0])
          : match[0].length;
      if (matchLen <= 0) {
        continue;
      }
      out.push({
        start: lineOffset + match.index,
        end: lineOffset + match.index + matchLen,
        reason,
      });
    }
  }
}

export function segmentProse(input: string): TextSpan[] {
  if (input.length === 0) {
    return [];
  }

  const protectedRanges: ProtectedRange[] = [];
  const lineRe = /[^\n]*\n|[^\n]+/g;
  let lineMatch: RegExpExecArray | null;

  let activeFenceChar: string | null = null;
  let activeFenceLen = 0;
  let prevLineBlank = true;
  let inIndentedCode = false;

  while ((lineMatch = lineRe.exec(input)) !== null) {
    const rawLine = lineMatch[0];
    const lineOffset = lineMatch.index;
    const hasNewline = rawLine.endsWith("\n");
    const line = hasNewline ? rawLine.slice(0, -1) : rawLine;
    const isBlank = line.trim().length === 0;

    if (activeFenceChar !== null) {
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + rawLine.length,
        reason: "fenced-code",
      });
      const closeMatch = FENCE_OPEN_RE.exec(line);
      if (
        closeMatch &&
        closeMatch[1]![0] === activeFenceChar &&
        closeMatch[1]!.length >= activeFenceLen &&
        line.slice(closeMatch[0].length).trim().length === 0
      ) {
        activeFenceChar = null;
        activeFenceLen = 0;
      }
      prevLineBlank = false;
      inIndentedCode = false;
      continue;
    }

    const fenceOpen = FENCE_OPEN_RE.exec(line);
    if (fenceOpen) {
      activeFenceChar = fenceOpen[1]![0]!;
      activeFenceLen = fenceOpen[1]!.length;
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + rawLine.length,
        reason: "fenced-code",
      });
      prevLineBlank = false;
      inIndentedCode = false;
      continue;
    }

    if (isBlank) {
      prevLineBlank = true;
      continue;
    }

    const isIndented = /^(?: {4}|\t)/.test(line);
    if (isIndented && (prevLineBlank || inIndentedCode)) {
      inIndentedCode = true;
      prevLineBlank = false;
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + rawLine.length,
        reason: "indented-code",
      });
      continue;
    }

    inIndentedCode = false;
    prevLineBlank = false;

    if (TABLE_DELIMITER_RE.test(line)) {
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + rawLine.length,
        reason: "table-delimiter",
      });
      continue;
    }

    let bodyStart = 0;
    const prefixMatch = LINE_PREFIX_RE.exec(line);
    if (prefixMatch) {
      bodyStart = prefixMatch[0].length;
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + bodyStart,
        reason: "markdown-prefix",
      });
    }

    const pipeCount = (line.match(/\|/g) ?? []).length;
    const isTableRow =
      line.trimStart().startsWith("|") || pipeCount >= 2;

    collectInlineProtectedRanges(
      line,
      lineOffset,
      bodyStart,
      isTableRow,
      protectedRanges,
    );
  }

  protectedRanges.sort((a, b) => a.start - b.start || b.end - a.end);

  const merged: ProtectedRange[] = [];
  for (const range of protectedRanges) {
    const prev = merged[merged.length - 1];
    if (!prev || range.start > prev.end) {
      merged.push({ ...range });
    } else if (range.end > prev.end) {
      prev.end = range.end;
    }
  }

  const spans: TextSpan[] = [];
  let cursor = 0;
  for (const range of merged) {
    if (range.start > cursor) {
      spans.push({
        start: cursor,
        end: range.start,
        text: input.slice(cursor, range.start),
        protected: false,
      });
    }
    spans.push({
      start: range.start,
      end: range.end,
      text: input.slice(range.start, range.end),
      protected: true,
      reason: range.reason,
    });
    cursor = range.end;
  }

  if (cursor < input.length) {
    spans.push({
      start: cursor,
      end: input.length,
      text: input.slice(cursor),
      protected: false,
    });
  }

  return spans;
}
