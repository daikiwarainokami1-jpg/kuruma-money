import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { FuelCompareSimulator } from "@/components/simulators/FuelCompareSimulator";

export const metadata: Metadata = {
  title: "ガソリン vs ハイブリッド vs EV 元が取れる年数比較",
  description:
    "年間走行距離・ガソリン価格・電気代から、ハイブリッド車（HV）やEVの車両価格差を何年で回収できるかグラフでシミュレーション。走行距離別のおすすめ早見表付き。",
  alternates: { canonical: "/tools/fuel-compare" },
};

const DISTANCE_GUIDE = [
  {
    dist: "年間 3,000〜5,000km",
    rec: "ガソリン車（または中古HV）",
    reason: "燃料代差が年間2〜3万円程度のため、新車HVの価格差50万円を回収するのに15年以上かかります。",
  },
  {
    dist: "年間 8,000〜12,000km",
    rec: "ハイブリッド車（HV）",
    reason: "7〜10年ほどで価格差を回収でき、売却時のリセールバリューも高いため最もバランスが良いゾーンです。",
  },
  {
    dist: "年間 15,000km以上",
    rec: "ハイブリッド車 または 自宅充電EV",
    reason: "走行距離が多いほど燃料・電気代の節約額が跳ね上がり、5〜6年以内で価格差を回収しやすくなります。",
  },
];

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
  const seoSection = (
    <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-lg font-extrabold text-slate-900">
        年間走行距離別：ガソリン・ハイブリッド・EVの選び方早見表
      </h2>
      <p className="jp-lead mt-2 text-sm text-slate-600">
        「ハイブリッドの方が燃費がいいから得」とは限りません。年間の走行距離と車両価格差の組み合わせで、トータルコストの有利・不利が大きく変わります。
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {DISTANCE_GUIDE.map((item) => (
          <div key={item.dist} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="num text-xs font-extrabold text-[#0e7c5a]">{item.dist}</p>
            <h3 className="mt-1 text-sm font-extrabold text-slate-900">{item.rec}</h3>
            <p className="jp-lead mt-2 text-xs leading-relaxed text-slate-600">{item.reason}</p>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <ToolPageShell
      currentSlug="fuel-compare"
      category="燃費・維持費"
      title="ガソリン vs ハイブリッド vs EV 元が取れる年数比較"
      lead="年間走行距離とガソリン・電気代単価から、ハイブリッド車（HV）やEVの車両価格差を何年で回収できるかをグラフで可視化します。"
      faqs={FAQS}
      seoSection={seoSection}
    >
      <FuelCompareSimulator />
    </ToolPageShell>
  );
}
