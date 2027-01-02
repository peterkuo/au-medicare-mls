'use strict';

const messages = {
  en: {
    title: 'AU Medicare Levy & MLS Calculator (FY 2026–27)',
    skipToMain: 'Skip to calculator',
    appName: 'AU Medicare Levy & MLS (FY 2026–27)',
    appSub: 'ATO 2% Levy · MLS $105k/$123k/$164k Single · $210k/$246k/$328k Family',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone single-file HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'ATO FY 2026–27 (1 Jul 2026 – 30 Jun 2027): 2% Levy · MLS Single $105k/$123k/$164k · Family $210k/$246k/$328k (+$1,500/child after 1st)',
    msTotal: 'Total Medicare',
    msLevy: '2% Levy',
    msMls: 'MLS Surcharge',
    inputsHeading: 'Income, Household & Hospital Cover (FY 2026–27)',
    resetBtn: 'Reset',
    presetSingle110k: 'Single $110k',
    presetSingle140k: 'Single $140k',
    presetFamily250k: 'Family $250k (2 kids)',
    presetCovered140k: 'Covered $140k',
    lblIncome: 'Income for MLS (AUD)',
    hintIncome: 'Annual income for MLS purposes (0–10,000,000 AUD, ungrouped): taxable income + reportable fringe benefits + net investment losses + reportable super.',
    lblStatus: 'Household Status',
    statusSingle: 'Single',
    statusFamily: 'Family / Couple',
    hintStatus: 'Single taxpayers with 1 or more dependent children are assessed under ATO family MLS thresholds.',
    lblChildren: 'Dependent Children',
    hintChildren: 'Integer 0–10. Family MLS thresholds rise by A$1,500 for each dependent child after the 1st.',
    lblCover: 'Private Hospital Cover',
    coverNo: 'No hospital cover',
    coverYes: 'Has hospital cover',
    hintCover: 'Appropriate private patient hospital cover for the full year exempts you from MLS (0%).',
    lblCoverCost: 'Hospital Cover Cost (AUD/yr)',
    hintCoverCost: 'Annual private hospital insurance premium (0–50,000 AUD, ungrouped) to compare against MLS.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'FY 2026–27 Medicare Levy & MLS Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiTotal: 'Total Medicare Payable',
    kpiLevy: '2% Standard Levy',
    kpiMls: 'MLS Surcharge Payable',
    kpiCoverImpact: 'Cover vs MLS Savings',
    breakdownHeading: 'Itemized ATO FY 2026–27 Breakdown',
    rowThresholdMode: 'MLS Threshold Table Applied',
    rowThresholds: 'FY 2026–27 Thresholds (T1 / T2 / T3)',
    rowLevy: 'Standard Medicare Levy (2.00%)',
    rowMlsTier: 'Applicable MLS Tier & Rate',
    rowMls: 'Medicare Levy Surcharge (MLS)',
    rowTotalMedicare: 'Total Medicare Levy + MLS',
    rowEffectiveRate: 'Effective Total Medicare Rate',
    rowMlsIfUncovered: 'MLS Without Hospital Cover',
    rowTotalWithCover: '2% Levy + Hospital Cover Cost',
    rowCoverSavings: 'Net Savings With Hospital Cover',
    modeSingle: 'Single thresholds',
    modeFamily: 'Family thresholds',
    tier0Exempt: 'Base Tier 0 (0.00% — Exempt)',
    tier0Covered: 'Exempt (0.00% — Private Hospital Cover)',
    tier1Label: 'Tier 1 (1.00%)',
    tier2Label: 'Tier 2 (1.25%)',
    tier3Label: 'Tier 3 (1.50%)',
    stExemptCover: 'Private hospital cover held — MLS is A$0.00 (only 2% Medicare Levy applies).',
    stTier0Ok: 'Income is at or below the FY 2026–27 MLS threshold — no MLS applies.',
    stCoverSaves: 'Private hospital cover costs less than the MLS surcharge at this income.',
    stMlsCheaper: 'MLS applies at this income, and paying MLS is currently cheaper than the entered cover premium.',
    errInvalidInput: 'Check highlighted input — enter valid ungrouped AUD amounts (0–10,000,000) and integer children (0–10).',
    sourcesHeading: 'Legal Basis (FY 2026–27) & Scope Limits',
    caveatText: 'Offline estimate of Australia ATO FY 2026–27 standard 2% Medicare Levy and indexed MLS thresholds (effective 1 Jul 2026 – 30 Jun 2027). Excludes retrospective low-income/SAPTO shade-in reductions, part-year cover pro-rating, LHC loading, and PHI rebate tiers. Not formal tax advice.',
    aboutBody: '100% offline Australia ATO FY 2026–27 Medicare Levy & MLS calculator with indexed Single ($105k/$123k/$164k) and Family ($210k/$246k/$328k + $1,500/child after 1st) thresholds and private hospital cover comparison. Zero network tracking.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates…',
    latest: 'Already on the latest version.',
    updated: 'Updated — reload to use the new version.',
    updateFailed: 'Update check failed (offline).',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic updates).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    csvDone: 'CSV exported.',
    copyFailed: 'Clipboard blocked — copy manually below.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data is unreadable or corrupted.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear data & reset inputs',
    clearFailedNotice: 'Could not clear browser storage — retry below.',
    retryClear: 'Retry clear',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '澳洲 Medicare Levy 與 MLS 試算 (FY 2026–27)',
    skipToMain: '跳至試算表單',
    appName: '澳洲 Medicare Levy 與 MLS (FY 2026–27)',
    appSub: 'ATO 2% 基本稅 · MLS 單身 $105k/$123k/$164k · 家庭 $210k/$246k/$328k',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載單檔離線 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '澳洲 ATO FY 2026–27（2026-07-01 至 2027-06-30）：2% 基本稅 · MLS 單身 $105k/$123k/$164k · 家庭 $210k/$246k/$328k（第 2 名起每名子女 +$1,500）',
    msTotal: '總稅額',
    msLevy: '2% 基本稅',
    msMls: 'MLS 附加稅',
    inputsHeading: '所得、家庭與住院保險條件 (FY 2026–27)',
    resetBtn: '重設',
    presetSingle110k: '單身 $110k',
    presetSingle140k: '單身 $140k',
    presetFamily250k: '家庭 $250k (2童)',
    presetCovered140k: '有保 $140k',
    lblIncome: 'MLS 認定年所得（AUD）',
    hintIncome: 'MLS 認定年所得（0–10,000,000 AUD，勿填千分位逗號）：應稅所得＋附帶福利＋投資淨虧損＋申報退休金。',
    lblStatus: '家庭狀態',
    statusSingle: '單身',
    statusFamily: '家庭／伴侶',
    hintStatus: '依 ATO 規定，扶養 1 名以上受扶養子女之單親家庭適用家庭 MLS 門檻。',
    lblChildren: '受扶養子女人數',
    hintChildren: '整數 0–10。家庭 MLS 各級門檻自第 2 名受扶養子女起，每名增加 A$1,500。',
    lblCover: '私人住院保險狀態',
    coverNo: '無私人住院險',
    coverYes: '有私人住院險',
    hintCover: '全年度投保合格私人住院保險即可免繳 MLS（0%）。',
    lblCoverCost: '私人住院險年保費（AUD/年）',
    hintCoverCost: '輸入年保費（0–50,000 AUD，勿填逗號）以比較買保險與繳 MLS 的淨損益。',
    saveToggle: '在此瀏覽器保存',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: 'FY 2026–27 Medicare Levy 與 MLS 試算結果',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiTotal: 'Medicare 應繳總額',
    kpiLevy: '2% 標準基本稅',
    kpiMls: '應繳 MLS 附加稅',
    kpiCoverImpact: '買保險相對 MLS 淨省',
    breakdownHeading: 'ATO FY 2026–27 逐項明細',
    rowThresholdMode: '適用 MLS 門檻表',
    rowThresholds: 'FY 2026–27 門檻（T1 / T2 / T3）',
    rowLevy: '標準 Medicare Levy（2.00%）',
    rowMlsTier: '適用 MLS 級距與稅率',
    rowMls: 'Medicare Levy Surcharge（MLS）',
    rowTotalMedicare: 'Medicare Levy＋MLS 合計',
    rowEffectiveRate: '有效 Medicare 總稅率',
    rowMlsIfUncovered: '未投保時之 MLS 金額',
    rowTotalWithCover: '2% 基本稅＋私人住院險保費',
    rowCoverSavings: '投保相對繳 MLS 淨節省',
    modeSingle: '單身門檻',
    modeFamily: '家庭門檻',
    tier0Exempt: '基本級距 0（0.00% — 免徵）',
    tier0Covered: '免徵（0.00% — 已持私人住院險）',
    tier1Label: '級距 1（1.00%）',
    tier2Label: '級距 2（1.25%）',
    tier3Label: '級距 3（1.50%）',
    stExemptCover: '已投保私人住院險 — MLS 為 A$0.00（僅課徵 2% 標準 Medicare Levy）。',
    stTier0Ok: '所得未超過 FY 2026–27 MLS 門檻 — 免繳 MLS。',
    stCoverSaves: '在此所得水準下，投保私人住院險比繳交 MLS 更省錢。',
    stMlsCheaper: '此所得已達 MLS 課徵門檻，但目前輸入之保費高於應繳 MLS。',
    errInvalidInput: '請檢查標示欄位 — 請輸入正確且不含逗號的 AUD 金額（0–10,000,000）與整數子女數（0–10）。',
    sourcesHeading: 'FY 2026–27 法源依據與適用範圍',
    caveatText: '離線試算澳洲稅務局（ATO）FY 2026–27（2026-07-01 至 2027-06-30）標準 2% Medicare Levy 與最新 MLS 門檻。不含年度結束後立法調整之低所得／SAPTO 減免、非全年投保按日分攤、LHC 加費與 PHI 退稅級距，非正式稅務意見。',
    aboutBody: '100% 離線運作之澳洲 ATO FY 2026–27 Medicare Levy 與 MLS 試算工具，內建最新單身（$105k/$123k/$164k）與家庭（$210k/$246k/$328k + 第 2 名起每名子女 $1,500）門檻及私人住院險損益比較，零網路追蹤。',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '目前已是最新版本。',
    updated: '已下載新版 — 重新整理即可套用。',
    updateFailed: '檢查更新失敗（目前離線）。',
    fixedVersion: '單檔離線 HTML 快照（不自動連線更新）。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    csvDone: '已匯出 CSV。',
    copyFailed: '剪貼簿受限 — 請於下方手動複製。',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製下方文字：',
    undoNotice: '已更新欄位。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已修改已存資料。',
    reloadLatest: '重新載入最新資料',
    overwriteSaved: '覆蓋已存資料',
    corruptNotice: '瀏覽器已存資料損毀或無法讀取。',
    recoverDefaults: '修復',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除資料並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存資料 — 請重試。',
    retryClear: '重試清除',
    shareApp: "分享這個 App"
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages };
}
