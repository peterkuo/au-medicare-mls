'use strict';

// FY 2025-26 ATO Medicare Levy & Medicare Levy Surcharge (MLS) constants (Australia).
const ATO_FY2025_26 = Object.freeze({
  yearLabel: 'FY 2025–26',
  levyRate: 0.02,
  shadeInRate: 0.10,
  levyThresholds: {
    single: { standard: { lower: 28011, upper: 35013 }, sapto: { lower: 44268, upper: 55335 } },
    family: { standard: { lower: 47238, upper: 59047 }, sapto: { lower: 61623, upper: 77028 } },
    childLowerAdd: 4338,
    childUpperAdd: 5423
  },
  mlsThresholds: {
    single: { t1: 101000, t2: 118000, t3: 158000 },
    family: { t1: 202000, t2: 236000, t3: 316000 },
    extraChildAdd: 1500 // Applied for each dependent child after the first child.
  },
  mlsRates: [0, 0.01, 0.0125, 0.015]
});

function normalizeConfig(raw = {}) {
  const status = raw.status === 'family' ? 'family' : 'single';
  const rawChildren = Number(raw.children);
  const children = Number.isFinite(rawChildren)
    ? Math.max(0, Math.min(10, Math.round(rawChildren)))
    : 0;
  const rawIncome = Number(raw.income);
  const income = Number.isFinite(rawIncome)
    ? Math.max(0, Math.min(1000000, Math.round(rawIncome)))
    : 120000;
  const rawCover = Number(raw.coverCost);
  const coverCost = Number.isFinite(rawCover)
    ? Math.max(0, Math.min(20000, Math.round(rawCover)))
    : 1200;
  const sapto = Boolean(raw.sapto);
  return { status, children, income, coverCost, sapto };
}

function getThresholds(config) {
  const cfg = normalizeConfig(config);
  const isFamily = cfg.status === 'family' || cfg.children > 0;
  const modeKey = isFamily ? 'family' : 'single';
  const saptoKey = cfg.sapto ? 'sapto' : 'standard';

  const baseLevy = ATO_FY2025_26.levyThresholds[modeKey][saptoKey];
  const levyLower = baseLevy.lower + (isFamily ? cfg.children * ATO_FY2025_26.levyThresholds.childLowerAdd : 0);
  const levyUpper = baseLevy.upper + (isFamily ? cfg.children * ATO_FY2025_26.levyThresholds.childUpperAdd : 0);

  const baseMls = ATO_FY2025_26.mlsThresholds[modeKey];
  const mlsChildAdj = isFamily ? Math.max(0, cfg.children - 1) * ATO_FY2025_26.mlsThresholds.extraChildAdd : 0;

  return {
    isFamily,
    singleParentRule: cfg.status === 'single' && cfg.children > 0,
    levyLower,
    levyUpper,
    t1: baseMls.t1 + mlsChildAdj,
    t2: baseMls.t2 + mlsChildAdj,
    t3: baseMls.t3 + mlsChildAdj,
    mlsChildAdj
  };
}

function computeMedicareLevy(income, thresholds) {
  if (income <= thresholds.levyLower) {
    return { levy: 0, levyStatus: 'exempt' };
  }
  const fullLevy = income * ATO_FY2025_26.levyRate;
  if (income < thresholds.levyUpper) {
    const shaded = Math.max(0, (income - thresholds.levyLower) * ATO_FY2025_26.shadeInRate);
    return { levy: Math.min(fullLevy, shaded), levyStatus: 'reduced' };
  }
  return { levy: fullLevy, levyStatus: 'full' };
}

function computeMlsTier(income, thresholds) {
  if (income <= thresholds.t1) return { tier: 0, mlsRate: 0 };
  if (income <= thresholds.t2) return { tier: 1, mlsRate: 0.01 };
  if (income <= thresholds.t3) return { tier: 2, mlsRate: 0.0125 };
  return { tier: 3, mlsRate: 0.015 };
}

function computeBreakEvenIncome(thresholds, coverCost) {
  if (coverCost <= 0) return thresholds.t1 + 1;

  // Tier 1 (1.00%): [t1 + 1, t2]
  if (coverCost <= (thresholds.t1 + 1) * 0.01) return thresholds.t1 + 1;
  if (coverCost <= thresholds.t2 * 0.01) return Math.ceil(coverCost / 0.01);

  // Tier 2 (1.25%): [t2 + 1, t3]
  if (coverCost <= (thresholds.t2 + 1) * 0.0125) return thresholds.t2 + 1;
  if (coverCost <= thresholds.t3 * 0.0125) return Math.ceil(coverCost / 0.0125);

  // Tier 3 (1.50%): [t3 + 1, Infinity)
  return Math.max(thresholds.t3 + 1, Math.ceil(coverCost / 0.015));
}

function evaluateMedicare(config) {
  const cfg = normalizeConfig(config);
  const thresholds = getThresholds(cfg);
  const { levy, levyStatus } = computeMedicareLevy(cfg.income, thresholds);
  const { tier, mlsRate } = computeMlsTier(cfg.income, thresholds);
  const mls = cfg.income * mlsRate;
  const totalMedicare = levy + mls;
  const totalWithCover = levy + cfg.coverCost;
  const coverSavings = mls - cfg.coverCost; // Positive means private hospital cover is cheaper than paying MLS.
  const breakEvenIncome = computeBreakEvenIncome(thresholds, cfg.coverCost);

  let nextTierAt = null;
  let nextTierRate = null;
  if (tier === 0) { nextTierAt = thresholds.t1; nextTierRate = 0.01; }
  else if (tier === 1) { nextTierAt = thresholds.t2; nextTierRate = 0.0125; }
  else if (tier === 2) { nextTierAt = thresholds.t3; nextTierRate = 0.015; }

  const headroomToNext = nextTierAt !== null ? Math.max(0, nextTierAt - cfg.income) : null;
  const verdict = coverSavings > 0.5 ? 'cover-saves'
    : coverSavings < -0.5 ? 'no-cover-cheaper'
    : 'break-even';

  return {
    config: cfg,
    thresholds,
    levy,
    levyStatus,
    tier,
    mlsRate,
    mls,
    totalMedicare,
    totalWithCover,
    coverSavings,
    verdict,
    breakEvenIncome,
    nextTierAt,
    nextTierRate,
    headroomToNext
  };
}

function buildMlsCurve(config) {
  const cfg = normalizeConfig(config);
  const th = getThresholds(cfg);
  const minX = th.isFamily ? 140000 : 60000;
  const maxX = th.isFamily ? Math.max(360000, th.t3 + 44000) : 200000;
  const maxY = Math.max(maxX * 0.015, cfg.coverCost * 1.15, 3000);

  const rawPoints = [
    { income: minX, mls: minX <= th.t1 ? 0 : minX * computeMlsTier(minX, th).mlsRate },
    { income: th.t1, mls: 0 },
    { income: th.t1 + 1, mls: (th.t1 + 1) * 0.01 },
    { income: th.t2, mls: th.t2 * 0.01 },
    { income: th.t2 + 1, mls: (th.t2 + 1) * 0.0125 },
    { income: th.t3, mls: th.t3 * 0.0125 },
    { income: th.t3 + 1, mls: (th.t3 + 1) * 0.015 },
    { income: maxX, mls: maxX * 0.015 }
  ].filter(p => p.income >= minX && p.income <= maxX);

  return { minX, maxX, maxY, points: rawPoints, thresholds: th };
}

if (typeof module !== 'undefined') {
  module.exports = {
    ATO_FY2025_26,
    normalizeConfig,
    getThresholds,
    computeMedicareLevy,
    computeMlsTier,
    computeBreakEvenIncome,
    evaluateMedicare,
    buildMlsCurve
  };
}
