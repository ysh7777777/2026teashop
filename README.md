# 2026teashop

春水堂班級點飲料網站，依 `menu.jpg` 製作，包含點餐頁與目前訂單頁。

## Google Sheet / Apps Script 設定

1. 建立試算表：`2026手搖飲點餐記錄`。
2. 在「擴充功能 → Apps Script」貼上 `Code.gs`，儲存後先執行一次 `setupSheet` 並授權。
3. 部署為「網頁應用程式」，執行身分選擇自己，存取權選擇所有人；複製部署網址。
4. 將網址填入 `app.js` 的 `APPS_SCRIPT_URL`，重新部署網站。

訂單資料欄位：時間、姓名、飲料、尺寸、飲品、甜度、冰量、備註、價格。

GitHub Pages 網址：https://ysh7777777.github.io/2026teashop/
