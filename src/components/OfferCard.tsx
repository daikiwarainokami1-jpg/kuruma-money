import { AFFILIATE_OFFERS } from "@/config/monetization";

interface OfferCardProps {
  offerKey: keyof typeof AFFILIATE_OFFERS;
}

/**
 * Renders a tasteful PR recommendation box ONLY when configured & enabled in monetization.ts.
 * Before ASP approval, renders a helpful neutral next-step checklist so there are zero broken links.
 */
export function OfferCard({ offerKey }: OfferCardProps) {
  const offer = AFFILIATE_OFFERS[offerKey];

  if (!offer.enabled || !offer.url) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          次のアクション目安
        </p>
        <h3 className="mt-1 text-sm font-extrabold text-slate-900">{offer.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{offer.description}</p>
      </div>
    );
  }

  return (
    <aside className="rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] p-5">
      <span className="inline-block rounded bg-[#0e7c5a] px-2 py-0.5 text-[10px] font-bold text-white">
        {offer.badge}
      </span>
      <h3 className="mt-2 text-base font-extrabold text-slate-900">{offer.title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{offer.description}</p>
      <a
        href={offer.url}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#0e7c5a] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0b6448]"
      >
        {offer.ctaLabel} →
      </a>
    </aside>
  );
}
