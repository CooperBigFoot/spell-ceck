export interface RectLike {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly width: number;
  readonly height: number;
}

export interface TooltipPositionInput {
  readonly clientRects: readonly RectLike[];
  readonly boundingRect: RectLike;
  readonly tooltipWidth: number;
  readonly tooltipHeight: number;
  readonly viewportWidth: number;
  readonly viewportHeight: number;
  readonly minTop?: number;
  readonly edgePadding?: number;
  readonly gap?: number;
}

export interface TooltipPosition {
  readonly left: number;
  readonly top: number;
  readonly placement: "top" | "bottom";
  readonly arrowLeft: number;
  readonly maxWidth: number;
}

const DEFAULT_EDGE_PADDING = 12;
const DEFAULT_GAP = 10;
const DEFAULT_MAX_TOOLTIP_WIDTH = 320;
const MIN_TOOLTIP_WIDTH = 160;
const ARROW_EDGE_INSET = 14;

function clamp(value: number, min: number, max: number): number {
  if (max < min) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function computeTooltipPosition(
  input: TooltipPositionInput,
): TooltipPosition {
  const edgePadding = input.edgePadding ?? DEFAULT_EDGE_PADDING;
  const gap = input.gap ?? DEFAULT_GAP;
  const maxWidth = Math.max(
    MIN_TOOLTIP_WIDTH,
    Math.min(DEFAULT_MAX_TOOLTIP_WIDTH, input.viewportWidth - edgePadding * 2),
  );
  const width = Math.min(Math.max(input.tooltipWidth, 0), maxWidth);
  const height = Math.max(input.tooltipHeight, 0);

  const nonEmptyRects = input.clientRects.filter(
    (rect) => rect.width > 0 || rect.height > 0,
  );
  const firstRect = nonEmptyRects[0] ?? input.boundingRect;
  const lastRect =
    nonEmptyRects[nonEmptyRects.length - 1] ?? input.boundingRect;

  const topBoundary = Math.max(edgePadding, input.minTop ?? edgePadding);
  const topAbove = firstRect.top - gap - height;
  const topBelow = lastRect.bottom + gap;
  const fitsAbove = topAbove >= topBoundary;
  const fitsBelow = topBelow + height <= input.viewportHeight - edgePadding;

  let placement: "top" | "bottom";
  let anchor: RectLike;
  let rawTop: number;

  if (fitsAbove) {
    placement = "top";
    anchor = firstRect;
    rawTop = topAbove;
  } else if (fitsBelow) {
    placement = "bottom";
    anchor = lastRect;
    rawTop = topBelow;
  } else {
    const spaceAbove = firstRect.top - topBoundary;
    const spaceBelow = input.viewportHeight - edgePadding - lastRect.bottom;
    if (spaceAbove >= spaceBelow) {
      placement = "top";
      anchor = firstRect;
      rawTop = topAbove;
    } else {
      placement = "bottom";
      anchor = lastRect;
      rawTop = topBelow;
    }
  }

  const maxTop = Math.max(
    edgePadding,
    input.viewportHeight - edgePadding - height,
  );
  const top = clamp(rawTop, edgePadding, maxTop);

  const anchorCenterX = anchor.left + anchor.width / 2;
  const desiredLeft = anchorCenterX - width / 2;
  const maxLeft = Math.max(
    edgePadding,
    input.viewportWidth - edgePadding - width,
  );
  const left = clamp(desiredLeft, edgePadding, maxLeft);

  const arrowLeft = clamp(
    anchorCenterX - left,
    ARROW_EDGE_INSET,
    Math.max(ARROW_EDGE_INSET, width - ARROW_EDGE_INSET),
  );

  return {
    left,
    top,
    placement,
    arrowLeft,
    maxWidth,
  };
}

export function isAnchorInViewport(
  rect: RectLike,
  viewportWidth: number,
  viewportHeight: number,
): boolean {
  if (rect.width === 0 && rect.height === 0) {
    return true;
  }
  return (
    rect.bottom >= 0 &&
    rect.top <= viewportHeight &&
    rect.right >= 0 &&
    rect.left <= viewportWidth
  );
}
