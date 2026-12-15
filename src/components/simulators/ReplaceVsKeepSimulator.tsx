"use client";

import { useMemo, useState } from "react";
import {
  calculateReplaceVsKeep,
  formatManYen,
  formatYen,
  type ReplaceVsKeepInput,
} from "@/lib/calculators";
import { SliderField } from "@/components/SliderField";
import { LineComparisonChart } from "@/components/LineComparisonChart";
import { ProAdviceBox } from "@/components/ProAdviceBox";
import { OfferCard } from "@/components/OfferCard";

const TAX_OPTIONS = [
  { label: "軽自動車（10,800円）", value: 10800 },
  { label: "1.0L〜1.5L（30,500円 / 旧34,500円）", value: 34500 },
  { label: "1.5L〜2.0L（36,000円 / 旧39,500円）", value: 39500 },
  { label: "2.0L〜2.5L（43,500円 / 旧45,000円）", value: 45000 },
  { label: "2.5L〜3.0L（50,000円 / 旧51,000円）", value: 51000 },
];

const NEXT_TAX_OPTIONS = [
  { label: "軽自動車（10,800円）", value: 10800 },
  { label: "1.0L〜1.5L（30,500円）", value: 30500 },
  { label: "1.5L〜2.0L（36,000円）", value: 36000 },
  { label: "2.0L〜2.5L（43,500円）", value: 43500 },
];

const INITIAL: ReplaceVsKeepInput = {
  currentCarAge: 9,
  currentTaxYen: 39500,
  nextShakenMan: 14,
  annualRepairMan: 5,
  currentKmPerL: 12,
  annualDistanceKm: 9000,
  gasPriceYen: 175,
  nextCarPriceMan: 200,
  tradeInMan: 45,
  nextKmPerL: 22,
  nextTaxYen: 30500,
  nextShakenNewMan: 9,
  horizonYears: 8,
};

export function ReplaceVsKeepSimulator() {
  const [input, setInput] = useState<ReplaceVsKeepInput>(INITIAL);
  const update = <K extends keyof ReplaceVsKeepInput>(key: K, val: ReplaceVsKeepInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: val }));

  const result = useMemo(() => calculateReplaceVsKeep(input), [input]);

  const labels = result.points.map((p) => `${p.year}年目`);
  const keepManSeries = result.points.map((p) => Math.round(p.keepCumulativeYen / 10000));
  const replaceManSeries = result.points.map((p) => Math.round(p.replaceCumulativeYen / 10000));

  const replaceWins = result.finalDiffYen > 0;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Input column */}
      <div className="space-y-5 lg:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900">1. 今の車の条件</h2>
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
              id="currentCarAge"
              label="現在の車齢（初度登録からの年数）"
              value={input.currentCarAge}
              min={3}
              max={20}
              unit="年"
              hint="13年超で自動車税＋約15%、重量税も増額されます"
              onChange={(v) => update("currentCarAge", v)}
            />

            <div>
              <label htmlFor="currentTaxYen" className="block text-xs font-bold text-slate-700">
                現在の自動車税（ベース年額）
              </label>
              <select
                id="currentTaxYen"
                value={input.currentTaxYen}
                onChange={(e) => update("currentTaxYen", Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#0f2942] focus:outline-none"
              >
                {TAX_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <SliderField
              id="nextShakenMan"
              label="次回の車検費用目安"
              value={input.nextShakenMan}
              min={6}
              max={35}
              unit="万円"
              onChange={(v) => update("nextShakenMan", v)}
            />

            <SliderField
              id="annualRepairMan"
              label="年間の修理・消耗品費（タイヤ・バッテリー等）"
              value={input.annualRepairMan}
              min={0}
              max={20}
              unit="万円/年"
              onChange={(v) => update("annualRepairMan", v)}
            />

            <SliderField
              id="currentKmPerL"
              label="今の車の実燃費"
              value={input.currentKmPerL}
              min={6}
              max={30}
              step={0.5}
              unit="km/L"
              onChange={(v) => update("currentKmPerL", v)}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 text-sm font-extrabold text-slate-900">2. 乗り換え先・走行条件</h2>
          <div className="space-y-4">
            <SliderField
              id="nextCarPriceMan"
              label="乗り換え車の支払総額（中古・新車）"
              value={input.nextCarPriceMan}
              min={50}
              max={600}
              step={5}
              unit="万円"
              onChange={(v) => update("nextCarPriceMan", v)}
            />

            <SliderField
              id="tradeInMan"
              label="今の車の予想売却額（下取り・買取）"
              value={input.tradeInMan}
              min={0}
              max={300}
              step={5}
              unit="万円"
              hint="買取専門店ならディーラー下取りより高くなる傾向があります"
              onChange={(v) => update("tradeInMan", v)}
            />

            <SliderField
              id="nextKmPerL"
              label="次の車の実燃費"
              value={input.nextKmPerL}
              min={8}
              max={35}
              step={0.5}
              unit="km/L"
              onChange={(v) => update("nextKmPerL", v)}
            />

            <div>
              <label htmlFor="nextTaxYen" className="block text-xs font-bold text-slate-700">
                次の車の自動車税（年額）
              </label>
              <select
                id="nextTaxYen"
                value={input.nextTaxYen}
                onChange={(e) => update("nextTaxYen", Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#0f2942] focus:outline-none"
              >
                {NEXT_TAX_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <SliderField
              id="annualDistanceKm"
              label="年間走行距離"
              value={input.annualDistanceKm}
              min={2000}
              max={30000}
              step={1000}
              unit="km"
              onChange={(v) => update("annualDistanceKm", v)}
            />

            <SliderField
              id="gasPriceYen"
              label="ガソリン単価"
              value={input.gasPriceYen}
              min={140}
              max={220}
              unit="円/L"
              onChange={(v) => update("gasPriceYen", v)}
            />

            <SliderField
              id="horizonYears"
              label="比較する年数"
              value={input.horizonYears}
              min={3}
              max={10}
              unit="年間"
              onChange={(v) => update("horizonYears", v)}
            />
          </div>
        </div>
      </div>

      {/* Results column */}
      <div className="space-y-5 lg:col-span-7">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {input.horizonYears}年間の総支出シミュレーション結果
            </span>
            {result.hasHeavyTaxPenalty && (
              <span className="rounded bg-[#fffbeb] px-2.5 py-1 text-xs font-bold text-[#b45309]">
                13年超の重課税（＋15%）を反映済み
              </span>
            )}
          </div>

          <div className="mt-3 rounded-xl bg-[#0f2942] p-5 text-white">
            <p className="text-xs font-semibold text-slate-300">
              {input.horizonYears}年間の現金支出ベースでの判定
            </p>
            <p className="jp-phrase mt-1.5 text-xl font-extrabold leading-snug sm:text-2xl">
              {replaceWins ? (
                <>
                  <span className="inline-block">乗り換えた方が</span>{" "}
                  <span className="num inline-block whitespace-nowrap text-[#6ee7b7]">
                    {formatManYen(result.finalDiffYen)}
                  </span>{" "}
                  <span className="inline-block">おトク</span>
                </>
              ) : (
                <>
                  <span className="inline-block">今の車を乗り続けた方が</span>{" "}
                  <span className="num inline-block whitespace-nowrap text-[#fcd34d]">
                    {formatManYen(Math.abs(result.finalDiffYen))}
                  </span>{" "}
                  <span className="inline-block">支出が少ない</span>
                </>
              )}
            </p>
            <p className="jp-lead mt-2 text-xs text-slate-300">
              {result.breakEvenYear
                ? `損益分岐点は ${result.breakEvenYear}年目。それ以降はずっと乗り換え後の方が累積コストが安くなります。`
                : `この条件では${input.horizonYears}年以内には車両購入差額を回収しきれませんが、売却後の残価（リセール）を含めると差は縮まります。`}
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-[11px] font-bold text-slate-500">乗り換え初期差額</p>
              <p className="num mt-1 whitespace-nowrap text-lg font-extrabold text-slate-900">
                {formatManYen(result.initialReplaceCostYen)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">車両総額 − 今の車売却額</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-[11px] font-bold text-slate-500">年間の維持費節約額</p>
              <p className="num mt-1 whitespace-nowrap text-lg font-extrabold text-[#0e7c5a]">
                {result.annualRunningSavingYen >= 0 ? "+" : ""}
                {formatYen(result.annualRunningSavingYen)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">燃料・税金・車検・修理の差</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-[11px] font-bold text-slate-500">{input.horizonYears}年後の累計</p>
              <p className="num mt-1 whitespace-nowrap text-sm font-extrabold text-slate-900">
                継続 {formatManYen(result.finalKeepYen)}
              </p>
              <p className="num whitespace-nowrap text-sm font-extrabold text-[#0e7c5a]">
                乗換 {formatManYen(result.finalReplaceYen)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="mb-2 text-xs font-bold text-slate-600">
              1年目〜{input.horizonYears}年目の累積コスト推移
            </h3>
            <LineComparisonChart
              labels={labels}
              series={[
                { label: "今の車を乗り続ける", color: "#0f2942", values: keepManSeries },
                { label: "乗り換える（初期差額込）", color: "#0e7c5a", values: replaceManSeries },
              ]}
            />
          </div>
        </div>

        <ProAdviceBox
          roleLabel="中古車・買取の現場視点"
          title="シミュレーション数値だけでは見えない「売り時の3大ライン」"
          points={[
            "車検を通してから売っても、車検代（10〜15万円）は買取査定にほとんど上乗せされません。迷ったら「車検満了の1〜2ヶ月前」に一度査定額だけ取るのが鉄則です。",
            "中古車市場では「5万km・10万km」と「10年落ち」の大台を超えると買取相場が一段階下がりやすくなります。大台直前は売却メリットが大きくなります。",
            "ディーラー下取りと買取専門店（複数社比較）では、人気車種や低年式車ほど10万〜30万円の差がつくことがあります。上の『今の車の予想売却額』を＋20万円動かしてみると損益分岐点が大きく変わります。",
          ]}
        />

        <OfferCard offerKey="carAppraisal" />
      </div>
    </div>
  );
}
