"use client";

import { useMemo, useState } from "react";
import {
  calculateTireComparison,
  formatYen,
  type TireInput,
} from "@/lib/calculators";
import { SliderField } from "@/components/SliderField";
import { ProAdviceBox } from "@/components/ProAdviceBox";
import { OfferCard } from "@/components/OfferCard";

const WIDTHS = [145, 155, 165, 175, 185, 195, 205, 215, 225, 235, 245, 255, 265, 275];
const ASPECTS = [30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80];
const RIMS = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21];

const PRESETS = [
  {
    label: "軽自動車（155/65R14 → 165/55R15）",
    base: [155, 65, 14] as const,
    target: [165, 55, 15] as const,
  },
  {
    label: "コンパクト（185/60R15 → 195/50R16）",
    base: [185, 60, 15] as const,
    target: [195, 50, 16] as const,
  },
  {
    label: "プリウス/ミニバン（205/55R16 → 215/45R17）",
    base: [205, 55, 16] as const,
    target: [215, 45, 17] as const,
  },
  {
    label: "SUV（225/60R18 → 225/65R17 インチダウン）",
    base: [225, 60, 18] as const,
    target: [225, 65, 17] as const,
  },
];

const INITIAL: TireInput = {
  baseWidth: 205,
  baseAspect: 55,
  baseRim: 16,
  targetWidth: 215,
  targetAspect: 45,
  targetRim: 17,
  shopTirePriceYen: 18500,
  shopLaborTotalYen: 12000,
  onlineTirePriceYen: 10800,
  bringInLaborTotalYen: 14000,
};

interface TireCheckerSimulatorProps {
  initialInput?: Partial<TireInput>;
  embeddedMode?: boolean;
}

export function TireCheckerSimulator({
  initialInput,
  embeddedMode = false,
}: TireCheckerSimulatorProps = {}) {
  const [input, setInput] = useState<TireInput>(() => ({
    ...INITIAL,
    ...initialInput,
  }));
  const update = <K extends keyof TireInput>(key: K, val: TireInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: val }));

  const result = useMemo(() => calculateTireComparison(input), [input]);

  const statusStyles = {
    ok: {
      box: "border-[#a7f3d0] bg-[#ecfdf5] text-[#065f46]",
      badge: "bg-[#0e7c5a] text-white",
    },
    caution: {
      box: "border-amber-300 bg-[#fffbeb] text-[#92400e]",
      badge: "bg-[#b45309] text-white",
    },
    ng: {
      box: "border-red-300 bg-[#fef2f2] text-[#991b1b]",
      badge: "bg-[#b91c1c] text-white",
    },
  }[result.status];

  // Visual proportions for overlaid wheel SVG
  const maxD = Math.max(result.baseDiameterMm, result.targetDiameterMm, 500);
  const scale = 86 / (maxD / 2);
  const baseOuterR = (result.baseDiameterMm / 2) * scale;
  const baseRimR = ((input.baseRim * 25.4) / 2) * scale;
  const targetOuterR = (result.targetDiameterMm / 2) * scale;
  const targetRimR = ((input.targetRim * 25.4) / 2) * scale;

  return (
    <div className="space-y-6">
      {/* Quick presets (hidden on dedicated car pages to avoid duplicate boilerplate) */}
      {!embeddedMode && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-bold text-slate-600">定番サイズのワンクリック入力：</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() =>
                  setInput((prev) => ({
                    ...prev,
                    baseWidth: p.base[0],
                    baseAspect: p.base[1],
                    baseRim: p.base[2],
                    targetWidth: p.target[0],
                    targetAspect: p.target[1],
                    targetRim: p.target[2],
                  }))
                }
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#0f2942] hover:bg-white hover:text-slate-900"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Input column */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-extrabold text-slate-900">1. 純正タイヤサイズ</h2>
            <p className="mt-1 text-xs text-slate-500">
              運転席ドア内側の空気圧ラベルまたは今のタイヤ側面の数字（例：205/55R16）
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div>
                <label htmlFor="baseWidth" className="block text-[11px] font-bold text-slate-600">
                  タイヤ幅 (mm)
                </label>
                <select
                  id="baseWidth"
                  value={input.baseWidth}
                  onChange={(e) => update("baseWidth", Number(e.target.value))}
                  className="num mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-bold text-slate-900"
                >
                  {WIDTHS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="baseAspect" className="block text-[11px] font-bold text-slate-600">
                  扁平率 (%)
                </label>
                <select
                  id="baseAspect"
                  value={input.baseAspect}
                  onChange={(e) => update("baseAspect", Number(e.target.value))}
                  className="num mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-bold text-slate-900"
                >
                  {ASPECTS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="baseRim" className="block text-[11px] font-bold text-slate-600">
                  インチ (R)
                </label>
                <select
                  id="baseRim"
                  value={input.baseRim}
                  onChange={(e) => update("baseRim", Number(e.target.value))}
                  className="num mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-bold text-slate-900"
                >
                  {RIMS.map((r) => (
                    <option key={r} value={r}>
                      {r}インチ
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-extrabold text-slate-900">2. 変更候補サイズ</h2>
            <p className="mt-1 text-xs text-slate-500">
              インチアップ・インチダウン（スタッドレス等）で検討中のサイズ
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div>
                <label htmlFor="targetWidth" className="block text-[11px] font-bold text-slate-600">
                  タイヤ幅 (mm)
                </label>
                <select
                  id="targetWidth"
                  value={input.targetWidth}
                  onChange={(e) => update("targetWidth", Number(e.target.value))}
                  className="num mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-bold text-slate-900"
                >
                  {WIDTHS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="targetAspect" className="block text-[11px] font-bold text-slate-600">
                  扁平率 (%)
                </label>
                <select
                  id="targetAspect"
                  value={input.targetAspect}
                  onChange={(e) => update("targetAspect", Number(e.target.value))}
                  className="num mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-bold text-slate-900"
                >
                  {ASPECTS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="targetRim" className="block text-[11px] font-bold text-slate-600">
                  インチ (R)
                </label>
                <select
                  id="targetRim"
                  value={input.targetRim}
                  onChange={(e) => update("targetRim", Number(e.target.value))}
                  className="num mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-bold text-slate-900"
                >
                  {RIMS.map((r) => (
                    <option key={r} value={r}>
                      {r}インチ
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 text-sm font-extrabold text-slate-900">
              3. タイヤ4本交換コスト比較（店頭 vs ネット通販）
            </h2>
            <div className="space-y-4">
              <SliderField
                id="shopTirePriceYen"
                label="量販店・ディーラー（タイヤ1本価格）"
                value={input.shopTirePriceYen}
                min={5000}
                max={60000}
                step={100}
                unit="円/本"
                onChange={(v) => update("shopTirePriceYen", v)}
              />
              <SliderField
                id="shopLaborTotalYen"
                label="店頭4本工賃（組替・バランス・廃タイヤ込）"
                value={input.shopLaborTotalYen}
                min={4000}
                max={30000}
                step={1000}
                unit="円"
                onChange={(v) => update("shopLaborTotalYen", v)}
              />
              <SliderField
                id="onlineTirePriceYen"
                label="ネット通販（タイヤ1本価格）"
                value={input.onlineTirePriceYen}
                min={3000}
                max={50000}
                step={100}
                unit="円/本"
                onChange={(v) => update("onlineTirePriceYen", v)}
              />
              <SliderField
                id="bringInLaborTotalYen"
                label="持ち込み・提携店4本工賃（廃タイヤ込）"
                value={input.bringInLaborTotalYen}
                min={6000}
                max={35000}
                step={1000}
                unit="円"
                onChange={(v) => update("bringInLaborTotalYen", v)}
              />
            </div>
          </div>
        </div>

        {/* Result column */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className={`rounded-xl border p-4 ${statusStyles.box}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded px-2.5 py-0.5 text-xs font-extrabold ${statusStyles.badge}`}>
                  {result.statusLabel}
                </span>
                <span className="num text-xs font-bold">
                  {input.baseWidth}/{input.baseAspect}R{input.baseRim} → {input.targetWidth}/
                  {input.targetAspect}R{input.targetRim}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed">{result.statusDetail}</p>
            </div>

            <div className="mt-5 grid items-center gap-5 sm:grid-cols-12">
              {/* Visual comparison diagram */}
              <div className="flex flex-col items-center rounded-xl border border-slate-100 bg-slate-50 p-4 sm:col-span-5">
                <svg viewBox="0 0 210 210" className="h-44 w-44" role="img" aria-label="タイヤ外径比較図">
                  {/* Base tire dashed outline */}
                  <circle
                    cx="105"
                    cy="105"
                    r={baseOuterR}
                    fill="none"
                    stroke="#0f2942"
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                  />
                  {/* Target tire body */}
                  <circle
                    cx="105"
                    cy="105"
                    r={targetOuterR}
                    fill="rgba(14, 124, 90, 0.14)"
                    stroke="#0e7c5a"
                    strokeWidth="3"
                  />
                  {/* Target rim */}
                  <circle
                    cx="105"
                    cy="105"
                    r={targetRimR}
                    fill="#ffffff"
                    stroke="#0e7c5a"
                    strokeWidth="2"
                  />
                  {/* Base rim reference */}
                  <circle
                    cx="105"
                    cy="105"
                    r={baseRimR}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle cx="105" cy="105" r="5" fill="#0f2942" />
                </svg>
                <div className="mt-2 flex items-center gap-3 text-[11px] font-bold text-slate-600">
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-0.5 w-3 border-t-2 border-dashed border-[#0f2942]" />
                    純正
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#0e7c5a]" />
                    変更後
                  </span>
                </div>
              </div>

              {/* Numeric specs */}
              <div className="grid grid-cols-2 gap-3 sm:col-span-7">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-bold text-slate-500">タイヤ外径</p>
                  <p className="num mt-1 whitespace-nowrap text-sm font-extrabold text-slate-900 sm:text-[15px]">
                    {result.baseDiameterMm} → {result.targetDiameterMm}mm
                  </p>
                  <p className="text-[11px] text-slate-500">純正 → 変更後</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-bold text-slate-500">外径差 / 変化率</p>
                  <p className="num mt-1 whitespace-nowrap text-sm font-extrabold text-slate-900 sm:text-[15px]">
                    {result.diffMm >= 0 ? "+" : ""}
                    {result.diffMm}mm
                  </p>
                  <p className="num text-[11px] font-bold text-slate-600">
                    ({result.diffPercent >= 0 ? "+" : ""}
                    {result.diffPercent}%)
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-bold text-slate-500">40km/h時の実速度</p>
                  <p className="num mt-1 whitespace-nowrap text-base font-extrabold text-slate-900">
                    {result.actualAt40Kmh} km/h
                  </p>
                  <p className="num whitespace-nowrap text-[11px] text-slate-500">
                    100km/h時：{result.actualAt100Kmh} km/h
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-bold text-slate-500">車高・幅の変化</p>
                  <p className="num mt-1 whitespace-nowrap text-base font-extrabold text-slate-900">
                    車高 {result.rideHeightDiffMm >= 0 ? "+" : ""}
                    {result.rideHeightDiffMm}mm
                  </p>
                  <p className="num whitespace-nowrap text-[11px] text-slate-500">
                    タイヤ幅 {result.widthDiffMm >= 0 ? "+" : ""}
                    {result.widthDiffMm}mm
                  </p>
                </div>
              </div>
            </div>

            {/* Replacement cost comparison */}
            <div className="mt-6 rounded-xl bg-[#0f2942] p-5 text-white">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-300">
                    タイヤ4本交換トータル費用の差額
                  </p>
                  <p className="jp-phrase mt-1 text-lg font-extrabold sm:text-2xl">
                    {result.savingsYen >= 0 ? (
                      <>
                        <span className="inline-block">ネット購入＋持ち込み交換で </span>
                        <span className="num inline-block whitespace-nowrap text-[#6ee7b7]">
                          {formatYen(result.savingsYen)}
                        </span>{" "}
                        <span className="inline-block">節約</span>
                      </>
                    ) : (
                      <>
                        <span className="inline-block">この条件では店頭交換の方が </span>
                        <span className="num inline-block whitespace-nowrap text-[#fcd34d]">
                          {formatYen(Math.abs(result.savingsYen))}
                        </span>{" "}
                        <span className="inline-block">安い</span>
                      </>
                    )}
                  </p>
                </div>
                <div className="text-left text-xs text-slate-300 sm:text-right">
                  <p className="num whitespace-nowrap">店頭総額：{formatYen(result.shopTotalYen)}</p>
                  <p className="num whitespace-nowrap font-bold text-[#6ee7b7]">
                    ネット総額：{formatYen(result.onlineTotalYen)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {!embeddedMode && (
            <ProAdviceBox
              roleLabel="パーツ・タイヤの現場視点"
              title="サイズ変更・ネット購入で失敗しない3つのチェック"
              points={[
                "外径が合っていても「ロードインデックス（LI：耐荷重指数）」が純正を下回ると車検に通らない・バーストの原因になります。特にミニバン・SUV・軽バンは必ず純正以上のLIを選んでください。",
                "スタッドレスは1〜2インチ下げる「インチダウン」にすると、4本で3万〜6万円ほど安くなります。ただしブレーキキャリパーへの干渉確認だけは必須です。",
                "ネット通販で安く買っても、一般店舗への持ち込みは割増工賃になることがあります。最初から「直送・定額取付予約」に対応した通販を使うと総額を確実に抑えられます。",
              ]}
            />
          )}

          <OfferCard offerKey="tireOnline" />
        </div>
      </div>
    </div>
  );
}
