'use strict';

// (A)-class Australia-specific app: UI supports English (en).
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "AU Medicare Levy & MLS",
    "regionBadge": "AU Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & ATO Rules",
    "close": "Close",
    "share": "Share",
    "shareCopied": "Share link copied.",
    "shareFailed": "Unable to share or copy the link.",
    "heroLabel": "Total Medicare (no hospital cover)",
    "verdictNoMls": "No MLS · Base Tier (0%)",
    "verdictCoverSaves": "Hospital cover saves {amt}/yr",
    "verdictNoCoverSaves": "Paying MLS costs {amt}/yr less than cover",
    "verdictBreakEven": "Exact break-even vs cover",
    "subMetricTemplate": "2% Levy {levy} + MLS {mls} ({rate})",
    "coverFootLabel": "vs Private hospital cover ({cover}/yr)",
    "coverFootSave": "Cover saves {amt}/yr",
    "coverFootExtra": "Cover costs {amt}/yr more",
    "coverFootEven": "Break-even",
    "statusLabel": "Household status",
    "statusSingle": "Single",
    "statusFamily": "Family / Couple",
    "childrenLabel": "Dependent children",
    "child0": "0",
    "child1": "1",
    "child2": "2",
    "child3": "3+",
    "singleParentHint": "Single parents with dependants use Family ATO thresholds.",
    "familyChildNote": "+$1,500 MLS threshold per child after 1st (+{adj} applied)",
    "incomeLabel": "Annual income for MLS (AUD)",
    "coverLabel": "Private hospital cover ($/yr)",
    "chartTitle": "MLS Cliff vs Hospital Cover Break-Even",
    "chartLegendMls": "MLS surcharge",
    "chartLegendCover": "Hospital cover",
    "chartLegendSaves": "Cover saves",
    "bdLevy": "2% Medicare Levy",
    "bdMls": "MLS Surcharge",
    "bdNetCover": "Cover net impact",
    "bdBreakEven": "Cover break-even",
    "levyExempt": "Exempt (low income)",
    "levyReduced": "Reduced (shade-in)",
    "levyFull": "Standard 2%",
    "nextCliffText": "Next tier: {next} (+{away})",
    "maxTierText": "Top MLS tier (1.50%)",
    "breakEvenIncomeText": "Break-even @ {inc}",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset to defaults.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (Australia ATO FY 2025–26 thresholds). Not official legal, tax, or financial advice.",
    "saptoHeading": "Medicare Levy Reduction Option",
    "saptoStandard": "Standard Resident",
    "saptoEligible": "SAPTO Eligible (Seniors / Pensioners)",
    "saptoNote": "Low-income Medicare levy shade-in applies between $28,011–$35,013 (Single) or $47,238–$59,047 (Family, +$4,338/+$5,423 per child) for standard residents in FY 2025–26. SAPTO thresholds are $44,268–$55,335 (Single) and $61,623–$77,028 (Family).",
    "regionHeading": "Applicable Region & ATO FY 2025–26 Constants",
    "regionNotice": "Built strictly for Australia (AU) FY 2025–26 ATO rules. MLS income includes taxable income, reportable fringe benefits, total net investment losses, reportable super contributions, and exempt foreign income. Singles tiers: ≤$101k (0%), $101,001–$118k (1.00%), $118,001–$158k (1.25%), ≥$158,001 (1.50%). Families: ≤$202k (0%), $202,001–$236k (1.00%), $236,001–$316k (1.25%), ≥$316,001 (1.50%), plus $1,500 per dependent child after the first. A spouse earning ≤$27,222 personally is exempt from MLS. Extras-only policies do not exempt MLS. Local estimation only — not official legal, tax, or financial advice.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "AU Medicare Levy & MLS ({status}, {children} dep.)\nIncome: {income} · Hospital cover: {cover}/yr\n2% Levy: {levy} · MLS Tier {tier} ({rate}): {mls}\nTotal Medicare: {total} · Cover impact: {impact}\nBreak-even income for cover: {breakEven}"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
