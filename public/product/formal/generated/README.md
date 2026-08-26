# Féria 合成商品圖

日期：2026-08-26

生成方式：內建 imagegen，四個獨立生成工作；未使用 CLI/API fallback。

用途：正式版測試帳號的商品封面／成交照片候選，不是介面截圖，也不是真實客戶營運證據。

依 imagegen 的產品圖工作流程統一了背景、自然光與手機縮圖構圖。每張原圖已保存至本專案，無需依賴生成工具的預設目錄。

## 檔案

| 商品 | 原始 PNG | 上傳用 JPEG | 生成來源檔名 |
| --- | --- | --- | --- |
| 晨霧帆布小花袋 | `canvas-floral-tote.png` | `canvas-floral-tote-upload.jpg` | `exec-5bb7f375-309b-4c0b-8fdc-d779de61d948.png` |
| 山茶花刺繡杯墊 | `camellia-coasters.png` | `camellia-coasters-upload.jpg` | `exec-5b66bdf2-9ccb-40ec-a488-ad55456e0c46.png` |
| 金盞花黃銅耳環 | `brass-flower-earrings.png` | `brass-flower-earrings-upload.jpg` | `exec-ffaab6aa-3927-44de-8a38-987626079c9f.png` |
| 海風編織小包 | `sea-breeze-woven-bag.png` | `sea-breeze-woven-bag-upload.jpg` | `exec-20c7fb51-1ead-4972-9a2a-668780b5b32a.png` |

原始 PNG：1254×1254。上傳 JPEG：1200×1200、品質 88，已移除附加 metadata；保留原始圖，不覆蓋。

本次頁內 Demo 提交僅包含四張實際使用的 JPEG 與本說明；原始 PNG 保留在本機，不作為網頁執行時依賴。

## 實際使用狀態

- 商品封面：正式 UI 顯示「需要 Pro 方案」，尚未上傳，沒有繞過限制。
- 成交照片：星光場次三張由使用者自行上傳，實際內容為甜點與鉤織花飾，**不是本目錄這四張生成圖**。
- 四張 JPEG 已用於 landing page 原生基礎 Demo，介面明示合成範例；不代表已套用至正式產品帳號的商品封面或成交資料。部署狀態須另以發布結果核對。
- 未建立虛構推薦、品牌授權或真實銷售數字。若公開使用，應與測試資料／示意場景身分一致。

## 最終提示規格集

以下是依本次生成內容整理、供日後延續同風格的 prompt spec，不是逐字工具呼叫日誌。四張均無參考輸入圖片。

### 共通規格

```text
Use case: product-mockup
Asset type: Féria mobile product cover and formal test-account photo asset
Style/medium: photorealistic artisan product photography, natural physical materials
Scene/backdrop: warm ivory limestone tabletop with restrained linen styling
Composition/framing: square close product view, top-down or gentle three-quarter view;
centered product, clear silhouette, safe margins and legibility in small mobile cards
Lighting/mood: soft Taiwanese morning window light, calm and warm
Constraints: no people, hands, text, logos, labels, packaging, price tags or watermarks
Avoid: CGI appearance, excessive decoration, clutter, cropped product edges
```

### 晨霧帆布小花袋

```text
Subject: a handmade off-white cotton canvas mini tote bag with dusty-rose and sage
camellia embroidery, an inner pocket, realistic seams and visible canvas texture.
Show the complete small tote with its handles and embroidery easy to identify.
Apply the common warm-neutral artisan product-photo specification.
```

### 山茶花刺繡杯墊

```text
Subject: two overlapping round cotton-linen camellia coasters with dusty-rose
and sage embroidery. A pale ceramic cup may sit quietly in the far background.
Prioritize the stitch texture and the complete round forms in a clean top-down view.
Apply the common warm-neutral artisan product-photo specification.
```

### 金盞花黃銅耳環

```text
Subject: one pair of matte brass calendula-flower earrings on a cream ceramic dish.
Show believable brushed-brass surfaces and realistic earring posts, no gemstones.
Keep the pair distinct and readable when reduced to a small mobile product card.
Apply the common warm-neutral artisan product-photo specification.
```

### 海風編織小包

```text
Subject: a compact woven crossbody phone bag made from natural fibers in muted
blue-green and sand tones, with a slim curved strap fully inside the frame.
Show the weaving texture and complete bag silhouette; do not add a beach scene.
Apply the common warm-neutral artisan product-photo specification.
```
