export interface ToolMeta {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  highlights: string[];
}

export const SITE_CONFIG = {
  name: "クルマネ",
  englishName: "KurumaMoney",
  tagline: "車のお金・買い替え・タイヤ費用の損得シミュレーター",
  description:
    "中古車・買取・タイヤの現場目線で作った、車のお金シミュレーター集。乗り続けvs乗り換え、タイヤサイズ互換・交換費用比較、残クレvs銀行ローン、ガソリンvsハイブリッドvsEVを無料で瞬時に計算。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kuruma-money-zzd3.vercel.app",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
    "3tJO4zC-G5cjTkPzENRVDL3jixeGEk0HdtYp0Outt6g",
  operatorName: "クルマネ編集部（自動車・タイヤ実務経験者運営）",
  contactUrl: "https://github.com/daikiwarainokami1-jpg/kuruma-money/issues",
} as const;

export const TOOLS: ToolMeta[] = [
  {
    slug: "replace-vs-keep",
    href: "/tools/replace-vs-keep",
    title: "乗り続け vs 乗り換え 損益分岐点シミュレーター",
    shortTitle: "乗り続け vs 乗り換え",
    category: "買い替え・買取",
    summary:
      "車検代・13年超の自動車税重課・修理費・燃費・下取り額から、あと何年乗ると乗り換えた方が得かをグラフ比較。",
    highlights: ["13年超の重課税を自動計算", "1〜10年の累積コストを可視化", "車検前売却の判断目安"],
  },
  {
    slug: "tire-checker",
    href: "/tools/tire-checker",
    title: "タイヤサイズ・外径互換チェッカー ＆ 交換費用比較",
    shortTitle: "タイヤ互換＆費用比較",
    category: "パーツ・タイヤ",
    summary:
      "インチアップ・スタッドレス変更時の外径差・メーター誤差・車検目安を一発判定。店頭交換とネット購入＋持ち込み工賃の差額も同時計算。",
    highlights: ["車検保安基準の誤差を自動判定", "40km/h・100km/hの実速度表示", "店頭 vs ネット通販の節約額"],
  },
  {
    slug: "loan-compare",
    href: "/tools/loan-compare",
    title: "残クレ vs 銀行ローン vs ディーラーローン 総支払額比較",
    shortTitle: "残クレ vs 銀行ローン",
    category: "ローン・資金計画",
    summary:
      "見落としがちな「据置残価にもかかる利息」まで正確に計算し、月々支払額と総利息の差を3パターンで比較。",
    highlights: ["残価利息を含む正確な残クレ計算", "総利息の差額を一目で比較", "売却・精算リスクの現場メモ"],
  },
  {
    slug: "fuel-compare",
    href: "/tools/fuel-compare",
    title: "ガソリン vs ハイブリッド vs EV 元が取れる年数比較",
    shortTitle: "ガソリン vs HV vs EV",
    category: "燃費・維持費",
    summary:
      "年間走行距離とガソリン・電気単価から、ハイブリッド車やEVの車両価格差を何年で回収できるかシミュレーション。",
    highlights: ["車両差額の回収年数を自動算出", "年間燃料代・電気代の差額表示", "低走行ユーザー向けの選び方"],
  },
];
