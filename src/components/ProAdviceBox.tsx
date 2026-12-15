interface ProAdviceBoxProps {
  roleLabel: string;
  title: string;
  points: string[];
}

export function ProAdviceBox({ roleLabel, title, points }: ProAdviceBoxProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="rounded bg-[#0f2942] px-2 py-0.5 text-[11px] font-bold text-white">
          {roleLabel}
        </span>
        <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">{title}</h3>
      </div>
      <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-slate-700">
        {points.map((pt, idx) => (
          <li key={idx} className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0e7c5a]" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
