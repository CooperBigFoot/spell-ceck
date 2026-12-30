import { HeroMascot } from "./components/HeroMascot";
import { Methodology } from "./components/Methodology";
import { SkillSection } from "./components/SkillSection";
import { SquiggleWord } from "./components/SquiggleWord";
import { ThemeToggle } from "./components/ThemeToggle";
import { Workbench } from "./components/Workbench";
import { useTheme } from "./theme";

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="page-shell">
      <header className="top-nav">
        <a href="#top" className="brand-mark" aria-label="spell-ceck home">
          <span>spell-</span>
          <SquiggleWord>ceck</SquiggleWord>
        </a>
        <div className="nav-actions">
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#methodology" className="nav-link">
              Methodology
            </a>
            <a href="#skill" className="nav-cta">
              &lt;/&gt; Get the skill
            </a>
          </nav>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main id="top" className="main-content">
        <section className="hero">
          <div className="hero-copy">
            <h1 className="hero-title">
              Make AI sound <SquiggleWord>humna.</SquiggleWord>
            </h1>
            <p className="hero-subtitle">
              Run spell-check in reverse in your browser to avoid watermark
              detection. Inject peer-reviewed human typos, clumsy commas, and
              fewer &ldquo;delves.&rdquo;
            </p>
          </div>
          <div className="hero-mascot-wrap">
            <HeroMascot />
          </div>
        </section>

        <Workbench />
        <Methodology />
        <SkillSection />
      </main>

      <footer className="site-footer">
        <span>
          <strong>spell-ceck</strong> · MIT License
        </span>
        <div className="footer-links">
          <a
            href="https://github.com/CooperBigFoot/spell-ceck"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://github.com/CooperBigFoot/spell-ceck/blob/main/LICENSE"
            target="_blank"
            rel="noreferrer"
          >
            MIT License
          </a>
        </div>
      </footer>
    </div>
  );
}
