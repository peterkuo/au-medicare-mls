# LAW-SPEC: Australia ATO Medicare Levy (2%) & FY 2026–27 MLS (`au-medicare-mls`)

## 1. Metadata & Effective Window
- **App Slug**: `au-medicare-mls`
- **Jurisdiction**: Australia (AU — Australian Taxation Office / ATO)
- **Statute / Scheme**: Medicare Levy Act 1986 — 2% Standard Medicare Levy & FY 2026–27 Medicare Levy Surcharge (Single: A$105k/A$123k/A$164k; Family: A$210k/A$246k/A$328k + A$1,500/child; 1.0%/1.25%/1.5%)
- **Active Law Window**: `2026-07-01` to `2027-06-30`
- **Review Due (`reviewDue`)**: `2027-06-01`
- **Currency & Rounding**: AUD (A$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Australian Taxation Office (ATO) | Medicare Levy (Standard 2% Rate & Low-Income Reduction) | https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy |
| S2 | Australian Taxation Office (ATO) | Medicare Levy Surcharge (MLS) Income Thresholds & Rates (FY 2025–26 & FY 2026–27) | https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy-surcharge/medicare-levy-surcharge-income-thresholds-and-rates |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `mlsIncomeAud` | number | `>= 0` | `110000` | Income for MLS purposes (taxable income + reportable fringe benefits + net investment losses + reportable super). |
| `status` | enum | `single` \| `family` | `single` | Singles vs families threshold table (`+$1,500` family threshold per dependent child after the 1st). |
| `hasPrivateHospitalCover` | boolean | `true` \| `false` | `false` | Appropriate private patient hospital cover for the full year exempts MLS (`0%`). |

### 3.2 Core Statutory Constants (FY 2026–27 Effective `2026-07-01`, S1, S2)
1. **Standard Medicare Levy**: **`2.0%`** of taxable income.
2. **FY 2026–27 MLS Thresholds (No Private Hospital Cover, S2)**:
   - **Single**: `<= $105,000`: `0%`; `$105,001–$123,000`: **`1.0%`**; `$123,001–$164,000`: **`1.25%`**; `>= $164,001`: **`1.5%`**.
   - **Family**: `<= $210,000`: `0%`; `$210,001–$246,000`: **`1.0%`**; `$246,001–$328,000`: **`1.25%`**; `>= $328,001`: **`1.5%`** (`+$1,500` per child after 1st).
   - *(Prior FY 2025–26 reference: Single `$101k/$118k/$158k`; Family `$202k/$236k/$316k`).*

### 3.3 Exact Calculation Algorithm
```text
medicareLevyAud = round2(mlsIncomeAud * 0.02)
mlsRate = hasPrivateHospitalCover ? 0 : lookupMlsRate2026_27(status, mlsIncomeAud)
mlsAud = round2(mlsIncomeAud * mlsRate)
totalMedicareAud = round2(medicareLevyAud + mlsAud)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Single A$100,000 no cover -> Medicare 2% = A$2,000, MLS 0% = A$0, Total A$2,000)**: `mlsIncomeAud=100000, status=single, hasPrivateHospitalCover=false, medicareLevyAud=2000, mlsAud=0, totalMedicareAud=2000` (S1, S2).
2. **Case 2 (Single A$110,000 no cover -> Tier 1 MLS 1.0% = A$1,100 + Medicare A$2,200 = A$3,300)**: `mlsIncomeAud=110000, status=single, hasPrivateHospitalCover=false, medicareLevyAud=2200, mlsAud=1100, totalMedicareAud=3300` (S2).
3. **Case 3 (Single A$140,000 no cover -> Tier 2 MLS 1.25% = A$1,750 + Medicare A$2,800 = A$4,550)**: `mlsIncomeAud=140000, status=single, hasPrivateHospitalCover=false, medicareLevyAud=2800, mlsAud=1750, totalMedicareAud=4550` (S2).
4. **Case 4 (Single A$200,000 no cover -> Tier 3 MLS 1.5% = A$3,000 + Medicare A$4,000 = A$7,000)**: `mlsIncomeAud=200000, status=single, hasPrivateHospitalCover=false, medicareLevyAud=4000, mlsAud=3000, totalMedicareAud=7000` (S2).
5. **Case 5 (Single A$140,000 WITH private hospital cover -> MLS A$0, Total A$2,800)**: `mlsIncomeAud=140000, status=single, hasPrivateHospitalCover=true, medicareLevyAud=2800, mlsAud=0, totalMedicareAud=2800` (S2).

## 5. Uncertainties & Open Questions
- **Runtime OUTDATED_YEAR (HIGH)**: `calc.js:3-21,76-81` hardcodes `ATO_FY2025_26` Single `$101k/$118k/$158k` and Family `$202k/$236k/$316k` MLS thresholds instead of FY 2026-27 Single `$105k/$123k/$164k` and Family `$210k/$246k/$328k`, misclassifying boundary incomes in the indexed gap bands.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Australia ATO 2% Medicare Levy and FY 2026-27 MLS thresholds ($105k/$123k/$164k single; $210k/$246k/$328k family) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B1 | `implementation-bug` | Runtime `calc.js` hardcodes FY 2025-26 MLS thresholds ($101k/$118k/$158k) instead of FY 2026-27 ($105k/$123k/$164k); kept as DRAFT (HIGH priority). | S1, S2 |
