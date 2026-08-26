import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createInitialState, demoReducer as reduce, getSummary, validateSale, validateMarket, PAYMENTS, INTERACTIONS } from '../components/landing-demo/demo-state.mjs';

const sale = (state, patch = {}) => reduce(reduce(state, { type: 'SALE_DRAFT', patch: { amount: '480', payment: '現金', cost: '210', ...patch } }), { type: 'COMPLETE_SALE' });
const market = { name: '秋日手作小聚', location: '台北・華山文創園區', date: '2026-09-20', start: '11:00', end: '19:00', note: '桌布' };

test('initial facts are calculated from receipts, not independent display totals', () => {
  assert.deepEqual(getSummary(createInitialState()), { revenue: 1660, productCost: 665, fixedCost: 300, missingCosts: 0, profit: 695, deals: 4, interactions: 8 });
});
test('completed sale connects income, deals, cost, recent receipt, and progress', () => {
  const before = createInitialState(); const after = sale(before);
  assert.equal(getSummary(after).revenue, 2140);
  assert.equal(getSummary(after).deals, 5);
  assert.equal(getSummary(after).profit, 965);
  assert.equal(after.sales[0].amount, 480);
  assert.equal(after.sales[0].photo, null);
  assert.equal(after.sales[0].id, after.lastSaleId);
  assert.equal(after.progress.sale, true);
  assert.equal(after.progress.review, false);
  assert.equal(reduce(after, { type: 'VIEW_REVIEW' }).progress.review, true);
  assert.equal(before.sales.length, 4);
});
test('unknown cost never becomes zero or a fixed revenue percentage', () => {
  const result = getSummary(sale(createInitialState(), { cost: '' }));
  assert.equal(result.missingCosts, 1);
  assert.equal(result.profit, null);
  assert.equal(result.productCost, 665);
  assert.equal(getSummary(sale(createInitialState(), { cost: '0' })).profit, 1175);
});
test('all supported payments survive the complete-sale path', () => {
  for (const payment of PAYMENTS) assert.equal(sale(createInitialState(), { payment }).sales[0].payment, payment);
});
test('invalid sale values do not mutate receipts or announce success', () => {
  for (const amount of ['', '0', '-1', '480.5', 'abc', '1000000', '1e3', ' 480 ', 'NaN']) {
    const before = createInitialState(); const after = sale(before, { amount });
    assert.equal(after.sales, before.sales);
    assert.ok(after.saleErrors.amount);
    assert.equal(after.lastSaleId, null);
    assert.equal(after.progress.sale, false);
  }
  assert.ok(validateSale({ amount: '1', cost: '-1', payment: '現金' }).cost);
  assert.ok(validateSale({ amount: '1', cost: '', payment: 'unknown' }).payment);
  assert.deepEqual(validateSale({ amount: '999999', cost: '999999', payment: '現金' }), {});
});
test('repeated submission cannot duplicate the completed receipt', () => {
  const after = sale(createInitialState());
  assert.equal(reduce(after, { type: 'COMPLETE_SALE' }).sales.length, 5);
  const second = sale(after, { amount: '180' });
  assert.equal(second.sales.length, 6);
  assert.notEqual(second.sales[0].id, second.sales[1].id);
});
test('create market validates and adds only to preparing list', () => {
  const before = createInitialState();
  const after = reduce(reduce(before, { type: 'MARKET_DRAFT', patch: { ...market, name: ' 秋日手作小聚 ' } }), { type: 'ADD_MARKET' });
  assert.equal(after.markets.length, 3);
  assert.equal(after.markets[2].name, market.name);
  assert.equal(after.markets[2].status, 'preparing');
  assert.equal(after.markets[2].id, after.addedMarketId);
  assert.equal(after.marketDraft.name, '');
  assert.equal(before.markets.length, 2);
  for (const date of ['', '2026-02-30', '2025-02-29', '2026-13-01', 'junk']) assert.ok(validateMarket({ ...market, date }).date);
  assert.deepEqual(validateMarket({ ...market, date: '2028-02-29' }), {});
  assert.ok(validateMarket({ ...market, name: '  ' }).name);
  assert.ok(validateMarket({ ...market, location: '' }).location);
  assert.ok(validateMarket({ ...market, end: '10:00' }).time);
  assert.ok(validateMarket({ ...market, start: '25:00' }).time);
  assert.equal(reduce(before, { type: 'ADD_MARKET' }).markets.length, 2);
});
test('interaction categories match formal UI and update without changing sales', () => {
  assert.deepEqual(INTERACTIONS, ['看看', '詢問', '後續聯絡']);
  const before = createInitialState(); const after = reduce(before, { type: 'INTERACT', label: '詢問' });
  assert.equal(after.interactions.詢問, 4);
  assert.equal(after.activities[0].label, '詢問');
  assert.equal(getSummary(after).interactions, 9);
  assert.equal(after.sales, before.sales);
  assert.equal(reduce(before, { type: 'INTERACT', label: 'invalid' }), before);
});
test('notes and todos preserve text, skip whitespace, and toggle independently', () => {
  let state = createInitialState();
  state = reduce(state, { type: 'NOTE_DRAFT', value: '  補上杯墊  ' });
  state = reduce(state, { type: 'ADD_NOTE' });
  assert.equal(state.notes[0].text, '補上杯墊');
  assert.equal(state.noteDraft, '');
  const unchanged = reduce(state, { type: 'ADD_NOTE' });
  assert.equal(unchanged, state);
  state = reduce(reduce(state, { type: 'TODO_DRAFT', value: '補包材' }), { type: 'ADD_TODO' });
  const id = state.todos[1].id;
  state = reduce(state, { type: 'TOGGLE_TODO', id });
  assert.equal(state.todos[1].done, true);
  assert.equal(state.todos[0].done, false);
});
test('drafts survive unrelated stage actions; reset restores all session data', () => {
  let state = reduce(createInitialState(), { type: 'MARKET_DRAFT', patch: market });
  state = reduce(state, { type: 'SALE_DRAFT', patch: { amount: '320' } });
  state = reduce(state, { type: 'VIEW_REVIEW' });
  assert.equal(state.progress.review, false);
  assert.equal(state.marketDraft.name, market.name);
  assert.equal(state.saleDraft.amount, '320');
  state = reduce(state, { type: 'COMPLETE_SALE' });
  state = reduce(state, { type: 'INTERACT', label: '看看' });
  state = reduce(state, { type: 'RESET' });
  const initial = createInitialState();
  assert.deepEqual({ ...state, announcement: initial.announcement }, initial);
});
test('demo source has no backend, storage, upload, or old external demo dependency', () => {
  const model = readFileSync(new URL('../components/landing-demo/demo-state.mjs', import.meta.url), 'utf8');
  const component = readFileSync(new URL('../components/landing-demo/LandingDemo.jsx', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../app/page.jsx', import.meta.url), 'utf8');
  assert.doesNotMatch(model + component, /\b(fetch|XMLHttpRequest|localStorage|sessionStorage|indexedDB|supabase|sendBeacon)\b/);
  assert.doesNotMatch(component, /type=["']file["']|<iframe/);
  assert.doesNotMatch(page + component, /markit-app-mocha\.vercel\.app\/demo/);
  assert.match(component, /role="status"/);
  const css = readFileSync(new URL('../components/landing-demo/LandingDemo.module.css', import.meta.url), 'utf8');
  assert.match(css, /prefers-reduced-motion/);
});
