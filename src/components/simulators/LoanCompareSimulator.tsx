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
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Inputs */}
      <div className="space-y-5 lg:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900">1. 車両金額・返済期間</h2>
            <button
              type="button"
              onClick={() => setInput(INITIAL)}
              className="text-xs font-semibold text-slate-500 underline hover:text-slate-800"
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
              <span className="block text-xs font-bold text-slate-700">返済年数</span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {[3, 5, 7].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => update("years", yr)}
                    className={`rounded-lg border py-2 text-sm font-bold transition-colors ${
                      input.years === yr
                        ? "border-[#0f2942] bg-[#0f2942] text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {yr}年（{yr * 12}回）
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 text-sm font-extrabold text-slate-900">2. 各ローンの金利・残価率</h2>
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

      {/* Results */}
      <div className="space-y-5 lg:col-span-7">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="rounded-xl bg-[#0f2942] p-5 text-white">
            <p className="text-xs font-semibold text-slate-300">
              借入元本 {formatManYen(result.principalYen)}（{result.months}回払い）の利息差
            </p>
            <p className="jp-phrase mt-1.5 text-lg font-extrabold leading-snug sm:text-2xl">
              <span className="inline-block">銀行ローンは残クレより総利息が </span>
              <span className="num inline-block whitespace-nowrap text-[#6ee7b7]">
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
          </div>

          {/* Comparison table */}
          <div className="mt-5 overflow-x-auto">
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
                  <tr key={plan.name} className={idx === 0 ? "bg-[#ecfdf5]/60" : ""}>
                    <td className="py-3 pr-2">
                      <span className="block font-extrabold text-slate-900">{plan.name}</span>
                      <span className="num text-xs text-slate-500">年利 {plan.rate}%</span>
                    </td>
                    <td className="num py-3 text-right font-extrabold text-slate-900">
                      {formatYen(plan.monthlyYen)}
                    </td>
                    <td className="num py-3 text-right text-slate-700">
                      {plan.residualYen > 0 ? formatManYen(plan.residualYen, 0) : "—"}
                    </td>
                    <td
                      className={`num py-3 text-right font-extrabold ${
                        idx === 0 ? "text-[#0e7c5a]" : "text-[#b45309]"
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

          {/* Visual interest bars */}
          <div className="mt-6 space-y-3">
            <h3 className="text-xs font-bold text-slate-600">総利息の視覚比較</h3>
            {plans.map((plan, idx) => {
              const pct = Math.max(4, Math.round((plan.totalInterestYen / maxInterest) * 100));
              return (
                <div key={plan.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700">{plan.name}</span>
                    <span className="num text-slate-900">{formatYen(plan.totalInterestYen)}</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: idx === 0 ? "#0e7c5a" : idx === 1 ? "#b45309" : "#0f2942",
                      }}
                    />
                  </div>
                </div>
              );
            })}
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

        <OfferCard offerKey="mycarLoan" />
      </div>
    </div>
  );
}
