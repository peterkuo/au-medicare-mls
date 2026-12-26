# AU Medicare Levy & MLS (`au-medicare-mls`)

- 適用地區分類：**（A）類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 代碼 `data-region="AU"`（Australia）。
- 適用規則與版本：目前為 **`v001 · Beta`**（`version.js` 維持 `v001`），Beta 期採 `[en]` 單語介面（首選語系不支援時自動回退 `en`）；`tools/directory-names.json` 已填齊全部 18 語系在地名稱；轉正移除 `Beta` 標記前須補齊全 18 語系 UI 與 5 角色黑盒假人驗貨（Persona QA）。
- 法規常數來源：澳洲稅務局（ATO）**FY 2025–26** Medicare Levy（2% 及低收入減免階段門檻，含 SAPTO）與 Medicare Levy Surcharge（MLS 0% / 1.00% / 1.25% / 1.50% 單身／家庭級距與第 2 名起受扶養子女每位 `+$1,500` 門檻調整）。
- 導流配置：依 `R053` 屬純個人／家庭試算工具，`#share` 置於「？」說明彈窗頂端；`#moreApps` 與 `#feedback` 置於「？」說明彈窗底部，主頁零導流按鈕。
- 開發、編輯、預覽與發布須遵循上層 `../webapp-kit/AGENTS.md` 及對應鎖定規範。
