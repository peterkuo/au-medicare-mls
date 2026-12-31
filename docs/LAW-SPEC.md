# LAW-SPEC: Australia ATO Medicare Levy (2%) & FY 2026–27 MLS (`au-medicare-mls`)

## 1. Metadata & Effective Window
- **App Slug**: `au-medicare-mls`
- **Jurisdiction**: Australia (AU — Australian Taxation Office / ATO)
- **Statute / Scheme**: Medicare Levy Act 1986 — 2% Standard Medicare Levy & FY 2026–27 Medicare Levy Surcharge (Single: A$105k/A$123k/A$164k; Family: A$210k/A$246k/A$328k + A$1,500/child after 1st; 1.0%/1.25%/1.5%)
- **Active Law Window**: `2026-07-01` to `2027-06-30`
- **Review Due (`reviewDue`)**: `2027-06-01`
- **Currency & Rounding**: AUD (A$); exact integer cents (`moneyDigits: 2`), rounded `HALF_UP` to 2 decimal places.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Australian Taxation Office (ATO) | Medicare Levy (Standard 2% Rate & Low-Income Reduction) | https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy |
| S2 | Australian Taxation Office (ATO) | Medicare Levy Surcharge (MLS) Income Thresholds & Rates (FY 2025–26 & FY 2026–27) | https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy-surcharge/medicare-levy-surcharge-income-thresholds-and-rates |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `mlsIncomeAud` | money (AUD) | `0.00` – `10000000.00` | `110000.00` | Income for MLS purposes (taxable income + reportable fringe benefits + net investment losses + reportable super). Ungrouped, unsigned, ≤2 decimals. |
| `status` | enum | `single` \| `family` | `single` | Singles vs families threshold table. Single taxpayers with ≥1 dependent child are assessed under family thresholds per ATO rules. |
| `dependentChildren` | integer | `0` – `10` | `0` | Number of dependent children. Family MLS thresholds increase by `A$1,500` per dependent child after the 1st (`max(0, dependentChildren - 1)`). |
| `hasPrivateHospitalCover` | enum | `no` \| `yes` | `no` | Appropriate private patient hospital cover for the full year exempts MLS (`0%`). |
| `privateCoverCostAud` | money (AUD) | `0.00` – `50000.00` | `1200.00` | Annual private hospital cover premium for break-even comparison against MLS (`mlsIfUncoveredAud - privateCoverCostAud`). |

### 3.2 Core Statutory Constants (FY 2026–27 Effective `2026-07-01`, S1, S2)
1. **Standard Medicare Levy**: **`2.0%`** of income (`mulDivRound(mlsIncomeAud, 2, 100)`).
2. **FY 2026–27 MLS Thresholds (No Private Hospital Cover, S2)**:
   - **Single (0 dependent children)**: `<= $105,000.00`: `0%` (Tier 0); `$105,000.01–$123,000.00`: **`1.00%`** (Tier 1); `$123,000.01–$164,000.00`: **`1.25%`** (Tier 2); `> $164,000.00`: **`1.50%`** (Tier 3).
   - **Family (Couple or Single with ≥1 dependent child)**: `<= $210,000.00`: `0%` (Tier 0); `$210,000.01–$246,000.00`: **`1.00%`** (Tier 1); `$246,000.01–$328,000.00`: **`1.25%`** (Tier 2); `> $328,000.00`: **`1.50%`** (Tier 3), plus **`+$1,500.00`** to each threshold per dependent child after the 1st.
   - *(Prior FY 2025–26 reference: Single `$101k/$118k/$158k`; Family `$202k/$236k/$316k`).*

### 3.3 Exact Calculation Algorithm
```text
usesFamilyThreshold = (status == 'family') || (dependentChildren >= 1)
extraChildAdj = usesFamilyThreshold ? max(0, dependentChildren - 1) * 1500.00 : 0.00
t1 = (usesFamilyThreshold ? 210000.00 : 105000.00) + extraChildAdj
t2 = (usesFamilyThreshold ? 246000.00 : 123000.00) + extraChildAdj
t3 = (usesFamilyThreshold ? 328000.00 : 164000.00) + extraChildAdj

medicareLevyAud = round2_halfUp(mlsIncomeAud * 0.02)
uncoveredMlsTier = mlsIncomeAud <= t1 ? 0 : (mlsIncomeAud <= t2 ? 1 : (mlsIncomeAud <= t3 ? 2 : 3))
uncoveredMlsRateBps = [0, 100, 125, 150][uncoveredMlsTier]
mlsIfUncoveredAud = round2_halfUp(mlsIncomeAud * uncoveredMlsRateBps / 10000)

mlsTier = (hasPrivateHospitalCover == 'yes') ? 0 : uncoveredMlsTier
mlsRateBps = (hasPrivateHospitalCover == 'yes') ? 0 : uncoveredMlsRateBps
mlsAud = (hasPrivateHospitalCover == 'yes') ? 0 : mlsIfUncoveredAud
totalMedicareAud = medicareLevyAud + mlsAud
totalWithCoverAud = medicareLevyAud + privateCoverCostAud
coverNetSavingsAud = mlsIfUncoveredAud - privateCoverCostAud
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Single A$100,000 no cover -> Medicare 2% = A$2,000.00, MLS 0% = A$0.00, Total A$2,000.00)**: `mlsIncomeAud=100000.00, status=single, dependentChildren=0, hasPrivateHospitalCover=no -> medicareLevyAud=200000, mlsAud=0, totalMedicareAud=200000` (S1, S2).
2. **Case 2 (Single A$110,000 no cover -> Tier 1 MLS 1.00% = A$1,100.00 + Medicare A$2,200.00 = A$3,300.00)**: `mlsIncomeAud=110000.00, status=single, dependentChildren=0, hasPrivateHospitalCover=no -> medicareLevyAud=220000, mlsAud=110000, totalMedicareAud=330000` (S2).
3. **Case 3 (Single A$140,000 no cover -> Tier 2 MLS 1.25% = A$1,750.00 + Medicare A$2,800.00 = A$4,550.00)**: `mlsIncomeAud=140000.00, status=single, dependentChildren=0, hasPrivateHospitalCover=no -> medicareLevyAud=280000, mlsAud=175000, totalMedicareAud=455000` (S2).
4. **Case 4 (Single A$200,000 no cover -> Tier 3 MLS 1.50% = A$3,000.00 + Medicare A$4,000.00 = A$7,000.00)**: `mlsIncomeAud=200000.00, status=single, dependentChildren=0, hasPrivateHospitalCover=no -> medicareLevyAud=400000, mlsAud=300000, totalMedicareAud=700000` (S2).
5. **Case 5 (Single A$140,000 WITH private hospital cover -> MLS A$0.00, Total A$2,800.00)**: `mlsIncomeAud=140000.00, status=single, dependentChildren=0, hasPrivateHospitalCover=yes -> medicareLevyAud=280000, mlsAud=0, totalMedicareAud=280000` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Australia ATO 2% Medicare Levy and FY 2026-27 MLS thresholds ($105k/$123k/$164k single; $210k/$246k/$328k family) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B1 | `implementation-bug` | Runtime `calc.js` hardcodes FY 2025-26 MLS thresholds ($101k/$118k/$158k) instead of FY 2026-27 ($105k/$123k/$164k); kept as DRAFT (HIGH priority). | S1, S2 |
| 2026-12-31 | v1.2 Remediation & Upgrade | `verified-enacted-in-force` | Fixed T1-URGENT FY 2026-27 MLS thresholds ($105k/$123k/$164k single; $210k/$246k/$328k family + $1,500/child after 1st), upgraded to single-source-of-truth `calculator-kit v1.2` (`descriptor.json` + compiled `calc.js`), and verified 34 independent hand-calculated oracles. | S1, S2 |
