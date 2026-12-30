import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "../src/web/App";

afterEach(() => {
  cleanup();
});

describe("spell-ceck web application", () => {
  it("loads with a humanized default example, mascot, split mistake/AI-tell counts, methodology, and skill section", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Make AI sound humna.",
    );
    const mascot = screen.getByRole("img", {
      name: /rubber-hose cartoon mechanical keycap mascot/i,
    });
    expect(mascot.tagName.toLowerCase()).toBe("svg");
    expect(mascot.querySelector("#body-outline")).not.toBeNull();
    expect(mascot.querySelector("#speed-lines")).not.toBeNull();
    expect(mascot.querySelector("#emphasis-lines")).not.toBeNull();
    expect(mascot.querySelector("#shadow")).not.toBeNull();
    expect(screen.getByTestId("mistake-count").textContent).toMatch(
      /^\d+ mistakes?$/,
    );
    expect(screen.getByTestId("ai-tell-count").textContent).toMatch(
      /^\d+ AI tells?$/,
    );
    expect(screen.getByTestId("edit-counts").textContent).not.toMatch(
      /mistakes? added/i,
    );
    expect(
      screen.getByText(/npx skills add CooperBigFoot\/spell-ceck/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /136 million keystrokes/i }),
    ).toHaveAttribute("href", "https://doi.org/10.1145/3173574.3174220");

    expect(screen.getByRole("radio", { name: "Monday 9am" })).toHaveAttribute(
      "title",
      expect.stringContaining("0.20%"),
    );
    expect(screen.getByRole("radio", { name: "Wednesday 2pm" })).toHaveAttribute(
      "title",
      expect.stringContaining("0.50%"),
    );
    expect(screen.getByRole("radio", { name: "Friday 5pm" })).toHaveAttribute(
      "title",
      expect.stringContaining("1.17%"),
    );
  });

  it("keeps the active seed while editing or toggling options, and advances seed on Humanize text click", () => {
    render(<App />);

    const seedBefore = screen.getByTestId("active-seed").textContent;
    const textarea = screen.getByLabelText("AI text") as HTMLTextAreaElement;

    fireEvent.change(textarea, {
      target: {
        value:
          "However, we should delve into this meticulous documentation — it's crucial.",
      },
    });
    expect(screen.getByTestId("active-seed").textContent).toBe(seedBefore);

    fireEvent.click(screen.getByRole("radio", { name: "Friday 5pm" }));
    expect(screen.getByTestId("active-seed").textContent).toBe(seedBefore);

    fireEvent.click(screen.getByRole("button", { name: /Humanize text/i }));
    expect(screen.getByTestId("active-seed").textContent).not.toBe(seedBefore);
  });

  it("separates mistake and AI-tell counts by category and shows clean 0 edits when all toggles are disabled", () => {
    render(<App />);

    const sampleInput =
      "However, let's delve into this meticulous open-source documentation — it's crucial to showcase pivotal results.";
    const textarea = screen.getByLabelText("AI text") as HTMLTextAreaElement;
    fireEvent.change(textarea, { target: { value: sampleInput } });
    fireEvent.click(screen.getByRole("radio", { name: "Friday 5pm" }));

    fireEvent.click(screen.getByRole("button", { name: /Customize/i }));
    fireEvent.click(screen.getByLabelText(/AI-tell scrubbing/i));
    expect(screen.getByTestId("ai-tell-count")).toHaveTextContent("0 AI tells");

    fireEvent.click(screen.getByLabelText(/Spelling typos/i));
    fireEvent.click(screen.getByLabelText(/Punctuation slips/i));

    expect(screen.getByTestId("edit-counts")).toHaveTextContent("0 edits");
    expect(screen.getByTestId("human-output")).toHaveTextContent(sampleInput);
  });

  it("renders distinct category tokens, updated hint copy, and a portal tooltip with aria-describedby", () => {
    render(<App />);

    const outputPane = screen.getByTestId("human-output");
    const editButtons = outputPane.querySelectorAll(".edit-token");
    expect(editButtons.length).toBeGreaterThan(1);
    expect(screen.queryByTestId("provenance-bar")).not.toBeInTheDocument();

    const aiTellToken = outputPane.querySelector(
      '.edit-token[data-category="ai-tell"]',
    ) as HTMLElement | null;
    const mistakeToken = outputPane.querySelector(
      '.edit-token[data-category="spelling"], .edit-token[data-category="punctuation"]',
    ) as HTMLElement | null;
    expect(aiTellToken).not.toBeNull();
    expect(mistakeToken).not.toBeNull();

    expect(
      screen.getByText(/hover, focus, or click any highlighted edit/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/squiggly edit/i)).not.toBeInTheDocument();

    for (const token of [mistakeToken!, aiTellToken!]) {
      fireEvent.mouseEnter(token);
      const tooltip = screen.getByRole("tooltip");
      expect(tooltip).toBeInTheDocument();
      expect(tooltip.parentElement).toBe(document.body);
      expect(token.contains(tooltip)).toBe(false);
      expect(token).toHaveAttribute("aria-describedby", tooltip.id);
      expect(tooltip.textContent).toMatch(/p=/);

      fireEvent.mouseLeave(token);
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
      expect(token).not.toHaveAttribute("aria-describedby");
    }
  });

  it("previews hovered or focused edits over a pinned edit and supports click-again, outside click, Escape, and Hide changes dismissal", () => {
    render(<App />);

    const outputPane = screen.getByTestId("human-output");
    const editButtons = outputPane.querySelectorAll(".edit-token");
    expect(editButtons.length).toBeGreaterThan(1);

    const firstToken = editButtons[0] as HTMLElement;
    const secondToken = editButtons[1] as HTMLElement;

    fireEvent.mouseEnter(firstToken);
    fireEvent.focus(firstToken);
    fireEvent.click(firstToken);
    const firstTooltipText = screen.getByRole("tooltip").textContent;
    expect(firstToken).toHaveAttribute("aria-describedby");

    fireEvent.mouseLeave(firstToken);
    expect(screen.getByRole("tooltip").textContent).toBe(firstTooltipText);

    fireEvent.mouseEnter(secondToken);
    const secondTooltipText = screen.getByRole("tooltip").textContent;
    expect(secondTooltipText).not.toBe(firstTooltipText);
    expect(secondToken).toHaveAttribute("aria-describedby");
    expect(firstToken).not.toHaveAttribute("aria-describedby");

    fireEvent.mouseLeave(secondToken);
    expect(screen.getByRole("tooltip").textContent).toBe(firstTooltipText);

    fireEvent.mouseEnter(firstToken);
    fireEvent.click(firstToken);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    fireEvent.mouseLeave(firstToken);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    fireEvent.mouseEnter(firstToken);
    expect(screen.getByRole("tooltip").textContent).toBe(firstTooltipText);

    fireEvent.click(firstToken);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    fireEvent.focus(firstToken);
    fireEvent.click(firstToken);
    fireEvent.mouseEnter(secondToken);
    expect(screen.getByRole("tooltip").textContent).toBe(secondTooltipText);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    fireEvent.click(secondToken);
    expect(screen.getByRole("tooltip").textContent).toBe(secondTooltipText);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    fireEvent.click(firstToken);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hide changes" }));
    expect(outputPane.querySelectorAll(".edit-token").length).toBe(0);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    const textarea = screen.getByLabelText("AI text") as HTMLTextAreaElement;
    const firstExample = textarea.value;
    fireEvent.click(screen.getByRole("button", { name: "Try another example" }));
    expect(textarea.value).not.toBe(firstExample);
  });

  it("renders Methodology and UerChart with recalibrated 0.20%, 0.50%, and 1.17% presets plus Dhakal P90 reference", () => {
    const { container } = render(<App />);

    const methodology = container.querySelector("#methodology");
    expect(methodology).not.toBeNull();
    expect(methodology!.querySelectorAll(".paper-card").length).toBe(0);
    expect(methodology!.querySelectorAll(".callout-box").length).toBe(0);
    expect(methodology!.querySelectorAll("math").length).toBe(0);
    expect(methodology!.querySelectorAll(".paper-references").length).toBe(0);

    const paperHrefs = Array.from(methodology!.querySelectorAll("a")).map((a) =>
      a.getAttribute("href"),
    );
    expect(paperHrefs).toContain("https://doi.org/10.1126/sciadv.adt3813");
    expect(paperHrefs).toContain("https://www.jstor.org/stable/20457033");
    expect(paperHrefs).toContain("https://doi.org/10.1145/3173574.3174220");
    expect(paperHrefs).toContain("https://aclanthology.org/2020.lrec-1.835/");
    expect(paperHrefs).toContain("https://doi.org/10.1145/146370.146380");

    expect(methodology!.textContent).toMatch(/formatting heuristics/i);
    expect(methodology!.textContent).toMatch(/commas or sentence splits/i);
    expect(methodology!.textContent).toMatch(/punctuation heuristics/i);
    expect(methodology!.textContent).toMatch(/scripts\/build-corpus\.py/i);
    expect(methodology!.textContent).toMatch(/3\.3%/);
    expect(methodology!.textContent).toMatch(/0\.20%/);
    expect(methodology!.textContent).toMatch(/0\.50%/);
    expect(methodology!.textContent).toMatch(/1\.17%/);
    expect(methodology!.textContent).toMatch(/2\.66%/);
    expect(methodology!.textContent).not.toMatch(/0\.55%/);
    expect(methodology!.querySelector("figure")).not.toBeNull();

    const chartSvg = methodology!.querySelector("svg.uer-chart-svg");
    expect(chartSvg).not.toBeNull();
    expect(chartSvg).toHaveAttribute("aria-label", expect.stringContaining("0.20"));
    expect(chartSvg).toHaveAttribute("aria-label", expect.stringContaining("0.50"));
    expect(chartSvg).toHaveAttribute("aria-label", expect.stringContaining("1.17"));
    expect(chartSvg).toHaveAttribute("aria-label", expect.stringContaining("2.66"));
    const chartMarkup = chartSvg!.outerHTML;
    expect(chartMarkup).not.toMatch(/#[0-9a-f]{3,6}/i);
    expect(chartMarkup).toContain("var(--ink)");
    expect(chartMarkup).toContain("var(--ink-muted)");
    expect(chartMarkup).toContain("var(--teal)");
    expect(chartMarkup).toContain("var(--terracotta)");
    expect(chartMarkup).toContain("var(--bg-paper)");
  });
});
