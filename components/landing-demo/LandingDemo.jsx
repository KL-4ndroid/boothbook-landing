'use client';

import Image from 'next/image';
import { createContext, useContext, useEffect, useReducer, useRef, useState } from 'react';
import { PRODUCT_URL, PAYMENTS, INTERACTIONS, createInitialState, demoReducer, getSummary, money, validateMarket, validateSale } from './demo-state.mjs';
import s from './LandingDemo.module.css';

const DemoContext = createContext(null);
const useDemo = () => useContext(DemoContext);
const stages = [
  { id: 'markets', label: '安排', title: '下一場，先準備好。', description: '試著新增一場市集，把日期、地點與準備筆記留在一起。' },
  { id: 'live', label: '現場', title: '忙的時候，也記得下來。', description: '記下一次詢問、一則交接筆記，或直接試著記錄一筆成交。' },
  { id: 'sale', label: '成交', title: '記下一筆，就接起一場。', description: '輸入金額、選擇付款方式。完成後，看看收入與成交紀錄如何一起更新。' },
  { id: 'review', label: '回顧', title: '收攤後，看得更明白。', description: '剛才的成交、互動與筆記，都會出現在這場回顧。也可以打開範例照片看看。' },
];

export function InteractiveDemoTheatre() {
  const [state, dispatch] = useReducer(demoReducer, undefined, createInitialState);
  const [stage, setStage] = useState('live');
  const [workView, setWorkView] = useState('live');
  const [revision, setRevision] = useState(0);
  const panel = useRef(null);
  const screen = useRef(null);
  const current = stages.find(item => item.id === stage);
  function go(next, focus = false) {
    setStage(next);
    setWorkView(next === 'review' ? 'review' : 'live');
    if (next === 'review') dispatch({ type: 'VIEW_REVIEW' });
    if (focus) requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
  }
  useEffect(() => { screen.current?.scrollTo({ top: 0, behavior: 'instant' }); }, [stage, workView, revision]);
  function reset() {
    dispatch({ type: 'RESET' });
    setStage('live'); setWorkView('live'); setRevision(value => value + 1);
  }
  return <DemoContext.Provider value={{ state, dispatch, go, workView, setWorkView }}>
    <div className={s.demo} data-testid="embedded-demo">
      <div className={s.introBar}><span><i aria-hidden="true" /> 可操作的基礎 Demo</span><button type="button" className={s.textButton} onClick={reset}>重新開始 <span aria-hidden="true">↺</span></button></div>
      <div className={s.theatre}>
        <div className={s.guide}>
          <div className={s.stageTabs} role="tablist" aria-label="基礎 Demo 體驗階段">
            {stages.map((item, index) => <button key={item.id} type="button" role="tab" id={`demo-tab-${item.id}`} aria-selected={stage === item.id} aria-controls="demo-panel" tabIndex={stage === item.id ? 0 : -1} onClick={() => go(item.id)} onKeyDown={event => {
              let next;
              if (event.key === 'ArrowRight') next = (index + 1) % stages.length;
              if (event.key === 'ArrowLeft') next = (index + stages.length - 1) % stages.length;
              if (event.key === 'Home') next = 0;
              if (event.key === 'End') next = stages.length - 1;
              if (next === undefined) return;
              event.preventDefault(); go(stages[next].id);
              event.currentTarget.parentElement.children[next].focus();
            }}><span aria-hidden="true">{state.progress[item.id] ? '✓' : `0${index + 1}`}</span>{item.label}</button>)}
          </div>
          <div className={s.stageCopy}><p className={s.eyebrow}>ONE MARKET, CONNECTED.</p><h3>{current.title}</h3><p>{current.description}</p></div>
          <ol className={s.journey} aria-label="建議體驗路線">
            {[[state.progress.sale, '記錄一筆成交', '從一個金額開始。'], [state.progress.sale, '看見紀錄連動', '收入與成交數一起更新。'], [state.progress.review, '回顧這場市集', '帶著現場脈絡，準備下一場。']].map(([done, title, detail], index) => <li key={title}><span aria-hidden="true" data-done={done}>{done ? '✓' : index + 1}</span><div><strong>{title}{done && <span className="demo-sr-only">，已完成</span>}</strong><p>{detail}</p></div></li>)}
          </ol>
          <div className={s.scope}><strong>安心試，不會動到正式資料。</strong><p>依正式版工作區製作的精簡體驗，並非完整功能或方案。資料只留在這次頁面；重新整理或重新開始就會清除。</p><p>範例情境固定為 8 月 26 日營業中，與目前日期無關。</p></div>
        </div>
        <div className={s.deviceWrap}><div className={s.deviceLabel}><strong>Féria</strong><span>手機工作區 · 範例資料</span></div>
          <div className={s.device} id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${stage}`} tabIndex={0} ref={panel}>
            <div className={s.screen} ref={screen}><div className={s.content} key={`${stage}-${workView}-${revision}`}>
              {workView === 'manage' && (stage === 'live' || stage === 'review') ? <Management /> : stage === 'markets' ? <Markets /> : stage === 'live' ? <Live /> : stage === 'sale' ? <Sale /> : <Review />}
            </div></div>
          </div><p className={s.deviceFootnote}>不需登入 · 不會收款 · 不會上傳照片</p>
        </div>
      </div>
      <div className={s.nextStep}><div><p className={s.eyebrow}>YOUR NEXT MARKET DAY</p><h3>{state.progress.review ? '換成你的品牌，記下真正的下一場。' : '覺得適合你？從自己的第一場開始。'}</h3><p>前往正式版登入或建立帳號。這裡的 Demo 紀錄不會帶入帳號。</p></div><a className={s.primaryLink} href={PRODUCT_URL} target="_blank" rel="noopener noreferrer">前往正式版開始使用 <span aria-hidden="true">↗</span><span className="demo-sr-only">（另開頁面）</span></a></div>
      <p className="demo-sr-only" role="status" aria-live="polite" aria-atomic="true">{state.announcement}</p>
    </div>
  </DemoContext.Provider>;
}

function AppHeader({ title = '夏日手作散步市集', eyebrow = '一起顧好這場市集', children }) {
  return <header className={s.appHeader}><p>{eyebrow}</p><h4>{title}</h4>{children || <p>08/26（三） · 台北・松山文創園區</p>}</header>;
}
function WorkTabs() {
  const { go, workView, setWorkView } = useDemo();
  return <div className={s.segmented} role="group" aria-label="市集工作區">{[['live', '現場'], ['review', '回顧'], ['manage', '管理']].map(([id, label]) => <button type="button" key={id} aria-pressed={workView === id} onClick={() => id === 'manage' ? setWorkView('manage') : go(id)}>{label}</button>)}</div>;
}
function Summary({ review = false }) {
  const { state } = useDemo(); const summary = getSummary(state);
  return <div className={s.summary}><p>{review ? '總收入' : '收入'}</p><strong data-testid="demo-revenue">{money(summary.revenue)}</strong><dl><div><dt>{review ? '淨利潤' : '顧客互動'}</dt><dd>{review ? (summary.profit === null ? '待補成本' : money(summary.profit)) : `${summary.interactions} 次`}</dd></div><div><dt>成交</dt><dd data-testid="demo-deals">{summary.deals} 筆</dd></div></dl>{review && summary.missingCosts > 0 && <p className={s.summaryNote}>{summary.missingCosts} 筆未填商品成本，暫不顯示淨利潤。</p>}</div>;
}
function Card({ title, children, headingId }) { return <section className={s.card}><h4 id={headingId} tabIndex={headingId ? -1 : undefined}>{title}</h4>{children}</section>; }
function ErrorText({ name, children }) { return children ? <p id={`demo-error-${name}`} className={s.error}>{children}</p> : null; }
function RecentSales({ all = false }) {
  const { state } = useDemo();
  return <ul className={s.receipts}>{state.sales.slice(0, all ? undefined : 3).map(sale => <li key={sale.id}><div><strong>{sale.name}{sale.fresh && <small>剛剛新增</small>}</strong><span>{sale.time} · {sale.payment}{sale.cost === null ? ' · 成本待補' : ''}</span></div><b>{money(sale.amount)}</b></li>)}</ul>;
}

function Markets() {
  const { state, dispatch, go } = useDemo();
  const [view, setView] = useState(Object.values(state.marketDraft).some((value, i) => i < 3 && value) ? 'form' : 'list');
  const [filter, setFilter] = useState('preparing');
  const [timeOpen, setTimeOpen] = useState(false);
  const listHeading = useRef(null);
  const draft = state.marketDraft; const errors = state.marketErrors;
  const patch = patch => dispatch({ type: 'MARKET_DRAFT', patch });
  function show(next) {
    setView(next);
    requestAnimationFrame(() => document.getElementById(`demo-market-${next}-title`)?.focus());
  }
  function submit(event) {
    event.preventDefault();
    const problems = validateMarket(draft);
    dispatch({ type: 'ADD_MARKET' });
    if (Object.keys(problems).length) {
      if (problems.time) setTimeOpen(true);
      const field = Object.keys(problems)[0];
      requestAnimationFrame(() => document.getElementById(`demo-market-${field === 'time' ? 'start' : field}`)?.focus());
      return;
    }
    setView('list'); setFilter('preparing');
    requestAnimationFrame(() => listHeading.current?.focus());
  }
  const field = (key, label, type = 'text') => <label className={s.field} key={key} htmlFor={`demo-market-${key}`}><span>{label} <small>必填</small></span><input id={`demo-market-${key}`} type={type} value={draft[key]} maxLength={key === 'name' ? 60 : 100} required aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `demo-error-${key}` : undefined} onChange={event => patch({ [key]: event.target.value })} /><ErrorText name={key}>{errors[key]}</ErrorText></label>;
  return <><AppHeader title="市集安排" eyebrow="下一場，也準備從容" ><p>日期、地點與準備資訊，都在這裡。</p></AppHeader><div className={s.appBody}>
    {view === 'list' && <><div className={s.rowHeading}><h4 id="demo-market-list-title" ref={listHeading} tabIndex={-1}>我的市集</h4><button type="button" className={s.primary} onClick={() => show('chooser')}>＋ 新增營業</button></div>
      <div className={s.segmented} role="group" aria-label="市集狀態">{[['active', '進行中'], ['preparing', '待準備'], ['ended', '已結束']].map(([id, label]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label} {state.markets.filter(item => item.status === id).length}</button>)}</div>
      {state.markets.filter(item => item.status === filter).map(market => <article className={s.marketCard} key={market.id}><p className={s.eyebrow}>{market.date.replaceAll('-', ' / ')}</p><h4>{market.name}</h4><p>{market.location}</p><p>{market.start}–{market.end}</p>{market.id === state.addedMarketId && <span className={s.badge}>剛剛加入待準備</span>}{market.note && <p className={s.marketNote}>{market.note}</p>}{market.status === 'active' && <button type="button" className={s.secondary} onClick={() => go('live', true)}>進入現場 <span aria-hidden="true">→</span></button>}</article>)}
      {filter === 'ended' && <div className={s.empty}><strong>這份範例尚未收攤。</strong><p>想看看如何回顧？可以先切換到「回顧」體驗。</p><button type="button" className={s.secondary} onClick={() => go('review', true)}>查看範例回顧</button></div>}
      <p className={s.hint}>新增市集會留在待準備列表；基礎 Demo 不提供開收班與排程管理。</p></>}
    {view === 'chooser' && <Card title="新增營業" headingId="demo-market-chooser-title"><p className={s.hint}>先選擇這次的營業方式。</p><button type="button" className={s.choice} onClick={() => show('form')}><strong>單次營業 <span aria-hidden="true">→</span></strong><span>適合市集、快閃或臨時活動</span></button><div className={s.unavailable}><strong>每週固定</strong><p>正式版可設定常用地點、星期與時間；本次基礎 Demo 未開放。</p></div><button type="button" className={s.textButton} onClick={() => show('list')}>返回市集列表</button></Card>}
    {view === 'form' && <form className={s.card} onSubmit={submit} noValidate><div className={s.rowHeading}><h4 id="demo-market-form-title" tabIndex={-1}>新增市集</h4><button type="button" className={s.textButton} onClick={() => patch({ name: '秋日手作小聚', location: '台北・華山文創園區', date: '2026-09-20', start: '11:00', end: '19:00', note: '帶上桌布、展示架與包裝袋。' })}>帶入範例</button></div><p className={s.hint}>基本資料 · 此示範只建立單日市集</p><div className={s.formFields}>{field('name', '市集名稱')}{field('location', '地點')}{field('date', '市集日期', 'date')}</div>
      <details className={s.disclosure} open={timeOpen} onToggle={event => setTimeOpen(event.currentTarget.open)}><summary>時間與準備筆記（選填）</summary><div className={s.formFields}><div className={s.timeRow}>{['start', 'end'].map((key, index) => <label className={s.field} htmlFor={`demo-market-${key}`} key={key}><span>{index ? '結束時間' : '開始時間'}</span><input id={`demo-market-${key}`} type="time" value={draft[key]} onChange={event => patch({ [key]: event.target.value })} aria-invalid={Boolean(errors.time)} aria-describedby={errors.time ? 'demo-error-time' : undefined} /></label>)}</div><ErrorText name="time">{errors.time}</ErrorText><label className={s.field}><span>準備筆記</span><textarea value={draft.note} maxLength={240} rows={3} onChange={event => patch({ note: event.target.value })} /></label></div></details>
      <div className={s.formActions}><button type="button" className={s.secondary} onClick={() => show('list')}>取消</button><button type="submit" className={s.primary}>建立市集</button></div></form>}
  </div></>;
}

function Live() {
  const { state, dispatch, go } = useDemo();
  return <><AppHeader /><div className={s.appBody}><WorkTabs /><Summary /><button type="button" className={s.primary} onClick={() => go('sale', true)}>＋ 記錄成交</button>
    <Card title="顧客互動"><p className={s.hint}>輕點一次，留下現場的一個接觸。</p><div className={s.interactions}>{INTERACTIONS.map(label => <button type="button" key={label} onClick={() => dispatch({ type: 'INTERACT', label })}><strong>{state.interactions[label]}</strong><span>{label}</span><small aria-hidden="true">＋</small></button>)}</div></Card>
    <Card title="最近成交"><RecentSales /></Card>
    <details className={s.card}><summary className={s.detailsTitle}>交接筆記與待辦 <span>{state.notes.length + state.todos.length}</span></summary><ul className={s.notes}>{state.notes.map(note => <li key={note.id}><p>{note.text}</p><time>{note.time}</time></li>)}</ul>
      <form className={s.inlineForm} onSubmit={event => { event.preventDefault(); dispatch({ type: 'ADD_NOTE' }); }}><label className={s.field}><span>新增現場交接筆記</span><textarea rows={2} maxLength={240} value={state.noteDraft} onChange={event => dispatch({ type: 'NOTE_DRAFT', value: event.target.value })} placeholder="例如：杯墊放在桌面左側" /></label><button type="submit" className={s.secondary} disabled={!state.noteDraft.trim()}>新增交接筆記</button></form>
      <ul className={s.todos}>{state.todos.map(todo => <li key={todo.id}><label><input type="checkbox" checked={todo.done} onChange={() => dispatch({ type: 'TOGGLE_TODO', id: todo.id })} /><span data-done={todo.done}>{todo.text}</span></label></li>)}</ul>
      <form className={s.inlineForm} onSubmit={event => { event.preventDefault(); dispatch({ type: 'ADD_TODO' }); }}><label className={s.field}><span>新增待辦事項</span><input maxLength={100} value={state.todoDraft} onChange={event => dispatch({ type: 'TODO_DRAFT', value: event.target.value })} placeholder="例如：補充包裝袋" /></label><button type="submit" className={s.secondary} disabled={!state.todoDraft.trim()}>新增現場待辦</button></form>
    </details>
  </div></>;
}

function Sale() {
  const { state, dispatch, go } = useDemo();
  const success = useRef(null); const form = useRef(null);
  const draft = state.saleDraft; const errors = state.saleErrors;
  const lastSale = state.sales.find(sale => sale.id === state.lastSaleId);
  const patch = patch => dispatch({ type: 'SALE_DRAFT', patch });
  useEffect(() => { if (lastSale) success.current?.focus(); }, [lastSale]);
  function submit(event) {
    event.preventDefault(); const problems = validateSale(draft); dispatch({ type: 'COMPLETE_SALE' });
    if (Object.keys(problems).length) {
      const key = Object.keys(problems)[0];
      if (key === 'cost') form.current.querySelector('details').open = true;
      requestAnimationFrame(() => document.getElementById(`demo-sale-${key}`)?.focus());
    }
  }
  return <><AppHeader title="快速金額成交" eyebrow="先把這一筆記下來"><p>夏日手作散步市集 · 基礎操作示範</p></AppHeader><div className={s.appBody}><button type="button" className={s.back} onClick={() => go('live', true)}>← 返回現場</button>
    {lastSale ? <div className={s.success} ref={success} tabIndex={-1}><span className={s.successMark} aria-hidden="true">✓</span><h4>這筆成交，記下來了。</h4><strong>{money(lastSale.amount)}</strong><p>{lastSale.payment} · 最近成交已更新</p><div className={s.successFacts}><span>本場收入 <b>{money(getSummary(state).revenue)}</b></span><span>累積成交 <b>{state.sales.length} 筆</b></span></div><p className={s.hint}>{lastSale.cost === null ? '這筆尚未填商品成本，回顧會誠實標示待補。' : '這筆金額與商品成本，已一起反映在回顧。'}</p><button type="button" className={s.primary} onClick={() => go('review', true)}>查看這場回顧 →</button><button type="button" className={s.secondary} onClick={() => patch({ amount: '' })}>再記一筆</button></div> : <form className={s.card} onSubmit={submit} noValidate ref={form}>
      <label className={`${s.field} ${s.amountField}`} htmlFor="demo-sale-amount"><span>成交金額 <small>新台幣</small></span><input id="demo-sale-amount" type="text" inputMode="numeric" pattern="[0-9]*" maxLength={6} value={draft.amount} placeholder="0" autoComplete="off" required aria-invalid={Boolean(errors.amount)} aria-describedby={errors.amount ? 'demo-error-amount' : 'demo-amount-hint'} onChange={event => patch({ amount: event.target.value })} /></label><ErrorText name="amount">{errors.amount}</ErrorText>
      <div className={s.preset}><p id="demo-amount-hint">只記錄金額，不會實際收款。</p><button type="button" onClick={() => patch({ amount: '480' })}>試填 NT$480</button></div>
      <div className={s.keypad} role="group" aria-label="成交金額數字鍵盤">{['1', '2', '3', '4', '5', '6', '7', '8', '9', '清除', '0', '⌫'].map(key => <button type="button" key={key} aria-label={key === '⌫' ? '刪除最後一位' : key === '清除' ? '清除金額' : key} onClick={() => patch({ amount: key === '清除' ? '' : key === '⌫' ? draft.amount.slice(0, -1) : `${draft.amount === '0' ? '' : draft.amount}${key}`.slice(0, 6) })}>{key}</button>)}</div>
      <fieldset className={s.payments}><legend>付款方式</legend>{PAYMENTS.map((payment, index) => <label key={payment}><input id={index === 0 ? 'demo-sale-payment' : undefined} type="radio" name="demo-payment" checked={draft.payment === payment} value={payment} onChange={() => patch({ payment })} /><span>{payment}</span></label>)}</fieldset><ErrorText name="payment">{errors.payment}</ErrorText>
      <details className={s.disclosure}><summary>補上這筆商品成本（選填）</summary><label className={s.field} htmlFor="demo-sale-cost"><span>商品成本</span><input id="demo-sale-cost" type="text" inputMode="numeric" maxLength={6} placeholder="留空表示待補，不當作零成本" value={draft.cost} onChange={event => patch({ cost: event.target.value })} aria-invalid={Boolean(errors.cost)} aria-describedby={`demo-cost-hint${errors.cost ? ' demo-error-cost' : ''}`} /></label><p className={s.hint} id="demo-cost-hint">供此 Demo 觀察成本如何影響回顧；正式版的成本補登流程以產品為準。</p><ErrorText name="cost">{errors.cost}</ErrorText></details>
      <button type="submit" className={`${s.primary} ${s.full}`} disabled={!draft.amount || Number(draft.amount) === 0}>記錄成交{Number(draft.amount) > 0 ? ` · ${money(Number(draft.amount))}` : ''}</button><p className={s.hint}>不會扣款，也不會新增到正式帳號。</p>
    </form>}
  </div></>;
}

function Management() {
  const { state } = useDemo();
  return <><AppHeader /><div className={s.appBody}><WorkTabs /><Card title="市集基本資料"><dl className={s.facts}><div><dt>地點</dt><dd>台北・松山文創園區</dd></div><div><dt>日期</dt><dd>2026 / 08 / 26</dd></div><div><dt>營業時間</dt><dd>11:00–19:00</dd></div><div><dt>場地與設備成本</dt><dd>{money(state.fixedCost)}</dd></div></dl><p className={s.marketNote}>{state.markets[0].note}</p></Card><p className={s.hint}>這裡只展示範例基本資料。編輯設定、多人協作、固定排程與開收班，請至正式版操作。</p></div></>;
}

function Review() {
  const { state } = useDemo();
  const [tab, setTab] = useState('daily'); const [photo, setPhoto] = useState(null);
  const summary = getSummary(state);
  return <><AppHeader eyebrow="把這場市集，看得更完整" /><div className={s.appBody}><WorkTabs /><Summary review />
    <div className={`${s.segmented} ${s.reviewTabs}`} role="group" aria-label="回顧內容">{[['daily', '每日表現'], ['interactions', '顧客互動'], ['photos', '成交照片'], ['costs', '成本設備']].map(([id, label]) => <button type="button" key={id} aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>)}</div>
    {tab === 'daily' && <><Card title="08/26 每日表現"><p className={s.hint}>同一份成交紀錄，從現場一路留到回顧。</p><RecentSales all /></Card><Card title="這場的交接筆記"><ul className={s.notes}>{state.notes.map(note => <li key={note.id}><p>{note.text}</p><time>{note.time}</time></li>)}</ul></Card></>}
    {tab === 'interactions' && <><Card title="顧客互動"><dl className={s.facts}>{INTERACTIONS.map(label => <div key={label}><dt>{label}</dt><dd>{state.interactions[label]} 次</dd></div>)}</dl><p className={s.hint}>這些是現場互動次數，不等於不重複顧客人數，也不推算成交率。</p></Card><Card title="最近互動"><ul className={s.notes}>{state.activities.map(activity => <li key={activity.id}><p>{activity.label}</p><time>{activity.time}</time></li>)}</ul></Card></>}
    {tab === 'photos' && <Card title="成交照片"><p className={s.hint}>點開照片，對照商品、金額與付款方式。</p><div className={s.photoGrid}>{state.sales.filter(sale => sale.photo).map(sale => <button type="button" key={sale.id} className={s.photoTile} onClick={event => setPhoto({ sale, opener: event.currentTarget })} aria-label={`放大${sale.name}成交照片`}><Image src={`/product/formal/generated/${sale.photo}-upload.jpg`} alt={sale.name} width={600} height={600} sizes="(max-width: 760px) 40vw, 180px" /><span><strong>{sale.name}</strong><small>{money(sale.amount)} · {sale.payment}</small></span></button>)}</div><p className={s.hint}>使用 AI 合成範例商品圖，非真實客戶成交證明。新增的快速成交不會自動附上照片；Demo 不提供上傳。</p></Card>}
    {tab === 'costs' && <><Card title="成本與淨利潤"><dl className={s.facts}><div><dt>總收入</dt><dd>{money(summary.revenue)}</dd></div><div><dt>已知商品成本</dt><dd>{money(summary.productCost)}</dd></div><div><dt>場地與設備成本</dt><dd>{money(summary.fixedCost)}</dd></div><div><dt>淨利潤</dt><dd>{summary.profit === null ? '待補成本' : money(summary.profit)}</dd></div></dl><p className={s.hint}>{summary.missingCosts ? `${summary.missingCosts} 筆尚未填商品成本，目前無法確認淨利潤。` : '範例計算：總收入 − 商品成本 − 場地與設備成本。'} 不以固定比例推估。</p></Card><Card title="設備與準備"><p className={s.hint}>自備展示架、桌布與延長線。範例固定成本 NT$300 已合併場地與設備，不重複計入。</p></Card></>}
    <p className={s.hint}>本頁為單場基礎回顧；跨場次分析與完整報表請至正式版查看。</p>
  </div>{photo && <PhotoDialog photo={photo} onClose={() => setPhoto(null)} />}</>;
}

function PhotoDialog({ photo, onClose }) {
  const dialog = useRef(null); const close = useRef(null); const { sale, opener } = photo;
  useEffect(() => {
    const element = dialog.current;
    element.showModal(); close.current?.focus();
    return () => { element.close(); opener?.focus({ preventScroll: true }); };
  }, [opener]);
  return <dialog ref={dialog} className={s.photoDialog} aria-labelledby="demo-photo-title" onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); dialog.current.close(); } }} onClose={() => { if (!dialog.current?.open) onClose(); }}>
    <div className={s.rowHeading}><h4 id="demo-photo-title">{sale.name}</h4><button ref={close} type="button" className={s.secondary} onClick={() => dialog.current.close()}>關閉 <span aria-hidden="true">×</span></button></div>
    <Image src={`/product/formal/generated/${sale.photo}-upload.jpg`} alt={`${sale.name}的合成範例商品照片`} width={1200} height={1200} sizes="(max-width: 640px) 85vw, 560px" />
    <p>{money(sale.amount)} · {sale.payment} · {sale.time}</p><p className={s.hint}>合成範例圖片，非真實客戶成交。</p>
  </dialog>;
}
