"use client";

import { useMemo, useState } from "react";
import {
  calculateLoanComparison,
  formatManYen,
  formatYen,
  type LoanInput,
} from "@/lib/calculators";
import { SliderField } from "@/components/SliderField";
import { ProAdviceBox } from "@/components/ProAdviceBox";
import { OfferCard } from "@/components/OfferCard";

const INITIAL: LoanInput = {
  carPriceMan: 300,
  downPaymentMan: 30,
  years: 5,
  bankRate: 2.0,
  dealerRate: 5.9,
  zankureRate: 4.9,
  residualPercent: 40,
};

export function LoanCompareSimulator() {
  const [input, setInput] = useState<LoanInput>(INITIAL);
  const update = <K extends keyof LoanInput>(key: K, val: LoanInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: val }));

  const result = useMemo(() => calculateLoanComparison(input), [input]);
  const plans = [result.bank, result.zankure, result.dealer];
  const maxInterest = Math.max(1, ...plans.map((p) => p.totalInterestYen));

  return (
    <div className="pb-20 lg:pb-0">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-5 lg:col-span-5">
          <div className="km-bento p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0b1324] text-xs font-extrabold text-white">
                  01
                </span>
                <h2 className="text-sm font-extrabold text-slate-950">車両金額・返済期間</h2>
              </div>
              <button
                type="button"
                onClick={() => setInput(INITIAL)}
                className="text-xs font-bold text-slate-500 underline hover:text-slate-900 cursor-pointer"
              >
                初期値に戻す
              </button>
            </div>

            <div className="space-y-4">
              <SliderField
                id="carPriceMan"
                label="車両支払総額（諸費用込）"
                value={input.carPriceMan}
                min={80}
                max={800}
                step={10}
                unit="万円"
                onChange={(v) => update("carPriceMan", v)}
              />
              <SliderField
                id="downPaymentMan"
                label="頭金・下取り充当額"
                value={input.downPaymentMan}
                min={0}
                max={Math.min(500, input.carPriceMan)}
                step={5}
                unit="万円"
                onChange={(v) => update("downPaymentMan", v)}
              />

              <div>
                <span className="block text-xs font-bold text-slate-800">返済年数</span>
                <div className="mt-2 grid grid-cols-3 gap-2 rounded-2xl bg-slate-100 p-1">
                  {[3, 5, 7].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => update("years", yr)}
                      className={`rounded-xl py-2.5 text-xs font-extrabold transition-all cursor-pointer sm:text-sm ${
                        input.years === yr
                          ? "bg-[#0b1324] text-white shadow-sm"
                          : "text-slate-600 hover:bg-white hover:text-slate-950"
                      }`}
                    >
                      {yr}年（{yr * 12}回）
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="km-bento p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-3.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-sky-600 text-xs font-extrabold text-white">
                02
              </span>
              <h2 className="text-sm font-extrabold text-slate-950">各ローンの金利・残価率</h2>
            </div>

            <div className="space-y-4">
              <SliderField
                id="bankRate"
                label="銀行マイカーローン金利（年利）"
                value={input.bankRate}
                min={0.8}
                max={6.0}
                step={0.1}
                unit="%"
                hint="地銀・ネット銀行の相場：1.5% 〜 3.0%"
                onChange={(v) => update("bankRate", v)}
              />
              <SliderField
                id="zankureRate"
                label="残価設定ローン（残クレ）金利"
                value={input.zankureRate}
                min={1.9}
                max={9.9}
                step={0.1}
                unit="%"
                hint="ディーラー残クレの相場：3.9% 〜 5.9%"
                onChange={(v) => update("zankureRate", v)}
              />
              <SliderField
                id="residualPercent"
                label="残クレの据置残価率（車両価格比）"
                value={input.residualPercent}
                min={20}
                max={60}
                step={5}
                unit="%"
                hint="5年残クレの一般的目安：30% 〜 45%"
                onChange={(v) => update("residualPercent", v)}
              />
              <SliderField
                id="dealerRate"
                label="ディーラー通常ローン金利"
                value={input.dealerRate}
                min={2.0}
                max={12.0}
                step={0.1}
                unit="%"
                hint="信販系・中古車店の相場：4.9% 〜 8.9%"
                onChange={(v) => update("dealerRate", v)}
              />
            </div>
          </div>
        </div>

        {/* Sticky Results */}
        <div id="sim-result" className="space-y-5 lg:sticky lg:top-24 lg:col-span-7">
          <div className="km-cockpit p-5 text-white sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                借入元本 {formatManYen(result.principalYen)}（{result.months}回払い）
              </span>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/20 px-3 py-0.5 text-xs font-extrabold text-emerald-300">
                銀行ローン最安
              </span>
            </div>

            <p className="jp-phrase mt-3 text-xl font-extrabold leading-snug sm:text-3xl">
              <span className="inline-block">銀行ローンは残クレより総利息が </span>
              <span className="num inline-block whitespace-nowrap text-emerald-300">
                {formatYen(Math.max(0, result.zankureExtraInterestVsBankYen))}
              </span>{" "}
              <span className="inline-block">安い</span>
            </p>
            <p className="mt-2 text-xs text-slate-300">
              ディーラー通常ローンと比べると{" "}
              <strong className="num text-white">
                {formatYen(Math.max(0, result.dealerExtraInterestVsBankYen))}
              </strong>{" "}
              の利息差になります。
            </p>

            {/* Visual interest bars inside dark cockpit */}
            <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-black/25 p-4">
              <h3 className="text-xs font-bold text-slate-300">総利息の視覚比較</h3>
              {plans.map((plan, idx) => {
                const pct = Math.max(4, Math.round((plan.totalInterestYen / maxInterest) * 100));
                const barClass =
                  idx === 0
                    ? "bg-gradient-to-r from-emerald-400 to-teal-300"
                    : idx === 1
                      ? "bg-gradient-to-r from-amber-400 to-orange-400"
                      : "bg-gradient-to-r from-sky-400 to-indigo-400";
                return (
                  <div key={plan.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-200">
                        {plan.name}（年利 {plan.rate}%）
                      </span>
                      <span className="num text-white">{formatYen(plan.totalInterestYen)}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barClass}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <OfferCard offerKey="carInsuranceSquare" />

          {/* Comparison table in crisp Bento Card */}
          <div className="km-bento p-5 sm:p-6">
            <h3 className="mb-3 text-sm font-extrabold text-slate-950">3プランの支払内訳比較</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2.5 font-bold">ローン種別</th>
                    <th className="py-2.5 text-right font-bold">月々支払額</th>
                    <th className="py-2.5 text-right font-bold">最終回残価</th>
                    <th className="py-2.5 text-right font-bold">総利息</th>
                    <th className="py-2.5 text-right font-bold">総支払額</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {plans.map((plan, idx) => (
                    <tr key={plan.name} className={idx === 0 ? "bg-emerald-50/70" : ""}>
                      <td className="py-3 pr-2">
                        <span className="block font-extrabold text-slate-950">{plan.name}</span>
                        <span className="num text-xs text-slate-500">年利 {plan.rate}%</span>
                      </td>
                      <td className="num py-3 text-right font-extrabold text-slate-950">
                        {formatYen(plan.monthlyYen)}
                      </td>
                      <td className="num py-3 text-right text-slate-700">
                        {plan.residualYen > 0 ? formatManYen(plan.residualYen, 0) : "—"}
                      </td>
                      <td
                        className={`num py-3 text-right font-extrabold ${
                          idx === 0 ? "text-emerald-700" : "text-amber-700"
                        }`}
                      >
                        {formatYen(plan.totalInterestYen)}
                      </td>
                      <td className="num py-3 text-right font-bold text-slate-800">
                        {formatManYen(plan.totalPaidYen)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <ProAdviceBox
            roleLabel="中古車・買取の現場視点"
            title="残クレは「据置残価にも毎月利息がかかる」＆「売却自由度」に注意"
            points={[
              "残クレは月々の支払いが安く見えますが、最終回まで残る「据置残価」に対してもずっと金利がかかり続けるため、通常ローンより総利息が膨らみやすい構造です。",
              "残クレやディーラーローンは車検証の所有者が販売店・信販会社になるため、途中で買取専門店へ高く売りたいときに所有権解除の手続きが必要になります。",
              "銀行マイカーローンは自分の名義で購入でき、リセールが高い車種なら3〜5年後に買取専門店で残債以上の価格で売ることも狙えます。",
            ]}
          />
        </div>
      </div>

      {/* Mobile Sticky Glass Verdict Bar */}
      <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
        <div className="km-cockpit flex items-center justify-between gap-3 px-4 py-3 text-white">
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-emerald-300">銀行 vs 残クレの利息差</p>
            <p className="num truncate text-base font-extrabold">
              {formatYen(Math.max(0, result.zankureExtraInterestVsBankYen))}
              <span className="ml-1 text-xs font-bold text-slate-300">節約</span>
            </p>
          </div>
          <a
            href="#sim-result"
            className="shrink-0 rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-extrabold text-slate-950"
          >
            比較表を見る
          </a>
        </div>
      </div>
    </div>
  );
}
