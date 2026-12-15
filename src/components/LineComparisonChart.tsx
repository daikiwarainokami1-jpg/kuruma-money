"use client";

export interface SeriesConfig {
  label: string;
  color: string;
  values: number[];
}

interface LineComparisonChartProps {
  labels: string[];
  series: SeriesConfig[];
  unitLabel?: string;
}

export function LineComparisonChart({
  labels,
  series,
  unitLabel = "万円",
}: LineComparisonChartProps) {
  const width = 620;
  const height = 260;
  const padLeft = 56;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 34;

  const allVals = series.flatMap((s) => s.values);
  const maxVal = Math.max(10, ...allVals);
  const niceMax = Math.ceil(maxVal / 50) * 50 || Math.ceil(maxVal);

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const count = Math.max(1, labels.length);

  const xFor = (i: number) =>
    count === 1 ? padLeft + plotW / 2 : padLeft + (i / (count - 1)) * plotW;
  const yFor = (val: number) => padTop + plotH - (val / niceMax) * plotH;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => Math.round(niceMax * ratio));

  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-center gap-4 text-xs font-bold text-slate-700">
        {series.map((s) => (
          <div key={s.label} className="flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: s.color }}
            />
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="累積コスト推移グラフ"
      >
        {yTicks.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray={tick === 0 ? undefined : "3 3"}
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="#64748b"
                className="num"
              >
                {tick}
                {unitLabel}
              </text>
            </g>
          );
        })}

        {labels.map((lbl, idx) => {
          const step = count > 8 ? 2 : 1;
          if (idx % step !== 0 && idx !== count - 1) return null;
          return (
            <text
              key={lbl}
              x={xFor(idx)}
              y={height - 10}
              textAnchor="middle"
              fontSize="11"
              fill="#64748b"
            >
              {lbl}
            </text>
          );
        })}

        {series.map((s) => {
          const d = s.values
            .map((v, i) => `${i === 0 ? "M" : "L"} ${xFor(i).toFixed(1)} ${yFor(v).toFixed(1)}`)
            .join(" ");
          return (
            <g key={s.label}>
              <path
                d={d}
                fill="none"
                stroke={s.color}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {s.values.map((v, i) => (
                <circle
                  key={i}
                  cx={xFor(i)}
                  cy={yFor(v)}
                  r="4"
                  fill="#ffffff"
                  stroke={s.color}
                  strokeWidth="2.5"
                />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
