import { describe, expect, it } from "vitest";
import {
  computeTooltipPosition,
  isAnchorInViewport,
  type RectLike,
} from "../src/web/tooltipPosition";

function rect(left: number, top: number, width: number, height: number): RectLike {
  return {
    left,
    top,
    right: left + width,
    bottom: top + height,
    width,
    height,
  };
}

describe("computeTooltipPosition", () => {
  it("centers the tooltip above the anchor when there is room on all sides", () => {
    const anchor = rect(500, 300, 60, 22);
    const pos = computeTooltipPosition({
      clientRects: [anchor],
      boundingRect: anchor,
      tooltipWidth: 260,
      tooltipHeight: 68,
      viewportWidth: 1280,
      viewportHeight: 800,
    });

    expect(pos.placement).toBe("top");
    expect(pos.left).toBe(400);
    expect(pos.top).toBe(222);
    expect(pos.arrowLeft).toBe(130);
  });

  it("clamps horizontally within the right viewport edge and shifts the arrow toward the anchor", () => {
    const anchor = rect(1210, 320, 50, 22);
    const pos = computeTooltipPosition({
      clientRects: [anchor],
      boundingRect: anchor,
      tooltipWidth: 300,
      tooltipHeight: 68,
      viewportWidth: 1280,
      viewportHeight: 800,
      edgePadding: 12,
    });

    expect(pos.placement).toBe("top");
    expect(pos.left).toBe(968);
    expect(pos.left + 300).toBeLessThanOrEqual(1280 - 12);
    expect(pos.arrowLeft).toBeGreaterThan(200);
    expect(pos.arrowLeft).toBeLessThanOrEqual(300 - 14);
  });

  it("clamps horizontally within the left viewport edge", () => {
    const anchor = rect(8, 320, 40, 22);
    const pos = computeTooltipPosition({
      clientRects: [anchor],
      boundingRect: anchor,
      tooltipWidth: 280,
      tooltipHeight: 68,
      viewportWidth: 1280,
      viewportHeight: 800,
      edgePadding: 12,
    });

    expect(pos.placement).toBe("top");
    expect(pos.left).toBe(12);
    expect(pos.arrowLeft).toBe(16);
  });

  it("flips below the anchor when near the top of the viewport", () => {
    const anchor = rect(400, 36, 70, 22);
    const pos = computeTooltipPosition({
      clientRects: [anchor],
      boundingRect: anchor,
      tooltipWidth: 260,
      tooltipHeight: 68,
      viewportWidth: 1280,
      viewportHeight: 800,
      edgePadding: 12,
      gap: 10,
    });

    expect(pos.placement).toBe("bottom");
    expect(pos.top).toBe(68);
  });

  it("flips below the anchor when room above would overlap a container top boundary like the pane header", () => {
    const anchor = rect(700, 230, 80, 22);
    const pos = computeTooltipPosition({
      clientRects: [anchor],
      boundingRect: anchor,
      tooltipWidth: 260,
      tooltipHeight: 72,
      viewportWidth: 1280,
      viewportHeight: 800,
      minTop: 210,
      gap: 10,
    });

    expect(pos.placement).toBe("bottom");
    expect(pos.top).toBe(262);
  });

  it("anchors multi-line wrapped edit tokens to the first rect above and the last rect below", () => {
    const line1 = rect(940, 300, 110, 22);
    const line2 = rect(580, 328, 90, 22);
    const union = rect(580, 300, 470, 50);

    const topPos = computeTooltipPosition({
      clientRects: [line1, line2],
      boundingRect: union,
      tooltipWidth: 260,
      tooltipHeight: 64,
      viewportWidth: 1280,
      viewportHeight: 800,
      gap: 10,
    });

    expect(topPos.placement).toBe("top");
    expect(topPos.top).toBe(226);
    expect(topPos.left).toBe(865);

    const bottomPos = computeTooltipPosition({
      clientRects: [line1, line2],
      boundingRect: union,
      tooltipWidth: 260,
      tooltipHeight: 64,
      viewportWidth: 1280,
      viewportHeight: 800,
      minTop: 280,
      gap: 10,
    });

    expect(bottomPos.placement).toBe("bottom");
    expect(bottomPos.top).toBe(360);
    expect(bottomPos.left).toBe(495);
  });

  it("constrains tooltip width and bounds on narrow mobile viewports", () => {
    const anchor = rect(250, 240, 50, 22);
    const pos = computeTooltipPosition({
      clientRects: [anchor],
      boundingRect: anchor,
      tooltipWidth: 320,
      tooltipHeight: 78,
      viewportWidth: 320,
      viewportHeight: 640,
      edgePadding: 12,
    });

    expect(pos.maxWidth).toBe(296);
    expect(pos.left).toBe(12);
    expect(pos.left + pos.maxWidth).toBeLessThanOrEqual(320 - 12);
  });

  it("detects when an anchor scrolls outside the viewport", () => {
    expect(isAnchorInViewport(rect(100, 200, 60, 20), 1280, 800)).toBe(true);
    expect(isAnchorInViewport(rect(100, -30, 60, 20), 1280, 800)).toBe(false);
    expect(isAnchorInViewport(rect(100, 820, 60, 20), 1280, 800)).toBe(false);
  });
});
