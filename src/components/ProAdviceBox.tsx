interface ProAdviceBoxProps {
  roleLabel: string;
  title: string;
  points: string[];
}

export function ProAdviceBox({ roleLabel, title, points }: ProAdviceBoxProps) {
  return (
    <section className="km-bento p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="rounded-full bg-[#0b1324] px-3 py-1 text-[11px] font-extrabold text-white">
          {roleLabel}
        </span>
        <h3 className="text-sm font-extrabold text-slate-950 sm:text-base">{title}</h3>
      </div>
      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
        {points.map((pt, idx) => (
          <li key={idx} className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
