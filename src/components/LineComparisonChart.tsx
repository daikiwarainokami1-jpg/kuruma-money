"use client";

import { useId } from "react";

export interface SeriesConfig {
  label: string;
  color: string;
  values: number[];
}

interface LineComparisonChartProps {
  labels: string[];
  series: SeriesConfig[];
  unitLabel?: string;
  variant?: "light" | "dark";
}

export function LineComparisonChart({
  labels,
  series,
  unitLabel = "万円",
  variant = "light",
}: LineComparisonChartProps) {
  const uid = useId().replace(/:/g, "");
  const isDark = variant === "dark";

  const width = 620;
  const height = 250;
  const padLeft = 58;
  const padRight = 20;
  const padTop = 18;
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
  const baseLineY = yFor(0);

  return (
    <div className="w-full">
      <div
        className={`mb-3 flex flex-wrap items-center gap-4 text-xs font-bold ${
          isDark ? "text-slate-200" : "text-slate-700"
        }`}
      >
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
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="累積コスト推移グラフ"
      >
        <defs>
          {series.map((s, idx) => (
            <linearGradient
              key={s.label}
              id={`${uid}-grad-${idx}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={s.color}
                stopOpacity={isDark ? 0.28 : 0.16}
              />
              <stop offset="100%" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>

        {yTicks.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
                stroke={isDark ? "rgba(255,255,255,0.10)" : "#e2e8f0"}
                strokeDasharray={tick === 0 ? undefined : "3 3"}
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill={isDark ? "#94a3b8" : "#64748b"}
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
              fill={isDark ? "#94a3b8" : "#64748b"}
            >
              {lbl}
            </text>
          );
        })}

        {series.map((s, sIdx) => {
          if (s.values.length === 0) return null;
          const linePath = s.values
            .map((v, i) => `${i === 0 ? "M" : "L"} ${xFor(i).toFixed(1)} ${yFor(v).toFixed(1)}`)
            .join(" ");
          const areaPath = `${linePath} L ${xFor(s.values.length - 1).toFixed(1)} ${baseLineY.toFixed(1)} L ${xFor(0).toFixed(1)} ${baseLineY.toFixed(1)} Z`;

          return (
            <g key={s.label}>
              <path d={areaPath} fill={`url(#${uid}-grad-${sIdx})`} />
              <path
                d={linePath}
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
                  fill={isDark ? "#0b1324" : "#ffffff"}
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
