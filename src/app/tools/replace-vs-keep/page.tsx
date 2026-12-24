import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { ReplaceVsKeepSimulator } from "@/components/simulators/ReplaceVsKeepSimulator";

export const metadata: Metadata = {
  title: "乗り続け vs 乗り換え 損益分岐点シミュレーター",
  description:
    "今の車を車検を通して乗り続けるべきか、買い替えるべきかを1〜10年の累積コストで自動比較。13年超の自動車税重課・燃費差・修理費・下取り額を反映。",
  alternates: { canonical: "/tools/replace-vs-keep" },
};

const TAX_TABLE = [
  { cls: "軽自動車", normal: "10,800円", over13: "12,900円（約+20%）", weightDiff: "+1,600円〜" },
  { cls: "1.0L超〜1.5L以下", normal: "34,500円", over13: "39,600円（+15%）", weightDiff: "+9,600円〜" },
  { cls: "1.5L超〜2.0L以下", normal: "39,500円", over13: "45,400円（+15%）", weightDiff: "+12,800円〜" },
  { cls: "2.0L超〜2.5L以下", normal: "45,000円", over13: "51,700円（+15%）", weightDiff: "+12,800円〜" },
  { cls: "2.5L超〜3.0L以下", normal: "51,000円", over13: "58,600円（+15%）", weightDiff: "+16,000円〜" },
];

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
  const seoSection = (
    <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-lg font-extrabold text-slate-900">
        13年超でどれくらい上がる？自動車税・重量税の重課早見表
      </h2>
      <p className="jp-lead mt-2 text-sm text-slate-600">
        新車登録（初度登録）から13年を経過したガソリン車は、毎年の自動車税と車検時の重量税が引き上げられます。車検のタイミングと合わせて「乗り続けか売却か」を判断する目安にしてください。
      </p>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
              <th className="px-3 py-2.5 font-bold">排気量区分</th>
              <th className="px-3 py-2.5 font-bold">通常税額（2019年9月以前登録）</th>
              <th className="px-3 py-2.5 font-bold">13年超の自動車税</th>
              <th className="px-3 py-2.5 font-bold">重量税増額目安（2年分）</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {TAX_TABLE.map((row) => (
              <tr key={row.cls}>
                <td className="px-3 py-2.5 font-bold text-slate-900">{row.cls}</td>
                <td className="num px-3 py-2.5 text-slate-700">{row.normal}</td>
                <td className="num px-3 py-2.5 font-bold text-[#b45309]">{row.over13}</td>
                <td className="num px-3 py-2.5 text-slate-700">{row.weightDiff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-sm font-extrabold text-slate-900">乗り換えを検討すべきサイン</h3>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
            <li>・次回車検の見積もりが15万〜20万円を超えている</li>
            <li>・走行距離が5万kmまたは10万kmの大台目前で、まだ買取値がつく</li>
            <li>・タイヤ4本交換＋バッテリー交換＋ブレーキ整備が重なっている</li>
          </ul>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-sm font-extrabold text-slate-900">乗り続けた方が得になりやすいケース</h3>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
            <li>・年間走行距離が5,000km以下で燃費差の影響が小さい</li>
            <li>・すでに査定額が数万円レベルで、機関系（エンジン・AT）が好調</li>
            <li>・2〜3年以内に車を手放す・生活環境が変わる予定がある</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 border-t border-slate-100 pt-6">
        <h3 className="text-base font-extrabold text-slate-900">
          具体的な計算実例：11年落ちミニバン vs 中古ハイブリッド乗り換え
        </h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 p-4 text-xs leading-relaxed text-slate-700">
            <p className="font-extrabold text-slate-900">
              ケースA：年間12,000km走行・車検見積18万円・買取査定45万円
            </p>
            <p className="jp-lead mt-1.5">
              燃費10km/Lのミニバンから燃費22km/L・総額180万円の中古HVへ乗り換えると、初期差額は135万円。毎年のガソリン代・重課税・車検修理費で年間約20万円以上浮くため、<strong>6〜7年目で損益分岐点を超えて乗り換え側が逆転</strong>します。
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4 text-xs leading-relaxed text-slate-700">
            <p className="font-extrabold text-slate-900">
              ケースB：年間4,000km走行・車検見積11万円・買取査定10万円
            </p>
            <p className="jp-lead mt-1.5">
              近所の買い物中心で距離が少ない場合はガソリン代の差が年間3万円以下にとどまるため、車両価格差を回収するのに15年以上かかります。<strong>大きな故障がない限り、今の車を乗り続ける方が総支出は大幅にお得</strong>です。
            </p>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <ToolPageShell
      currentSlug="replace-vs-keep"
      category="買い替え・買取"
      title="乗り続け vs 乗り換え 損益分岐点シミュレーター"
      lead="車検代・13年超の重課税・修理費・燃費差・下取り査定額を入力すると、1〜10年間の累積コストと損益分岐点をグラフで比較できます。"
      faqs={FAQS}
      seoSection={seoSection}
    >
      <ReplaceVsKeepSimulator />
    </ToolPageShell>
  );
}
