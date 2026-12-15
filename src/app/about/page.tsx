import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "運営者情報・計算方針",
  description:
    "クルマネ（KurumaMoney）の運営者情報、シミュレーターの計算前提、および自動車・タイヤ実務に基づく編集方針について。",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">運営者情報・計算方針</h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        {SITE_CONFIG.name}（{SITE_CONFIG.englishName}
        ）は、中古車・買取・パーツ・タイヤの実務経験を活かし、「車のお金で損をしないための判断材料」をわかりやすく提供する無料シミュレーターサイトです。
      </p>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-slate-900">サイト概要</h2>
        <dl className="mt-4 divide-y divide-slate-100 text-sm">
          <div className="grid gap-1 py-3 sm:grid-cols-3">
            <dt className="font-bold text-slate-500">サイト名</dt>
            <dd className="sm:col-span-2 font-semibold text-slate-900">
              {SITE_CONFIG.name}（{SITE_CONFIG.englishName}）
            </dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-3">
            <dt className="font-bold text-slate-500">運営</dt>
            <dd className="sm:col-span-2 text-slate-800">{SITE_CONFIG.operatorName}</dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-3">
            <dt className="font-bold text-slate-500">専門領域</dt>
            <dd className="sm:col-span-2 text-slate-800">
              中古車売買・買取査定の相場観、タイヤサイズ互換・交換コスト、自動車ローン・維持費試算
            </dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-3">
            <dt className="font-bold text-slate-500">お問い合わせ・不具合報告</dt>
            <dd className="sm:col-span-2 text-slate-800">
              <a
                href={SITE_CONFIG.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0e7c5a] underline"
              >
                お問い合わせ窓口（GitHub Issues）
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-slate-900">計算ロジックの方針</h2>
        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>乗り続け vs 乗り換え：</strong>
            ガソリン車の13年超自動車税重課（約15%増）および重量税増額、車検サイクルを考慮し、現金支出ベースで比較しています。
          </li>
          <li>
            <strong>タイヤ外径互換チェック：</strong>
            ISO/JATMA規格に基づく理論外径（タイヤ幅×扁平率×2＋リム径×25.4mm）から変化率とスピードメーター実速度誤差を算出し、平成19年以降の保安基準目安で判定しています。
          </li>
          <li>
            <strong>残クレ・ローン比較：</strong>
            残価設定ローンは分割元本だけでなく据置残価に対しても毎月利息が発生する実務上の計算式を用いて、銀行ローン・ディーラーローンと公平に比較しています。
          </li>
        </ul>
      </section>

      <div className="mt-8">
        <Link href="/" className="text-sm font-bold text-[#0e7c5a] hover:underline">
          ← トップページへ戻る
        </Link>
      </div>
    </div>
  );
}
