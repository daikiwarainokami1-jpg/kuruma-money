import Link from "next/link";
import { SITE_CONFIG, TOOLS } from "@/config/site";
import { OfferCard } from "@/components/OfferCard";
import { CarGearShelf } from "@/components/CarGearShelf";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white/95">
      {/* Sitewide Automotive PR Strip (ensures relevant car offers appear on every page) */}
      <div className="border-b border-slate-200/80 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                CAR COST SAVING / PR
              </p>
              <h2 className="mt-0.5 text-base font-extrabold text-slate-950 sm:text-lg">
                車の維持費・タイヤ交換をさらに安くするおすすめサービス
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              ※アフィリエイト広告を含みます
            </span>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <OfferCard offerKey="tireOnline" />
            <OfferCard offerKey="carInsurance" />
          </div>
          <CarGearShelf compact />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b1324] to-[#0f3a5c] text-xs font-extrabold text-white">
                車¥
              </span>
              <span className="text-base font-extrabold text-slate-950">{SITE_CONFIG.name}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              中古車・買取・パーツ・タイヤの実務知見をもとに、車の買い替えや維持費の判断材料をわかりやすく計算できる無料ツール集です。
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              シミュレーター一覧
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={tool.href}
                    className="text-slate-700 transition-colors hover:text-emerald-700"
                  >
                    {tool.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              サイト情報
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/cars" className="text-slate-700 hover:text-emerald-700">
                  人気車種別タイヤ・買い替えガイド
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-slate-700 hover:text-emerald-700">
                  現場の解説コラム一覧
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-700 hover:text-emerald-700">
                  運営者情報・計算方針
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-700 hover:text-emerald-700">
                  お問い合わせ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-700 hover:text-emerald-700">
                  プライバシーポリシー・免責事項
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            ※各シミュレーション結果は入力条件に基づく概算目安です。実際の車検適合・税金・査定額・ローン条件は各専門店・金融機関へご確認ください。
          </p>
          <p className="shrink-0">© 2026 {SITE_CONFIG.name}</p>
        </div>
      </div>
    </footer>
  );
}
