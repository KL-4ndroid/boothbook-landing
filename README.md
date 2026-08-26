# Féria Landing Page

Féria｜出攤筆記的產品落地頁，使用 Next.js、Tailwind CSS 與 scoped CSS Modules。首頁帶市集品牌經營者理解用途、操作頁內基礎 Demo，再前往正式版開始使用。

## 目前公開敘事

- 產品定位：為市集品牌打造的營運工具。
- 核心流程：市集安排、營業模式、快速成交、市集筆記、成交照片與營運回顧。
- 訂閱方向：Free、Pro、Team；正式價格尚未公開。
- Team 敘事：夥伴可共同協助現場銷售與紀錄；不宣稱依夥伴拆分個別銷售業績。
- 分析邊界：資料不足時清楚說明目前不能下結論。

落地頁不得把任何訂閱、付款或尚未存在的功能描述成已正式提供。

## 產品畫面

`public/screenshots/` 與 `public/product/` 內的圖片擷取自 Féria 主專案公開 demo，使用範例資料；首頁以 responsive 首頁畫面與三組真實產品證據為主要敘事素材。

使用者已授權從正式版測試帳號擷取安全的測試資料畫面；這批候選截圖與素材 manifest 目前保留在本機，未納入本次 Demo 提交。本次僅提交 `public/product/formal/generated/` 下四張已授權、實際使用的合成商品 JPEG 與來源說明。不得使用真實客戶資料；未確認公開權利與商品一致性的照片，不能替換成公開素材。`@3x` 必須來自相同 CSS 構圖的原生高密度擷取，不用插值放大或 CSS crop 掩飾來源問題。

三組 Product Proof 會在來源逐張驗證完整後，使用各自的 focused editorial viewport 顯示關鍵營運資訊。

Open Graph 圖的「把每一次出攤，收進日常裡。」作為 evergreen 分享主張；首頁 Hero 的「每一次出攤，都值得留下來。」是當前 campaign line。未有另行核准的高品質 OG 視覺前，保留現有圖像與如實 alt。

## 頁內基礎 Demo（2026-08-26）

- `components/landing-demo/LandingDemo.jsx`：四階段互動與體驗後 CTA。
- `components/landing-demo/demo-state.mjs`：獨立範例資料、驗證與 reducer；無後端、持久化或正式帳號連線。
- `components/landing-demo/LandingDemo.module.css`：正式版風格的手機工作區與 reduced-motion。
- 成交、互動、交接筆記、待辦與單場回顧共用記憶體狀態；重新整理或重新開始會還原。
- Header／Hero 指向 `#demo`；體驗後與頁尾指向正式產品首頁，不使用舊 `/demo`。
- 正式產品以首頁進入登入／註冊，不捏造 `/signup`。尚待未登入訪客的完整註冊實測。
- Demo 照片使用已授權 AI 合成商品圖，明確標示為範例；無相機、收款、上傳、同步、帳號建立或資料匯入。
- 完整範圍與回歸腳本見 `docs/native-demo-experience-plan.md`。

## 本機開發

```powershell
npm.cmd install
npm.cmd run dev
```

預設網址：`http://localhost:3000`

正式環境請設定 `NEXT_PUBLIC_SITE_URL`，供 Open Graph 分享圖產生正確網址。

## 驗證

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
```

正式提交前應再檢查：

- 1440×900、1024×768、390×844 與 360px 寬度。
- 首屏 CTA、下一段露出與全頁水平溢位。
- 互動劇場的滑鼠／鍵盤 tabs、新增市集、現場互動、NT$480 成交、跨階段同步與 reset。
- 唯一 `main`、唯一 `h1`、focus、ARIA、reduced motion 與圖片替代文字。
- console error、內外部連結，以及所有公開方案與 Team 邊界敘述。

瀏覽器驗收完成後應停止本機測試伺服器，不留下背景程序。這些指令不會發布正式站。
