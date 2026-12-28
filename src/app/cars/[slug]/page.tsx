import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CAR_MODELS, getCarModelBySlug } from "@/config/cars";
import { SITE_CONFIG } from "@/config/site";
import { TireCheckerSimulator } from "@/components/simulators/TireCheckerSimulator";
import { ProAdviceBox } from "@/components/ProAdviceBox";

export function generateStaticParams() {
  return CAR_MODELS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = getCarModelBySlug(slug);
  if (!car) return {};

  return {
    title: car.seoTitle,
    description: car.seoDescription,
    alternates: { canonical: `/cars/${car.slug}` },
    openGraph: {
      type: "article",
      title: car.seoTitle,
      description: car.seoDescription,
    },
  };
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = getCarModelBySlug(slug);
  if (!car) notFound();

  const otherCars = CAR_MODELS.filter((c) => c.slug !== car.slug);
  const pageUrl = `${SITE_CONFIG.url.replace(/\/$/, "")}/cars/${car.slug}`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_CONFIG.name, item: SITE_CONFIG.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "車種別ガイド",
          item: `${SITE_CONFIG.url.replace(/\/$/, "")}/cars`,
        },
        { "@type": "ListItem", position: 3, name: car.name, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: car.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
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
          <li>
            <Link href="/cars" className="font-semibold hover:text-slate-950 hover:underline">
              車種別ガイド
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-bold text-slate-900">{car.name}</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 font-extrabold text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {car.category}
          </span>
          <span className="num font-semibold text-slate-600">主な型式：{car.modelCodes}</span>
        </div>
        <h1 className="jp-phrase mt-3 text-2xl font-extrabold leading-snug tracking-tight text-slate-950 sm:text-4xl">
          {car.headline}
        </h1>
        <p className="jp-lead mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {car.lead}
        </p>
      </header>

      {/* Quick Model Spec Strip */}
      <section className="mb-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="km-bento p-4">
          <p className="text-xs font-bold text-slate-600">純正タイヤサイズ例</p>
          <p className="num mt-1 text-sm font-extrabold text-slate-950">{car.oemSizeLabel}</p>
        </div>
        <div className="km-bento p-4">
          <p className="text-xs font-bold text-slate-600">定番互換サイズ例</p>
          <p className="num mt-1 text-sm font-extrabold text-emerald-700">{car.altSizeLabel}</p>
        </div>
        <div className="km-bento p-4">
          <p className="text-xs font-bold text-slate-600">ロードインデックス目安</p>
          <p className="num mt-1 text-sm font-extrabold text-slate-950">{car.minLoadIndex}</p>
        </div>
        <div className="km-bento p-4">
          <p className="text-xs font-bold text-slate-600">自動車税の目安</p>
          <p className="num mt-1 text-sm font-extrabold text-slate-950">{car.annualTaxLabel}</p>
        </div>
      </section>

      {/* Pre-filled Tire Checker Simulator (embeddedMode avoids duplicate boilerplate) */}
      <TireCheckerSimulator initialInput={car.initialTireInput} embeddedMode />

      {/* Unique Grade-by-Grade OEM Tire & Wheel Table */}
      <section className="km-bento mt-10 p-6 sm:p-8">
        <h2 className="text-lg font-extrabold text-slate-950">
          {car.name}（{car.modelCodes}）グレード・年式別 純正タイヤ＆ホイールサイズ早見表
        </h2>
        <p className="jp-lead mt-1.5 text-xs text-slate-600 sm:text-sm">
          同じ{car.name}でも年式・グレード・駆動方式によって純正サイズやホイール固定方式（ナット／ボルト・PCD）が異なります。交換やスタッドレス購入前に実車のドア内側ラベルと合わせてご確認ください。
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
                <th className="px-3 py-2.5 font-bold">年式・グレード目安</th>
                <th className="px-3 py-2.5 font-bold">純正タイヤサイズ</th>
                <th className="px-3 py-2.5 font-bold">ホイール目安</th>
                <th className="px-3 py-2.5 font-bold">交換・流用のポイント</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {car.gradeSizes.map((row) => (
                <tr key={`${row.grade}-${row.tireSize}`}>
                  <td className="px-3 py-2.5 font-bold text-slate-950">{row.grade}</td>
                  <td className="num whitespace-nowrap px-3 py-2.5 font-extrabold text-emerald-700">
                    {row.tireSize}
                  </td>
                  <td className="num whitespace-nowrap px-3 py-2.5 text-xs text-slate-700">
                    {row.wheelSpec}
                  </td>
                  <td className="px-3 py-2.5 text-xs text-slate-600">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Model-specific Pro Tips & Resale Guide */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProAdviceBox
            roleLabel={`${car.name}・タイヤ現場メモ`}
            title={`${car.name}でサイズ変更・タイヤ交換するときの重要ポイント`}
            points={car.proPoints}
          />
        </div>
        <div className="km-cockpit flex flex-col justify-between p-6 text-white lg:col-span-5">
          <div>
            <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/20 px-3 py-0.5 text-[11px] font-extrabold text-emerald-300">
              中古車・買取の現場視点
            </span>
            <h2 className="jp-phrase mt-3 text-base font-extrabold">
              {car.name}の買い替え・リセール判断
            </h2>
            <p className="jp-lead mt-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
              {car.resaleNote}
            </p>
          </div>
          <Link
            href={car.recommendedToolHref}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 px-4 py-2.5 text-xs font-extrabold text-slate-950 transition-all hover:brightness-105 sm:text-sm"
          >
            {car.recommendedToolLabel} →
          </Link>
        </div>
      </div>

      {/* Model-specific FAQ */}
      <section className="km-bento mt-10 p-6 sm:p-8">
        <h2 className="text-lg font-extrabold text-slate-950">
          {car.name}のタイヤ・買い替え よくある質問
        </h2>
        <dl className="mt-5 divide-y divide-slate-100">
          {car.faqs.map((faq) => (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
              <dt className="text-sm font-extrabold text-slate-950">Q. {faq.question}</dt>
              <dd className="jp-lead mt-1.5 text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Internal links to other popular car models */}
      <section className="mt-10">
        <h2 className="text-base font-extrabold text-slate-950">他の人気車種別ガイド</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {otherCars.map((c) => (
            <Link
              key={c.slug}
              href={`/cars/${c.slug}`}
              className="km-bento km-bento-hover group p-4"
            >
              <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                {c.category}
              </span>
              <h3 className="mt-2 text-sm font-extrabold text-slate-950 group-hover:text-emerald-700">
                {c.name}
              </h3>
              <p className="num mt-1 text-xs font-semibold text-slate-600">
                {c.oemSizeLabel.split(" ")[0]}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
