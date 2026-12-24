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
      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-slate-800 hover:underline">
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/cars" className="hover:text-slate-800 hover:underline">
              車種別ガイド
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-slate-700">{car.name}</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded bg-slate-200/80 px-2.5 py-0.5 font-bold text-slate-700">
            {car.category}
          </span>
          <span className="num font-semibold text-slate-500">主な型式：{car.modelCodes}</span>
        </div>
        <h1 className="jp-phrase mt-2.5 text-xl font-extrabold leading-snug tracking-tight text-slate-900 sm:text-3xl">
          {car.headline}
        </h1>
        <p className="jp-lead mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          {car.lead}
        </p>
      </header>

      {/* Quick Model Spec Strip */}
      <section className="mb-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-bold text-slate-500">純正タイヤサイズ例</p>
          <p className="num mt-1 text-sm font-extrabold text-slate-900">{car.oemSizeLabel}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-bold text-slate-500">定番互換サイズ例</p>
          <p className="num mt-1 text-sm font-extrabold text-[#0e7c5a]">{car.altSizeLabel}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-bold text-slate-500">ロードインデックス目安</p>
          <p className="num mt-1 text-sm font-extrabold text-slate-900">{car.minLoadIndex}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-[11px] font-bold text-slate-500">自動車税の目安</p>
          <p className="num mt-1 text-sm font-extrabold text-slate-900">{car.annualTaxLabel}</p>
        </div>
      </section>

      {/* Pre-filled Tire Checker Simulator (embeddedMode avoids duplicate boilerplate) */}
      <TireCheckerSimulator initialInput={car.initialTireInput} embeddedMode />

      {/* Unique Grade-by-Grade OEM Tire & Wheel Table */}
      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-extrabold text-slate-900">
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
                  <td className="px-3 py-2.5 font-bold text-slate-900">{row.grade}</td>
                  <td className="num whitespace-nowrap px-3 py-2.5 font-extrabold text-[#0e7c5a]">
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
        <div className="flex flex-col justify-between rounded-xl bg-[#0f2942] p-6 text-white lg:col-span-5">
          <div>
            <span className="inline-block rounded bg-[#0e7c5a] px-2.5 py-0.5 text-[11px] font-bold text-white">
              中古車・買取の現場視点
            </span>
            <h2 className="jp-phrase mt-2.5 text-base font-extrabold">
              {car.name}の買い替え・リセール判断
            </h2>
            <p className="jp-lead mt-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
              {car.resaleNote}
            </p>
          </div>
          <Link
            href={car.recommendedToolHref}
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#0e7c5a] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0b6448] sm:text-sm"
          >
            {car.recommendedToolLabel} →
          </Link>
        </div>
      </div>

      {/* Model-specific FAQ */}
      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-lg font-extrabold text-slate-900">
          {car.name}のタイヤ・買い替え よくある質問
        </h2>
        <dl className="mt-5 divide-y divide-slate-100">
          {car.faqs.map((faq) => (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
              <dt className="text-sm font-extrabold text-slate-900">Q. {faq.question}</dt>
              <dd className="jp-lead mt-1.5 text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Internal links to other popular car models */}
      <section className="mt-10">
        <h2 className="text-base font-extrabold text-slate-900">他の人気車種別ガイド</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {otherCars.map((c) => (
            <Link
              key={c.slug}
              href={`/cars/${c.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#0f2942]"
            >
              <span className="text-[11px] font-bold text-[#0e7c5a]">{c.category}</span>
              <h3 className="mt-1 text-sm font-extrabold text-slate-900">{c.name}</h3>
              <p className="num mt-1 text-[11px] text-slate-500">
                {c.oemSizeLabel.split(" ")[0]}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
