export function UerChart() {
  const width = 680;
  const height = 296;
  const padLeft = 46;
  const padRight = 26;
  const padTop = 94;
  const padBottom = 46;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const maxX = 3.6;

  const xOf = (uerPercent: number): number =>
    padLeft + (uerPercent / maxX) * plotW;

  const density = (x: number): number => {
    if (x <= 0.02) {
      return 0;
    }
    const mu = -0.26;
    const sigma = 0.88;
    const z = (Math.log(x) - mu) / sigma;
    return Math.exp(-0.5 * z * z) / (x * sigma * Math.sqrt(2 * Math.PI));
  };

  const sampleCount = 120;
  const samples: Array<{ x: number; d: number }> = [];
  let maxDensity = 0;
  for (let i = 0; i <= sampleCount; i += 1) {
    const x = (i / sampleCount) * maxX;
    const d = density(x);
    if (d > maxDensity) {
      maxDensity = d;
    }
    samples.push({ x, d });
  }

  const yOf = (d: number): number =>
    padTop + plotH - (d / (maxDensity * 1.12)) * plotH;

  const linePoints = samples
    .map(
      (pt, idx) =>
        `${idx === 0 ? "M" : "L"}${xOf(pt.x).toFixed(1)},${yOf(pt.d).toFixed(1)}`,
    )
    .join(" ");

  const baselineY = padTop + plotH;
  const areaPath = `${linePoints} L${xOf(maxX).toFixed(1)},${baselineY.toFixed(1)} L${xOf(0).toFixed(1)},${baselineY.toFixed(1)} Z`;

  const presetMarkers = [
    {
      label: "Monday 9am",
      uer: 0.2,
      note: "0.20%",
      color: "var(--teal)",
      labelY: 20,
      lineTopY: 38,
      labelDx: -24,
      anchor: "start" as const,
    },
    {
      label: "Wednesday 2pm",
      uer: 0.5,
      note: "0.50%",
      color: "var(--terracotta)",
      labelY: 58,
      lineTopY: 48,
      labelDx: 8,
      anchor: "start" as const,
    },
    {
      label: "Friday 5pm",
      uer: 1.17,
      note: "1.17% (mean)",
      color: "var(--ink)",
      labelY: 20,
      lineTopY: 38,
      labelDx: 0,
      anchor: "middle" as const,
    },
  ];

  const p90X = xOf(2.66);
  const p90Y = yOf(density(2.66));
  const ticks = [0, 1, 2, 3];

  return (
    <figure className="uer-figure">
      <div className="uer-figure-meta">
        <span className="uer-figure-kicker">Figure 1</span>
        <span className="uer-figure-stat">
          n = 168,000 typists · mean 1.17% · SD 1.43% · P90 2.66%
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="uer-chart-svg"
        role="img"
        aria-label="Right-skewed empirical distribution of human uncorrected typing error rates from Dhakal et al. 2018 with presets marked at 0.20 percent, 0.50 percent, and 1.17 percent mean, plus a 2.66 percent 90th percentile reference"
      >
        <path d={areaPath} fill="var(--teal)" fillOpacity="0.14" />
        <path
          d={linePoints}
          fill="none"
          stroke="var(--ink)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        <line
          x1={padLeft}
          y1={baselineY}
          x2={width - padRight}
          y2={baselineY}
          stroke="var(--ink)"
          strokeWidth="2"
        />

        {ticks.map((tick) => {
          const tx = xOf(tick);
          return (
            <g key={tick}>
              <line
                x1={tx}
                y1={baselineY}
                x2={tx}
                y2={baselineY + 6}
                stroke="var(--ink)"
                strokeWidth="2"
              />
              <text
                x={tx}
                y={baselineY + 22}
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        <text
          x={padLeft + plotW / 2}
          y={height - 6}
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          Share of characters left mistyped (spelling typos)
        </text>

        <g>
          <line
            x1={p90X}
            y1={174}
            x2={p90X}
            y2={baselineY}
            stroke="var(--ink-muted)"
            strokeWidth="1.5"
            strokeDasharray="2 4"
          />
          <circle
            cx={p90X}
            cy={p90Y}
            r="4"
            fill="var(--bg-paper)"
            stroke="var(--ink-muted)"
            strokeWidth="2"
          />
          <text
            x={p90X}
            y={152}
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            Dhakal P90
          </text>
          <text
            x={p90X}
            y={165}
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            2.66% (ref)
          </text>
        </g>

        {presetMarkers.map((marker) => {
          const mx = xOf(marker.uer);
          const my = yOf(density(marker.uer));
          const labelX = mx + marker.labelDx;
          return (
            <g key={marker.label}>
              <line
                x1={mx}
                y1={marker.lineTopY}
                x2={mx}
                y2={baselineY}
                stroke={marker.color}
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <circle
                cx={mx}
                cy={my}
                r="5"
                fill={marker.color}
                stroke="var(--bg-paper)"
                strokeWidth="2"
              />
              <text
                x={labelX}
                y={marker.labelY}
                textAnchor={marker.anchor}
                fill={marker.color}
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {marker.label}
              </text>
              <text
                x={labelX}
                y={marker.labelY + 13}
                textAnchor={marker.anchor}
                fill="var(--ink)"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {marker.note}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="uer-figure-caption">
        Share of characters left mistyped after normal backspacing, based on 136
        million keystrokes across 168,000 typists. Presets sit in the careful-to-mean
        band; Dhakal&apos;s 2.66% P90 is shown as a reference.
      </figcaption>
    </figure>
  );
}
