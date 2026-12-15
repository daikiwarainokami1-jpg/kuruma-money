import Link from "next/link";
import { SITE_CONFIG, TOOLS } from "@/config/site";

export default function HomePage() {
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
      />

      {/* Editorial Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold tracking-wider text-[#0e7c5a] uppercase">
              中古車・買取 × パーツ・タイヤの現場目線で設計
            </p>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.22]">
              <span className="inline-block">車の買い替え・</span>
              <span className="inline-block">ローン・</span>
              <span className="inline-block">タイヤ費用、</span>
              <br className="hidden sm:inline" />
              <span className="inline-block">損しない判断を</span>
              <span className="inline-block">30秒で試算。</span>
            </h1>
            <p className="jp-lead mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              登録不要・完全無料。13年超の自動車税重課、残クレの据置残価利息、タイヤ外径の車検適合誤差、ハイブリッドの回収年数まで、車のお金で迷うポイントを実務基準でわかりやすく計算できます。
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/tools/replace-vs-keep"
                className="inline-flex items-center justify-center rounded-lg bg-[#0f2942] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#173a5e]"
              >
                乗り続け vs 乗り換えを計算 →
              </Link>
              <Link
                href="/tools/tire-checker"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                タイヤ外径・交換費用をチェック
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Main Simulators */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              無料シミュレーター一覧（全4ツール）
            </h2>
            <p className="jp-lead mt-1 text-sm text-slate-600">
              スライダーを動かすだけで瞬時にグラフと差額が更新されます。
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {TOOLS.map((tool, index) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-[#0f2942] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                    {tool.category}
                  </span>
                  <span className="num text-xs font-bold text-slate-400">0{index + 1}</span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-[#0f2942]">
                  {tool.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.summary}</p>
                <ul className="mt-4 space-y-1.5">
                  {tool.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0e7c5a]" />
                      {hl}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 text-sm font-bold text-[#0e7c5a] group-hover:translate-x-0.5 transition-transform">
                このツールで計算する →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why KurumaMoney (Industry trust section) */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9">
          <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
            車のお金で「数十万円の損」を防ぐ3つの現場チェック
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <p className="num text-xs font-extrabold text-[#0e7c5a]">CHECK 01</p>
              <h3 className="mt-1 text-sm font-extrabold text-slate-900">
                車検を通す前に「買取相場」だけ知る
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                車検代に15万円かけても査定額はほぼ上がりません。5万km・10万km・10年落ちの手前で相場を把握しておくと、乗り換え判断の失敗が減ります。
              </p>
            </div>
            <div>
              <p className="num text-xs font-extrabold text-[#0e7c5a]">CHECK 02</p>
              <h3 className="mt-1 text-sm font-extrabold text-slate-900">
                タイヤは「適合確認＋ネット購入」で賢く節約
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                サイズ変更やスタッドレスのインチダウン時は、外径差（車検目安）と耐荷重指数を確認した上でネット通販＋提携工場取付を使うと、4本で数万円差が出ます。
              </p>
            </div>
            <div>
              <p className="num text-xs font-extrabold text-[#0e7c5a]">CHECK 03</p>
              <h3 className="mt-1 text-sm font-extrabold text-slate-900">
                ローンは「月々」ではなく「総利息」で比べる
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                残クレは月々の支払額が小さく見えますが、最終回の据置残価にも金利がかかり続けます。契約前に銀行マイカーローンと総支払額を並べて比較することが大切です。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
