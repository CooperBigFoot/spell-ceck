export function UerChart() {
  const width = 680;
  const height = 264;
  const padLeft = 46;
  const padRight = 26;
  const padTop = 62;
  const padBottom = 46;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const maxX = 4.2;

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

  const markers = [
    {
      label: "Monday 9am",
      uer: 0.55,
      note: "0.55%",
      color: "var(--teal)",
      labelY: 22,
    },
    {
      label: "Wednesday 2pm",
      uer: 1.17,
      note: "1.17% (mean)",
      color: "var(--terracotta)",
      labelY: 22,
    },
    {
      label: "Friday 5pm",
      uer: 2.66,
      note: "2.66% (P90)",
      color: "var(--ink)",
      labelY: 22,
    },
  ];

  const ticks = [0, 1, 2, 3, 4];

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
        aria-label="Right-skewed empirical distribution of human uncorrected typing error rates from Dhakal et al. 2018 with presets marked at 0.55 percent, 1.17 percent mean, and 2.66 percent 90th percentile"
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

        {markers.map((marker) => {
          const mx = xOf(marker.uer);
          const my = yOf(density(marker.uer));
          return (
            <g key={marker.label}>
              <line
                x1={mx}
                y1={marker.labelY + 20}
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
                x={mx}
                y={marker.labelY}
                textAnchor="middle"
                fill={marker.color}
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {marker.label}
              </text>
              <text
                x={mx}
                y={marker.labelY + 13}
                textAnchor="middle"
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
        million keystrokes across 168,000 typists.
      </figcaption>
    </figure>
  );
}
