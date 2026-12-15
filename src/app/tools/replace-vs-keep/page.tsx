import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { ReplaceVsKeepSimulator } from "@/components/simulators/ReplaceVsKeepSimulator";

export const metadata: Metadata = {
  title: "乗り続け vs 乗り換え 損益分岐点シミュレーター",
  description:
    "今の車を車検を通して乗り続けるべきか、買い替えるべきかを1〜10年の累積コストで自動比較。13年超の自動車税重課・燃費差・修理費・下取り額を反映。",
};

const FAQS = [
  {
    question: "13年を超えた車の税金はどれくらい高くなりますか？",
    answer:
      "ガソリン車（普通車）は新車登録から13年を超えると自動車税が約15%重課されます。さらに自動車重量税も13年超・18年超の2段階で増額されるため、本ツールでは13年超の年について税額増を自動反映しています。",
  },
  {
    question: "乗り換えの方がトータル高くなる結果が出ましたが、乗り続けた方がいいですか？",
    answer:
      "現金支出ベースでは「すでに支払い終えている今の車」の方が安くなりやすいのが一般的です。ただし高額故障リスク（エアコン・ミッション・ハイブリッドバッテリー等）や安全装備の進化、将来の売却価値も含めて総合的に判断してください。",
  },
  {
    question: "車検の直前に買い替えるのが一番お得ですか？",
    answer:
      "車検費用（10〜15万円）をかけても買取査定にはほとんど反映されないため、買い替え予定があるなら車検満了の1〜2ヶ月前に売却・乗り換えするのが最も無駄が少ないタイミングです。",
  },
];

export default function ReplaceVsKeepPage() {
  return (
    <ToolPageShell
      currentSlug="replace-vs-keep"
      category="買い替え・買取"
      title="乗り続け vs 乗り換え 損益分岐点シミュレーター"
      lead="車検代・13年超の重課税・修理費・燃費差・下取り査定額を入力すると、1〜10年間の累積コストと損益分岐点をグラフで比較できます。"
      faqs={FAQS}
    >
      <ReplaceVsKeepSimulator />
    </ToolPageShell>
  );
}
