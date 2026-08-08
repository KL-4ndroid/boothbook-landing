import Image from 'next/image';

const DEMO_URL = 'https://markit-app-mocha.vercel.app/demo';

const plans = [
  {
    name: 'Free',
    label: '從一場開始',
    description: '開始記下每一次出攤。',
    details: ['現場快速成交', '單場市集紀錄', '基本營運回顧'],
  },
  {
    name: 'Pro',
    label: '留給想看懂經營的妳',
    description: '看懂每一場市集的表現。',
    details: ['商品分析', '營收與利潤拆解', '跨場次回顧'],
    featured: true,
  },
  {
    name: 'Team',
    label: '一起顧好現場',
    description: '和夥伴一起完成現場營運。',
    details: ['夥伴共同記錄', '完整成交明細', '每日表現與成交照片'],
  },
];

function ProductScreen({ src, alt, className = '', priority = false, sizes = '(max-width: 760px) 82vw, 380px' }) {
  return (
    <div className={`phone-frame ${className}`}>
      <div className="phone-sensor" aria-hidden="true" />
      <Image
        src={src}
        alt={alt}
        width={382}
        height={826}
        sizes={sizes}
        priority={priority}
        quality={90}
      />
    </div>
  );
}

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="page-shell header-inner">
          <a className="brand" href="#top" aria-label="Féria 出攤筆記首頁">
            <Image src="/logo.svg" alt="" width={40} height={40} priority />
            <span><strong>Féria</strong><small>出攤筆記</small></span>
          </a>
          <nav className="desktop-nav" aria-label="主要導覽">
            <a href="#live">營業模式</a>
            <a href="#sale">快速成交</a>
            <a href="#notes">市集筆記</a>
            <a href="#photos">成交照片</a>
            <a href="#plans">方案方向</a>
          </nav>
          <a className="button button-dark header-cta" href={DEMO_URL} target="_blank" rel="noreferrer">
            體驗 Demo <ArrowIcon />
          </a>
        </div>
      </header>

      <main>
        <section id="top" className="hero">
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="page-shell hero-grid">
            <div className="hero-copy reveal">
              <p className="kicker">FÉRIA · MARKET DAY NOTES</p>
              <h1>把每一次出攤，<br />收進日常裡。</h1>
              <p className="hero-lead">
                Féria｜出攤筆記，把現場記錄、營運回顧、市集筆記與成交照片，整理成妳真正看得懂的經營日常。
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href={DEMO_URL} target="_blank" rel="noreferrer">
                  立即體驗 Demo <ArrowIcon />
                </a>
                <a className="button button-ghost" href="#early-access">申請搶先體驗</a>
              </div>
              <p className="demo-note">範例品牌與模擬資料 · 不需註冊</p>
            </div>
            <div className="hero-visual reveal" aria-label="Féria 今日工作台產品畫面">
              <div className="hero-orbit orbit-one" aria-hidden="true" />
              <div className="hero-orbit orbit-two" aria-hidden="true" />
              <ProductScreen
                src="/product/home@3x.png"
                alt="Féria 首頁顯示今日營運重點與正在進行的夏日手作散步市集"
                className="hero-phone"
                priority
                sizes="(max-width: 760px) 76vw, 390px"
              />
              <div className="floating-note note-today">
                <span>現在</span>
                <strong>今天的場次，一打開就知道</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="opening-strip" aria-label="產品流程摘要">
          <div className="page-shell strip-grid">
            <p>從準備、開攤，到收攤後的回顧。</p>
            <div className="strip-steps" aria-hidden="true">
              <span>01 進入現場</span><i />
              <span>02 記下成交</span><i />
              <span>03 留住觀察</span><i />
              <span>04 回看這一場</span>
            </div>
          </div>
        </section>

        <section id="live" className="scene scene-live">
          <div className="page-shell scene-grid">
            <div className="scene-copy sticky-copy reveal">
              <p className="scene-index">01 · 營業模式</p>
              <h2>開攤後，不需要切來切去。</h2>
              <p className="scene-lead">直接進入現場，把今天的每一筆都收進來。</p>
              <ul className="detail-list">
                <li>看見今天正在進行中的市集</li>
                <li>直接進入現場開始記錄</li>
                <li>當日營業額、成交數、待補照片集中在同一頁</li>
              </ul>
            </div>
            <div className="device-stage live-stage reveal">
              <div className="stage-label stage-label-top"><span>營業中</span> 今天的數字，持續累積</div>
              <ProductScreen
                src="/product/live-mode@3x.png"
                alt="營業模式顯示今日營業額、成交數、待補照片與快速成交入口"
              />
              <div className="metric-card metric-revenue"><small>今日營業額</small><strong>NT$ 4,860</strong></div>
              <div className="metric-card metric-sales"><small>成交</small><strong>12 筆</strong></div>
            </div>
          </div>
        </section>

        <section id="sale" className="scene scene-sale">
          <div className="page-shell scene-grid scene-grid-reverse">
            <div className="scene-copy sticky-copy reveal">
              <p className="scene-index">02 · 快速成交</p>
              <h2>一筆交易，不該花掉太多注意力。</h2>
              <p className="scene-lead">
                從快速金額，到付款方式，再到完成成交，讓現場記錄維持足夠快，也足夠完整。
              </p>
              <ol className="numbered-list">
                <li><span>1</span>輸入成交金額</li>
                <li><span>2</span>選擇付款方式</li>
                <li><span>3</span>完成後，立刻留在最近紀錄</li>
              </ol>
            </div>
            <div className="device-stage sale-stage reveal">
              <ProductScreen
                src="/product/quick-sale@3x.png"
                alt="快速成交鍵盤輸入新台幣 480 元並選擇付款方式"
                className="sale-phone-front"
              />
              <ProductScreen
                src="/product/recent-sales@3x.png"
                alt="完成成交後，最近紀錄立即顯示剛剛的交易"
                className="sale-phone-back"
              />
              <div className="sale-confirmation"><span>✓</span><strong>完成成交</strong><small>最近紀錄已更新</small></div>
            </div>
          </div>
        </section>

        <section id="notes" className="scene scene-dark">
          <div className="page-shell dark-heading reveal">
            <p className="scene-index">03 · 市集筆記</p>
            <h2>收攤後，不只是知道賣了多少。<br />還記得這場市集發生了什麼。</h2>
          </div>
          <div className="page-shell notes-layout">
            <div className="notes-copy reveal">
              <p>
                有些事不會出現在數字裡。下午人潮變多、哪款商品最常被詢問、哪個位置更適合、下次該怎麼準備——都能留在同一場市集裡。
              </p>
              <div className="review-pill-row">
                <span>營業額</span><span>預估淨利</span><span>成交</span><span>營運表現</span><span>市集筆記</span>
              </div>
            </div>
            <div className="notes-stage reveal">
              <ProductScreen
                src="/product/market-review@3x.png"
                alt="單場市集回顧顯示營業額、估計淨利、成交與營運表現"
                className="notes-phone-main"
              />
              <ProductScreen
                src="/product/market-notes@3x.png"
                alt="市集筆記記下下午人潮與商品詢問觀察"
                className="notes-phone-detail"
              />
            </div>
          </div>
        </section>

        <section id="photos" className="scene scene-photos">
          <div className="page-shell photos-grid">
            <div className="photos-visual reveal">
              <div className="photo-halo" aria-hidden="true" />
              <ProductScreen
                src="/product/sale-photos@3x.png"
                alt="成交照片記錄直接顯示售出的刺繡小花袋與成交金額 480 元"
                className="photo-phone"
              />
              <div className="photo-caption"><span>15:42 · 現金</span><strong>售出 帆布小花袋 · $480</strong></div>
            </div>
            <div className="scene-copy photos-copy reveal">
              <p className="scene-index">04 · 成交照片</p>
              <h2>商品很多時，名字不一定記得住。<em>照片會。</em></h2>
              <p className="scene-lead">一筆成交，不只留下金額，也能留下當下實際售出的商品照片。</p>
              <p className="support-copy">回看紀錄時，不只看到「NT$480」，還能直接看到那一筆賣出去的是什麼。</p>
              <div className="use-case-card">
                <span>特別適合</span>
                <p>商品很多、品項常變動，或現場來不及逐一建檔的品牌。</p>
              </div>
            </div>
          </div>
        </section>

        <section id="analysis" className="scene scene-analysis">
          <div className="page-shell analysis-heading reveal">
            <p className="scene-index">不只記錄 · 也能回頭看懂</p>
            <h2>最常賣的，<br />不一定最賺。</h2>
            <p>Féria 把銷量、營收與利潤拆開來看。資料還不夠時，也會直接告訴妳：現在還不能下結論。</p>
          </div>
          <div className="page-shell analysis-gallery reveal">
            <article className="analysis-card analysis-card-phone">
              <div><span>商品視角</span><h3>銷量、營收、利潤，各自看清楚。</h3></div>
              <ProductScreen src="/product/product-analysis@3x.png" alt="商品分析分別顯示銷量第一、營收第一與利潤第一" />
            </article>
            <article className="analysis-card analysis-card-summary">
              <div><span>整場視角</span><h3>多日市集，拆成每一天回看。</h3></div>
              <Image src="/product/weekly-summary@3x.png" alt="當週市集銷售總計與每日表現" width={616} height={762} sizes="(max-width: 760px) 92vw, 650px" quality={90} />
            </article>
            <article className="analysis-card analysis-card-detail">
              <div><span>單日視角</span><h3>每一筆成交，都有時間與付款方式。</h3></div>
              <Image src="/product/daily-sales@3x.png" alt="當日成交記錄列表顯示成交時間、金額與付款方式" width={627} height={747} sizes="(max-width: 760px) 92vw, 650px" quality={90} />
            </article>
          </div>
        </section>

        <section id="team" className="scene scene-team">
          <div className="page-shell team-grid">
            <div className="scene-copy reveal">
              <p className="scene-index">TEAM · 夥伴模式</p>
              <h2>現場不只一個人，也不代表老闆要失去掌握。</h2>
              <p className="scene-lead">
                夥伴可以一起協助現場銷售與紀錄。收攤後，成交明細、每日表現與成交照片，仍然留在同一場市集裡。
              </p>
              <p className="boundary-note">目前不提供依夥伴拆分個別銷售業績；我們只呈現產品現在確實做得到的事。</p>
            </div>
            <div className="team-cards reveal">
              <figure className="team-card team-card-left">
                <Image src="/product/daily-sales@3x.png" alt="單日完整成交明細" width={627} height={747} sizes="(max-width: 760px) 76vw, 420px" quality={90} />
                <figcaption>完整成交明細</figcaption>
              </figure>
              <figure className="team-card team-card-right">
                <Image src="/product/sale-photos@3x.png" alt="同一場市集中的成交照片記錄" width={382} height={826} sizes="(max-width: 760px) 58vw, 360px" quality={90} />
                <figcaption>成交照片仍留在同一場市集</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="demo-section">
          <div className="page-shell demo-card reveal">
            <div>
              <p className="scene-index">PUBLIC DEMO</p>
              <h2>現在，就走進一次完整的出攤體驗。</h2>
              <p>從今天的場次開始，親手記下一筆成交，再回頭看看它留下了什麼。</p>
            </div>
            <div className="demo-actions">
              <a className="button button-light" href={DEMO_URL} target="_blank" rel="noreferrer">立即體驗 Demo <ArrowIcon /></a>
              <small>使用範例品牌與模擬資料 · 不需註冊</small>
            </div>
          </div>
        </section>

        <section id="plans" className="plans-section">
          <div className="page-shell">
            <div className="plans-heading reveal">
              <p className="scene-index">方案方向</p>
              <h2>從記下第一場，<br />到和夥伴一起營運。</h2>
              <p>以下為產品方向概念，不是目前可付款購買的方案。</p>
            </div>
            <div className="plan-grid reveal">
              {plans.map((plan) => (
                <article key={plan.name} className={`plan-card ${plan.featured ? 'plan-featured' : ''}`}>
                  <span className="plan-label">{plan.label}</span>
                  <h3>{plan.name}</h3>
                  <p>{plan.description}</p>
                  <ul>{plan.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  <small>正式開通前公布完整內容</small>
                </article>
              ))}
            </div>
            <p className="pricing-note">付費方案、價格與正式開通時程，將於上線前公布。</p>
          </div>
        </section>

        <section id="early-access" className="early-section">
          <div className="page-shell early-layout reveal">
            <div>
              <p className="scene-index">EARLY ACCESS</p>
              <h2>讓下一次出攤，留下更多可以帶走的東西。</h2>
            </div>
            <div>
              <p>搶先體驗申請管道即將開放。現在可以先進入公開 Demo，看看 Féria 是否適合妳的出攤方式。</p>
              <a className="button button-dark" href={DEMO_URL} target="_blank" rel="noreferrer">先體驗 Demo <ArrowIcon /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-grid">
          <div className="footer-brand">
            <Image src="/logo.svg" alt="" width={42} height={42} />
            <div><strong>Féria</strong><p>把每一次出攤，收進日常裡。</p></div>
          </div>
          <nav aria-label="頁尾導覽">
            <a href="#live">營業模式</a><a href="#sale">快速成交</a><a href="#notes">市集筆記</a><a href="#photos">成交照片</a>
          </nav>
          <p className="copyright">© 2026 Féria · 出攤筆記</p>
        </div>
      </footer>
    </>
  );
}
