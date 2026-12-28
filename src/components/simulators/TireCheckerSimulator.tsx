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
      pill: "border-emerald-400/35 bg-emerald-400/20 text-emerald-300",
      accent: "#34d399",
    },
    caution: {
      pill: "border-amber-400/35 bg-amber-400/20 text-amber-300",
      accent: "#fbbf24",
    },
    ng: {
      pill: "border-rose-400/35 bg-rose-400/20 text-rose-300",
      accent: "#fb7185",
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
    <div className={`space-y-5 ${embeddedMode ? "" : "pb-20 lg:pb-0"}`}>
      {/* Quick presets (hidden on dedicated car pages to avoid duplicate boilerplate) */}
      {!embeddedMode && (
        <div className="km-bento p-4">
          <p className="text-xs font-extrabold text-slate-600">定番サイズのワンクリック入力：</p>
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
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-all hover:border-emerald-500 hover:bg-emerald-50/50 hover:text-emerald-800 cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Input column */}
        <div className="space-y-5 lg:col-span-5">
          <div className="km-bento p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0b1324] text-xs font-extrabold text-white">
                01
              </span>
              <h2 className="text-sm font-extrabold text-slate-950">純正タイヤサイズ</h2>
            </div>
            <p className="mt-2 text-xs text-slate-600">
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
                  className="num mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-sm font-extrabold text-slate-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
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
                  className="num mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-sm font-extrabold text-slate-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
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
                  className="num mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-sm font-extrabold text-slate-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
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

          <div className="km-bento p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-sky-600 text-xs font-extrabold text-white">
                02
              </span>
              <h2 className="text-sm font-extrabold text-slate-950">変更候補サイズ</h2>
            </div>
            <p className="mt-2 text-xs text-slate-600">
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
                  className="num mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-sm font-extrabold text-slate-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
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
                  className="num mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-sm font-extrabold text-slate-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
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
                  className="num mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-sm font-extrabold text-slate-950 focus:border-emerald-600 focus:bg-white focus:outline-none"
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

          <div className="km-bento p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-3.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-xs font-extrabold text-white">
                03
              </span>
              <h2 className="text-sm font-extrabold text-slate-950">
                タイヤ4本交換コスト比較（店頭 vs ネット通販）
              </h2>
            </div>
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

        {/* Sticky Dark Cockpit Result Column */}
        <div id="sim-result" className="space-y-5 lg:sticky lg:top-24 lg:col-span-7">
          <div className="km-cockpit p-5 text-white sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="num text-xs font-extrabold tracking-wide text-slate-300">
                {input.baseWidth}/{input.baseAspect}R{input.baseRim} → {input.targetWidth}/
                {input.targetAspect}R{input.targetRim}
              </span>
              <span className={`rounded-full border px-3 py-0.5 text-xs font-extrabold ${statusStyles.pill}`}>
                {result.statusLabel}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{result.statusDetail}</p>

            <div className="mt-5 grid items-center gap-5 sm:grid-cols-12">
              {/* Glowing Wheel Comparison Diagram */}
              <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-black/25 p-4 sm:col-span-5">
                <svg viewBox="0 0 210 210" className="h-44 w-44" role="img" aria-label="タイヤ外径比較図">
                  <circle
                    cx="105"
                    cy="105"
                    r={baseOuterR}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  <circle
                    cx="105"
                    cy="105"
                    r={targetOuterR}
                    fill="rgba(52, 211, 153, 0.14)"
                    stroke={statusStyles.accent}
                    strokeWidth="3"
                  />
                  <circle
                    cx="105"
                    cy="105"
                    r={targetRimR}
                    fill="#0b1324"
                    stroke={statusStyles.accent}
                    strokeWidth="2"
                  />
                  <circle
                    cx="105"
                    cy="105"
                    r={baseRimR}
                    fill="none"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle cx="105" cy="105" r="5" fill={statusStyles.accent} />
                </svg>
                <div className="mt-2 flex items-center gap-3 text-[11px] font-bold text-slate-300">
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-0.5 w-3 border-t-2 border-dashed border-slate-400" />
                    純正
                  </span>
                  <span className="flex items-center gap-1">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: statusStyles.accent }}
                    />
                    変更後
                  </span>
                </div>
              </div>

              {/* Numeric Specs */}
              <div className="grid grid-cols-2 gap-3 sm:col-span-7">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
                  <p className="text-[11px] font-bold text-slate-300">タイヤ外径</p>
                  <p className="num mt-1 whitespace-nowrap text-sm font-extrabold text-white sm:text-[15px]">
                    {result.baseDiameterMm} → {result.targetDiameterMm}mm
                  </p>
                  <p className="text-[11px] text-slate-400">純正 → 変更後</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
                  <p className="text-[11px] font-bold text-slate-300">外径差 / 変化率</p>
                  <p className="num mt-1 whitespace-nowrap text-sm font-extrabold text-emerald-300 sm:text-[15px]">
                    {result.diffMm >= 0 ? "+" : ""}
                    {result.diffMm}mm
                  </p>
                  <p className="num text-[11px] font-bold text-slate-300">
                    ({result.diffPercent >= 0 ? "+" : ""}
                    {result.diffPercent}%)
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
                  <p className="text-[11px] font-bold text-slate-300">40km/h時の実速度</p>
                  <p className="num mt-1 whitespace-nowrap text-base font-extrabold text-white">
                    {result.actualAt40Kmh} km/h
                  </p>
                  <p className="num whitespace-nowrap text-[11px] text-slate-400">
                    100km/h時：{result.actualAt100Kmh} km/h
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
                  <p className="text-[11px] font-bold text-slate-300">車高・幅の変化</p>
                  <p className="num mt-1 whitespace-nowrap text-base font-extrabold text-white">
                    車高 {result.rideHeightDiffMm >= 0 ? "+" : ""}
                    {result.rideHeightDiffMm}mm
                  </p>
                  <p className="num whitespace-nowrap text-[11px] text-slate-400">
                    タイヤ幅 {result.widthDiffMm >= 0 ? "+" : ""}
                    {result.widthDiffMm}mm
                  </p>
                </div>
              </div>
            </div>

            {/* Replacement cost comparison strip */}
            <div className="mt-5 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.10] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-emerald-200">
                    タイヤ4本交換トータル費用の差額
                  </p>
                  <p className="jp-phrase mt-1 text-lg font-extrabold text-white sm:text-2xl">
                    {result.savingsYen >= 0 ? (
                      <>
                        <span className="inline-block">ネット購入＋持ち込み交換で </span>
                        <span className="num inline-block whitespace-nowrap text-emerald-300">
                          {formatYen(result.savingsYen)}
                        </span>{" "}
                        <span className="inline-block">節約</span>
                      </>
                    ) : (
                      <>
                        <span className="inline-block">この条件では店頭交換の方が </span>
                        <span className="num inline-block whitespace-nowrap text-amber-300">
                          {formatYen(Math.abs(result.savingsYen))}
                        </span>{" "}
                        <span className="inline-block">安い</span>
                      </>
                    )}
                  </p>
                </div>
                <div className="text-left text-xs text-slate-300 sm:text-right">
                  <p className="num whitespace-nowrap">店頭総額：{formatYen(result.shopTotalYen)}</p>
                  <p className="num whitespace-nowrap font-extrabold text-emerald-300">
                    ネット総額：{formatYen(result.onlineTotalYen)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <OfferCard offerKey="tireOnline" />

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
        </div>
      </div>

      {/* Mobile Sticky Glass Verdict Bar (standalone tool page only) */}
      {!embeddedMode && (
        <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
          <div className="km-cockpit flex items-center justify-between gap-3 px-4 py-3 text-white">
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-emerald-300">
                車検判定：{result.statusLabel}（{result.diffPercent >= 0 ? "+" : ""}
                {result.diffPercent}%）
              </p>
              <p className="num truncate text-sm font-extrabold">
                ネット節約：{formatYen(Math.max(0, result.savingsYen))}
              </p>
            </div>
            <a
              href="#sim-result"
              className="shrink-0 rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-extrabold text-slate-950"
            >
              結果を見る
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
