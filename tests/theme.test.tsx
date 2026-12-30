import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../src/web/App";
import { THEME_STORAGE_KEY } from "../src/web/theme";

interface MockMediaQueryList {
  matches: boolean;
  media: string;
  emitChange: (nextMatches: boolean) => void;
  addEventListener: ReturnType<typeof vi.fn>;
  removeEventListener: ReturnType<typeof vi.fn>;
}

function installMatchMedia(initialDark: boolean): MockMediaQueryList {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const mql: MockMediaQueryList = {
    matches: initialDark,
    media: "(prefers-color-scheme: dark)",
    addEventListener: vi.fn(
      (event: string, listener: (e: MediaQueryListEvent) => void) => {
        if (event === "change") {
          listeners.add(listener);
        }
      },
    ),
    removeEventListener: vi.fn(
      (event: string, listener: (e: MediaQueryListEvent) => void) => {
        if (event === "change") {
          listeners.delete(listener);
        }
      },
    ),
    emitChange(nextMatches: boolean) {
      mql.matches = nextMatches;
      const event = {
        matches: nextMatches,
        media: mql.media,
      } as MediaQueryListEvent;
      for (const listener of listeners) {
        listener(event);
      }
    },
  };

  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn(() => mql),
  });

  return mql;
}

function runIndexBootstrapScript(): void {
  const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");
  const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
  expect(headMatch).not.toBeNull();
  const scriptMatch = headMatch![1]!.match(/<script>([\s\S]*?)<\/script>/i);
  expect(scriptMatch).not.toBeNull();
  const scriptFn = new Function(scriptMatch![1]!);
  scriptFn();
}

describe("theme initialization, toggle, persistence, and pre-paint bootstrap", () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  });

  it("defaults to dark mode when OS prefers dark and no preference is stored", () => {
    installMatchMedia(true);

    render(<App />);

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(
      screen.getByRole("button", { name: "Switch to light mode" }),
    ).toBeInTheDocument();
  });

  it("defaults to light mode when OS prefers light and syncs live with OS changes while unset", () => {
    const mql = installMatchMedia(false);
    window.localStorage.setItem(THEME_STORAGE_KEY, "invalid-value");

    render(<App />);

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(
      screen.getByRole("button", { name: "Switch to dark mode" }),
    ).toBeInTheDocument();

    act(() => {
      mql.emitChange(true);
    });

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(
      screen.getByRole("button", { name: "Switch to light mode" }),
    ).toBeInTheDocument();

    act(() => {
      mql.emitChange(false);
    });

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });

  it("toggles directly between light and dark, persists to localStorage, and stops following OS changes", () => {
    const mql = installMatchMedia(false);

    const { unmount } = render(<App />);

    const toggleToDark = screen.getByRole("button", {
      name: "Switch to dark mode",
    });
    fireEvent.click(toggleToDark);

    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(
      screen.getByRole("button", { name: "Switch to light mode" }),
    ).toBeInTheDocument();

    act(() => {
      mql.emitChange(false);
    });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");

    unmount();
    document.documentElement.removeAttribute("data-theme");

    render(<App />);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");

    fireEvent.click(
      screen.getByRole("button", { name: "Switch to light mode" }),
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("honors a stored explicit preference over opposite OS preference and ignores OS changes", () => {
    const mql = installMatchMedia(true);
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");

    render(<App />);

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    act(() => {
      mql.emitChange(true);
    });
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });

  it("falls back safely when localStorage throws or matchMedia is unavailable", () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: undefined,
    });
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });

    render(<App />);

    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });

  it("runs the inline pre-paint bootstrap script in index.html to set data-theme before React mounts", () => {
    installMatchMedia(true);
    runIndexBootstrapScript();
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");

    window.localStorage.setItem(THEME_STORAGE_KEY, "light");
    runIndexBootstrapScript();
    expect(document.documentElement).toHaveAttribute("data-theme", "light");

    window.localStorage.setItem(THEME_STORAGE_KEY, "bogus");
    runIndexBootstrapScript();
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");

    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });
    runIndexBootstrapScript();
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });
});
