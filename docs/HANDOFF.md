# HANDOFF — au-medicare-mls

- **Status**: `RELEASED_AND_PUSHED` (`origin/main` updated, `v003`)
- **Updated**: `2026-12-31`
- **Shell**: `calculator-kit v1.2` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates PASS via `run-all-gates.mjs au-medicare-mls` (34 independent Oracles, 9 R230 checks, `smokePassed: true`, `stability-lint: 0 errors, 0 warnings`, all 5 CDP PNGs `validMetrics: true, overflow: false`)
- **Independent Jury 2.2 Audit (R1)**: **PASS — 98/100** (`0 P0 / 0 P1 / 1 P2`)

## T1-URGENT Statutory Remediation Summary (FY 2026–27)
- Replaced legacy FY 2025–26 hardcoded MLS thresholds (`$101k/$118k/$158k` single; `$202k/$236k/$316k` family) with enacted ATO FY 2026–27 (`2026-07-01` to `2027-06-30`) indexed thresholds:
  - **Single**: `A$105,000 / A$123,000 / A$164,000` (`1.00% / 1.25% / 1.50%`)
  - **Family** (or single parent with ≥1 dependent child): `A$210,000 / A$246,000 / A$328,000` + `A$1,500` per dependent child after the 1st
- Upgraded to single-source-of-truth `calculator-kit v1.2` (`tools/calculator-kit/descriptor.json` -> compiled `calc.js` + `calc-descriptor.js`) with 34 independent hand-calculated Oracles and private hospital cover savings comparison.
