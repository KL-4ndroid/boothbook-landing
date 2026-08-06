# Féria Landing Page

Féria｜出攤筆記的官方產品落地頁，使用 Next.js 14 與 Tailwind CSS。

## 目前公開敘事

- 產品定位：為市集品牌打造的營運工具。
- 核心流程：現場紀錄、收攤整理、可信分析、團隊協作。
- 訂閱方向：Free、Pro、Team；正式價格尚未公開。
- 發布順序：iOS App Store 與 Google Play 訂閱優先，Web 綠界定期訂閱延後。
- 權限原則：訂閱綁定 Féria 帳號，而非單一裝置。
- 長期願景：能孕育小品牌商務網路的平台；媒合與公開資料能力尚未上線。

落地頁不得把商店訂閱、Web 付款、媒合平台、照片 Production runtime 或候選價格描述成已正式提供。

## 產品畫面

`public/screenshots/` 內的圖片擷取自 Féria 主專案公開 demo，使用虛構資料：

- `feria-home-desktop.png`
- `feria-home-mobile.png`
- `feria-analytics-desktop.png`

更新圖片時應從 canonical 公開 demo 擷取，不得使用真實帳號或客戶資料。

## 本機開發

```powershell
npm.cmd install
npm.cmd run dev
```

預設網址：`http://localhost:3000`

## 驗證

```powershell
npm.cmd run lint
npm.cmd run build
```

正式提交前應再檢查 desktop 與 mobile viewport、水平溢位、console error、連結與唯一 `main` landmark。
