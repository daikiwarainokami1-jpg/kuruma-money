import Link from "next/link";
import { TOOLS } from "@/config/site";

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
  children: React.ReactNode;
}

export function ToolPageShell({
  currentSlug,
  category,
  title,
  lead,
  faqs,
  children,
}: ToolPageShellProps) {
  const relatedTools = TOOLS.filter((t) => t.slug !== currentSlug);

  const faqJsonLd = {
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
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-slate-800 hover:underline">
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-slate-700">{title}</li>
        </ol>
      </nav>

      {/* Page Heading */}
      <header className="mb-7 max-w-3xl">
        <span className="inline-block rounded bg-slate-200/80 px-2.5 py-0.5 text-xs font-bold text-slate-700">
          {category}
        </span>
        <h1 className="jp-phrase mt-2.5 text-xl font-extrabold leading-snug tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>
        <p className="jp-lead mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{lead}</p>
      </header>

      {/* Main Simulator */}
      {children}

      {/* FAQ Section for SEO & user clarity */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-extrabold text-slate-900">よくある質問（計算の前提・目安）</h2>
        <dl className="mt-5 divide-y divide-slate-100">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
              <dt className="text-sm font-extrabold text-slate-900">Q. {faq.question}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Internal links to other simulators */}
      <section className="mt-10">
        <h2 className="text-base font-extrabold text-slate-900">あわせて使えるシミュレーター</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {relatedTools.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#0f2942]"
            >
              <span className="text-[11px] font-bold text-[#0e7c5a]">{tool.category}</span>
              <h3 className="mt-1 text-sm font-extrabold text-slate-900 group-hover:text-[#0f2942]">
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
