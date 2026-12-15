import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { LoanCompareSimulator } from "@/components/simulators/LoanCompareSimulator";

export const metadata: Metadata = {
  title: "残クレ vs 銀行ローン vs ディーラーローン 総支払額比較",
  description:
    "残価設定ローン（残クレ）の据置残価にかかる利息まで正確に計算し、銀行マイカーローン・ディーラー通常ローンと月々支払額・総利息を比較。金利別総利息早見表付き。",
  alternates: { canonical: "/tools/loan-compare" },
};

const RATE_TABLE = [
  { type: "銀行マイカーローン（低金利）", rate: "1.5%", monthly: "51,930円", interest: "115,786円" },
  { type: "銀行マイカーローン（標準）", rate: "2.0%", monthly: "52,583円", interest: "154,997円" },
  { type: "残クレ（残価40%・120万円据置）", rate: "3.9%", monthly: "36,970円", interest: "426,200円" },
  { type: "残クレ（残価40%・120万円据置）", rate: "4.9%", monthly: "38,787円", interest: "535,232円" },
  { type: "ディーラー通常ローン", rate: "5.9%", monthly: "57,860円", interest: "471,599円" },
  { type: "中古車信販ローン（高め）", rate: "7.9%", monthly: "60,685円", interest: "641,115円" },
];

const FAQS = [
  {
    question: "なぜ残クレは月々が安いのに、総利息が高くなるのですか？",
    answer:
      "残クレは最終回に据え置く「残価」部分の元本が減らないため、返済期間中ずっと残価に対しても利息が発生し続けます。結果として、同じ金利の通常ローンよりも支払う利息総額が大きくなります。",
  },
  {
    question: "残クレの最終回で車を返却すれば残価は払わなくてよいのでは？",
    answer:
      "返却すれば残価の支払いは不要になりますが、走行距離制限の超過・キズや凹み・修復歴があると追加の精算金が発生します。また返却時は手元に車が残らないため、次の車の資金がゼロから必要になります。",
  },
  {
    question: "銀行マイカーローンは審査が厳しいですか？",
    answer:
      "ディーラーローンより審査に数日〜1週間ほどかかりますが、現在はネット完結で仮審査できる銀行も多く、見積書が出る前の段階から金利条件を確認しておくことができます。",
  },
];

export default function LoanComparePage() {
  const seoSection = (
    <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-lg font-extrabold text-slate-900">
        借入300万円・5年（60回）払いの金利別 総利息早見表
      </h2>
      <p className="jp-lead mt-2 text-sm text-slate-600">
        同じ300万円の車でも、ローンの選び方だけで総利息が30万〜50万円以上変わります。特に残クレは「金利3.9%〜4.9%」と一見低めに見えても、残価分の利息が5年間ずっと乗る点に注意してください。
      </p>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
              <th className="px-3 py-2.5 font-bold">ローン種別</th>
              <th className="px-3 py-2.5 font-bold">年利目安</th>
              <th className="px-3 py-2.5 text-right font-bold">月々支払額</th>
              <th className="px-3 py-2.5 text-right font-bold">5年間の総利息</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {RATE_TABLE.map((row) => (
              <tr key={`${row.type}-${row.rate}`}>
                <td className="px-3 py-2.5 font-bold text-slate-900">{row.type}</td>
                <td className="num px-3 py-2.5 text-slate-700">{row.rate}</td>
                <td className="num px-3 py-2.5 text-right text-slate-800">{row.monthly}</td>
                <td className="num px-3 py-2.5 text-right font-extrabold text-slate-900">
                  {row.interest}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  return (
    <ToolPageShell
      currentSlug="loan-compare"
      category="ローン・資金計画"
      title="残クレ vs 銀行ローン vs ディーラーローン 総支払額比較"
      lead="見落としがちな「残クレの据置残価にもかかる利息」まで正確に反映し、3つの買い方で月々支払額と総利息がいくら変わるか比較できます。"
      faqs={FAQS}
      seoSection={seoSection}
    >
      <LoanCompareSimulator />
    </ToolPageShell>
  );
}
