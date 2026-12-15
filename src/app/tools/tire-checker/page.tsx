import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { TireCheckerSimulator } from "@/components/simulators/TireCheckerSimulator";

export const metadata: Metadata = {
  title: "タイヤサイズ・外径互換チェッカー ＆ 交換費用比較",
  description:
    "純正タイヤと変更候補サイズの外径差・車高変化・スピードメーター誤差・車検適合目安を一発判定。店頭交換とネット通販＋持ち込み交換の節約額も同時計算。",
};

const FAQS = [
  {
    question: "タイヤ外径が変わると車検に通らなくなりますか？",
    answer:
      "平成19年以降製造車のスピードメーター保安基準（実速度40km/h時にメーター表示30.9〜42.55km/h）に照らすと、実務上の安全な外径変化の目安は -3.0% 〜 +2.0% です。特に外径が大きくなると実速度がメーターより速くなり車検NGになりやすいため注意が必要です。",
  },
  {
    question: "外径が適合目安内なら、どのタイヤでも装着できますか？",
    answer:
      "外径だけでなく「ロードインデックス（耐荷重指数）が純正以上であること」「ホイール幅・インセットによるフェンダーはみ出しやブレーキキャリパー干渉がないこと」も車検適合に必須です。",
  },
  {
    question: "ネット通販でタイヤを買うと本当に安くなりますか？",
    answer:
      "店頭定価に比べて同銘柄でも1本あたり数千円〜1万円ほど安いことが多く、4本合計では持ち込み工賃を含めても2万〜4万円前後安くなるケースが一般的です。",
  },
];

export default function TireCheckerPage() {
  return (
    <ToolPageShell
      currentSlug="tire-checker"
      category="パーツ・タイヤ"
      title="タイヤサイズ・外径互換チェッカー ＆ 交換費用比較"
      lead="インチアップやスタッドレスのインチダウン時に、外径差・メーター誤差・車検適合目安を瞬時に判定。さらに量販店交換とネット通販＋持ち込み交換の総額差も比較できます。"
      faqs={FAQS}
    >
      <TireCheckerSimulator />
    </ToolPageShell>
  );
}
