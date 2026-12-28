import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuideBySlug } from "@/config/guides";
import { SITE_CONFIG } from "@/config/site";
import { OfferCard } from "@/components/OfferCard";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      publishedTime: guide.publishedAt,
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug);
  const pageUrl = `${SITE_CONFIG.url.replace(/\/$/, "")}/guides/${guide.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      datePublished: guide.publishedAt,
      dateModified: guide.publishedAt,
      inLanguage: "ja",
      mainEntityOfPage: pageUrl,
      author: {
        "@type": "Organization",
        name: SITE_CONFIG.operatorName,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_CONFIG.name, item: SITE_CONFIG.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "解説コラム",
          item: `${SITE_CONFIG.url.replace(/\/$/, "")}/guides`,
        },
        { "@type": "ListItem", position: 3, name: guide.shortTitle, item: pageUrl },
      ],
    },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-9 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-slate-600">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="font-semibold hover:text-slate-950 hover:underline">
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/guides" className="font-semibold hover:text-slate-950 hover:underline">
              解説コラム
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-bold text-slate-900">{guide.shortTitle}</li>
        </ol>
      </nav>

      <header className="border-b border-slate-200/80 pb-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 font-extrabold text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {guide.category}
          </span>
          <time dateTime={guide.publishedAt} className="num font-semibold text-slate-600">
            公開日：{guide.publishedAt}
          </time>
          <span className="num font-semibold text-slate-600">読了目安：約{guide.readTimeMin}分</span>
        </div>
        <h1 className="jp-phrase mt-3 text-2xl font-extrabold leading-snug tracking-tight text-slate-950 sm:text-3xl">
          {guide.title}
        </h1>
        <p className="jp-lead mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {guide.description}
        </p>
      </header>

      <div className="km-bento mt-8 space-y-8 p-6 sm:p-8">
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="jp-phrase border-l-4 border-emerald-600 pl-3 text-lg font-extrabold text-slate-950">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="jp-lead">
                  {p}
                </p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-4 space-y-2.5 rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200/60">
                {section.bullets.map((b, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span className="jp-lead">{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {guide.slug === "tire-size-and-saving-guide" ||
        guide.slug === "studless-tire-lifespan-guide" ? (
          <OfferCard offerKey="tireGuide" />
        ) : (
          <OfferCard offerKey="carInsurance" />
        )}

        {/* Direct CTA to the corresponding calculator */}
        <div className="km-cockpit p-5 text-white sm:p-6">
          <p className="text-xs font-extrabold text-emerald-300">自分の車の条件で今すぐ計算</p>
          <p className="jp-lead mt-1 text-sm text-slate-200">
            実際の車齢・走行距離・サイズ・金利を入れると、30秒で損得の目安がグラフ表示されます。
          </p>
          <Link
            href={guide.relatedToolHref}
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 px-5 py-2.5 text-sm font-extrabold text-slate-950 transition-all hover:brightness-105"
          >
            {guide.relatedToolLabel} →
          </Link>
        </div>
      </div>

      {/* Other guides */}
      <section className="mt-10">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-slate-950">あわせて読みたい解説コラム</h2>
          <Link href="/guides" className="text-xs font-extrabold text-emerald-700 hover:underline">
            全{GUIDES.length}記事一覧 →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {otherGuides.slice(0, 4).map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="km-bento km-bento-hover group p-5"
            >
              <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                {g.category}
              </span>
              <h3 className="jp-phrase mt-2 text-sm font-extrabold text-slate-950 group-hover:text-emerald-700">
                {g.shortTitle}
              </h3>
              <p className="jp-lead mt-1.5 text-xs leading-relaxed text-slate-600">{g.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
