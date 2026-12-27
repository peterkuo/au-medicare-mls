# 專案交接（au-medicare-mls）

## 目標與使用情境
- **專案識別**：`au-medicare-mls`（顯示名稱：`AU Medicare Levy & MLS` / 中文：`澳洲 Medicare Levy 與 MLS`）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 `data-region="AU"`（Australia）。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。
- **核心情境**：協助澳洲報稅人快速試算 FY 2025–26 的 2% Medicare Levy（含低收入減免與 SAPTO）、Medicare Levy Surcharge（MLS 1% / 1.25% / 1.5% 懸崖級距與受扶養子女門檻調整），並與私人住院保險年費比較損益兩平點。

## 使用者已確認的偏好、專案例外及原因
- 由「國家特化 App 發想員（第二期）」批次產線派工，已預先核准實作與本機提交（**不含 GitHub 建倉或推送**）。
- **GH 單線發布解耦**：**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（預期公開倉 `peterkuo/au-medicare-mls`，Pages 網址 `https://peterkuo.github.io/au-medicare-mls/`，公開清單須標記 `data-region="AU"` 並保留 `Beta` 標籤）。
- **Beta 單語設定**：UI 支援 `[en]`（首選語系不支援時一律回退 `en`）；`tools/directory-names.json` 已備齊全 18 語系在地名稱。
- **導流配置（R053）**：純個人／家庭試算工具，`#share` 置於「？」彈窗頂端；`#moreApps` 與 `#feedback` 置於「？」彈窗底部，主頁零導流連結。

## 檔案分工、資料保存、版本與快取機制
- `calc.js`：純運算核心（ATO FY 2025–26 常數、2% Levy 減免、MLS 懸崖級距、損益兩平計算與圖表曲線）。
- `app.js`：DOM 互動、SVG 圖表繪製與點擊拖曳、`localStorage`（`au-medicare-mls.state.v1` 與 `au-medicare-mls.language`，皆以 `try/catch` 包裝並帶 `schemaVersion: 1`）、Top Layer `#toast`（`popover="manual"`）與 4.2 秒 Reset Undo、`window.onerror`/`unhandledrejection` 邊界處理。
- `locales.js`：英文詞彙表與 `matchLanguage` / `detectLanguage` 回退邏輯。
- `site.js` / `sw.js` / `download.js` / `versions.js` / `version.js`：雙模式快取隔離（`manual` vs `browser`）、離線下載、歷史版本按需載入與 GoatCounter 公開頁計數。

## 單檔離線版產生與驗收、授權和素材來源
- 以 `node tools/prepare-preview.mjs` 執行 `tools/offline.mjs` 產出零外部 CDN 的單檔 `offline.html`。
- `tools/verify.mjs` 精確白名單僅放行 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）。
- 全站採 MIT 授權（TaiOne），圖示由 `tools/icons.mjs` 程式繪製 PNG，介面圖示為內聯線條 SVG，字體採系統字型。

## 本次更新的通用偏好與範本同步狀態
- 依據 2026-12-27 最新 `webapp-kit` 規範建立，`.webapp-kit` 與 `docs/WEBAPP-RULES.md` 已同步。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 清單**：待完成本機 `catalog.mjs --add au-medicare-mls "AU Medicare Levy & MLS"` 登記。
- **GitHub 公開目錄**：尚未建倉／推送；**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`（帶 `data-region="AU"`）**。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 本機分支：`main`（尚未設定遠端 `origin`，待 GH 發布員統一建倉與推送）。
- 預期正式網址：`https://peterkuo.github.io/au-medicare-mls/`（`main` 根目錄部署）。

## 已測項目與結果、實機待測項目
- 詳見本輪驗收紀錄：`tools/icons.mjs`、`tools/prepare-preview.mjs`、`node --test tools/verify.mjs`、`stability-lint.mjs --strict`、`stability-smoke.mjs` 皆全數通過後提交。
- 待轉正（移除 `Beta`）前補做：全 18 語系 UI 翻譯、5 角色黑盒假人驗貨（Persona QA）、iOS/Android 實機安裝測試。

## 已知限制與下一步
- 本機僅計算單一財政年度（FY 2025–26）標準全年度未投保 vs 全年度投保對照；不涵蓋部分天數投保按日比例（pro-rata days）與配偶分開報稅明細。
- 下一步：交由「GH 發布員」依 75 秒間隔單線排隊建倉、推送 `main`、啟用 GitHub Pages 並投遞 `directory-queue`。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T19:00:00.067Z
- **GitHub 儲存庫**：https://github.com/peterkuo/au-medicare-mls（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/au-medicare-mls/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs au-medicare-mls --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
