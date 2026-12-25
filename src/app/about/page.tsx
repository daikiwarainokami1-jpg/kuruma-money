import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "運営者情報・編集・計算方針",
  description:
    "クルマネ（KurumaMoney）の運営者プロフィール、中古車・タイヤ実務に基づく編集方針、および各シミュレーターの計算根拠について。",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="パンくずリスト" className="mb-4 text-xs text-slate-500">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-slate-800 hover:underline">
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-semibold text-slate-700">運営者情報・計算方針</li>
        </ol>
      </nav>

      <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
        運営者情報・編集・計算方針
      </h1>
      <p className="jp-lead mt-3 text-sm leading-relaxed text-slate-600">
        {SITE_CONFIG.name}（{SITE_CONFIG.englishName}
        ）は、中古車・買取・パーツ・タイヤの実務現場に携わる運営者が、「車の買い替え・ローン・タイヤ交換で数十万円の損をしないための判断材料」をわかりやすく提供する無料シミュレーター＆解説メディアです。
      </p>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-slate-900">サイト・運営者概要</h2>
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
            <dt className="font-bold text-slate-500">実務バックグラウンド</dt>
            <dd className="jp-lead sm:col-span-2 text-slate-800">
              中古車販売・買取査定、タイヤ・ホイールサイズ適合および交換実務の経験をもとに、一般ユーザーが迷いやすい「車検前の売り時」「残クレの実質利息」「タイヤ互換と節約方法」を中立な数字で可視化しています。
            </dd>
          </div>
          <div className="grid gap-1 py-3 sm:grid-cols-3">
            <dt className="font-bold text-slate-500">お問い合わせ</dt>
            <dd className="sm:col-span-2 text-slate-800">
              <Link href="/contact" className="font-semibold text-[#0e7c5a] underline">
                お問い合わせページはこちら
              </Link>
            </dd>
          </div>
        </dl>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-slate-900">
          計算ロジックの根拠・参照基準
        </h2>
        <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
          <li className="jp-lead">
            <strong>乗り続け vs 乗り換え（税制基準）：</strong>
            総務省の自動車税（種別割）および国土交通省の自動車重量税に基づき、新車登録から13年超のガソリン車にかかる重課税（自動車税約15%増・重量税増額）と2年ごとの車検サイクルを現金支出ベースで反映しています。
          </li>
          <li className="jp-lead">
            <strong>タイヤ外径互換チェック（保安基準・タイヤ規格）：</strong>
            JATMA / ISO規格の理論外径式（タイヤ幅×扁平率×2＋リム径×25.4mm）から外径差とメーター実速度を算出し、国土交通省の道路運送車両の保安基準（平成19年以降製造車のスピードメーター誤差基準）をもとに安全目安を判定しています。
          </li>
          <li className="jp-lead">
            <strong>残クレ・マイカーローン比較（元利均等計算）：</strong>
            通常の元利均等返済式に加え、残価設定ローン（残クレ）で最終回まで据え置かれる残価部分に対しても毎月利息が発生する実務上の計算式を用いて、銀行ローン・ディーラーローンと公平に比較しています。
          </li>
        </ul>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-base font-extrabold text-slate-900">編集・広告掲載ポリシー</h2>
        <p className="jp-lead mt-2.5 text-sm leading-relaxed text-slate-700">
          当サイトは、特定の自動車販売店・買取業者・タイヤメーカー・金融機関に偏らない中立的な試算ツールを提供することを基本方針としています。一部ページでは運営維持のため広告・アフィリエイトプログラム（PR表記あり）を利用していますが、シミュレーターの計算ロジックや解説内容が広告主の意向で歪められることはありません。
        </p>
      </section>

      <div className="mt-8 flex flex-wrap gap-4 text-sm font-bold">
        <Link href="/" className="text-[#0e7c5a] hover:underline">
          ← トップページへ戻る
        </Link>
        <Link href="/privacy" className="text-slate-600 hover:underline">
          プライバシーポリシー・免責事項
        </Link>
      </div>
    </div>
  );
}
