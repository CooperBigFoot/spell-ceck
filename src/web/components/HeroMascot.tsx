import mascotSvgRaw from "../../../assets/mascot.svg?raw";

function extractSvgInnerMarkup(rawSvg: string): string {
  const match = rawSvg.match(/<svg\b[^>]*>([\s\S]*?)<\/svg>/i);
  if (!match || !match[1]) {
    throw new Error("Failed to parse mascot SVG markup");
  }
  return match[1];
}

const MASCOT_INNER_MARKUP = extractSvgInnerMarkup(mascotSvgRaw);

export function HeroMascot() {
  return (
    <svg
      viewBox="0 0 1000 750"
      width={320}
      height={240}
      role="img"
      aria-label="spell-ceck rubber-hose cartoon mechanical keycap mascot sprinting right"
      className="hero-mascot"
      dangerouslySetInnerHTML={{ __html: MASCOT_INNER_MARKUP }}
    />
  );
}
