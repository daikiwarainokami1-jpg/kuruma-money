import type { Metadata } from "next";
import Link from "next/link";
import { CAR_MODELS } from "@/config/cars";

export const metadata: Metadata = {
  title: "車種別 タイヤサイズ互換・インチダウン＆維持費ガイド一覧",
  description:
    "N-BOX・プリウス・ハリアー・ノア/ヴォクシー・アルファード・ヤリスクロスなど人気車種別の純正タイヤサイズ・車検適合互換サイズ・交換費用の節約額を即計算。",
  alternates: { canonical: "/cars" },
};

export default function CarsIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-slate-600">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="font-semibold hover:text-slate-950 hover:underline">
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-bold text-slate-900">車種別ガイド</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 text-xs font-extrabold text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          人気車種別シミュレーター
        </span>
        <h1 className="jp-phrase mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          車種別 タイヤ互換・インチダウン＆買い替えガイド
        </h1>
        <p className="jp-lead mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          車種を選ぶと、その車の純正サイズ・定番互換サイズ・タイヤ相場が最初から入力されたチェッカーと、中古車・タイヤ現場ならではの注意点をすぐ確認できます。
        </p>
      </header>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CAR_MODELS.map((car) => (
          <Link
            key={car.slug}
            href={`/cars/${car.slug}`}
            className="km-bento km-bento-hover group flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-bold text-slate-700">
                  {car.category}
                </span>
                <span className="num font-semibold text-slate-500">{car.modelCodes}</span>
              </div>
              <h2 className="mt-3 text-lg font-extrabold text-slate-950 group-hover:text-emerald-700">
                {car.name}
              </h2>
              <dl className="mt-3 space-y-1.5 rounded-xl bg-slate-50 p-3.5 text-xs ring-1 ring-slate-200/60">
                <div className="flex justify-between gap-2">
                  <dt className="font-semibold text-slate-600">純正例</dt>
                  <dd className="num font-extrabold text-slate-900">
                    {car.oemSizeLabel.split(" ")[0]}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="font-semibold text-slate-600">定番互換</dt>
                  <dd className="num font-extrabold text-emerald-700">
                    {car.altSizeLabel.split(" ")[0]}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="font-semibold text-slate-600">最低LI目安</dt>
                  <dd className="num font-bold text-slate-800">{car.minLoadIndex}</dd>
                </div>
              </dl>
              <p className="jp-lead mt-3 text-xs leading-relaxed text-slate-600">
                {car.tireChangeScenario}
              </p>
            </div>
            <p className="mt-4 border-t border-slate-100 pt-3.5 text-xs font-extrabold text-emerald-700">
              {car.name}専用チェッカーを開く →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
