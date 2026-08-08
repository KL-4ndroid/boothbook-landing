# Féria Landing Page

Féria｜出攤筆記的官方產品落地頁，使用 Next.js 與 Tailwind CSS。

## 目前公開敘事

- 產品定位：為市集品牌打造的營運工具。
- 核心流程：營業模式、快速成交、市集筆記、成交照片與營運回顧。
- 訂閱方向：Free、Pro、Team；正式價格尚未公開。
- Team 敘事：夥伴可共同協助現場銷售與紀錄；不宣稱依夥伴拆分個別銷售業績。

落地頁不得把任何訂閱、付款或尚未存在的功能描述成已正式提供。

## 產品畫面

`public/product/` 內的圖片擷取自 Féria 主專案公開 demo，使用範例資料；首頁以這些真實產品畫面為主要敘事素材。

更新圖片時應從 canonical 公開 demo 擷取，不得使用真實帳號或客戶資料。

## 本機開發

```powershell
npm.cmd install
npm.cmd run dev
```

預設網址：`http://localhost:3000`

正式環境請設定 `NEXT_PUBLIC_SITE_URL`，供 Open Graph 分享圖產生正確網址。

## 驗證

```powershell
npm.cmd run lint
npm.cmd run build
```

正式提交前應再檢查 desktop 與 mobile viewport、水平溢位、console error、連結與唯一 `main` landmark。
