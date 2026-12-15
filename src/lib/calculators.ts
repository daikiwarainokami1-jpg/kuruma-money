// Pure calculation engines for KurumaMoney car financial & tire simulators

export interface ReplaceVsKeepInput {
  currentCarAge: number; // years (0..25)
  currentTaxYen: number; // annual base automobile tax (yen)
  nextShakenMan: number; // upcoming inspection cost (man-yen)
  annualRepairMan: number; // expected yearly repair/maintenance (man-yen)
  currentKmPerL: number; // km/L
  annualDistanceKm: number; // km/year
  gasPriceYen: number; // yen/L
  nextCarPriceMan: number; // total purchase price of next car (man-yen)
  tradeInMan: number; // current car sell/trade-in value (man-yen)
  nextKmPerL: number; // km/L
  nextTaxYen: number; // annual tax of next car (yen)
  nextShakenNewMan: number; // periodic inspection cost of next car (man-yen)
  horizonYears: number; // 1..10
}

export interface YearlyCostPoint {
  year: number;
  keepCumulativeYen: number;
  replaceCumulativeYen: number;
  keepYearlyYen: number;
  replaceYearlyYen: number;
}

export interface ReplaceVsKeepResult {
  points: YearlyCostPoint[];
  initialReplaceCostYen: number;
  annualRunningSavingYen: number;
  breakEvenYear: number | null; // first year where replace <= keep
  finalKeepYen: number;
  finalReplaceYen: number;
  finalDiffYen: number; // positive means replace is cheaper by this amount
  hasHeavyTaxPenalty: boolean;
}

export function calculateReplaceVsKeep(input: ReplaceVsKeepInput): ReplaceVsKeepResult {
  const years = Math.min(10, Math.max(1, Math.round(input.horizonYears)));
  const currentFuelPerYear =
    (Math.max(0, input.annualDistanceKm) / Math.max(1, input.currentKmPerL)) *
    Math.max(0, input.gasPriceYen);
  const nextFuelPerYear =
    (Math.max(0, input.annualDistanceKm) / Math.max(1, input.nextKmPerL)) *
    Math.max(0, input.gasPriceYen);

  const initialReplaceCostYen = Math.max(0, (input.nextCarPriceMan - input.tradeInMan) * 10000);

  let keepCum = 0;
  let replaceCum = initialReplaceCostYen;
  let breakEvenYear: number | null = null;
  let hasHeavyTaxPenalty = false;
  const points: YearlyCostPoint[] = [];

  for (let y = 1; y <= years; y += 1) {
    const carAgeAtYear = input.currentCarAge + (y - 1);
    const isOver13 = carAgeAtYear >= 13;
    if (isOver13) hasHeavyTaxPenalty = true;

    const keepTax = isOver13 ? Math.round(input.currentTaxYen * 1.15) : input.currentTaxYen;
    const keepShaken = y % 2 === 1 ? (input.nextShakenMan + (isOver13 ? 1 : 0)) * 10000 : 0;
    const keepRepair = Math.max(0, input.annualRepairMan) * 10000;
    const keepYearly = Math.round(currentFuelPerYear + keepTax + keepShaken + keepRepair);

    const replaceShaken = y % 2 === 0 ? Math.max(0, input.nextShakenNewMan) * 10000 : 0;
    const replaceYearly = Math.round(nextFuelPerYear + input.nextTaxYen + replaceShaken);

    keepCum += keepYearly;
    replaceCum += replaceYearly;

    if (breakEvenYear === null && replaceCum <= keepCum) {
      breakEvenYear = y;
    }

    points.push({
      year: y,
      keepCumulativeYen: keepCum,
      replaceCumulativeYen: replaceCum,
      keepYearlyYen: keepYearly,
      replaceYearlyYen: replaceYearly,
    });
  }

  const avgKeepYearly = keepCum / years;
  const avgReplaceRunning = (replaceCum - initialReplaceCostYen) / years;

  return {
    points,
    initialReplaceCostYen,
    annualRunningSavingYen: Math.round(avgKeepYearly - avgReplaceRunning),
    breakEvenYear,
    finalKeepYen: keepCum,
    finalReplaceYen: replaceCum,
    finalDiffYen: keepCum - replaceCum,
    hasHeavyTaxPenalty,
  };
}

// ---------------------------------------------------------------------------
// 2. Tire Size Compatibility & Replacement Cost Comparison
// ---------------------------------------------------------------------------

export interface TireInput {
  baseWidth: number; // mm e.g. 205
  baseAspect: number; // % e.g. 55
  baseRim: number; // inch e.g. 16
  targetWidth: number; // mm e.g. 215
  targetAspect: number; // % e.g. 45
  targetRim: number; // inch e.g. 17
  shopTirePriceYen: number; // per tire
  shopLaborTotalYen: number; // 4 tires total
  onlineTirePriceYen: number; // per tire
  bringInLaborTotalYen: number; // 4 tires total
}

export type TireStatus = "ok" | "caution" | "ng";

export interface TireResult {
  baseDiameterMm: number;
  targetDiameterMm: number;
  diffMm: number;
  diffPercent: number;
  rideHeightDiffMm: number;
  widthDiffMm: number;
  actualAt40Kmh: number;
  actualAt100Kmh: number;
  status: TireStatus;
  statusLabel: string;
  statusDetail: string;
  shopTotalYen: number;
  onlineTotalYen: number;
  savingsYen: number;
}

export function calcTireDiameterMm(width: number, aspect: number, rimInch: number): number {
  const sidewallMm = width * (aspect / 100);
  return sidewallMm * 2 + rimInch * 25.4;
}

export function calculateTireComparison(input: TireInput): TireResult {
  const baseDiameterMm = calcTireDiameterMm(input.baseWidth, input.baseAspect, input.baseRim);
  const targetDiameterMm = calcTireDiameterMm(
    input.targetWidth,
    input.targetAspect,
    input.targetRim
  );
  const diffMm = targetDiameterMm - baseDiameterMm;
  const diffPercent = (diffMm / baseDiameterMm) * 100;
  const rideHeightDiffMm = diffMm / 2;
  const widthDiffMm = input.targetWidth - input.baseWidth;

  const ratio = targetDiameterMm / baseDiameterMm;
  const actualAt40Kmh = 40 * ratio;
  const actualAt100Kmh = 100 * ratio;

  let status: TireStatus = "ok";
  let statusLabel = "車検適合の目安内（良好）";
  let statusDetail =
    "外径差が -2.0% 〜 +1.5% の範囲に収まっており、メーター誤差の観点では非常に良好な互換サイズです。ロードインデックス（耐荷重）とフェンダーのはみ出しのみ確認してください。";

  if (diffPercent < -3.0 || diffPercent > 2.0) {
    status = "ng";
    statusLabel = "車検NGリスク高（要サイズ見直し）";
    statusDetail =
      diffPercent > 2.0
        ? "外径が大きくなりすぎています。メーター表示より実際の速度が速くなるため車検不適合になりやすく、ハンドル全切り時のインナー干渉リスクも高まります。"
        : "外径が小さくなりすぎています。最低地上高の低下やメーター誤差超過の原因になるため、扁平率を1段階上げるなどの調整をおすすめします。";
  } else if (diffPercent < -2.0 || diffPercent > 1.5) {
    status = "caution";
    statusLabel = "注意範囲（車検・干渉の事前確認推奨）";
    statusDetail =
      "許容目安の境界付近です。タイヤの新品・摩耗状態や車両個体差によって車検時のメーター検査がシビアになることがあります。交換前にショップへ確認すると安心です。";
  }

  const shopTotalYen = Math.max(0, input.shopTirePriceYen * 4 + input.shopLaborTotalYen);
  const onlineTotalYen = Math.max(0, input.onlineTirePriceYen * 4 + input.bringInLaborTotalYen);
  const savingsYen = shopTotalYen - onlineTotalYen;

  return {
    baseDiameterMm: Math.round(baseDiameterMm * 10) / 10,
    targetDiameterMm: Math.round(targetDiameterMm * 10) / 10,
    diffMm: Math.round(diffMm * 10) / 10,
    diffPercent: Math.round(diffPercent * 100) / 100,
    rideHeightDiffMm: Math.round(rideHeightDiffMm * 10) / 10,
    widthDiffMm: Math.round(widthDiffMm),
    actualAt40Kmh: Math.round(actualAt40Kmh * 10) / 10,
    actualAt100Kmh: Math.round(actualAt100Kmh * 10) / 10,
    status,
    statusLabel,
    statusDetail,
    shopTotalYen: Math.round(shopTotalYen),
    onlineTotalYen: Math.round(onlineTotalYen),
    savingsYen: Math.round(savingsYen),
  };
}

// ---------------------------------------------------------------------------
// 3. Loan Comparison (Zankure vs Bank Loan vs Dealer Loan)
// ---------------------------------------------------------------------------

export interface LoanInput {
  carPriceMan: number; // total vehicle price (man-yen)
  downPaymentMan: number; // down payment + trade-in (man-yen)
  years: number; // 3 | 5 | 7
  bankRate: number; // annual %
  dealerRate: number; // annual %
  zankureRate: number; // annual %
  residualPercent: number; // % of carPrice (e.g. 40%)
}

export interface LoanPlanResult {
  name: string;
  rate: number;
  monthlyYen: number;
  residualYen: number;
  totalInterestYen: number;
  totalPaidYen: number; // including down payment + residual buyout
}

export interface LoanComparisonResult {
  principalYen: number;
  months: number;
  bank: LoanPlanResult;
  dealer: LoanPlanResult;
  zankure: LoanPlanResult;
  zankureExtraInterestVsBankYen: number;
  dealerExtraInterestVsBankYen: number;
}

export function calcMonthlyPmt(principalYen: number, annualRatePct: number, months: number): number {
  if (principalYen <= 0 || months <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  if (r <= 0) return principalYen / months;
  const factor = Math.pow(1 + r, months);
  return (principalYen * r * factor) / (factor - 1);
}

export function calculateLoanComparison(input: LoanInput): LoanComparisonResult {
  const carPriceYen = Math.max(0, input.carPriceMan * 10000);
  const downYen = Math.min(carPriceYen, Math.max(0, input.downPaymentMan * 10000));
  const principalYen = Math.max(0, carPriceYen - downYen);
  const months = Math.max(12, Math.round(input.years) * 12);

  const bankMonthly = calcMonthlyPmt(principalYen, input.bankRate, months);
  const bankTotalInstallments = bankMonthly * months;
  const bankInterest = Math.max(0, bankTotalInstallments - principalYen);

  const dealerMonthly = calcMonthlyPmt(principalYen, input.dealerRate, months);
  const dealerTotalInstallments = dealerMonthly * months;
  const dealerInterest = Math.max(0, dealerTotalInstallments - principalYen);

  // Zankure: interest accrues BOTH on amortized portion and deferred residual amount every month
  const rawResidual = carPriceYen * (Math.min(70, Math.max(0, input.residualPercent)) / 100);
  const residualYen = Math.min(principalYen, rawResidual);
  const amortizedPrincipal = Math.max(0, principalYen - residualYen);
  const zankureMonthlyRate = input.zankureRate / 100 / 12;
  const zankureMonthly =
    calcMonthlyPmt(amortizedPrincipal, input.zankureRate, months) +
    residualYen * zankureMonthlyRate;
  const zankureTotalInstallments = zankureMonthly * months;
  const zankureInterest = Math.max(0, zankureTotalInstallments - amortizedPrincipal);

  const bank: LoanPlanResult = {
    name: "銀行マイカーローン",
    rate: input.bankRate,
    monthlyYen: Math.round(bankMonthly),
    residualYen: 0,
    totalInterestYen: Math.round(bankInterest),
    totalPaidYen: Math.round(downYen + bankTotalInstallments),
  };

  const dealer: LoanPlanResult = {
    name: "ディーラー通常ローン",
    rate: input.dealerRate,
    monthlyYen: Math.round(dealerMonthly),
    residualYen: 0,
    totalInterestYen: Math.round(dealerInterest),
    totalPaidYen: Math.round(downYen + dealerTotalInstallments),
  };

  const zankure: LoanPlanResult = {
    name: "残価設定ローン（残クレ）",
    rate: input.zankureRate,
    monthlyYen: Math.round(zankureMonthly),
    residualYen: Math.round(residualYen),
    totalInterestYen: Math.round(zankureInterest),
    totalPaidYen: Math.round(downYen + zankureTotalInstallments + residualYen),
  };

  return {
    principalYen: Math.round(principalYen),
    months,
    bank,
    dealer,
    zankure,
    zankureExtraInterestVsBankYen: zankure.totalInterestYen - bank.totalInterestYen,
    dealerExtraInterestVsBankYen: dealer.totalInterestYen - bank.totalInterestYen,
  };
}

// ---------------------------------------------------------------------------
// 4. Gasoline vs Hybrid vs EV Payback Comparison
// ---------------------------------------------------------------------------

export interface FuelInput {
  annualDistanceKm: number;
  gasPriceYen: number; // yen/L
  electricityYenPerKwh: number; // yen/kWh
  gasCarPriceMan: number;
  gasKmPerL: number;
  hvCarPriceMan: number;
  hvKmPerL: number;
  evCarPriceMan: number; // after subsidies
  evKmPerKwh: number;
  years: number; // 1..15
}

export interface FuelYearPoint {
  year: number;
  gasCumulativeYen: number;
  hvCumulativeYen: number;
  evCumulativeYen: number;
}

export interface FuelComparisonResult {
  gasAnnualFuelYen: number;
  hvAnnualFuelYen: number;
  evAnnualFuelYen: number;
  hvPaybackYears: number | null;
  evPaybackYears: number | null;
  points: FuelYearPoint[];
  cheapestAtHorizon: "gas" | "hv" | "ev";
}

export function calculateFuelComparison(input: FuelInput): FuelComparisonResult {
  const years = Math.min(15, Math.max(1, Math.round(input.years)));
  const dist = Math.max(0, input.annualDistanceKm);

  const gasAnnual = (dist / Math.max(1, input.gasKmPerL)) * Math.max(0, input.gasPriceYen);
  const hvAnnual = (dist / Math.max(1, input.hvKmPerL)) * Math.max(0, input.gasPriceYen);
  const evAnnual = (dist / Math.max(1, input.evKmPerKwh)) * Math.max(0, input.electricityYenPerKwh);

  const gasBase = Math.max(0, input.gasCarPriceMan * 10000);
  const hvBase = Math.max(0, input.hvCarPriceMan * 10000);
  const evBase = Math.max(0, input.evCarPriceMan * 10000);

  const hvSavingPerYear = gasAnnual - hvAnnual;
  const hvExtraPrice = hvBase - gasBase;
  const hvPaybackYears =
    hvExtraPrice <= 0
      ? 0
      : hvSavingPerYear > 0
        ? Math.round((hvExtraPrice / hvSavingPerYear) * 10) / 10
        : null;

  const evSavingPerYear = gasAnnual - evAnnual;
  const evExtraPrice = evBase - gasBase;
  const evPaybackYears =
    evExtraPrice <= 0
      ? 0
      : evSavingPerYear > 0
        ? Math.round((evExtraPrice / evSavingPerYear) * 10) / 10
        : null;

  const points: FuelYearPoint[] = [];
  for (let y = 1; y <= years; y += 1) {
    points.push({
      year: y,
      gasCumulativeYen: Math.round(gasBase + gasAnnual * y),
      hvCumulativeYen: Math.round(hvBase + hvAnnual * y),
      evCumulativeYen: Math.round(evBase + evAnnual * y),
    });
  }

  const last = points[points.length - 1];
  let cheapestAtHorizon: "gas" | "hv" | "ev" = "gas";
  if (last.hvCumulativeYen <= last.gasCumulativeYen && last.hvCumulativeYen <= last.evCumulativeYen) {
    cheapestAtHorizon = "hv";
  } else if (last.evCumulativeYen < last.gasCumulativeYen && last.evCumulativeYen < last.hvCumulativeYen) {
    cheapestAtHorizon = "ev";
  }

  return {
    gasAnnualFuelYen: Math.round(gasAnnual),
    hvAnnualFuelYen: Math.round(hvAnnual),
    evAnnualFuelYen: Math.round(evAnnual),
    hvPaybackYears,
    evPaybackYears,
    points,
    cheapestAtHorizon,
  };
}

export function formatYen(yen: number): string {
  return `${Math.round(yen).toLocaleString("ja-JP")}円`;
}

export function formatManYen(yen: number, digits = 1): string {
  const man = yen / 10000;
  return `${man.toLocaleString("ja-JP", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}万円`;
}
