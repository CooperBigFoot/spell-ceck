import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "../src/web/App";

afterEach(() => {
  cleanup();
});

describe("spell-ceck web application", () => {
  it("loads with a humanized default example, mascot, methodology, and skill section", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Make AI sound humna.",
    );
    expect(
      screen.getByAltText(/rubber-hose cartoon mechanical keycap mascot/i),
    ).toBeInTheDocument();
    expect(screen.getByTestId("mistake-count").textContent).toMatch(
      /\d+ mistakes? added/,
    );
    expect(
      screen.getByText(/npx skills add CooperBigFoot\/spell-ceck/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Kobak, González-Márquez/i)).toBeInTheDocument();
    expect(screen.getByText(/Dhakal, Feit, Kristensson/i)).toBeInTheDocument();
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

  it("produces unmodified pass-through with 0 mistakes when all Customize toggles are disabled", () => {
    render(<App />);

    const sampleInput =
      "However, let's delve into this meticulous open-source documentation — it's crucial.";
    const textarea = screen.getByLabelText("AI text") as HTMLTextAreaElement;
    fireEvent.change(textarea, { target: { value: sampleInput } });

    fireEvent.click(screen.getByRole("button", { name: /Customize/i }));
    fireEvent.click(screen.getByLabelText(/Spelling typos/i));
    fireEvent.click(screen.getByLabelText(/Punctuation slips/i));
    fireEvent.click(screen.getByLabelText(/AI-tell scrubbing/i));

    expect(screen.getByTestId("mistake-count")).toHaveTextContent(
      "0 mistakes added",
    );
    expect(screen.getByTestId("human-output")).toHaveTextContent(sampleInput);
  });

  it("supports cycling examples, hiding changes, and inspecting provenance tooltips", () => {
    render(<App />);

    const outputPane = screen.getByTestId("human-output");
    const editButtons = outputPane.querySelectorAll(".edit-token");
    expect(editButtons.length).toBeGreaterThan(0);

    fireEvent.click(editButtons[0]!);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    expect(screen.getByTestId("provenance-bar").textContent).toMatch(/p=/);

    fireEvent.click(screen.getByRole("button", { name: "Hide changes" }));
    expect(outputPane.querySelectorAll(".edit-token").length).toBe(0);

    const textarea = screen.getByLabelText("AI text") as HTMLTextAreaElement;
    const firstExample = textarea.value;
    fireEvent.click(screen.getByRole("button", { name: "Try another example" }));
    expect(textarea.value).not.toBe(firstExample);
  });
});
