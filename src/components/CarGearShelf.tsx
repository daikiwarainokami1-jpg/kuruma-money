import { CAR_GEAR_OFFERS } from "@/config/monetization";

interface CarGearShelfProps {
  compact?: boolean;
}

export function CarGearShelf({ compact = false }: CarGearShelfProps) {
  return (
    <div className={compact ? "mt-5" : "mt-6"}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-extrabold text-slate-800 sm:text-sm">
          愛車を快適＆安心に保つ定番カー用品（楽天PR）
        </p>
        <span className="text-[11px] font-semibold text-slate-500">※楽天アフィリエイト</span>
      </div>

      <div className="grid gap-3.5 md:grid-cols-3">
        {CAR_GEAR_OFFERS.map((item) => (
          <aside
            key={item.id}
            className="km-bento km-bento-hover flex flex-col justify-between p-4 sm:p-5"
          >
            <div>
              <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                {item.badge}
              </span>
              <h3 className="mt-2 text-sm font-extrabold text-slate-950 sm:text-base">
                {item.title}
              </h3>
              <p className="jp-lead mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
            <div className="mt-4">
              <a
                href={item.url}
                target="_blank"
                rel="nofollow noopener noreferrer sponsored"
                className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:brightness-105"
              >
                {item.ctaLabel} →
              </a>
            </div>
          </aside>
        ))}
      </div>
    </div>
  );
}
