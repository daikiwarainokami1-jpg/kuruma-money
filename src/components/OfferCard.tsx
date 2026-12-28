/* eslint-disable @next/next/no-img-element */
import { AFFILIATE_OFFERS } from "@/config/monetization";

interface OfferCardProps {
  offerKey: keyof typeof AFFILIATE_OFFERS;
}

/**
 * Renders a high-visibility, tasteful PR recommendation card when enabled in monetization.ts.
 * Supports both official ASP banner tags (with 1x1 tracking pixel) and dual CTA buttons.
 */
export function OfferCard({ offerKey }: OfferCardProps) {
  const offer = AFFILIATE_OFFERS[offerKey];

  if (!offer.enabled || (!offer.url && !offer.banner)) {
    return (
      <div className="km-bento p-5">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
          次のアクション目安
        </p>
        <h3 className="mt-1 text-sm font-extrabold text-slate-950">{offer.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{offer.description}</p>
      </div>
    );
  }

  return (
    <aside className="relative overflow-hidden rounded-[20px] border-2 border-emerald-500/35 bg-gradient-to-br from-emerald-50/95 via-white to-teal-50/80 p-5 shadow-md shadow-emerald-900/5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3 py-1 text-[11px] font-extrabold text-white shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          {offer.badge}
        </span>
        <span className="text-[11px] font-bold text-emerald-800">おすすめ節約アクション</span>
      </div>

      <h3 className="jp-phrase mt-3 text-base font-extrabold leading-snug text-slate-950 sm:text-lg">
        {offer.title}
      </h3>
      <p className="jp-lead mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
        {offer.description}
      </p>

      {offer.banner ? (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={offer.banner.href}
              rel="nofollow noopener noreferrer sponsored"
              target="_blank"
              className="inline-block max-w-full transition-transform hover:scale-[1.01]"
            >
              <img
                src={offer.banner.imgSrc}
                width={offer.banner.width}
                height={offer.banner.height}
                alt={offer.banner.alt}
                loading="lazy"
                className="block h-auto max-w-full rounded-xl border border-slate-200 bg-white shadow-sm"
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
          <div className="flex flex-wrap items-center gap-2.5">
            {offer.url && (
              <a
                href={offer.url}
                target="_blank"
                rel="nofollow noopener noreferrer sponsored"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-emerald-600/20 transition-all hover:brightness-105"
              >
                {offer.ctaLabel} →
              </a>
            )}
            {offer.secondaryUrl && offer.secondaryCtaLabel && (
              <span className="inline-flex items-center">
                <a
                  href={offer.secondaryUrl}
                  target="_blank"
                  rel="nofollow noopener noreferrer sponsored"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-emerald-600 bg-white px-4 py-2.5 text-xs font-extrabold text-emerald-800 transition-colors hover:bg-emerald-50 sm:text-sm"
                >
                  {offer.secondaryCtaLabel} →
                </a>
                {offer.secondaryPixelSrc && (
                  <img
                    src={offer.secondaryPixelSrc}
                    width={1}
                    height={1}
                    alt=""
                    aria-hidden="true"
                  />
                )}
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2.5">
          <a
            href={offer.url}
            target="_blank"
            rel="nofollow noopener noreferrer sponsored"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-emerald-600/20 transition-all hover:brightness-105"
          >
            {offer.ctaLabel} →
          </a>
          {offer.secondaryUrl && offer.secondaryCtaLabel && (
            <span className="inline-flex items-center">
              <a
                href={offer.secondaryUrl}
                target="_blank"
                rel="nofollow noopener noreferrer sponsored"
                className="inline-flex items-center justify-center rounded-xl border-2 border-emerald-600 bg-white px-5 py-2.5 text-sm font-extrabold text-emerald-800 transition-colors hover:bg-emerald-50"
              >
                {offer.secondaryCtaLabel} →
              </a>
              {offer.secondaryPixelSrc && (
                <img
                  src={offer.secondaryPixelSrc}
                  width={1}
                  height={1}
                  alt=""
                  aria-hidden="true"
                />
              )}
            </span>
          )}
        </div>
      )}

      {offer.prNote && (
        <p className="mt-3 text-[11px] font-semibold text-slate-600">{offer.prNote}</p>
      )}
    </aside>
  );
}
