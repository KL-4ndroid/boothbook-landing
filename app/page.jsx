import Image from 'next/image';

import { InteractiveDemoTheatre } from '@/components/landing-demo/LandingDemo';

const DEMO_URL = 'https://markit-app-mocha.vercel.app/demo';

const painPoints = [
  ['現場沒有多一雙手', '忙著招呼、包裝與收款時，很難再逐筆整理完整紀錄。'],
  ['收攤只剩一個數字', '營業額留下了，今天發生過什麼卻很快散掉。'],
  ['賣得多，不一定值得賣', '商品一多，銷量、營收與利潤很容易混在一起看。'],
  ['資料各自留在不同地方', '計算機、相簿、Excel 與備忘錄，拼不回同一場市集。'],
];

const flowSteps = [
  ['安排市集', '先把日期、地點與準備資訊留在同一場裡。'],
  ['進入現場', '開攤後直接看見今天需要的營運資訊。'],
  ['完成成交', '用足夠快的方式留下金額、付款與最近紀錄。'],
  ['回顧分析', '收攤後回看表現、筆記與下一次可用的線索。'],
];

const stageFits = [
  ['剛開始固定出攤', '先把每一場與每一筆成交留下來。'],
  ['想看懂品牌表現', '比較場次、商品、營收與利潤。'],
  ['開始和夥伴一起經營', '共同完成現場記錄，老闆仍掌握完整回顧。'],
];

const productProofs = [
  {
    index: '01',
    title: '現場不用切來切去',
    description: '營業額、成交、現場互動與最近記錄，都留在正在進行的同一場市集。',
    points: ['快速輸入成交金額', '留下付款方式', '完成後立刻回到最近記錄'],
    image: '/product/live-mode-feria@3x.png',
    alt: 'Féria 營業模式畫面，集中顯示本場營業額、成交數與最近現場紀錄',
    crop: 'live',
  },
  {
    index: '02',
    title: '收攤後，不只剩下營業額',
    description: '保留這場市集的營運表現、筆記與成交照片，讓下次準備有依據。',
    points: ['回看營運表現', '記下現場觀察', '用照片辨認實際售出商品'],
    image: '/product/market-review-feria@3x.png',
    alt: 'Féria 單場市集回顧畫面，顯示營業額、成交與營運表現',
    crop: 'review',
  },
  {
    index: '03',
    title: '最常賣的，不一定最賺',
    description: '把銷量、營收與利潤分開理解；資料不足時，也清楚說明目前不能下結論。',
    points: ['從商品角度比較', '從整場市集回顧', '查看單日成交明細'],
    image: '/product/product-analysis-feria@3x.png',
    alt: 'Féria 商品分析畫面，分別呈現銷量、營收與利潤表現',
    crop: 'analysis',
  },
];

const plans = [
  { name: 'Free', label: '從一場開始', description: '開始記下每一次出攤。', details: ['現場快速成交', '單場市集紀錄', '基本營運回顧'] },
  { name: 'Pro', label: '想看懂品牌表現', description: '把場次與商品表現看得更清楚。', details: ['商品分析', '營收與利潤拆解', '跨場次回顧'], featured: true },
  { name: 'Team', label: '和夥伴一起經營', description: '共同完成現場銷售與記錄。', details: ['夥伴共同記錄', '完整成交明細', '每日表現與成交照片'] },
];

function ExternalArrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="page-shell header-inner">
          <a className="brand" href="#top" aria-label="Féria 出攤筆記首頁">
            <Image src="/logo.svg" alt="" width={40} height={40} />
            <span><strong>Féria</strong><small>出攤筆記</small></span>
          </a>
          <nav className="desktop-nav" aria-label="主要導覽">
            <a href="#why">為什麼 Féria</a><a href="#flow">出攤流程</a><a href="#demo">產品體驗</a><a href="#plans">方案方向</a>
          </nav>
          <a className="button button-dark header-cta" href={DEMO_URL} target="_blank" rel="noopener noreferrer">體驗 Demo <ExternalArrow /></a>
        </div>
      </header>

      <main>
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="page-shell hero-grid">
            <div className="hero-copy">
              <p className="kicker">FÉRIA · MARKET DAY NOTES</p>
              <h1 id="hero-title"><span className="hero-display" aria-hidden="true">MADE FOR<br />MARKET DAYS</span><span className="hero-title-zh">每一次出攤，<br />都值得留下來。</span></h1>
              <p className="hero-lead">Féria 把現場成交、市集筆記與營運回顧，整理成小品牌真正看得懂的經營日常。</p>
              <div className="hero-actions"><a className="button button-dark" href="#demo">體驗互動 Demo <ExternalArrow /></a><a className="button button-ghost" href="#flow">看看出攤流程 <span aria-hidden="true">↓</span></a></div>
              <p className="demo-note">範例資料 · 不需註冊 · 可直接操作</p>
            </div>
            <picture className="hero-media">
              <source media="(max-width: 640px)" srcSet="/screenshots/feria-home-mobile-current.png" />
              <Image src="/screenshots/feria-home-desktop.png" alt="Féria 首頁工作台，以範例資料呈現今日市集、待處理事項與近期營運摘要" width={1440} height={900} sizes="(max-width: 640px) 92vw, (max-width: 1100px) 56vw, 690px" quality={90} priority />
            </picture>
          </div>
        </section>

        <section id="why" className="why-section section-band" aria-labelledby="why-title">
          <div className="page-shell"><p className="section-eyebrow">WHY FÉRIA</p><h2 id="why-title">出攤已經夠忙了，<br />記錄不該再增加負擔。</h2>
            <div className="editorial-grid">{painPoints.map(([title, description], index) => <article key={title}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
            <p className="bridge-copy">Féria 把這些零散時刻，收回同一場市集裡。</p>
          </div>
        </section>

        <section id="flow" className="flow-section section-band" aria-labelledby="flow-title">
          <div className="page-shell"><p className="section-eyebrow">MARKET DAY FLOW</p><h2 id="flow-title">從準備、開攤，<br />到收攤後的回顧。</h2>
            <ol className="flow-list">{flowSteps.map(([title, result], index) => <li key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{result}</p></li>)}</ol>
          </div>
        </section>

        <section className="stage-fit-section section-band" aria-labelledby="stage-fit-title">
          <div className="page-shell stage-fit-layout"><div><p className="section-eyebrow">GROW WITH FÉRIA</p><h2 id="stage-fit-title">不論正在記下第一場，<br />還是已經和夥伴一起經營。</h2></div>
            <div className="stage-fit-list">{stageFits.map(([title, description], index) => <article key={title}><span>{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
          </div>
        </section>

        <section className="proof-section section-band" aria-labelledby="proof-title">
          <div className="page-shell proof-heading"><p className="section-eyebrow">PRODUCT PROOF</p><h2 id="proof-title">不是多一份記錄，<br />是把一場市集重新接起來。</h2></div>
          {productProofs.map((proof) => <article className="page-shell proof-row" key={proof.title}><div className="proof-copy"><p className="proof-index">{proof.index}</p><h3>{proof.title}</h3><p>{proof.description}</p><ul>{proof.points.map((point) => <li key={point}>{point}</li>)}</ul></div><div className={`product-frame product-frame-${proof.crop}`}><Image src={proof.image} alt={proof.alt} width={1146} height={2478} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 52vw, 700px" quality={90} /></div></article>)}
        </section>

        <section id="demo" className="demo-theatre section-band" aria-labelledby="demo-title">
          <div className="page-shell"><div className="demo-theatre-heading"><p className="section-eyebrow">INTERACTIVE DEMO</p><h2 id="demo-title">現在，走進一次完整的出攤體驗。</h2><p>從安排、現場、成交到回顧，使用範例品牌與模擬資料親手走過一次。</p></div>
            <InteractiveDemoTheatre />
            <a className="button button-dark" href={DEMO_URL} target="_blank" rel="noopener noreferrer">開啟完整 Demo <ExternalArrow /></a>
          </div>
        </section>

        <section className="supporting-section section-band" aria-labelledby="supporting-title">
          <div className="page-shell"><p className="section-eyebrow">MORE CONTEXT, SAME MARKET</p><h2 id="supporting-title">有些現場資訊，<br />值得和成交一起留下來。</h2>
            <div className="supporting-grid"><article><Image src="/product/sale-photos-feria@3x.png" alt="Féria 最近成交照片，以照片對照實際售出商品、金額與成交時間" width={1146} height={2478} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 52vw, 400px" quality={90} /><div><h3>商品名字不一定記得住，照片會。</h3><p>一筆成交可以同時留下當下實際售出的商品照片。</p></div></article><article className="team-support"><div><p className="section-eyebrow">TEAM</p><h3>夥伴共同記錄，品牌擁有者掌握完整市集資料。</h3><p>Team 可共同協助現場銷售與記錄；目前不提供依夥伴拆分個別銷售業績。</p></div></article></div>
          </div>
        </section>

        <section id="plans" className="plans-section section-band" aria-labelledby="plans-title">
          <div className="page-shell"><div className="plans-heading"><p className="section-eyebrow">方案方向</p><h2 id="plans-title">從記下第一場，<br />到和夥伴一起營運。</h2><p>以下為產品方向概念，不是目前可付款購買的方案。<br />付費方案、價格與正式開通時程，將於上線前公布。</p></div>
            <div className="plan-grid">{plans.map((plan) => <article key={plan.name} className={`plan-card ${plan.featured ? 'plan-featured' : ''}`}><span className="plan-label">{plan.label}</span><h3>{plan.name}</h3><p>{plan.description}</p><ul>{plan.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></article>)}</div>
            <a className="button button-dark" href={DEMO_URL} target="_blank" rel="noopener noreferrer">先從公開 Demo 看看 <ExternalArrow /></a>
          </div>
        </section>

        <section className="final-cta section-band" aria-labelledby="final-title"><div className="page-shell final-cta-layout"><div><p className="section-eyebrow">YOUR NEXT MARKET DAY</p><h2 id="final-title">讓下一次出攤，<br />留下更多可以帶走的東西。</h2></div><div><p>先用範例資料走過一次，看看 Féria 是否適合妳的出攤方式。</p><a className="button button-light" href={DEMO_URL} target="_blank" rel="noopener noreferrer">先體驗 Féria Demo <ExternalArrow /></a></div></div></section>
      </main>

      <footer className="site-footer"><div className="page-shell footer-grid"><div className="footer-brand"><Image src="/logo.svg" alt="" width={42} height={42} /><div><strong>Féria</strong><p>為市集品牌打造的營運工具。</p></div></div><nav aria-label="頁尾導覽"><a href="#why">為什麼 Féria</a><a href="#flow">出攤流程</a><a href="#demo">產品體驗</a><a href="#plans">方案方向</a></nav><p className="copyright">© 2026 Féria · 出攤筆記</p></div></footer>
    </>
  );
}
