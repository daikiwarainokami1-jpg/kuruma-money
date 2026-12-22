/* eslint-disable @next/next/no-img-element */
import { AFFILIATE_OFFERS } from "@/config/monetization";

interface OfferCardProps {
  offerKey: keyof typeof AFFILIATE_OFFERS;
}

/**
 * Renders a tasteful PR recommendation box ONLY when configured & enabled in monetization.ts.
 * Supports both official ASP banner tags (with 1x1 tracking pixel) and text CTA links.
 */
export function OfferCard({ offerKey }: OfferCardProps) {
  const offer = AFFILIATE_OFFERS[offerKey];

  if (!offer.enabled || (!offer.url && !offer.banner)) {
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
      <h3 className="jp-phrase mt-2 text-base font-extrabold text-slate-900">{offer.title}</h3>
      <p className="jp-lead mt-1.5 text-xs leading-relaxed text-slate-700">{offer.description}</p>

      {offer.banner ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <a
            href={offer.banner.href}
            rel="nofollow noopener noreferrer sponsored"
            target="_blank"
            className="inline-block max-w-full"
          >
            <img
              src={offer.banner.imgSrc}
              width={offer.banner.width}
              height={offer.banner.height}
              alt={offer.banner.alt}
              loading="lazy"
              className="block h-auto max-w-full rounded border border-slate-200 bg-white"
            />
          </a>
          <img
            src={offer.banner.pixelSrc}
            width={1}
            height={1}
            alt=""
            aria-hidden="true"
          />
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2.5">
          <a
            href={offer.url}
            target="_blank"
            rel="nofollow noopener noreferrer sponsored"
            className="inline-flex items-center justify-center rounded-lg bg-[#0e7c5a] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0b6448]"
          >
            {offer.ctaLabel} →
          </a>
          {offer.secondaryUrl && offer.secondaryCtaLabel && (
            <a
              href={offer.secondaryUrl}
              target="_blank"
              rel="nofollow noopener noreferrer sponsored"
              className="inline-flex items-center justify-center rounded-lg border border-[#0e7c5a] bg-white px-4 py-2.5 text-sm font-bold text-[#0e7c5a] transition-colors hover:bg-[#ecfdf5]"
            >
              {offer.secondaryCtaLabel} →
            </a>
          )}
        </div>
      )}

      {offer.prNote && (
        <p className="mt-2.5 text-[11px] font-medium text-slate-600">{offer.prNote}</p>
      )}
    </aside>
  );
}
