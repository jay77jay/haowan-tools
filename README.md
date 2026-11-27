# 好玩國際專用工具

網址：https://jay77jay.github.io/haowan-tools/

單檔網頁，所有資料只在瀏覽器裡處理，不會上傳到任何地方。

- **包材請款**：上傳售票系統匯出的銷售明細 → 依檔期規則判定每張訂單的包材 → 下載原檔加上「使用包材」欄和「包材統計」工作表（原檔的樞紐分析表、篩選、凍結窗格都保留）。
- **庫存回報**：上傳 SG 庫存匯出檔 → 品名、SKU 換回客戶原始品名 → 下載後上傳到客戶系統。

## 新增檔期

1. 把規則檔放進 `campaigns/{slug}.rules.json`（schemaVersion 1），有 SKU 對應的話放 `campaigns/{slug}.skumap.json`。
2. `node tools/build-campaigns.js`（寫進 index.html 的 CAMPAIGNS 區塊）。
3. 更新 index.html 的 `APP_VERSION`，跑部署前檢查後 push。

repo 裡**不可以**放任何訂單或庫存 Excel（含客戶個資）；測試資料放在 repo 外面。
