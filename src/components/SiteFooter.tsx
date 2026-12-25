import Link from "next/link";
import { SITE_CONFIG, TOOLS } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f2942] text-xs font-extrabold text-white">
                車¥
              </span>
              <span className="text-base font-extrabold text-slate-900">{SITE_CONFIG.name}</span>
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
                    className="text-slate-700 transition-colors hover:text-[#0e7c5a]"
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
                <Link href="/cars" className="text-slate-700 hover:text-[#0e7c5a]">
                  人気車種別タイヤ・買い替えガイド
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-slate-700 hover:text-[#0e7c5a]">
                  現場の解説コラム一覧
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-700 hover:text-[#0e7c5a]">
                  運営者情報・計算方針
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-700 hover:text-[#0e7c5a]">
                  お問い合わせ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-700 hover:text-[#0e7c5a]">
                  プライバシーポリシー・免責事項
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 text-xs text-slate-500 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            ※各シミュレーション結果は入力条件に基づく概算目安です。実際の車検適合・税金・査定額・ローン条件は各専門店・金融機関へご確認ください。
          </p>
          <p className="shrink-0">© 2026 {SITE_CONFIG.name}</p>
        </div>
      </div>
    </footer>
  );
}
