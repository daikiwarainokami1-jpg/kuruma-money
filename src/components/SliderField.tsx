"use client";

import type { CSSProperties } from "react";

interface SliderFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  hint?: string;
  onChange: (value: number) => void;
}

export function SliderField({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  hint,
  onChange,
}: SliderFieldProps) {
  const clamped = Math.min(max, Math.max(min, value));
  const pct = max > min ? ((clamped - min) / (max - min)) * 100 : 0;

  const nudge = (delta: number) => {
    const raw = value + delta;
    const rounded = Math.round(raw / step) * step;
    const decimals = step < 1 ? String(step).split(".")[1]?.length ?? 1 : 0;
    const fixed = Number(rounded.toFixed(decimals));
    onChange(Math.min(max, Math.max(min, fixed)));
  };

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-bold text-slate-800 sm:text-[13px]">
          {label}
        </label>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => nudge(-step)}
            aria-label={`${label}を減らす`}
            className="km-step-btn"
          >
            −
          </button>
          <input
            id={id}
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              if (Number.isFinite(parsed)) {
                onChange(parsed);
              }
            }}
            className="num w-20 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-right text-sm font-extrabold text-slate-950 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
          <button
            type="button"
            onClick={() => nudge(step)}
            aria-label={`${label}を増やす`}
            className="km-step-btn"
          >
            ＋
          </button>
          <span className="min-w-[2.4rem] shrink-0 whitespace-nowrap text-xs font-bold text-slate-600">
            {unit}
          </span>
        </div>
      </div>
      <div className="km-range-wrap">
        <input
          type="range"
          aria-label={label}
          value={clamped}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ "--pct": `${pct.toFixed(1)}%` } as CSSProperties}
          className="km-range"
        />
      </div>
      {hint && <p className="text-xs leading-relaxed text-slate-600">{hint}</p>}
    </div>
  );
}
