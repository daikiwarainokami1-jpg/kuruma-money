import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/config/guides";

export const metadata: Metadata = {
  title: "車のお金・タイヤ現場解説コラム一覧",
  description:
    "中古車・買取・タイヤの実務目線で解説する、車検前売却の基準・タイヤ交換の節約術・残クレと銀行ローンの比較ガイド一覧。",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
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
          <li className="font-bold text-slate-900">解説コラム</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 text-xs font-extrabold text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          現場の解説コラム
        </span>
        <h1 className="jp-phrase mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          車のお金・買い替え・タイヤで損しないための実務ガイド
        </h1>
        <p className="jp-lead mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          シミュレーターの数字をより正確に活かすために、中古車・買取・パーツ・タイヤの現場でよく相談される判断ポイントをまとめました。
        </p>
      </header>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="km-bento km-bento-hover group flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-bold text-slate-700">
                  {guide.category}
                </span>
                <span className="num font-semibold text-slate-500">約{guide.readTimeMin}分</span>
              </div>
              <h2 className="jp-phrase mt-3 text-base font-extrabold leading-snug text-slate-950 group-hover:text-emerald-700">
                {guide.title}
              </h2>
              <p className="jp-lead mt-2.5 text-xs leading-relaxed text-slate-600">
                {guide.description}
              </p>
            </div>
            <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-extrabold text-emerald-700">
              記事を読む →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
