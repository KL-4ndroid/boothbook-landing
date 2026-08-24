# Féria Landing Page

Féria｜出攤筆記的官方產品落地頁，使用 Next.js 與 Tailwind CSS。首頁以安靜、可信任的節奏，帶市集品牌經營者從出攤問題、完整工作循環走到可親手驗證的公開 Demo。

## 目前公開敘事

- 產品定位：為市集品牌打造的營運工具。
- 核心流程：市集安排、營業模式、快速成交、市集筆記、成交照片與營運回顧。
- 訂閱方向：Free、Pro、Team；正式價格尚未公開。
- Team 敘事：夥伴可共同協助現場銷售與紀錄；不宣稱依夥伴拆分個別銷售業績。
- 分析邊界：資料不足時清楚說明目前不能下結論。

落地頁不得把任何訂閱、付款或尚未存在的功能描述成已正式提供。

## 產品畫面

`public/screenshots/` 與 `public/product/` 內的圖片擷取自 Féria 主專案公開 demo，使用範例資料；首頁以 responsive 首頁畫面與三組真實產品證據為主要敘事素材。

更新圖片時應從 canonical 公開 demo 擷取，不得使用真實帳號或客戶資料。`@3x` 只能增加實體像素，必須與 `382×826` 的 1x 畫面保持相同 CSS 構圖；不得使用 CSS crop 掩飾放大、截斷或錯誤的來源素材。

三組 Product Proof 會在來源逐張驗證完整後，使用各自的 focused editorial viewport 顯示關鍵營運資訊。

Open Graph 圖的「把每一次出攤，收進日常裡。」作為 evergreen 分享主張；首頁 Hero 的「每一次出攤，都值得留下來。」是當前 campaign line。未有另行核准的高品質 OG 視覺前，保留現有圖像與如實 alt。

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

正式提交前應再檢查：

- 1440×900、1024×768、390×844 與 360px 寬度。
- 首屏 CTA、下一段露出與全頁水平溢位。
- 互動劇場的滑鼠／鍵盤 tabs、新增市集、現場互動、NT$480 成交、跨階段同步與 reset。
- 唯一 `main`、唯一 `h1`、focus、ARIA、reduced motion 與圖片替代文字。
- console error、內外部連結，以及所有公開方案與 Team 邊界敘述。

瀏覽器驗收完成後應停止本機 dev server，不留下背景程序。
