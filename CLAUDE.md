# 給 Claude 的說明

這是 2026/12/16–12/23 關西・四國・廣島旅行的手機網站，部署在 GitHub Pages（main 分支根目錄）。使用者在旅途中會用手機請你修改。

## 規則
- 一律用台灣繁體中文回覆與撰寫內容（使用者看不懂簡體字）。
- 旅客稱呼：Grace（持 JR 瀨戶內地區鐵路周遊券，12/17～12/23）、Paul（留學生，無周遊券，自行買票）。
- 不要放護照號碼、英文全名等個資。
- 改完直接 commit 並推到 main，網站才會更新；推完告訴使用者約 1～2 分鐘後重新整理。

## 檔案
- `data.js`：行程、住宿、交通、預約資料、清單。絕大多數修改只改這裡。
- `window.js`：綠色窗口頁（`window.html`）的票卡與日文句子。
- `app.js`、`style.css`、`index.html`：主網站的程式與樣式。
- `sw.js`：離線快取。**每次修改任何檔案後，把第一行的 `shikoku2026-vN` 版本號加 1**，手機才會拿到新版。

## 修改後檢查
- `node -e "require('vm').runInThisContext(require('fs').readFileSync('data.js','utf8'))"` 確認 data.js 沒有語法錯誤。
