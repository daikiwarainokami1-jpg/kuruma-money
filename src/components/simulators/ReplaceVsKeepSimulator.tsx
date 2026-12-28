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

const QUICK_PRESETS: { key: string; label: string; values: ReplaceVsKeepInput }[] = [
  {
    key: "standard",
    label: "普通車 9年落ち → 中古HV",
    values: INITIAL,
  },
  {
    key: "kei",
    label: "軽自動車 10年落ち → 新型軽",
    values: {
      ...INITIAL,
      currentCarAge: 10,
      currentTaxYen: 10800,
      nextShakenMan: 10,
      annualRepairMan: 4,
      currentKmPerL: 16,
      nextCarPriceMan: 165,
      tradeInMan: 35,
      nextKmPerL: 21,
      nextTaxYen: 10800,
      nextShakenNewMan: 7,
    },
  },
  {
    key: "suv",
    label: "SUV 7年落ち → 最新HV SUV",
    values: {
      ...INITIAL,
      currentCarAge: 7,
      currentTaxYen: 45000,
      nextShakenMan: 18,
      annualRepairMan: 6,
      currentKmPerL: 11,
      annualDistanceKm: 12000,
      nextCarPriceMan: 350,
      tradeInMan: 160,
      nextKmPerL: 21,
      nextTaxYen: 36000,
      nextShakenNewMan: 10,
    },
  },
];

export function ReplaceVsKeepSimulator() {
  const [input, setInput] = useState<ReplaceVsKeepInput>(INITIAL);
  const [activePreset, setActivePreset] = useState<string>("standard");
  const update = <K extends keyof ReplaceVsKeepInput>(key: K, val: ReplaceVsKeepInput[K]) => {
    setActivePreset("");
    setInput((prev) => ({ ...prev, [key]: val }));
  };

  const result = useMemo(() => calculateReplaceVsKeep(input), [input]);

  const labels = result.points.map((p) => `${p.year}年目`);
  const keepManSeries = result.points.map((p) => Math.round(p.keepCumulativeYen / 10000));
  const replaceManSeries = result.points.map((p) => Math.round(p.replaceCumulativeYen / 10000));

  const replaceWins = result.finalDiffYen > 0;

  return (
    <div className="space-y-5 pb-20 lg:pb-0">
      {/* Quick Presets Bar */}
      <div className="km-bento flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-slate-600">車種プリセット:</span>
          {QUICK_PRESETS.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => {
                setActivePreset(p.key);
                setInput(p.values);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                activePreset === p.key
                  ? "bg-[#0b1324] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-500 hover:bg-emerald-50/50 hover:text-emerald-800"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setActivePreset("standard");
            setInput(INITIAL);
          }}
          className="text-xs font-bold text-slate-500 underline hover:text-slate-900 cursor-pointer"
        >
          初期値に戻す
        </button>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Input column */}
        <div className="space-y-5 lg:col-span-5">
          <div className="km-bento p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-3.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0b1324] text-xs font-extrabold text-white">
                01
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-slate-950">今の車の条件</h2>
                <p className="text-[11px] text-slate-500">車齢・税金・車検と修理費の目安</p>
              </div>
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
                <label htmlFor="currentTaxYen" className="block text-xs font-bold text-slate-800">
                  現在の自動車税（ベース年額）
                </label>
                <select
                  id="currentTaxYen"
                  value={input.currentTaxYen}
                  onChange={(e) => update("currentTaxYen", Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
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
                label="年間の修理・消耗品費"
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

          <div className="km-bento p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-3.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-sky-600 text-xs font-extrabold text-white">
                02
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-slate-950">乗り換え先・走行条件</h2>
                <p className="text-[11px] text-slate-500">購入予算・売却査定・燃費と保有年数</p>
              </div>
            </div>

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
                <label htmlFor="nextTaxYen" className="block text-xs font-bold text-slate-800">
                  次の車の自動車税（年額）
                </label>
                <select
                  id="nextTaxYen"
                  value={input.nextTaxYen}
                  onChange={(e) => update("nextTaxYen", Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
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

        {/* Sticky Results Cockpit Column */}
        <div id="sim-result" className="space-y-5 lg:sticky lg:top-24 lg:col-span-7">
          <div className="km-cockpit p-5 text-white sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                {input.horizonYears}年間トータル支出判定
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {result.hasHeavyTaxPenalty && (
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-200">
                    13年超重課（+15%）反映済
                  </span>
                )}
                <span
                  className={`rounded-full border px-3 py-0.5 text-xs font-extrabold ${
                    replaceWins
                      ? "border-emerald-400/30 bg-emerald-400/20 text-emerald-300"
                      : "border-amber-400/30 bg-amber-400/20 text-amber-300"
                  }`}
                >
                  {replaceWins ? "乗り換え有利" : "乗り続け有利"}
                </span>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-300">
                {input.horizonYears}年間の現金支出ベースでの結論
              </p>
              <p className="jp-phrase mt-1.5 text-2xl font-extrabold leading-snug sm:text-3xl">
                {replaceWins ? (
                  <>
                    <span className="inline-block">乗り換えた方が</span>{" "}
                    <span className="num inline-block whitespace-nowrap text-emerald-300">
                      {formatManYen(result.finalDiffYen)}
                    </span>{" "}
                    <span className="inline-block">おトク</span>
                  </>
                ) : (
                  <>
                    <span className="inline-block">今の車を乗り続けた方が</span>{" "}
                    <span className="num inline-block whitespace-nowrap text-amber-300">
                      {formatManYen(Math.abs(result.finalDiffYen))}
                    </span>{" "}
                    <span className="inline-block">支出が少ない</span>
                  </>
                )}
              </p>
              <p className="jp-lead mt-2 text-xs leading-relaxed text-slate-300">
                {result.breakEvenYear
                  ? `損益分岐点は ${result.breakEvenYear}年目。それ以降はずっと乗り換え後の方が累積コストが安くなります。`
                  : `この条件では${input.horizonYears}年以内には車両購入差額を回収しきれませんが、売却後の残価（リセール）を含めると差は縮まります。`}
              </p>
            </div>

            {/* 3 Glass KPI Tiles */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
                <p className="text-[11px] font-bold text-slate-300">乗り換え初期差額</p>
                <p className="num mt-1 whitespace-nowrap text-lg font-extrabold text-white">
                  {formatManYen(result.initialReplaceCostYen)}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">車両総額 − 今の車売却額</p>
              </div>
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.10] p-3.5">
                <p className="text-[11px] font-bold text-emerald-200">年間の維持費節約額</p>
                <p className="num mt-1 whitespace-nowrap text-lg font-extrabold text-emerald-300">
                  {result.annualRunningSavingYen >= 0 ? "+" : ""}
                  {formatYen(result.annualRunningSavingYen)}
                </p>
                <p className="mt-0.5 text-[11px] text-emerald-200/80">燃料・税金・車検・修理の差</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
                <p className="text-[11px] font-bold text-slate-300">
                  {input.horizonYears}年後の累計
                </p>
                <p className="num mt-1 whitespace-nowrap text-sm font-extrabold text-amber-200">
                  継続 {formatManYen(result.finalKeepYen)}
                </p>
                <p className="num whitespace-nowrap text-sm font-extrabold text-emerald-300">
                  乗換 {formatManYen(result.finalReplaceYen)}
                </p>
              </div>
            </div>

            {/* Glowing Dark Area Chart */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4">
              <h3 className="mb-2 text-xs font-bold text-slate-300">
                1年目〜{input.horizonYears}年目の累積コスト推移
              </h3>
              <LineComparisonChart
                variant="dark"
                labels={labels}
                series={[
                  { label: "今の車を乗り続ける", color: "#fbbf24", values: keepManSeries },
                  { label: "乗り換える（初期差額込）", color: "#34d399", values: replaceManSeries },
                ]}
              />
            </div>
          </div>

          <OfferCard offerKey="carInsuranceSquare" />

          <ProAdviceBox
            roleLabel="中古車・買取の現場視点"
            title="シミュレーション数値だけでは見えない「売り時の3大ライン」"
            points={[
              "車検を通してから売っても、車検代（10〜15万円）は買取査定にほとんど上乗せされません。迷ったら「車検満了の1〜2ヶ月前」に一度査定額だけ取るのが鉄則です。",
              "中古車市場では「5万km・10万km」と「10年落ち」の大台を超えると買取相場が一段階下がりやすくなります。大台直前は売却メリットが大きくなります。",
              "ディーラー下取りと買取専門店（複数社比較）では、人気車種や低年式車ほど10万〜30万円の差がつくことがあります。上の『今の車の予想売却額』を＋20万円動かしてみると損益分岐点が大きく変わります。",
            ]}
          />
        </div>
      </div>

      {/* Mobile Sticky Glass Verdict Bar */}
      <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
        <div className="km-cockpit flex items-center justify-between gap-3 px-4 py-3 text-white">
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-emerald-300">
              {input.horizonYears}年間判定：{replaceWins ? "乗り換え有利" : "乗り続け有利"}
            </p>
            <p className="num truncate text-base font-extrabold">
              {formatManYen(Math.abs(result.finalDiffYen))}
              <span className="ml-1 text-xs font-bold text-slate-300">
                {replaceWins ? "おトク" : "支出少"}
              </span>
            </p>
          </div>
          <a
            href="#sim-result"
            className="shrink-0 rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-extrabold text-slate-950"
          >
            グラフを見る
          </a>
        </div>
      </div>
    </div>
  );
}
