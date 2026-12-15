"use client";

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
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-bold text-slate-700">
          {label}
        </label>
        <div className="flex shrink-0 items-center gap-1.5">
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
            className="num w-20 rounded-md border border-slate-300 bg-white px-2 py-1 text-right text-sm font-bold text-slate-900 focus:border-[#0f2942] focus:outline-none"
          />
          <span className="shrink-0 whitespace-nowrap text-xs font-semibold text-slate-500">
            {unit}
          </span>
        </div>
      </div>
      <input
        type="range"
        aria-label={label}
        value={Math.min(max, Math.max(min, value))}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="km-range"
      />
      {hint && <p className="text-[11px] text-slate-500">{hint}</p>}
    </div>
  );
}
