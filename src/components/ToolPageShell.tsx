import Link from "next/link";
import { SITE_CONFIG, TOOLS } from "@/config/site";

export interface FaqItem {
  question: string;
  answer: string;
}

interface ToolPageShellProps {
  currentSlug: string;
  category: string;
  title: string;
  lead: string;
  faqs: FaqItem[];
  seoSection?: React.ReactNode;
  children: React.ReactNode;
}

export function ToolPageShell({
  currentSlug,
  category,
  title,
  lead,
  faqs,
  seoSection,
  children,
}: ToolPageShellProps) {
  const relatedTools = TOOLS.filter((t) => t.slug !== currentSlug);
  const pageUrl = `${SITE_CONFIG.url.replace(/\/$/, "")}/tools/${currentSlug}`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: title,
      url: pageUrl,
      description: lead,
      applicationCategory: "FinanceApplication",
      operatingSystem: "All",
      inLanguage: "ja",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "JPY",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: SITE_CONFIG.name,
          item: SITE_CONFIG.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: title,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-slate-600">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="font-semibold hover:text-slate-950 hover:underline">
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-bold text-slate-900">{title}</li>
        </ol>
      </nav>

      {/* Page Heading */}
      <header className="mb-8 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 text-xs font-extrabold text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {category}
        </span>
        <h1 className="jp-phrase mt-3 text-2xl font-extrabold leading-snug tracking-tight text-slate-950 sm:text-4xl">
          {title}
        </h1>
        <p className="jp-lead mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">{lead}</p>
      </header>

      {/* Main Simulator */}
      {children}

      {/* Deep SEO Guide / Reference Table */}
      {seoSection && <div className="mt-12">{seoSection}</div>}

      {/* FAQ Section for SEO & user clarity */}
      <section className="km-bento mt-10 p-6 sm:p-8">
        <h2 className="text-lg font-extrabold text-slate-950">よくある質問（計算の前提・目安）</h2>
        <dl className="mt-5 divide-y divide-slate-100">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
              <dt className="text-sm font-extrabold text-slate-900">Q. {faq.question}</dt>
              <dd className="jp-lead mt-1.5 text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Internal links to other simulators */}
      <section className="mt-10">
        <h2 className="text-base font-extrabold text-slate-950">あわせて使えるシミュレーター</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {relatedTools.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="km-bento km-bento-hover group p-5"
            >
              <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                {tool.category}
              </span>
              <h3 className="mt-2.5 text-sm font-extrabold text-slate-950 group-hover:text-emerald-700">
                {tool.shortTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{tool.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
