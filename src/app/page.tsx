import Link from "next/link";
import { SITE_CONFIG, TOOLS } from "@/config/site";
import { GUIDES } from "@/config/guides";
import { CAR_MODELS } from "@/config/cars";
import { OfferCard } from "@/components/OfferCard";
import { CarGearShelf } from "@/components/CarGearShelf";

export default function HomePage() {
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
  };

  return (
    <div className="pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
      />

      {/* Next-Gen Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10">
        <div className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white/90 p-6 shadow-sm sm:p-11">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0b1324] px-3.5 py-1.5 text-xs font-bold text-white">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                中古車・買取 × パーツ・タイヤの現場目線で設計
              </div>
              <h1 className="mt-5 text-2xl font-extrabold leading-[1.2] tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
                <span className="inline-block">車の買い替え・</span>
                <span className="inline-block">ローン・</span>
                <span className="inline-block">タイヤ費用、</span>
                <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 bg-clip-text text-transparent">
                  損しない判断を30秒で試算。
                </span>
              </h1>
              <p className="jp-lead mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                登録不要・完全無料。13年超の自動車税重課、残クレの据置残価利息、タイヤ外径の車検適合誤差、ハイブリッドの回収年数まで、車のお金で迷うポイントを実務基準でリアルタイムに可視化できます。
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/tools/replace-vs-keep"
                  className="inline-flex items-center justify-center rounded-2xl bg-[#0b1324] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-slate-900/15 transition-all hover:bg-[#172a46]"
                >
                  乗り続け vs 乗り換えを計算 →
                </Link>
                <Link
                  href="/tools/tire-checker"
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-extrabold text-slate-800 transition-all hover:border-emerald-400 hover:bg-emerald-50/40"
                >
                  タイヤ外径・交換費用をチェック
                </Link>
              </div>
            </div>

            {/* Live Snapshot Cockpit Preview Card */}
            <div className="lg:col-span-5">
              <div className="km-cockpit p-5 text-white sm:p-6">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="font-bold tracking-wider uppercase">LIVE CHECK SNAPSHOT</span>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-300">
                    車検適合 OK
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-300">ヤリスクロス インチダウン例</p>
                    <p className="num mt-0.5 text-base font-extrabold sm:text-lg">
                      215/50R18 → 205/65R16
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-slate-300">4本交換の節約目安</p>
                    <p className="num text-xl font-extrabold text-emerald-300">-¥38,400</p>
                  </div>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-300">
                  <span>外径誤差 +0.1%（保安基準内）</span>
                  <span className="font-bold text-emerald-300">ネット直送＋提携取付</span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4 text-xs">
                  <div className="rounded-xl bg-white/[0.06] p-3">
                    <p className="text-[11px] text-slate-300">搭載ツール</p>
                    <p className="num mt-0.5 text-base font-extrabold text-white">全4種 無料</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.06] p-3">
                    <p className="text-[11px] text-slate-300">車種別・解説</p>
                    <p className="num mt-0.5 text-base font-extrabold text-emerald-300">
                      {CAR_MODELS.length}車種 / {GUIDES.length}記事
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Main Simulators (Asymmetric Bento Grid) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              SIMULATORS
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
              無料シミュレーター一覧（全4ツール）
            </h2>
            <p className="jp-lead mt-1 text-sm text-slate-600">
              スライダーを動かすだけで瞬時にグラフと差額が更新されます。
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-12">
          {TOOLS.map((tool, index) => {
            const isWide = index === 0 || index === 3;
            const badgeStyles = [
              "bg-[#0b1324] text-white",
              "bg-emerald-100 text-emerald-800",
              "bg-sky-100 text-sky-800",
              "bg-amber-100 text-amber-800",
            ][index % 4];

            return (
              <Link
                key={tool.slug}
                href={tool.href}
                className={`km-bento km-bento-hover group flex flex-col justify-between p-6 ${
                  isWide ? "md:col-span-7" : "md:col-span-5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${badgeStyles}`}>
                      {tool.category}
                    </span>
                    <span className="num text-xs font-bold text-slate-400">TOOL 0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-950 group-hover:text-emerald-700 sm:text-xl">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.summary}</p>
                  <ul className="mt-4 space-y-1.5">
                    {tool.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-extrabold text-emerald-700">
                  <span>このツールで計算する</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Prominent Car Saving PR Highlight Section */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              RECOMMENDED / PR
            </p>
            <h2 className="mt-1 text-lg font-extrabold text-slate-950 sm:text-xl">
              今すぐ車の維持費・タイヤ代を下げられる定番サービス
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">※アフィリエイト広告</span>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <OfferCard offerKey="tireOnline" />
          <OfferCard offerKey="carInsurance" />
        </div>
        <CarGearShelf />
      </section>

      {/* Why KurumaMoney (Industry trust section) */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <div className="km-bento p-6 sm:p-9">
          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            FIELD CHECKLIST
          </p>
          <h2 className="mt-1 text-lg font-extrabold text-slate-950 sm:text-xl">
            車のお金で「数十万円の損」を防ぐ3つの現場チェック
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50/90 p-5 ring-1 ring-slate-200/70">
              <p className="num text-xs font-extrabold text-emerald-700">CHECK 01</p>
              <h3 className="mt-1.5 text-sm font-extrabold text-slate-950">
                車検を通す前に「買取相場」だけ知る
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                車検代に15万円かけても査定額はほぼ上がりません。5万km・10万km・10年落ちの手前で相場を把握しておくと、乗り換え判断の失敗が減ります。
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/90 p-5 ring-1 ring-slate-200/70">
              <p className="num text-xs font-extrabold text-emerald-700">CHECK 02</p>
              <h3 className="mt-1.5 text-sm font-extrabold text-slate-950">
                タイヤは「適合確認＋ネット購入」で賢く節約
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                サイズ変更やスタッドレスのインチダウン時は、外径差（車検目安）と耐荷重指数を確認した上でネット通販＋提携工場取付を使うと、4本で数万円差が出ます。
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/90 p-5 ring-1 ring-slate-200/70">
              <p className="num text-xs font-extrabold text-emerald-700">CHECK 03</p>
              <h3 className="mt-1.5 text-sm font-extrabold text-slate-950">
                ローンは「月々」ではなく「総利息」で比べる
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                残クレは月々の支払額が小さく見えますが、最終回の据置残価にも金利がかかり続けます。契約前に銀行マイカーローンと総支払額を並べて比較することが大切です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Car Models Section */}
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              CAR MODELS
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-950 sm:text-2xl">
              人気車種別のタイヤ互換・買い替えガイド
            </h2>
            <p className="jp-lead mt-1 text-sm text-slate-600">
              純正・定番互換サイズが最初から入力された車種別チェッカーです。
            </p>
          </div>
          <Link
            href="/cars"
            className="shrink-0 text-xs font-extrabold text-emerald-700 hover:underline sm:text-sm"
          >
            一覧を見る →
          </Link>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAR_MODELS.map((car) => (
            <Link
              key={car.slug}
              href={`/cars/${car.slug}`}
              className="km-bento km-bento-hover group p-5"
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-bold text-slate-700">
                  {car.category}
                </span>
                <span className="num font-semibold text-slate-500">{car.modelCodes}</span>
              </div>
              <h3 className="mt-2.5 text-base font-extrabold text-slate-950 group-hover:text-emerald-700">
                {car.name}
              </h3>
              <p className="num mt-1 text-xs font-extrabold text-emerald-700">
                {car.oemSizeLabel.split(" ")[0]} → {car.altSizeLabel.split(" ")[0]}
              </p>
              <p className="mt-1.5 text-xs text-slate-600">{car.tireChangeScenario}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Guides Section */}
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              GUIDES
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-950 sm:text-2xl">
              中古車・タイヤの現場解説コラム
            </h2>
            <p className="jp-lead mt-1 text-sm text-slate-600">
              買い替え・タイヤ交換・ローン契約の前に知っておきたい実務の判断基準。
            </p>
          </div>
          <Link
            href="/guides"
            className="shrink-0 text-xs font-extrabold text-emerald-700 hover:underline sm:text-sm"
          >
            すべて見る（全{GUIDES.length}記事） →
          </Link>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {GUIDES.slice(0, 6).map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="km-bento km-bento-hover group flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-bold text-slate-700">
                    {guide.category}
                  </span>
                  <span className="num font-semibold text-slate-500">約{guide.readTimeMin}分</span>
                </div>
                <h3 className="jp-phrase mt-3 text-sm font-extrabold leading-snug text-slate-950 group-hover:text-emerald-700">
                  {guide.shortTitle}
                </h3>
                <p className="jp-lead mt-2 text-xs leading-relaxed text-slate-600">
                  {guide.description}
                </p>
              </div>
              <span className="mt-4 text-xs font-extrabold text-emerald-700">記事を読む →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
