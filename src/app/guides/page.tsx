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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-slate-500">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-slate-800 hover:underline">
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-slate-700">解説コラム</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-block rounded bg-slate-200/80 px-2.5 py-0.5 text-xs font-bold text-slate-700">
          現場の解説コラム
        </span>
        <h1 className="jp-phrase mt-2.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          車のお金・買い替え・タイヤで損しないための実務ガイド
        </h1>
        <p className="jp-lead mt-2 text-sm leading-relaxed text-slate-600">
          シミュレーターの数字をより正確に活かすために、中古車・買取・パーツ・タイヤの現場でよく相談される判断ポイントをまとめました。
        </p>
      </header>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-[#0f2942] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
                  {guide.category}
                </span>
                <span className="num text-slate-400">約{guide.readTimeMin}分</span>
              </div>
              <h2 className="jp-phrase mt-3 text-base font-extrabold leading-snug text-slate-900 group-hover:text-[#0f2942]">
                {guide.title}
              </h2>
              <p className="jp-lead mt-2.5 text-xs leading-relaxed text-slate-600">
                {guide.description}
              </p>
            </div>
            <p className="mt-5 pt-4 border-t border-slate-100 text-xs font-bold text-[#0e7c5a]">
              記事を読む →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
