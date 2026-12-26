# AU Medicare Levy & MLS

An offline-first static web app for **Australia (`AU`)** to estimate the **FY 2025–26 ATO 2% Medicare Levy**, **Medicare Levy Surcharge (MLS: 1% / 1.25% / 1.5%)**, and **private hospital insurance break-even** point.

- **Live Web App (pending GH publisher deployment):** `https://peterkuo.github.io/au-medicare-mls/`
- **Public App Directory:** `https://peterkuo.github.io/webApps/`

## Features

- **FY 2025–26 ATO Thresholds:**
  - **2% Medicare Levy** with low-income exemption and 10% shade-in reduction for both standard residents (`$28,011–$35,013` single; `$47,238–$59,047` family, `+$4,338 / +$5,423` per dependent child) and **SAPTO** eligible seniors/pensioners (`$44,268–$55,335` single; `$61,623–$77,028` family).
  - **Medicare Levy Surcharge (MLS)** cliff tiers:
    - **Singles:** ≤ `$101,000` (0%) · `$101,001–$118,000` (1.00%) · `$118,001–$158,000` (1.25%) · ≥ `$158,001` (1.50%).
    - **Families / Couples / Single Parents:** ≤ `$202,000` (0%) · `$202,001–$236,000` (1.00%) · `$236,001–$316,000` (1.25%) · ≥ `$316,001` (1.50%), plus `+$1,500` per dependent child after the first.
- **Private Hospital Cover Break-Even:** Compares your annual MLS liability against any private hospital cover premium, plots the interactive MLS step-cliff chart, and computes the exact break-even income.
- **Offline & Private:** Runs 100% locally in your browser with zero external CDNs, zero account logins, and a portable single-file `offline.html` (`Ctrl+S` / `⌘+S`).

## Disclaimer

This tool provides local estimation only based on published FY 2025–26 ATO parameters and is **not** official legal, tax, or financial advice.

## Development & Verification

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Privacy & License

All inputs stay in local browser storage (`localStorage`). Public deployments record only anonymous page views via GoatCounter without parameters or personal inputs.

Licensed under the [MIT License](./LICENSE). I write under the pen name **TaiOne**, which sounds like Taiwan.
