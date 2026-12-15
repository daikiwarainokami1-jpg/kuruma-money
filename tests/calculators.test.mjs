import assert from "node:assert/strict";
import {
  calculateReplaceVsKeep,
  calculateTireComparison,
  calculateLoanComparison,
  calculateFuelComparison,
  calcTireDiameterMm,
} from "../src/lib/calculators.ts";

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS: ${name}`);
}

test("Replace vs Keep detects 13-year heavy tax penalty and calculates cumulative costs", () => {
  const res = calculateReplaceVsKeep({
    currentCarAge: 12,
    currentTaxYen: 39500,
    nextShakenMan: 15,
    annualRepairMan: 6,
    currentKmPerL: 10,
    annualDistanceKm: 10000,
    gasPriceYen: 175,
    nextCarPriceMan: 160,
    tradeInMan: 30,
    nextKmPerL: 22,
    nextTaxYen: 30500,
    nextShakenNewMan: 9,
    horizonYears: 8,
  });
  assert.equal(res.hasHeavyTaxPenalty, true);
  assert.equal(res.points.length, 8);
  assert.equal(res.initialReplaceCostYen, 1300000);
  assert.ok(res.annualRunningSavingYen > 100000);
  assert.ok(res.breakEvenYear !== null && res.breakEvenYear <= 8);
});

test("Tire checker calculates diameter, speed error, and OK/NG inspection status accurately", () => {
  // 205/55R16 -> 205 * 0.55 * 2 + 16 * 25.4 = 225.5 + 406.4 = 631.9mm
  assert.equal(Math.round(calcTireDiameterMm(205, 55, 16) * 10) / 10, 631.9);

  const okRes = calculateTireComparison({
    baseWidth: 205,
    baseAspect: 55,
    baseRim: 16,
    targetWidth: 215,
    targetAspect: 45,
    targetRim: 17,
    shopTirePriceYen: 18000,
    shopLaborTotalYen: 12000,
    onlineTirePriceYen: 10500,
    bringInLaborTotalYen: 14000,
  });
  // 215/45R17 = 193.5 + 431.8 = 625.3mm (-1.04%) -> OK
  assert.equal(okRes.status, "ok");
  assert.equal(okRes.shopTotalYen, 84000);
  assert.equal(okRes.onlineTotalYen, 56000);
  assert.equal(okRes.savingsYen, 28000);

  const ngRes = calculateTireComparison({
    baseWidth: 205,
    baseAspect: 55,
    baseRim: 16,
    targetWidth: 225,
    targetAspect: 55,
    targetRim: 17,
    shopTirePriceYen: 18000,
    shopLaborTotalYen: 12000,
    onlineTirePriceYen: 10500,
    bringInLaborTotalYen: 14000,
  });
  assert.equal(ngRes.status, "ng");
  assert.ok(ngRes.diffPercent > 2.0);
});

test("Loan comparison includes interest on Zankure residual value accurately", () => {
  const res = calculateLoanComparison({
    carPriceMan: 300,
    downPaymentMan: 0,
    years: 5,
    bankRate: 2.0,
    dealerRate: 5.9,
    zankureRate: 4.9,
    residualPercent: 40,
  });
  // Zankure monthly is lower than bank, yet total interest is much higher due to residual interest!
  assert.ok(res.zankure.monthlyYen < res.bank.monthlyYen);
  assert.ok(res.zankure.totalInterestYen > res.bank.totalInterestYen);
  assert.ok(res.zankureExtraInterestVsBankYen > 200000);
  assert.equal(res.zankure.residualYen, 1200000);
});

test("Fuel comparison calculates HV & EV payback years correctly", () => {
  const res = calculateFuelComparison({
    annualDistanceKm: 12000,
    gasPriceYen: 175,
    electricityYenPerKwh: 31,
    gasCarPriceMan: 220,
    gasKmPerL: 14,
    hvCarPriceMan: 270,
    hvKmPerL: 24,
    evCarPriceMan: 350,
    evKmPerKwh: 6.5,
    years: 10,
  });
  // Gas annual: (12000/14)*175 = 150,000; HV: (12000/24)*175 = 87,500; diff = 62,500/yr; 500,000 / 62,500 = 8.0 yrs
  assert.equal(res.gasAnnualFuelYen, 150000);
  assert.equal(res.hvAnnualFuelYen, 87500);
  assert.equal(res.hvPaybackYears, 8);
  assert.equal(res.cheapestAtHorizon, "hv");
});

console.log(`\nAll ${passed} calculator tests passed!`);
