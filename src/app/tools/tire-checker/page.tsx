import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { TireCheckerSimulator } from "@/components/simulators/TireCheckerSimulator";

export const metadata: Metadata = {
  title: "タイヤサイズ・外径互換チェッカー ＆ 交換費用比較",
  description:
    "純正タイヤと変更候補サイズの外径差・車高変化・スピードメーター誤差・車検適合目安を一発判定。人気車種別の互換サイズ早見表と、店頭vsネット通販の節約額も計算。",
  alternates: { canonical: "/tools/tire-checker" },
};

const POPULAR_CARS = [
  { car: "N-BOX / タント / スペーシア", oem: "155/65R14", alt: "165/55R15（+1インチ）", note: "軽の定番互換・外径差わずか" },
  { car: "ヤリス / アクア / フィット", oem: "185/60R15", alt: "195/50R16 / 175/65R15", note: "スタッドレスは14〜15インチが安価" },
  { car: "プリウス（30/50系）", oem: "195/65R15", alt: "215/45R17（+2インチ）", note: "純正17インチグレードと外径ほぼ同等" },
  { car: "ノア / ヴォクシー / ステップワゴン", oem: "205/60R16", alt: "205/55R17 / 215/45R18", note: "ミニバン用XL/高LIタイヤ推奨" },
  { car: "ヴェゼル / ヤリスクロス", oem: "215/55R17", alt: "215/60R16（-1インチ）", note: "冬用は16インチへ下げると大幅節約" },
  { car: "ハリアー / RAV4 / CX-5", oem: "225/60R18", alt: "225/65R17（-1インチ）", note: "SUVスタッドレスの王道ダウンサイズ" },
  { car: "アルファード / ヴェルファイア（30系）", oem: "225/60R17", alt: "235/50R18 / 245/40R19", note: "車重が重いためロードインデックス厳守" },
];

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
  const seoSection = (
    <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-lg font-extrabold text-slate-900">
        主要人気車種別：純正タイヤサイズ ＆ 定番インチアップ・ダウン早見表
      </h2>
      <p className="jp-lead mt-2 text-sm text-slate-600">
        代表的な車種でよく選ばれる互換サイズ例です。年式・グレード・4WD・ブレーキサイズによって純正が異なるため、必ず実車の運転席ドア内側のラベルを確認のうえ、上のチェッカーで外径差を確認してください。
      </p>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
              <th className="px-3 py-2.5 font-bold">代表的な車種</th>
              <th className="px-3 py-2.5 font-bold">純正サイズ例</th>
              <th className="px-3 py-2.5 font-bold">定番互換サイズ例</th>
              <th className="px-3 py-2.5 font-bold">現場のポイント</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {POPULAR_CARS.map((row) => (
              <tr key={row.car}>
                <td className="px-3 py-2.5 font-bold text-slate-900">{row.car}</td>
                <td className="num whitespace-nowrap px-3 py-2.5 font-semibold text-slate-800">
                  {row.oem}
                </td>
                <td className="num whitespace-nowrap px-3 py-2.5 font-semibold text-[#0e7c5a]">
                  {row.alt}
                </td>
                <td className="px-3 py-2.5 text-xs text-slate-600">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <h3 className="text-sm font-extrabold text-slate-900">
          タイヤサイズ表記（例：205/55R16 91V）の読み方
        </h3>
        <p className="jp-lead mt-1.5 text-xs leading-relaxed text-slate-700">
          <strong>205</strong>＝タイヤ幅(mm) ／ <strong>55</strong>＝扁平率(%) ／{" "}
          <strong>R16</strong>＝ラジアル構造・ホイール径16インチ ／ <strong>91</strong>
          ＝ロードインデックス（1本あたりの最大負荷能力：91なら615kg） ／ <strong>V</strong>
          ＝速度記号。サイズ変更時は外径だけでなく「91」などの耐荷重指数が純正を下回らないことが重要です。
        </p>
      </div>
    </section>
  );

  return (
    <ToolPageShell
      currentSlug="tire-checker"
      category="パーツ・タイヤ"
      title="タイヤサイズ・外径互換チェッカー ＆ 交換費用比較"
      lead="インチアップやスタッドレスのインチダウン時に、外径差・メーター誤差・車検適合目安を瞬時に判定。さらに量販店交換とネット通販＋持ち込み交換の総額差も比較できます。"
      faqs={FAQS}
      seoSection={seoSection}
    >
      <TireCheckerSimulator />
    </ToolPageShell>
  );
}
