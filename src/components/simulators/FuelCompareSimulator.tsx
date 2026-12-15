"use client";

import { useMemo, useState } from "react";
import {
  calculateFuelComparison,
  formatManYen,
  formatYen,
  type FuelInput,
} from "@/lib/calculators";
import { SliderField } from "@/components/SliderField";
import { LineComparisonChart } from "@/components/LineComparisonChart";
import { ProAdviceBox } from "@/components/ProAdviceBox";
import { OfferCard } from "@/components/OfferCard";

const INITIAL: FuelInput = {
  annualDistanceKm: 10000,
  gasPriceYen: 175,
  electricityYenPerKwh: 31,
  gasCarPriceMan: 220,
  gasKmPerL: 14,
  hvCarPriceMan: 270,
  hvKmPerL: 24,
  evCarPriceMan: 340,
  evKmPerKwh: 6.5,
  years: 10,
};

export function FuelCompareSimulator() {
  const [input, setInput] = useState<FuelInput>(INITIAL);
  const update = <K extends keyof FuelInput>(key: K, val: FuelInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: val }));

  const result = useMemo(() => calculateFuelComparison(input), [input]);
  const labels = result.points.map((p) => `${p.year}年目`);
  const last = result.points[result.points.length - 1];

  const winnerLabel = {
    gas: "ガソリン車",
    hv: "ハイブリッド車（HV）",
    ev: "電気自動車（EV）",
  }[result.cheapestAtHorizon];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Inputs */}
      <div className="space-y-5 lg:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900">1. 走行距離・エネルギー単価</h2>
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
              id="annualDistanceKm"
              label="年間走行距離"
              value={input.annualDistanceKm}
              min={2000}
              max={30000}
              step={1000}
              unit="km/年"
              onChange={(v) => update("annualDistanceKm", v)}
            />
            <SliderField
              id="gasPriceYen"
              label="ガソリン単価"
              value={input.gasPriceYen}
              min={140}
              max={230}
              unit="円/L"
              onChange={(v) => update("gasPriceYen", v)}
            />
            <SliderField
              id="electricityYenPerKwh"
              label="自宅充電の電気代単価"
              value={input.electricityYenPerKwh}
              min={15}
              max={60}
              unit="円/kWh"
              onChange={(v) => update("electricityYenPerKwh", v)}
            />
            <SliderField
              id="years"
              label="保有予定年数"
              value={input.years}
              min={3}
              max={15}
              unit="年間"
              onChange={(v) => update("years", v)}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 text-sm font-extrabold text-slate-900">2. 車両価格・実燃費/電費</h2>
          <div className="space-y-4">
            <SliderField
              id="gasCarPriceMan"
              label="ガソリン車 車両価格"
              value={input.gasCarPriceMan}
              min={80}
              max={600}
              step={5}
              unit="万円"
              onChange={(v) => update("gasCarPriceMan", v)}
            />
            <SliderField
              id="gasKmPerL"
              label="ガソリン車 実燃費"
              value={input.gasKmPerL}
              min={7}
              max={25}
              step={0.5}
              unit="km/L"
              onChange={(v) => update("gasKmPerL", v)}
            />
            <SliderField
              id="hvCarPriceMan"
              label="ハイブリッド車（HV）価格"
              value={input.hvCarPriceMan}
              min={100}
              max={700}
              step={5}
              unit="万円"
              onChange={(v) => update("hvCarPriceMan", v)}
            />
            <SliderField
              id="hvKmPerL"
              label="ハイブリッド車 実燃費"
              value={input.hvKmPerL}
              min={14}
              max={38}
              step={0.5}
              unit="km/L"
              onChange={(v) => update("hvKmPerL", v)}
            />
            <SliderField
              id="evCarPriceMan"
              label="EV 実質価格（補助金適用後）"
              value={input.evCarPriceMan}
              min={150}
              max={800}
              step={5}
              unit="万円"
              onChange={(v) => update("evCarPriceMan", v)}
            />
            <SliderField
              id="evKmPerKwh"
              label="EV 実電費"
              value={input.evKmPerKwh}
              min={4}
              max={10}
              step={0.5}
              unit="km/kWh"
              onChange={(v) => update("evKmPerKwh", v)}
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-5 lg:col-span-7">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="rounded-xl bg-[#0f2942] p-5 text-white">
            <p className="text-xs font-semibold text-slate-300">
              年間 {input.annualDistanceKm.toLocaleString("ja-JP")}km × {input.years}年間保有した場合
            </p>
            <p className="jp-phrase mt-1.5 text-xl font-extrabold leading-snug sm:text-2xl">
              <span className="inline-block">最もトータルコストが安いのは </span>
              <span className="inline-block whitespace-nowrap text-[#6ee7b7]">{winnerLabel}</span>
            </p>
            <p className="jp-lead mt-2 text-xs text-slate-300">
              ガソリン車との価格差を燃料代で回収できる目安：
              <strong className="num inline-block whitespace-nowrap text-white">
                {" "}
                HV {result.hvPaybackYears !== null ? `約${result.hvPaybackYears}年` : "回収不可"}
              </strong>
              {" ／ "}
              <strong className="num inline-block whitespace-nowrap text-white">
                EV {result.evPaybackYears !== null ? `約${result.evPaybackYears}年` : "回収不可"}
              </strong>
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs font-extrabold text-slate-900">ガソリン車</p>
              <p className="num mt-1 text-base font-extrabold text-slate-900">
                {formatManYen(last.gasCumulativeYen)}
              </p>
              <p className="num mt-0.5 text-[11px] text-slate-500">
                年間燃料代：{formatYen(result.gasAnnualFuelYen)}
              </p>
            </div>
            <div className="rounded-lg border border-[#a7f3d0] bg-[#ecfdf5]/70 p-3.5">
              <p className="text-xs font-extrabold text-[#065f46]">ハイブリッド（HV）</p>
              <p className="num mt-1 text-base font-extrabold text-[#065f46]">
                {formatManYen(last.hvCumulativeYen)}
              </p>
              <p className="num mt-0.5 text-[11px] text-[#047857]">
                年間燃料代：{formatYen(result.hvAnnualFuelYen)}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-xs font-extrabold text-sky-900">電気自動車（EV）</p>
              <p className="num mt-1 text-base font-extrabold text-sky-900">
                {formatManYen(last.evCumulativeYen)}
              </p>
              <p className="num mt-0.5 text-[11px] text-slate-500">
                年間電気代：{formatYen(result.evAnnualFuelYen)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="mb-2 text-xs font-bold text-slate-600">
              車両価格＋累積燃料/電気代の推移（{input.years}年間）
            </h3>
            <LineComparisonChart
              labels={labels}
              series={[
                {
                  label: "ガソリン車",
                  color: "#0f2942",
                  values: result.points.map((p) => Math.round(p.gasCumulativeYen / 10000)),
                },
                {
                  label: "ハイブリッド（HV）",
                  color: "#0e7c5a",
                  values: result.points.map((p) => Math.round(p.hvCumulativeYen / 10000)),
                },
                {
                  label: "電気自動車（EV）",
                  color: "#0284c7",
                  values: result.points.map((p) => Math.round(p.evCumulativeYen / 10000)),
                },
              ]}
            />
          </div>
        </div>

        <ProAdviceBox
          roleLabel="中古車・タイヤの現場視点"
          title="燃費以外で差がつく「中古リセール」と「タイヤ摩耗」のリアル"
          points={[
            "年間走行距離が5,000km以下なら、新車ハイブリッドの価格差（40〜60万円）をガソリン代だけで回収するのは10年以上かかります。近距離中心ならガソリン車や中古HVの方がトータルで有利です。",
            "一方で人気車種のハイブリッドは売却時のリセールバリューが高い傾向があり、3〜5年で乗り換える前提なら実質差額は縮まります。",
            "EVや重量のあるハイブリッド車は車重が重くトルクも大きいため、ガソリン車よりタイヤの摩耗が早めになります。交換時のタイヤ代も含めて比較すると失敗しません。",
          ]}
        />

        <OfferCard offerKey="carInsurance" />
      </div>
    </div>
  );
}
