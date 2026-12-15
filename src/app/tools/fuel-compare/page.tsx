import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { FuelCompareSimulator } from "@/components/simulators/FuelCompareSimulator";

export const metadata: Metadata = {
  title: "ガソリン vs ハイブリッド vs EV 元が取れる年数比較",
  description:
    "年間走行距離・ガソリン価格・電気代から、ハイブリッド車（HV）やEVの車両価格差を何年で回収できるかグラフでシミュレーション。",
};

const FAQS = [
  {
    question: "ハイブリッド車の元が取れる年間走行距離の目安は？",
    answer:
      "ガソリン車との価格差が40〜50万円の場合、年間1万km走行すると約7〜9年で燃料代の元が取れる計算になります。年間5,000km以下だと燃料代だけでは回収に15年以上かかるため、リセールバリューや静粛性も含めて判断するのがおすすめです。",
  },
  {
    question: "EVの電気代は自宅充電と外充電でどれくらい違いますか？",
    answer:
      "自宅の普通充電（1kWhあたり25〜35円前後）ならガソリン車の約3分の1〜半分程度で走れますが、高速道路などの急速充電（ビジター利用）が中心になるとガソリン車と同等以上の単価になる場合があります。",
  },
  {
    question: "税金やメンテナンス費の差はありますか？",
    answer:
      "EVはエンジンオイル交換が不要でエコカー減税の恩恵も大きい一方、車重が重くタイヤ摩耗が早めになる傾向があります。本ツールではまず大きな比率を占める「車両価格＋燃料/電気代」で比較しています。",
  },
];

export default function FuelComparePage() {
  return (
    <ToolPageShell
      currentSlug="fuel-compare"
      category="燃費・維持費"
      title="ガソリン vs ハイブリッド vs EV 元が取れる年数比較"
      lead="年間走行距離とガソリン・電気代単価から、ハイブリッド車（HV）やEVの車両価格差を何年で回収できるかをグラフで可視化します。"
      faqs={FAQS}
    >
      <FuelCompareSimulator />
    </ToolPageShell>
  );
}
