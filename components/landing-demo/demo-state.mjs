// Isolated, deterministic fixtures. No production IDs, network or persistence.
export const PRODUCT_URL = 'https://markit-app-mocha.vercel.app/';
export const PAYMENTS = ['現金', '行動支付', '信用卡／轉帳', '其他'];
export const INTERACTIONS = ['看看', '詢問', '後續聯絡'];
export const PRODUCTS = [
  { name: '晨霧帆布小花袋', amount: 480, cost: 210, photo: 'canvas-floral-tote' },
  { name: '山茶花刺繡杯墊', amount: 180, cost: 65, photo: 'camellia-coasters' },
  { name: '金盞花黃銅耳環', amount: 320, cost: 110, photo: 'brass-flower-earrings' },
  { name: '海風編織小包', amount: 680, cost: 280, photo: 'sea-breeze-woven-bag' },
];
export const emptyMarketDraft = () => ({ name: '', location: '', date: '', start: '11:00', end: '19:00', note: '' });
export const emptySaleDraft = () => ({ amount: '', payment: '現金', cost: '' });
export const money = value => `NT$${value.toLocaleString('zh-TW')}`;

export function createInitialState() {
  return {
    nextId: 10,
    markets: [
      { id: 'sample-live', name: '夏日手作散步市集', location: '台北・松山文創園區', date: '2026-08-26', start: '11:00', end: '19:00', status: 'active', note: '由南向入口進場，記得準備延長線與展示架。' },
      { id: 'sample-next', name: '河畔日和小市集', location: '新北・淡水金色水岸', date: '2026-09-12', start: '14:00', end: '20:00', status: 'preparing', note: '傍晚需要照明與防風夾。' },
    ],
    sales: PRODUCTS.map((product, index) => ({ ...product, id: `sample-sale-${index}`, payment: PAYMENTS[index % 3], time: `14:${10 + index * 5}`, fresh: false })).reverse(),
    interactions: { 看看: 4, 詢問: 3, 後續聯絡: 1 },
    activities: [{ id: 'sample-activity', label: '詢問', detail: '顧客互動', time: '14:28' }],
    notes: [{ id: 'sample-note', text: '下午人潮增加，前排補上杯墊與小花袋。', time: '14:20' }],
    todos: [{ id: 'sample-todo', text: '收攤前確認剩餘包材', done: false }],
    fixedCost: 300,
    marketDraft: emptyMarketDraft(), saleDraft: emptySaleDraft(), noteDraft: '', todoDraft: '',
    saleErrors: {}, marketErrors: {}, lastSaleId: null, addedMarketId: null,
    progress: { markets: false, live: false, sale: false, review: false },
    announcement: '基礎 Demo 已準備完成，使用範例資料，不需註冊。',
  };
}

const validWhole = value => /^(0|[1-9]\d{0,5})$/.test(String(value));
export function validateSale(draft) {
  const errors = {};
  if (!validWhole(draft.amount) || Number(draft.amount) <= 0) errors.amount = '請輸入 1–999,999 的整數金額。';
  if (!PAYMENTS.includes(draft.payment)) errors.payment = '請選擇付款方式。';
  if (draft.cost !== '' && !validWhole(draft.cost)) errors.cost = '成本請填 0–999,999 的整數，也可以稍後補。';
  return errors;
}

export function validateMarket(draft) {
  const errors = {};
  if (!draft.name.trim() || draft.name.length > 60) errors.name = '請填寫市集名稱，最多 60 字。';
  if (!draft.location.trim() || draft.location.length > 100) errors.location = '請填寫地點，最多 100 字。';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(draft.date) && new Date(`${draft.date}T00:00:00Z`);
  if (!date || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== draft.date) errors.date = '請選擇有效日期。';
  const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (!timePattern.test(draft.start) || !timePattern.test(draft.end) || draft.end <= draft.start) errors.time = '此示範使用單日營業，結束時間需晚於開始時間。';
  return errors;
}

export function getSummary(state) {
  const revenue = state.sales.reduce((sum, sale) => sum + sale.amount, 0);
  const productCost = state.sales.reduce((sum, sale) => sum + (sale.cost ?? 0), 0);
  const missingCosts = state.sales.filter(sale => sale.cost === null).length;
  return {
    revenue, productCost, fixedCost: state.fixedCost, missingCosts,
    profit: missingCosts ? null : revenue - productCost - state.fixedCost,
    deals: state.sales.length,
    interactions: Object.values(state.interactions).reduce((sum, count) => sum + count, 0),
  };
}

export function demoReducer(state, action) {
  const id = `demo-${state.nextId}`;
  // A fixed scenario clock makes the demo available outside real trading hours.
  const time = `15:${String(state.nextId % 60).padStart(2, '0')}`;
  switch (action.type) {
    case 'RESET': return { ...createInitialState(), announcement: '已重新開始，所有範例資料與輸入已復原。' };
    case 'SALE_DRAFT': return { ...state, saleDraft: { ...state.saleDraft, ...action.patch }, saleErrors: {}, lastSaleId: null };
    case 'MARKET_DRAFT': return { ...state, marketDraft: { ...state.marketDraft, ...action.patch }, marketErrors: {} };
    case 'NOTE_DRAFT': return { ...state, noteDraft: action.value.slice(0, 240) };
    case 'TODO_DRAFT': return { ...state, todoDraft: action.value.slice(0, 100) };
    case 'COMPLETE_SALE': {
      const errors = validateSale(state.saleDraft);
      if (Object.keys(errors).length) return { ...state, saleErrors: errors, announcement: '尚未完成成交，請檢查金額與成本。' };
      const { amount, cost, payment } = state.saleDraft;
      const sale = { id, name: '快速金額成交', amount: Number(amount), cost: cost === '' ? null : Number(cost), payment, time, photo: null, fresh: true };
      return { ...state, nextId: state.nextId + 1, sales: [sale, ...state.sales], saleDraft: emptySaleDraft(), saleErrors: {}, lastSaleId: id,
        progress: { ...state.progress, sale: true, review: false }, announcement: `已記錄 ${money(sale.amount)}，${payment}。收入與成交紀錄已更新。` };
    }
    case 'ADD_MARKET': {
      const errors = validateMarket(state.marketDraft);
      if (Object.keys(errors).length) return { ...state, marketErrors: errors, announcement: '尚未建立市集，請檢查必填欄位。' };
      const market = { ...state.marketDraft, id, name: state.marketDraft.name.trim(), location: state.marketDraft.location.trim(), status: 'preparing' };
      return { ...state, nextId: state.nextId + 1, markets: [...state.markets, market], marketDraft: emptyMarketDraft(), marketErrors: {}, addedMarketId: id,
        progress: { ...state.progress, markets: true }, announcement: `${market.name} 已加入待準備列表。` };
    }
    case 'INTERACT': {
      if (!INTERACTIONS.includes(action.label)) return state;
      return { ...state, nextId: state.nextId + 1, interactions: { ...state.interactions, [action.label]: state.interactions[action.label] + 1 },
        activities: [{ id, time, label: action.label, detail: '顧客互動' }, ...state.activities].slice(0, 8),
        progress: { ...state.progress, live: true }, announcement: `已記錄一次${action.label}，共 ${state.interactions[action.label] + 1} 次。` };
    }
    case 'ADD_NOTE': {
      const text = state.noteDraft.trim();
      if (!text) return state;
      return { ...state, nextId: state.nextId + 1, noteDraft: '', notes: [{ id, text, time }, ...state.notes], progress: { ...state.progress, live: true }, announcement: '交接筆記已加入這場市集。' };
    }
    case 'ADD_TODO': {
      const text = state.todoDraft.trim();
      if (!text) return state;
      return { ...state, nextId: state.nextId + 1, todoDraft: '', todos: [...state.todos, { id, text, done: false }], announcement: '現場待辦已新增。' };
    }
    case 'TOGGLE_TODO': return { ...state, todos: state.todos.map(todo => todo.id === action.id ? { ...todo, done: !todo.done } : todo), announcement: '待辦狀態已更新。' };
    case 'VIEW_REVIEW': return state.progress.sale ? { ...state, progress: { ...state.progress, review: true } } : state;
    default: return state;
  }
}
