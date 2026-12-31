'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "au-medicare-mls",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "AU",
    "jurisdiction": "Australia — Australian Taxation Office (ATO)",
    "taxYear": 2027,
    "effectiveFrom": "2026-07-01",
    "effectiveTo": "2027-06-30",
    "reviewDue": "2027-06-01",
    "authority": "Australian Taxation Office (ATO)",
    "officialUrl": "https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy-surcharge/medicare-levy-surcharge-income-thresholds-and-rates",
    "checkedAt": "2026-12-31",
    "timeZone": "Australia/Sydney",
    "sources": [
      "ATO — Medicare Levy (Standard 2% rate under Medicare Levy Act 1986).",
      "ATO — Medicare Levy Surcharge (MLS) Income Thresholds & Rates for FY 2026–27 (1 Jul 2026 – 30 Jun 2027): Single $105,000 / $123,000 / $164,000; Family $210,000 / $246,000 / $328,000 (+$1,500 per dependent child after the 1st); Rates 1.0% / 1.25% / 1.5%."
    ],
    "exclusions": [
      "Does not model retrospective low-income or SAPTO Medicare Levy shade-in thresholds (legislated after financial year-end), part-year private hospital cover pro-rating, or full Medicare Levy exemptions (e.g. non-residents for tax purposes or Defence Force exemptions).",
      "Does not calculate Lifetime Health Cover (LHC) loading or Private Health Insurance Rebate tiers."
    ],
    "assumptions": [
      "All AUD amounts are computed in exact integer cents (1 AUD = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "Single taxpayers with one or more dependent children are assessed under ATO family MLS thresholds (+A$1,500 per child after the 1st)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "au-medicare-mls-fy2026-27",
      "from": "2026-07-01",
      "toExclusive": "2027-07-01",
      "paramsRef": "auFy2026_27"
    }
  ],
  "format": {
    "currency": "AUD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "mlsIncomeAud",
      "type": "money",
      "min": "0",
      "max": "1000000000",
      "default": "110000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "status",
      "type": "enum",
      "options": [
        "single",
        "family"
      ],
      "default": "single",
      "privacy": "private",
      "required": true
    },
    {
      "id": "dependentChildren",
      "type": "integer",
      "min": "0",
      "max": "10",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "hasPrivateHospitalCover",
      "type": "enum",
      "options": [
        "no",
        "yes"
      ],
      "default": "no",
      "privacy": "private",
      "required": true
    },
    {
      "id": "privateCoverCostAud",
      "type": "money",
      "min": "0",
      "max": "5000000",
      "default": "1200.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "auFy2026_27": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "three": "3",
      "hundred": "100",
      "tenThousand": "10000",
      "levyRatePct": "2",
      "singleT1Cents": "10500000",
      "singleT2Cents": "12300000",
      "singleT3Cents": "16400000",
      "familyT1Cents": "21000000",
      "familyT2Cents": "24600000",
      "familyT3Cents": "32800000",
      "extraChildAddCents": "150000",
      "rateT0Bps": "0",
      "rateT1Bps": "100",
      "rateT2Bps": "125",
      "rateT3Bps": "150",
      "validStatusTable": {
        "single": "1",
        "family": "1"
      },
      "isFamilyStatusTable": {
        "single": "0",
        "family": "1"
      },
      "validCoverTable": {
        "no": "1",
        "yes": "1"
      },
      "hasCoverTable": {
        "no": "0",
        "yes": "1"
      }
    }
  },
  "nodes": [
    {
      "id": "guardIncome",
      "op": "round.clamp",
      "args": [
        "$in.mlsIncomeAud"
      ],
      "hardMin": "0",
      "hardMax": "1000000000",
      "errorField": "mlsIncomeAud"
    },
    {
      "id": "guardChildren",
      "op": "round.clamp",
      "args": [
        "$in.dependentChildren"
      ],
      "hardMin": "0",
      "hardMax": "10",
      "errorField": "dependentChildren"
    },
    {
      "id": "guardCoverCost",
      "op": "round.clamp",
      "args": [
        "$in.privateCoverCostAud"
      ],
      "hardMin": "0",
      "hardMax": "5000000",
      "errorField": "privateCoverCostAud"
    },
    {
      "id": "statusValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validStatusTable",
        "$in.status"
      ]
    },
    {
      "id": "guardStatus",
      "op": "round.clamp",
      "args": [
        "$n.statusValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "status"
    },
    {
      "id": "coverValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validCoverTable",
        "$in.hasPrivateHospitalCover"
      ]
    },
    {
      "id": "guardCoverEnum",
      "op": "round.clamp",
      "args": [
        "$n.coverValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "hasPrivateHospitalCover"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "isFamilyStatusNum",
      "op": "lookup.exact",
      "args": [
        "$p.isFamilyStatusTable",
        "$in.status"
      ],
      "requires": [
        "$n.guardStatus"
      ]
    },
    {
      "id": "isFamilyStatus",
      "op": "logic.eq",
      "args": [
        "$n.isFamilyStatusNum",
        "$p.one"
      ]
    },
    {
      "id": "hasChildren",
      "op": "logic.gt",
      "args": [
        "$in.dependentChildren",
        "$p.zero"
      ],
      "requires": [
        "$n.guardChildren"
      ]
    },
    {
      "id": "usesFamilyThreshold",
      "op": "logic.or",
      "args": [
        "$n.isFamilyStatus",
        "$n.hasChildren"
      ]
    },
    {
      "id": "hasCoverNum",
      "op": "lookup.exact",
      "args": [
        "$p.hasCoverTable",
        "$in.hasPrivateHospitalCover"
      ],
      "requires": [
        "$n.guardCoverEnum"
      ]
    },
    {
      "id": "hasCover",
      "op": "logic.eq",
      "args": [
        "$n.hasCoverNum",
        "$p.one"
      ]
    },
    {
      "id": "childrenMinusOne",
      "op": "math.sub",
      "args": [
        "$in.dependentChildren",
        "$p.one"
      ],
      "requires": [
        "$n.guardChildren"
      ]
    },
    {
      "id": "extraChildrenCount",
      "op": "math.max",
      "args": [
        "$n.childrenMinusOne",
        "$p.zero"
      ]
    },
    {
      "id": "extraChildAdjRaw",
      "op": "math.mul",
      "args": [
        "$n.extraChildrenCount",
        "$p.extraChildAddCents"
      ]
    },
    {
      "id": "extraChildAdjCents",
      "op": "logic.if",
      "args": [
        "$n.usesFamilyThreshold",
        "$n.extraChildAdjRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "baseT1",
      "op": "logic.if",
      "args": [
        "$n.usesFamilyThreshold",
        "$p.familyT1Cents",
        "$p.singleT1Cents"
      ]
    },
    {
      "id": "baseT2",
      "op": "logic.if",
      "args": [
        "$n.usesFamilyThreshold",
        "$p.familyT2Cents",
        "$p.singleT2Cents"
      ]
    },
    {
      "id": "baseT3",
      "op": "logic.if",
      "args": [
        "$n.usesFamilyThreshold",
        "$p.familyT3Cents",
        "$p.singleT3Cents"
      ]
    },
    {
      "id": "mlsThresholdT1Aud",
      "op": "math.add",
      "args": [
        "$n.baseT1",
        "$n.extraChildAdjCents"
      ]
    },
    {
      "id": "mlsThresholdT2Aud",
      "op": "math.add",
      "args": [
        "$n.baseT2",
        "$n.extraChildAdjCents"
      ]
    },
    {
      "id": "mlsThresholdT3Aud",
      "op": "math.add",
      "args": [
        "$n.baseT3",
        "$n.extraChildAdjCents"
      ]
    },
    {
      "id": "medicareLevyAud",
      "op": "math.mulDivRound",
      "args": [
        "$in.mlsIncomeAud",
        "$p.levyRatePct",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "atOrBelowT1",
      "op": "logic.lte",
      "args": [
        "$in.mlsIncomeAud",
        "$n.mlsThresholdT1Aud"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "atOrBelowT2",
      "op": "logic.lte",
      "args": [
        "$in.mlsIncomeAud",
        "$n.mlsThresholdT2Aud"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "atOrBelowT3",
      "op": "logic.lte",
      "args": [
        "$in.mlsIncomeAud",
        "$n.mlsThresholdT3Aud"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "tier2Or3",
      "op": "logic.if",
      "args": [
        "$n.atOrBelowT3",
        "$p.two",
        "$p.three"
      ]
    },
    {
      "id": "tier1To3",
      "op": "logic.if",
      "args": [
        "$n.atOrBelowT2",
        "$p.one",
        "$n.tier2Or3"
      ]
    },
    {
      "id": "uncoveredMlsTierRaw",
      "op": "logic.if",
      "args": [
        "$n.atOrBelowT1",
        "$p.zero",
        "$n.tier1To3"
      ]
    },
    {
      "id": "uncoveredMlsTier",
      "op": "math.add",
      "args": [
        "$n.uncoveredMlsTierRaw",
        "$p.zero"
      ]
    },
    {
      "id": "rate2Or3",
      "op": "logic.if",
      "args": [
        "$n.atOrBelowT3",
        "$p.rateT2Bps",
        "$p.rateT3Bps"
      ]
    },
    {
      "id": "rate1To3",
      "op": "logic.if",
      "args": [
        "$n.atOrBelowT2",
        "$p.rateT1Bps",
        "$n.rate2Or3"
      ]
    },
    {
      "id": "uncoveredMlsRateBpsRaw",
      "op": "logic.if",
      "args": [
        "$n.atOrBelowT1",
        "$p.rateT0Bps",
        "$n.rate1To3"
      ]
    },
    {
      "id": "uncoveredMlsRateBps",
      "op": "math.add",
      "args": [
        "$n.uncoveredMlsRateBpsRaw",
        "$p.zero"
      ]
    },
    {
      "id": "mlsIfUncoveredAud",
      "op": "math.mulDivRound",
      "args": [
        "$in.mlsIncomeAud",
        "$n.uncoveredMlsRateBps",
        "$p.tenThousand"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "mlsTierRaw",
      "op": "logic.if",
      "args": [
        "$n.hasCover",
        "$n.zeroVal",
        "$n.uncoveredMlsTier"
      ]
    },
    {
      "id": "mlsTier",
      "op": "math.add",
      "args": [
        "$n.mlsTierRaw",
        "$p.zero"
      ]
    },
    {
      "id": "mlsRateBpsRaw",
      "op": "logic.if",
      "args": [
        "$n.hasCover",
        "$n.zeroVal",
        "$n.uncoveredMlsRateBps"
      ]
    },
    {
      "id": "mlsRateBps",
      "op": "math.add",
      "args": [
        "$n.mlsRateBpsRaw",
        "$p.zero"
      ]
    },
    {
      "id": "mlsAudRaw",
      "op": "logic.if",
      "args": [
        "$n.hasCover",
        "$n.zeroVal",
        "$n.mlsIfUncoveredAud"
      ]
    },
    {
      "id": "mlsAud",
      "op": "math.add",
      "args": [
        "$n.mlsAudRaw",
        "$p.zero"
      ]
    },
    {
      "id": "totalMedicareAud",
      "op": "math.add",
      "args": [
        "$n.medicareLevyAud",
        "$n.mlsAud"
      ]
    },
    {
      "id": "totalWithCoverAud",
      "op": "math.add",
      "args": [
        "$n.medicareLevyAud",
        "$in.privateCoverCostAud"
      ],
      "requires": [
        "$n.guardCoverCost"
      ]
    },
    {
      "id": "coverNetSavingsAud",
      "op": "math.sub",
      "args": [
        "$n.mlsIfUncoveredAud",
        "$in.privateCoverCostAud"
      ],
      "requires": [
        "$n.guardCoverCost"
      ]
    },
    {
      "id": "coverSavesMoney",
      "op": "logic.gt",
      "args": [
        "$n.mlsIfUncoveredAud",
        "$in.privateCoverCostAud"
      ],
      "requires": [
        "$n.guardCoverCost"
      ]
    },
    {
      "id": "incomeIsZero",
      "op": "logic.eq",
      "args": [
        "$in.mlsIncomeAud",
        "$p.zero"
      ],
      "requires": [
        "$n.guardIncome"
      ]
    },
    {
      "id": "safeIncomeDenom",
      "op": "logic.if",
      "args": [
        "$n.incomeIsZero",
        "$p.one",
        "$in.mlsIncomeAud"
      ]
    },
    {
      "id": "effectiveRateRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalMedicareAud",
        "$p.tenThousand",
        "$n.safeIncomeDenom"
      ]
    },
    {
      "id": "effectiveRateBpsRaw",
      "op": "logic.if",
      "args": [
        "$n.incomeIsZero",
        "$n.zeroVal",
        "$n.effectiveRateRaw"
      ]
    },
    {
      "id": "effectiveRateBps",
      "op": "math.add",
      "args": [
        "$n.effectiveRateBpsRaw",
        "$p.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "medicareLevyAud",
      "ref": "$n.medicareLevyAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "mlsAud",
      "ref": "$n.mlsAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalMedicareAud",
      "ref": "$n.totalMedicareAud",
      "type": "money",
      "primary": true
    },
    {
      "id": "mlsTier",
      "ref": "$n.mlsTier",
      "type": "integer",
      "primary": false
    },
    {
      "id": "mlsRateBps",
      "ref": "$n.mlsRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "uncoveredMlsTier",
      "ref": "$n.uncoveredMlsTier",
      "type": "integer",
      "primary": false
    },
    {
      "id": "uncoveredMlsRateBps",
      "ref": "$n.uncoveredMlsRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "mlsIfUncoveredAud",
      "ref": "$n.mlsIfUncoveredAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalWithCoverAud",
      "ref": "$n.totalWithCoverAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "coverNetSavingsAud",
      "ref": "$n.coverNetSavingsAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "coverSavesMoney",
      "ref": "$n.coverSavesMoney",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "usesFamilyThreshold",
      "ref": "$n.usesFamilyThreshold",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "mlsThresholdT1Aud",
      "ref": "$n.mlsThresholdT1Aud",
      "type": "money",
      "primary": false
    },
    {
      "id": "mlsThresholdT2Aud",
      "ref": "$n.mlsThresholdT2Aud",
      "type": "money",
      "primary": false
    },
    {
      "id": "mlsThresholdT3Aud",
      "ref": "$n.mlsThresholdT3Aud",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveRateBps",
      "ref": "$n.effectiveRateBps",
      "type": "integer",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
