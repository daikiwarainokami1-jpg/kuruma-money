import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { LoanCompareSimulator } from "@/components/simulators/LoanCompareSimulator";

export const metadata: Metadata = {
  title: "残クレ vs 銀行ローン vs ディーラーローン 総支払額比較",
  description:
    "残価設定ローン（残クレ）の据置残価にかかる利息まで正確に計算し、銀行マイカーローン・ディーラー通常ローンと月々支払額・総利息を比較。",
};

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
  return (
    <ToolPageShell
      currentSlug="loan-compare"
      category="ローン・資金計画"
      title="残クレ vs 銀行ローン vs ディーラーローン 総支払額比較"
      lead="見落としがちな「残クレの据置残価にもかかる利息」まで正確に反映し、3つの買い方で月々支払額と総利息がいくら変わるか比較できます。"
      faqs={FAQS}
    >
      <LoanCompareSimulator />
    </ToolPageShell>
  );
}
