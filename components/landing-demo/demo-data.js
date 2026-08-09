export const initialMarkets = [
  { id: 'summer', name: '夏日手作散步市集', date: '7/18（六）', rawDate: '2026-07-18', location: '台北・松山文創園區', time: '11:00–19:00', status: 'active', tag: '現場營運中', revenue: 4860, deals: 12, interactions: 28, note: '午後人潮逐漸增加，帆布小花袋與檸檬塔詢問度最高。' },
  { id: 'riverside', name: '河畔日和小市集', date: '7/23（四）', rawDate: '2026-07-23', location: '新北・淡水金色水岸', time: '14:00–20:00', status: 'preparing', tag: '夜間市集準備', revenue: 0, deals: 0, interactions: 0, note: '需要準備夜間照明、防風夾與延長線。' },
  { id: 'warehouse', name: '老倉庫週末選物日', date: '8/2（日）', rawDate: '2026-08-02', location: '高雄・駁二藝術特區', time: '11:00–18:30', status: 'preparing', tag: '跨城市出攤', revenue: 0, deals: 0, interactions: 0, note: '確認物流、住宿與備貨量。' },
  { id: 'spring', name: '春風生活祭', date: '6/28（日）', location: '台中・審計新村', time: '12:00–18:00', status: 'ended', tag: '回購客帶動成長', revenue: 9280, deals: 24, interactions: 51, note: '回購客比例明顯提高。' },
  { id: 'rainy', name: '梅雨小巷市集', date: '6/14（日）', location: '台北・赤峰街', time: '11:00–18:00', status: 'ended', tag: '雨天人流不足', revenue: 2150, deals: 7, interactions: 23, note: '午後大雨讓人流提早散去。' },
  { id: 'urban', name: '城市設計選品展', date: '5/30（六）', location: '台北・華山文創園區', time: '10:30–20:00', status: 'ended', tag: '高營收但成本偏高', revenue: 16800, deals: 28, interactions: 85, note: '高攤位費與抽成壓縮利潤。' },
  { id: 'community', name: '社區晨光小聚', date: '5/17（日）', location: '新竹・將軍村', time: '09:00–14:00', status: 'ended', tag: '低人流高轉換', revenue: 6200, deals: 10, interactions: 14, note: '客群明確、停留時間長。' },
  { id: 'campus', name: '青春校園創意祭', date: '5/2（六）', location: '台南・成功大學', time: '11:00–18:00', status: 'ended', tag: '高人流低轉換', revenue: 5400, deals: 11, interactions: 96, note: '需要增加入門商品。' },
  { id: 'gratitude', name: '五月感謝生活節', date: '4/25（六）', location: '台中・勤美草悟道', time: '11:00–19:00', status: 'ended', tag: '節慶高客單', revenue: 14200, deals: 19, interactions: 32, note: '送禮需求帶動高客單組合。' },
  { id: 'pet', name: '毛孩同樂日', date: '4/12（日）', location: '新北・板橋435藝文特區', time: '10:00–17:00', status: 'ended', tag: '客群與商品不匹配', revenue: 2900, deals: 6, interactions: 48, note: '詢問多但成交少。' },
  { id: 'seaside', name: '海風慢生活市集', date: '3/29（日）', location: '基隆・正濱漁港', time: '10:00–20:00', status: 'ended', tag: '長工時中等回報', revenue: 7800, deals: 16, interactions: 44, note: '需要觀察每小時利潤。' },
  { id: 'lunar', name: '新春手感年貨集', date: '2/15（日）', location: '台北・四四南村', time: '11:00–19:00', status: 'ended', tag: '季節限定熱賣', revenue: 19800, deals: 36, interactions: 72, note: '年節限定組合熱賣。' },
  { id: 'first', name: '品牌第一次出攤', date: '1/25（日）', location: '桃園・中原文創園區', time: '11:00–18:00', status: 'ended', tag: '新品牌基準場', revenue: 3600, deals: 8, interactions: 31, note: '建立流程與觀察客群。' },
];

export const initialActivities = [
  { id: 'a1', type: 'sale', label: '售出 帆布小花袋', detail: 'NT$480・現金', time: '15:42' },
  { id: 'a2', type: 'interaction', label: '顧客追蹤 Instagram', detail: '對晨霧玻璃耳環有興趣', time: '15:35' },
  { id: 'a3', type: 'sale', label: '售出 檸檬奶油塔 ×2', detail: 'NT$360・行動支付', time: '15:18' },
  { id: 'a4', type: 'sale', label: '售出 黃銅月光項鍊', detail: 'NT$980・信用卡／轉帳', time: '14:56' },
];

export const initialSales = [
  { id: 's1', product: '帆布小花袋', amount: 480, payment: '現金', time: '15:42', photo: '/demo/sales/flower-tote.webp' },
  { id: 's2', product: '檸檬奶油塔 ×2', amount: 360, payment: '行動支付', time: '15:18', photo: '/demo/sales/lemon-tarts.webp' },
  { id: 's3', product: '晨霧玻璃耳環', amount: 620, payment: '行動支付', time: '14:38', photo: '/demo/sales/glass-earrings.webp' },
];

export const teamMembers = ['小葵・店員', '妳・品牌擁有者'];

export const productHighlights = [
  { label: '銷量第一', value: '散步城市明信片', detail: '73 件', tone: 'blue' },
  { label: '營收第一', value: '帆布小花袋', detail: 'NT$20,160', tone: 'clay' },
  { label: '利潤第一', value: '帆布小花袋', detail: 'NT$12,499', tone: 'gold' },
];
