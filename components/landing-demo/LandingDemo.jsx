'use client';

import Image from 'next/image';
import { createContext, useContext, useMemo, useReducer, useRef, useState } from 'react';

import {
  initialActivities,
  initialMarkets,
  initialSales,
  productHighlights,
  teamMembers,
} from './demo-data';

const DemoContext = createContext(null);
const TheatreContext = createContext(null);

const theatreStages = [
  { id: 'markets', label: '安排', title: '先把下一場準備好', description: '建立一場範例市集，日期、地點與準備資訊會留在待準備列表。' },
  { id: 'live', label: '現場', title: '把今天發生的事留在現場', description: '記錄一次停留詢問，互動數字與最近紀錄會同步更新。' },
  { id: 'sale', label: '成交', title: '用足夠快的方式完成成交', description: '輸入 480、選擇付款方式，完成後再到現場與回顧看見更新。' },
  { id: 'review', label: '回顧', title: '收攤後看見完整脈絡', description: '營業額、成交、互動與市集筆記，會反映剛才在其他階段留下的內容。' },
];

const money = (value) => `NT$${Number(value).toLocaleString('zh-TW')}`;

function createInitialState(revision = 0) {
  return {
    markets: initialMarkets.map((market) => ({ ...market })),
    activities: initialActivities.map((activity) => ({ ...activity })),
    sales: initialSales.map((sale) => ({ ...sale })),
    announcement: '互動 Demo 已準備完成',
    revision,
  };
}

function demoReducer(state, action) {
  if (action.type === 'ADD_MARKET') {
    return {
      ...state,
      markets: [action.market, ...state.markets],
      announcement: `${action.market.name} 已加入待準備市集`,
    };
  }

  if (action.type === 'COMPLETE_SALE') {
    const time = new Intl.DateTimeFormat('zh-TW', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    const activity = {
      id: `activity-${Date.now()}`,
      type: 'sale',
      label: '快速金額成交',
      detail: `${money(action.amount)}・${action.payment}`,
      time,
    };
    return {
      ...state,
      markets: state.markets.map((market) => market.status === 'active'
        ? { ...market, revenue: market.revenue + action.amount, deals: market.deals + 1 }
        : market),
      activities: [activity, ...state.activities].slice(0, 8),
      sales: [{
        id: `sale-${Date.now()}`,
        product: '快速金額成交',
        amount: action.amount,
        payment: action.payment,
        time,
      }, ...state.sales],
      announcement: `已完成 ${money(action.amount)} 成交`,
    };
  }

  if (action.type === 'RECORD_INTERACTION') {
    const time = new Intl.DateTimeFormat('zh-TW', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    return {
      ...state,
      markets: state.markets.map((market) => market.status === 'active'
        ? { ...market, interactions: market.interactions + 1 }
        : market),
      activities: [{
        id: `activity-${Date.now()}`,
        type: 'interaction',
        label: action.label,
        detail: '現場顧客互動',
        time,
      }, ...state.activities].slice(0, 8),
      announcement: `${action.label} 已記錄`,
    };
  }

  if (action.type === 'RESET') return createInitialState(state.revision + 1);
  return state;
}

export function LandingDemoProvider({ children }) {
  const [state, dispatch] = useReducer(demoReducer, undefined, () => createInitialState());
  const activeMarket = state.markets.find((market) => market.status === 'active');
  const value = useMemo(() => ({
    ...state,
    activeMarket,
    addMarket: (market) => dispatch({ type: 'ADD_MARKET', market }),
    completeSale: (amount, payment) => dispatch({ type: 'COMPLETE_SALE', amount, payment }),
    recordInteraction: (label) => dispatch({ type: 'RECORD_INTERACTION', label }),
    resetDemo: () => dispatch({ type: 'RESET' }),
  }), [state, activeMarket]);

  return (
    <DemoContext.Provider value={value}>
      {children}
      <p className="demo-sr-only" aria-live="polite">{state.announcement}</p>
    </DemoContext.Provider>
  );
}

function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error('Landing Demo must be used inside LandingDemoProvider');
  return value;
}

function useTheatre() {
  return useContext(TheatreContext);
}

function useTheatreNavigation() {
  const theatre = useTheatre();
  return (stage) => theatre?.setStage(stage);
}

export function InteractiveDemoTheatre() {
  return (
    <LandingDemoProvider>
      <InteractiveDemoTheatreContent />
    </LandingDemoProvider>
  );
}

function InteractiveDemoTheatreContent() {
  const [stage, setStage] = useState('markets');
  const tabRefs = useRef([]);
  const activeIndex = theatreStages.findIndex((item) => item.id === stage);
  const activeStage = theatreStages[activeIndex];

  const handleTabKeyDown = (event, index) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % theatreStages.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + theatreStages.length) % theatreStages.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = theatreStages.length - 1;
    else return;

    event.preventDefault();
    setStage(theatreStages[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <TheatreContext.Provider value={{ stage, setStage }}>
      <div className="demo-theatre-shell">
        <div className="demo-theatre-controls">
          <div className="demo-stage-tabs" role="tablist" aria-label="出攤體驗階段">
            {theatreStages.map((item, index) => (
              <button
                key={item.id}
                ref={(node) => { tabRefs.current[index] = node; }}
                id={`demo-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={stage === item.id}
                aria-controls={`demo-panel-${item.id}`}
                tabIndex={stage === item.id ? 0 : -1}
                onClick={() => setStage(item.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>{item.label}
              </button>
            ))}
          </div>
          <div className="demo-stage-copy" aria-live="polite">
            <p>{activeStage.label}</p>
            <h3>{activeStage.title}</h3>
            <p>{activeStage.description}</p>
          </div>
        </div>
        <div
          className="demo-theatre-device"
          id={`demo-panel-${stage}`}
          role="tabpanel"
          aria-labelledby={`demo-tab-${stage}`}
          tabIndex={0}
        >
          {stage === 'markets' && <MarketsPhone />}
          {stage === 'live' && <LivePhone />}
          {stage === 'sale' && <QuickSalePhone />}
          {stage === 'review' && <ReviewPhone />}
        </div>
      </div>
    </TheatreContext.Provider>
  );
}

function DemoHeader({ eyebrow, title }) {
  const { resetDemo } = useDemo();
  const theatre = useTheatre();
  const reset = () => {
    resetDemo();
    theatre?.setStage('markets');
  };
  return (
    <div className="demo-appbar">
      <div>
        <span>{eyebrow}</span>
        <strong>{title}</strong>
      </div>
      <button type="button" onClick={reset} aria-label="重新開始互動 Demo">重新開始</button>
    </div>
  );
}

function PhoneFrame({ label, children, className = '' }) {
  return (
    <div className={`interactive-phone ${className}`} role="region" aria-label={label}>
      <div className="interactive-phone-sensor" aria-hidden="true" />
      <div className="interactive-phone-screen">{children}</div>
    </div>
  );
}

function MiniNav({ active }) {
  const goToStage = useTheatreNavigation();
  const items = [
    ['markets', '▣', '安排'],
    ['live', '⌂', '現場'],
    ['sale', '◇', '成交'],
    ['review', '▥', '回顧'],
  ];
  return (
    <nav className="demo-mini-nav" aria-label="切換互動 Demo 階段">
      {items.map(([id, icon, label]) => (
        <button key={id} type="button" data-active={active === id} onClick={() => goToStage(id)}>
          <span aria-hidden="true">{icon}</span><small>{label}</small>
        </button>
      ))}
    </nav>
  );
}

function StatusDot({ children }) {
  return <span className="demo-status"><i aria-hidden="true" />{children}</span>;
}

export function TodayPhone() {
  const { activeMarket, markets } = useDemo();
  const goToStage = useTheatreNavigation();
  const nextMarket = markets.find((market) => market.status === 'preparing');
  return (
    <PhoneFrame label="可操作的今日工作台" className="hero-interactive-phone">
      <div className="demo-phone-page demo-today-page">
        <DemoHeader eyebrow="Féria・暖暖手作" title="今日" />
        <div className="demo-greeting">
          <p>晚安，今天也辛苦了</p>
          <h3>今天</h3>
          <span>今天的記錄都在這裡，放心收進來吧。</span>
        </div>
        <section className="demo-focus-card">
          <StatusDot>營業中</StatusDot>
          <h4>{activeMarket.name}</h4>
          <p>⌖ {activeMarket.location}</p>
          <p>◷ {activeMarket.time}</p>
          <button type="button" onClick={() => goToStage('live')}>進入現場 <span>→</span></button>
        </section>
        <section className="demo-up-next">
          <div><span>接下來</span><strong>近期市集</strong></div>
          <button type="button" onClick={() => goToStage('markets')}>查看全部 →</button>
          {nextMarket && <article><small>{nextMarket.date}</small><strong>{nextMarket.name}</strong><span>{nextMarket.location}</span></article>}
        </section>
        <MiniNav active="top" />
      </div>
    </PhoneFrame>
  );
}

const emptyMarketForm = {
  name: '',
  date: '',
  location: '',
  start: '11:00',
  end: '18:00',
  boothCost: '1200',
  note: '',
  photoRequired: false,
};

function formatDemoDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat('zh-TW', { month: 'numeric', day: 'numeric', weekday: 'short' }).format(date);
}

export function MarketsPhone() {
  const { revision } = useDemo();
  return <MarketsPhoneContent key={revision} />;
}

function MarketsPhoneContent() {
  const { markets, addMarket } = useDemo();
  const [filter, setFilter] = useState('preparing');
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyMarketForm);
  const [errors, setErrors] = useState({});
  const [newMarketId, setNewMarketId] = useState('');

  const groups = {
    active: markets.filter((market) => market.status === 'active'),
    preparing: markets.filter((market) => market.status === 'preparing'),
    ended: markets.filter((market) => market.status === 'ended'),
  };

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const usePreset = () => setForm({
    ...emptyMarketForm,
    name: '秋日河畔選物市集',
    date: '2026-09-12',
    location: '台北・大稻埕碼頭',
    start: '14:00',
    end: '20:00',
    boothCost: '1600',
    note: '確認夕陽時段照明、防風夾與延長線。',
    photoRequired: true,
  });

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {
      name: form.name.trim() ? '' : '請輸入市集名稱',
      date: form.date ? '' : '請選擇日期',
      location: form.location.trim() ? '' : '請輸入地點',
    };
    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }
    const id = `market-${Date.now()}`;
    addMarket({
      id,
      name: form.name.trim(),
      date: formatDemoDate(form.date),
      rawDate: form.date,
      location: form.location.trim(),
      time: `${form.start}–${form.end}`,
      status: 'preparing',
      tag: '自訂 Demo 市集',
      revenue: 0,
      deals: 0,
      interactions: 0,
      boothCost: Number(form.boothCost) || 0,
      note: form.note.trim() || '尚未填寫主辦／場地備註。',
      photoRequired: form.photoRequired,
    });
    setNewMarketId(id);
    setFilter('preparing');
    setFormOpen(false);
    setForm(emptyMarketForm);
  };

  return (
    <PhoneFrame label="可操作的市集場次與新增市集">
      <div className="demo-phone-page demo-markets-page">
        <DemoHeader eyebrow="營運管理" title={formOpen ? '新增市集' : '市集'} />
        {formOpen ? (
          <form className="demo-market-form" onSubmit={submit} noValidate>
            <div className="demo-form-intro">
              <button type="button" onClick={() => setFormOpen(false)}>← 返回場次</button>
              <p>把日期、時間、地點與準備事項，一次收進這一場。</p>
              <button type="button" className="demo-preset-button" onClick={usePreset}>帶入範例資料</button>
            </div>
            <label>市集名稱<input value={form.name} onChange={(event) => setField('name', event.target.value)} placeholder="例如：秋日河畔選物市集" />{errors.name && <small>{errors.name}</small>}</label>
            <label>日期<input type="date" value={form.date} onChange={(event) => setField('date', event.target.value)} />{errors.date && <small>{errors.date}</small>}</label>
            <label>地點<input value={form.location} onChange={(event) => setField('location', event.target.value)} placeholder="城市・場地" />{errors.location && <small>{errors.location}</small>}</label>
            <div className="demo-form-row"><label>開始<input type="time" value={form.start} onChange={(event) => setField('start', event.target.value)} /></label><label>結束<input type="time" value={form.end} onChange={(event) => setField('end', event.target.value)} /></label></div>
            <details>
              <summary>成本、備註與成交照片</summary>
              <label>攤位費<input inputMode="numeric" value={form.boothCost} onChange={(event) => setField('boothCost', event.target.value.replace(/\D/g, ''))} /></label>
              <label>主辦／場地備註<textarea value={form.note} onChange={(event) => setField('note', event.target.value)} rows="3" /></label>
              <label className="demo-check"><input type="checkbox" checked={form.photoRequired} onChange={(event) => setField('photoRequired', event.target.checked)} /><span>成交後需要補拍照片<small>Demo 不會開啟相機或上傳照片</small></span></label>
            </details>
            <button className="demo-primary-action" type="submit">建立市集</button>
            <p className="demo-data-note">只使用範例資料，重新整理後會恢復。</p>
          </form>
        ) : (
          <>
            <div className="demo-market-tabs" role="tablist" aria-label="市集工作階段">
              {[['active', '進行中'], ['preparing', '待準備'], ['ended', '已結束']].map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={filter === id} onClick={() => setFilter(id)}>{label}<span>{groups[id].length}</span></button>
              ))}
            </div>
            <button className="demo-add-market" type="button" onClick={() => setFormOpen(true)}><span>＋</span><strong>新增下一場市集</strong><small>日期、時間、地點與成本一起準備</small></button>
            <div className="demo-market-list">
              {groups[filter].map((market) => (
                <article key={market.id} className={market.id === newMarketId ? 'is-new' : ''}>
                  <div className="demo-market-card-top"><span>{market.status === 'active' ? '營業中' : market.status === 'preparing' ? '已建立' : '已結束'}</span><small>{market.tag}</small></div>
                  <h4>{market.name}</h4>
                  <p>▣ {market.date}</p><p>⌖ {market.location}</p><p>◷ {market.time}</p>
                  {market.id === newMarketId && <strong className="demo-new-badge">新場次已加入待準備</strong>}
                </article>
              ))}
            </div>
            <MiniNav active="markets" />
          </>
        )}
      </div>
    </PhoneFrame>
  );
}

export function LivePhone() {
  const { revision } = useDemo();
  return <LivePhoneContent key={revision} />;
}

function LivePhoneContent() {
  const { activeMarket, activities, recordInteraction } = useDemo();
  const goToStage = useTheatreNavigation();
  const [tab, setTab] = useState('live');
  const [lastAction, setLastAction] = useState('');

  const interact = (label) => {
    recordInteraction(label);
    setLastAction(`${label} 已記錄`);
  };
  const conversion = Math.round((activeMarket.deals / activeMarket.interactions) * 100);

  return (
    <PhoneFrame label="可操作的營業模式">
      <div className="demo-phone-page demo-live-page">
        <DemoHeader eyebrow="夏日手作散步市集" title="營業模式" />
        <div className="demo-work-tabs" role="tablist" aria-label="市集工作區">
          {[['live', '現場'], ['review', '回顧'], ['manage', '管理']].map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>)}
        </div>
        <section className="demo-summary-card">
          <StatusDot>營業中</StatusDot><small>{activeMarket.time}</small>
          <strong>{tab === 'review' ? '總營業額' : tab === 'manage' ? '市集狀態' : '營業額'}</strong>
          <h3>{tab === 'manage' ? '營業中' : money(activeMarket.revenue)}</h3>
          <div><span>{tab === 'review' ? '估計淨利' : tab === 'manage' ? '固定成本' : '成交'}<b>{tab === 'review' ? money(Math.round(activeMarket.revenue * .48)) : tab === 'manage' ? 'NT$2,000' : activeMarket.deals}</b></span><span>{tab === 'review' ? '成交' : tab === 'manage' ? '成交照片' : '待補照片'}<b>{tab === 'review' ? activeMarket.deals : tab === 'manage' ? '依需要' : 0}</b></span></div>
        </section>
        {tab === 'live' && <>
          <section className="demo-interaction-card"><h4>記錄互動</h4><div>{['停留詢問', '追蹤 IG', '試用體驗'].map((label, index) => <button key={label} type="button" onClick={() => interact(label)}><span>{['💬', '♡', '✦'][index]}</span>{label}</button>)}</div>{lastAction && <p>{lastAction}</p>}</section>
          <section className="demo-recent-card"><h4>最近紀錄</h4>{activities.slice(0, 3).map((activity) => <article key={activity.id}><strong>{activity.label}</strong><small>{activity.time}・{activity.detail}</small></article>)}</section>
        </>}
        {tab === 'review' && <section className="demo-note-card"><div><span>互動</span><strong>{activeMarket.interactions}</strong></div><div><span>轉換率</span><strong>{conversion}%</strong></div><h4>市集筆記</h4><p>{activeMarket.note}</p></section>}
        {tab === 'manage' && <section className="demo-manage-card"><h4>這一場已準備好</h4><p>營運時間、地點、成本與成交照片設定，都集中留在同一場市集。</p><button type="button" onClick={() => goToStage('markets')}>查看所有場次</button></section>}
        <MiniNav active="live" />
      </div>
    </PhoneFrame>
  );
}

export function QuickSalePhone() {
  const { revision } = useDemo();
  return <QuickSalePhoneContent key={revision} />;
}

function QuickSalePhoneContent() {
  const { activities, completeSale } = useDemo();
  const [digits, setDigits] = useState('0');
  const [payment, setPayment] = useState('現金');
  const [success, setSuccess] = useState(false);
  const amount = Number(digits);

  const append = (value) => setDigits((current) => current === '0' ? String(value) : `${current}${value}`.slice(0, 7));
  const complete = () => {
    if (!amount) return;
    completeSale(amount, payment);
    setDigits('0');
    setSuccess(true);
    window.setTimeout(() => setSuccess(false), 1800);
  };

  return (
    <PhoneFrame label="可操作的快速成交">
      <div className="demo-phone-page demo-sale-page">
        <DemoHeader eyebrow="現場收款" title="快速成交" />
        <div className="demo-amount-display"><small>成交金額</small><strong>{money(amount)}</strong><button type="button" onClick={() => setDigits('0')} aria-label="清除成交金額">×</button></div>
        <div className="demo-keypad" aria-label="成交金額鍵盤">
          {[1,2,3,4,5,6,7,8,9].map((number) => <button key={number} type="button" onClick={() => append(number)}>{number}</button>)}
          <button type="button" onClick={() => setDigits((current) => current === '0' ? '0' : `${current}00`.slice(0, 7))}>00</button>
          <button type="button" onClick={() => append(0)}>0</button>
          <button type="button" onClick={() => setDigits((current) => current.length <= 1 ? '0' : current.slice(0, -1))} aria-label="刪除最後一位">⌫</button>
        </div>
        <fieldset className="demo-payment"><legend>支付方式</legend>{['現金', '行動支付', '信用卡／轉帳', '其他'].map((option) => <label key={option}><input type="radio" name="landing-payment" value={option} checked={payment === option} onChange={() => setPayment(option)} /><span>{option}</span></label>)}</fieldset>
        <button type="button" className="demo-primary-action" disabled={!amount} onClick={complete}>✓ 完成成交 {money(amount)}</button>
        {success && <div className="demo-success-toast" role="status"><span>✓</span><strong>成交已留下來</strong><small>其他畫面的數字也同步更新了</small></div>}
        <section className="demo-recent-card"><h4>最近紀錄</h4>{activities.slice(0, 3).map((activity) => <article key={activity.id}><strong>{activity.label}</strong><small>{activity.time}・{activity.detail}</small></article>)}</section>
        <MiniNav active="sale" />
      </div>
    </PhoneFrame>
  );
}

export function ReviewPhone() {
  const { activeMarket } = useDemo();
  const [tab, setTab] = useState('summary');
  const conversion = Math.round((activeMarket.deals / activeMarket.interactions) * 100);
  return (
    <PhoneFrame label="可操作的市集回顧與筆記">
      <div className="demo-phone-page demo-review-page">
        <DemoHeader eyebrow="一場一場，好好經營" title="單場回顧" />
        <div className="demo-work-tabs" role="tablist" aria-label="回顧內容"><button type="button" role="tab" aria-selected={tab === 'summary'} onClick={() => setTab('summary')}>營運表現</button><button type="button" role="tab" aria-selected={tab === 'notes'} onClick={() => setTab('notes')}>市集筆記</button></div>
        <section className="demo-summary-card"><StatusDot>營業中</StatusDot><small>{activeMarket.time}</small><strong>總營業額</strong><h3>{money(activeMarket.revenue)}</h3><div><span>估計淨利<b>{money(Math.round(activeMarket.revenue * .48))}</b></span><span>成交<b>{activeMarket.deals}</b></span></div></section>
        {tab === 'summary' ? <section className="demo-performance-grid"><article><span>互動</span><strong>{activeMarket.interactions}</strong></article><article><span>轉換率</span><strong>{conversion}%</strong></article><p>完成成交後，這裡會立刻反映今天最新的數字。</p></section> : <section className="demo-large-note"><span>現場營運中</span><h4>市集筆記</h4><p>{activeMarket.note}</p><small>有些事不會出現在數字裡，但值得和這一場一起留下來。</small></section>}
        <MiniNav active="review" />
      </div>
    </PhoneFrame>
  );
}

export function PhotosPhone() {
  const { sales } = useDemo();
  const photoSales = sales.filter((sale) => sale.photo);
  const [selected, setSelected] = useState(photoSales[0]?.id);
  const selectedSale = photoSales.find((sale) => sale.id === selected) ?? photoSales[0];
  return (
    <PhoneFrame label="可操作的成交照片紀錄">
      <div className="demo-phone-page demo-photos-page">
        <DemoHeader eyebrow="本場紀錄" title="成交照片" />
        <div className="demo-photo-count"><span>最近成交照片</span><strong>{photoSales.length} 筆已完成</strong></div>
        {selectedSale && <article className="demo-featured-photo"><Image src={selectedSale.photo} alt={`${selectedSale.product} 成交照片`} width={640} height={480} sizes="360px" style={{ width: '100%', height: 'auto' }} /><div><strong>{selectedSale.product}</strong><b>{money(selectedSale.amount)}</b><small>{selectedSale.time}・{selectedSale.payment}</small></div></article>}
        <div className="demo-photo-thumbs" aria-label="選擇成交照片">{photoSales.map((sale) => <button type="button" key={sale.id} aria-pressed={sale.id === selectedSale.id} onClick={() => setSelected(sale.id)}><Image src={sale.photo} alt={sale.product} width={120} height={90} style={{ width: '100%', height: '100%' }} /></button>)}</div>
        <p className="demo-data-note">點一張照片，直接看到那筆成交賣出了什麼。</p>
      </div>
    </PhoneFrame>
  );
}

export function AnalysisPhone() {
  const { markets } = useDemo();
  const [tab, setTab] = useState('products');
  const [range, setRange] = useState('all');
  const endedMarkets = markets.filter((market) => market.status === 'ended');
  const visibleMarkets = range === 'recent' ? endedMarkets.slice(0, 3) : range === 'single' ? endedMarkets.slice(0, 1) : endedMarkets;
  const totalRevenue = visibleMarkets.reduce((sum, market) => sum + market.revenue, 0);
  return (
    <PhoneFrame label="可操作的商品與市集分析">
      <div className="demo-phone-page demo-analysis-page">
        <DemoHeader eyebrow="營運決策" title="分析" />
        <div className="demo-analysis-range" aria-label="分析範圍">{[['all', '全部'], ['recent', '最近 3 場'], ['single', '單一市集']].map(([id, label]) => <button key={id} type="button" aria-pressed={range === id} onClick={() => setRange(id)}>{label}</button>)}</div>
        <div className="demo-work-tabs" role="tablist" aria-label="分析內容"><button type="button" role="tab" aria-selected={tab === 'summary'} onClick={() => setTab('summary')}>摘要</button><button type="button" role="tab" aria-selected={tab === 'products'} onClick={() => setTab('products')}>商品</button></div>
        {tab === 'products' ? <><div className="demo-product-highlights">{productHighlights.map((item) => <article key={item.label} data-tone={item.tone}><span>{item.label}</span><strong>{item.value}</strong><small>{item.detail}</small></article>)}</div><section className="demo-insight-lock"><span>資料持續累積</span><h4>商品搭配分析還需要更多資料</h4><p>目前範圍 11 場，累積至 15 場即可解鎖更進一步的組合觀察。</p></section></> : <><section className="demo-total-card"><span>已結束市集總營收</span><strong>{money(totalRevenue)}</strong><small>依照目前選擇範圍計算</small></section><div className="demo-mini-bars">{visibleMarkets.slice(0, 5).map((market) => <div key={market.id}><span>{market.name}</span><i style={{ '--bar': `${Math.min(100, Math.max(18, Math.round(market.revenue / 200)))}%` }} /><b>{money(market.revenue)}</b></div>)}</div></>}
      </div>
    </PhoneFrame>
  );
}

export function TeamPhone() {
  const { activities, sales } = useDemo();
  const [tab, setTab] = useState('members');
  return (
    <PhoneFrame label="可操作的 Team 共同紀錄">
      <div className="demo-phone-page demo-team-page">
        <DemoHeader eyebrow="一起顧好現場" title="Team" />
        <div className="demo-work-tabs" role="tablist" aria-label="Team 資料"><button type="button" role="tab" aria-selected={tab === 'members'} onClick={() => setTab('members')}>成員</button><button type="button" role="tab" aria-selected={tab === 'records'} onClick={() => setTab('records')}>成交紀錄</button><button type="button" role="tab" aria-selected={tab === 'photos'} onClick={() => setTab('photos')}>成交照片</button></div>
        {tab === 'members' && <section className="demo-members"><p>這一場的夥伴</p>{teamMembers.map((member, index) => <article key={member}><span>{index === 0 ? '葵' : '妳'}</span><div><strong>{member}</strong><small>{index === 0 ? '協助現場銷售與紀錄' : '掌握完整市集紀錄'}</small></div></article>)}<div className="demo-team-boundary">共同完成現場工作；不拆分個別夥伴業績。</div></section>}
        {tab === 'records' && <section className="demo-recent-card"><h4>完整成交明細</h4>{activities.filter((activity) => activity.type === 'sale').slice(0, 5).map((activity) => <article key={activity.id}><strong>{activity.label}</strong><small>{activity.time}・{activity.detail}</small></article>)}</section>}
        {tab === 'photos' && <div className="demo-team-photo-grid">{sales.filter((sale) => sale.photo).map((sale) => <article key={sale.id}><Image src={sale.photo} alt={sale.product} width={240} height={180} style={{ width: '100%', height: 'auto' }} /><strong>{sale.product}</strong><small>{money(sale.amount)}</small></article>)}</div>}
      </div>
    </PhoneFrame>
  );
}
