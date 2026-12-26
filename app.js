'use strict';

const el = id => document.getElementById(id);
const storageKey = 'au-medicare-mls.language';
const stateKey = 'au-medicare-mls.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  status: 'single',
  children: 0,
  income: 120000,
  coverCost: 1200,
  sapto: false
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatAud(amount) {
  return '$' + Math.round(amount).toLocaleString('en-US');
}

function formatRate(rate) {
  if (rate === 0) return '0%';
  return (rate * 100).toFixed(rate === 0.01 ? 0 : 2).replace(/\.00$/, '') + '%';
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'au-medicare-mls', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      }
    } catch {}
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

let activeChartBounds = { minX: 60000, maxX: 200000 };

function renderChart(result) {
  const svg = el('cliffSvg');
  if (!svg) return;
  const curve = buildMlsCurve(result.config);
  activeChartBounds = { minX: curve.minX, maxX: curve.maxX };

  const W = 640;
  const H = 236;
  const pad = { top: 32, right: 20, bottom: 28, left: 56 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const { minX, maxX, maxY, thresholds: th } = curve;
  const xOf = x => pad.left + ((Math.min(maxX, Math.max(minX, x)) - minX) / (maxX - minX)) * plotW;
  const yOf = y => pad.top + (1 - Math.min(maxY, Math.max(0, y)) / maxY) * plotH;

  const nodes = [];

  // Horizontal gridlines
  const yStep = maxY > 4500 ? 1500 : 1000;
  for (let val = 0; val <= maxY; val += yStep) {
    const y = yOf(val);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: y, x2: W - pad.right, y2: y,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x: pad.left - 8, y: y + 4,
      'text-anchor': 'end', fill: '#56635c', 'font-size': 11
    }, val === 0 ? '$0' : '$' + (val / 1000).toFixed(val % 1000 === 0 ? 0 : 1) + 'k'));
  }

  // X-axis labels
  const xStep = th.isFamily ? 40000 : 20000;
  const xStart = Math.ceil(minX / xStep) * xStep;
  for (let val = xStart; val <= maxX; val += xStep) {
    const x = xOf(val);
    nodes.push(svgEl('text', {
      x, y: H - 8, 'text-anchor': 'middle', fill: '#56635c', 'font-size': 11
    }, '$' + Math.round(val / 1000) + 'k'));
  }

  // Shade zone where MLS >= coverCost (hospital cover saves money)
  const beX = result.breakEvenIncome;
  if (beX < maxX) {
    const startX = Math.max(minX, beX);
    const segPts = [];
    segPts.push({ x: startX, y: curve.points.find(p => p.income >= startX)?.mls ?? result.config.coverCost });
    for (const p of curve.points) {
      if (p.income > startX) segPts.push({ x: p.income, y: p.mls });
    }
    const baseLineY = yOf(Math.min(maxY, result.config.coverCost));
    const polyPts = [
      `${xOf(startX).toFixed(1)},${baseLineY.toFixed(1)}`,
      ...segPts.map(p => `${xOf(p.x).toFixed(1)},${yOf(p.y).toFixed(1)}`),
      `${xOf(maxX).toFixed(1)},${baseLineY.toFixed(1)}`
    ].join(' ');
    nodes.push(svgEl('polygon', {
      points: polyPts,
      fill: '#275a4a',
      'fill-opacity': 0.12
    }));
  }

  // MLS Tier vertical cliff lines
  const tiers = [
    { val: th.t1, label: 'T1 1.0%', active: result.tier === 1, anchor: 'end', dx: -4, y: 14 },
    { val: th.t2, label: 'T2 1.25%', active: result.tier === 2, anchor: 'start', dx: 4, y: 24 },
    { val: th.t3, label: 'T3 1.5%', active: result.tier === 3, anchor: 'middle', dx: 0, y: 14 }
  ];
  for (const m of tiers) {
    if (m.val < minX || m.val > maxX) continue;
    const x = xOf(m.val);
    nodes.push(svgEl('line', {
      x1: x, y1: pad.top, x2: x, y2: H - pad.bottom,
      stroke: m.active ? '#275a4a' : '#c6c3b6',
      'stroke-width': m.active ? 1.8 : 1,
      'stroke-dasharray': m.active ? 'none' : '3 3'
    }));
    nodes.push(svgEl('text', {
      x: x + m.dx, y: m.y, 'text-anchor': m.anchor,
      fill: m.active ? '#275a4a' : '#56635c',
      'font-size': m.active ? 11 : 10.5,
      'font-weight': m.active ? 700 : 500
    }, m.label));
  }

  // Hospital cover horizontal reference line
  if (result.config.coverCost <= maxY) {
    const cy = yOf(result.config.coverCost);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: cy, x2: W - pad.right, y2: cy,
      stroke: '#9a5b13', 'stroke-width': 1.8, 'stroke-dasharray': '5 4'
    }));
  }

  // MLS stepped polyline
  const pts = curve.points.map(p => `${xOf(p.income).toFixed(1)},${yOf(p.mls).toFixed(1)}`).join(' ');
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#275a4a', 'stroke-width': 2.6,
    'stroke-linejoin': 'round', points: pts
  }));

  // Current income crosshair + dot
  const clampedIncome = Math.min(maxX, Math.max(minX, result.config.income));
  const ix = xOf(clampedIncome);
  const iy = yOf(result.mls);
  nodes.push(svgEl('line', {
    x1: ix, y1: pad.top, x2: ix, y2: H - pad.bottom,
    stroke: '#222d27', 'stroke-width': 1, 'stroke-opacity': 0.35
  }));
  nodes.push(svgEl('circle', {
    cx: ix, cy: iy, r: 6,
    fill: result.verdict === 'cover-saves' ? '#275a4a' : '#fffef9',
    stroke: '#222d27', 'stroke-width': 2.5
  }));

  svg.replaceChildren(...nodes);
}

function render() {
  const t = messages[currentLang()];
  const result = evaluateMedicare(state);
  state = result.config;

  // Hero card
  const pill = el('verdictPill');
  pill.dataset.status = result.tier === 0 ? 'base' : result.verdict;
  if (result.tier === 0 && result.coverSavings <= 0) {
    pill.textContent = t.verdictNoMls;
  } else if (result.verdict === 'cover-saves') {
    pill.textContent = t.verdictCoverSaves.replace('{amt}', formatAud(result.coverSavings));
  } else if (result.verdict === 'no-cover-cheaper') {
    pill.textContent = t.verdictNoCoverSaves.replace('{amt}', formatAud(-result.coverSavings));
  } else {
    pill.textContent = t.verdictBreakEven;
  }

  el('totalMedicareValue').textContent = formatAud(result.totalMedicare);
  el('subMetric').textContent = t.subMetricTemplate
    .replace('{levy}', formatAud(result.levy))
    .replace('{mls}', formatAud(result.mls))
    .replace('{rate}', formatRate(result.mlsRate));

  el('coverFootLabel').textContent = t.coverFootLabel.replace('{cover}', formatAud(state.coverCost));
  const footVal = el('coverFootValue');
  if (result.verdict === 'cover-saves') {
    footVal.textContent = t.coverFootSave.replace('{amt}', formatAud(result.coverSavings));
    footVal.className = 'num accent-text';
  } else if (result.verdict === 'no-cover-cheaper') {
    footVal.textContent = t.coverFootExtra.replace('{amt}', formatAud(-result.coverSavings));
    footVal.className = 'num warn-text';
  } else {
    footVal.textContent = t.coverFootEven;
    footVal.className = 'num accent-text';
  }

  // Controls sync
  for (const btn of document.querySelectorAll('[data-status]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.status === state.status));
  }
  for (const btn of document.querySelectorAll('[data-sapto]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.sapto === 'true') === state.sapto));
  }
  el('childCount').textContent = String(state.children);

  const hint = el('childHint');
  if (result.thresholds.singleParentRule) {
    hint.hidden = false;
    hint.textContent = t.singleParentHint;
  } else if (result.thresholds.mlsChildAdj > 0) {
    hint.hidden = false;
    hint.textContent = t.familyChildNote.replace('{adj}', formatAud(result.thresholds.mlsChildAdj));
  } else {
    hint.hidden = true;
    hint.textContent = '';
  }

  const incomeInput = el('income');
  if (document.activeElement !== incomeInput) incomeInput.value = String(state.income);
  el('incomeRange').value = String(Math.min(360000, Math.max(20000, state.income)));

  const coverInput = el('coverCost');
  if (document.activeElement !== coverInput) coverInput.value = String(state.coverCost);

  // Breakdown cells
  el('bdLevy').textContent = formatAud(result.levy);
  el('bdLevySub').textContent = result.levyStatus === 'exempt' ? t.levyExempt
    : result.levyStatus === 'reduced' ? t.levyReduced : t.levyFull;

  el('bdMls').textContent = formatAud(result.mls);
  el('bdMlsSub').textContent = `Tier ${result.tier} · ${formatRate(result.mlsRate)}`;

  const netEl = el('bdNetCover');
  if (result.coverSavings >= 0) {
    netEl.textContent = '+' + formatAud(result.coverSavings);
    netEl.className = 'num accent-text';
  } else {
    netEl.textContent = '−' + formatAud(-result.coverSavings);
    netEl.className = 'num warn-text';
  }
  el('bdNetCoverSub').textContent = result.nextTierAt !== null
    ? t.nextCliffText.replace('{next}', formatAud(result.nextTierAt)).replace('{away}', formatAud(result.headroomToNext))
    : t.maxTierText;

  el('bdBreakEven').textContent = formatAud(result.breakEvenIncome);
  el('bdBreakEvenSub').textContent = t.breakEvenIncomeText.replace('{inc}', formatAud(result.breakEvenIncome));

  renderChart(result);
}

// Event wiring
for (const btn of document.querySelectorAll('[data-status]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, status: btn.dataset.status });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-sapto]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, sapto: btn.dataset.sapto === 'true' });
    saveState();
    render();
  };
}

el('childDown').onclick = () => {
  state = normalizeConfig({ ...state, children: Math.max(0, state.children - 1) });
  saveState();
  render();
};

el('childUp').onclick = () => {
  state = normalizeConfig({ ...state, children: Math.min(10, state.children + 1) });
  saveState();
  render();
};

function updateIncome(val) {
  state = normalizeConfig({ ...state, income: val });
  saveState();
  render();
}

el('incomeDown').onclick = () => updateIncome(Math.max(0, state.income - 5000));
el('incomeUp').onclick = () => updateIncome(Math.min(1000000, state.income + 5000));
el('income').oninput = () => {
  const v = Number(el('income').value);
  if (Number.isFinite(v) && v >= 0) updateIncome(v);
};
el('income').onblur = () => { el('income').value = String(state.income); };
el('incomeRange').oninput = () => updateIncome(Number(el('incomeRange').value));

function updateCover(val) {
  state = normalizeConfig({ ...state, coverCost: val });
  saveState();
  render();
}

el('coverDown').onclick = () => updateCover(Math.max(0, state.coverCost - 100));
el('coverUp').onclick = () => updateCover(Math.min(20000, state.coverCost + 100));
el('coverCost').oninput = () => {
  const v = Number(el('coverCost').value);
  if (Number.isFinite(v) && v >= 0) updateCover(v);
};
el('coverCost').onblur = () => { el('coverCost').value = String(state.coverCost); };

// Direct click/scrub on SVG chart
function scrubSvg(clientX) {
  const svg = el('cliffSvg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  if (!rect.width) return;
  const svgX = ((clientX - rect.left) / rect.width) * 640;
  const ratio = Math.max(0, Math.min(1, (svgX - 56) / (640 - 56 - 20)));
  const raw = activeChartBounds.minX + ratio * (activeChartBounds.maxX - activeChartBounds.minX);
  updateIncome(Math.round(raw / 1000) * 1000);
}

el('cliffSvg').addEventListener('pointerdown', e => {
  scrubSvg(e.clientX);
});

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = evaluateMedicare(state);
  const impact = res.coverSavings >= 0
    ? `Cover saves ${formatAud(res.coverSavings)}/yr`
    : `Cover costs ${formatAud(-res.coverSavings)}/yr more`;
  const text = t.summaryTemplate
    .replace('{status}', res.thresholds.isFamily ? t.statusFamily : t.statusSingle)
    .replace('{children}', String(state.children))
    .replace('{income}', formatAud(state.income))
    .replace('{cover}', formatAud(state.coverCost))
    .replace('{levy}', formatAud(res.levy))
    .replace('{tier}', String(res.tier))
    .replace('{rate}', formatRate(res.mlsRate))
    .replace('{mls}', formatAud(res.mls))
    .replace('{total}', formatAud(res.totalMedicare))
    .replace('{impact}', impact)
    .replace('{breakEven}', formatAud(res.breakEvenIncome));
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    }
  } catch {}
  showToast(t.copyFallback);
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
