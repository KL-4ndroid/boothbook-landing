'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const PRODUCT_DEMO_URL = 'https://markit-app-mocha.vercel.app/demo';

const storyScenes = [
  {
    kicker: '01 / RECORD',
    title: '市集很忙。記錄不該讓妳更忙。',
    body: '成交、商品、攤費與互動，先用最短的路徑記下來。網路不穩時，也保留一條能繼續工作的路。',
    image: '/screenshots/feria-home-mobile.png',
    alt: 'Féria 行動版首頁公開展示畫面',
    frame: 'phone',
    tags: ['快速成交', '市集狀態', '離線暫存'],
  },
  {
    kicker: '02 / UNDERSTAND',
    title: '收攤之後，把感覺變成看得懂的依據。',
    body: '營收、成本、成交與資料完整度被放回同一個脈絡。資料不夠時，Féria 會限制結論，而不是製造假的精準。',
    image: '/screenshots/feria-analytics-desktop.png',
    alt: 'Féria 分析頁公開展示畫面',
    frame: 'browser',
    tags: ['單場復盤', '跨場比較', '資料可靠度'],
  },
  {
    kicker: '03 / PREPARE',
    title: '下一場，不再從零開始準備。',
    body: '看見哪些市集值得再去、哪些商品值得補貨，讓每一次真實出攤都慢慢累積成品牌自己的經營方法。',
    image: '/screenshots/feria-home-desktop.png',
    alt: 'Féria 桌面版首頁公開展示畫面',
    frame: 'browser',
    tags: ['商品表現', '行動建議', '下一場準備'],
  },
];

const capabilities = [
  {
    number: '01',
    title: '從一個人，到一起出攤',
    body: 'Team 讓 Owner、Manager、Operator、Viewer 各自在被允許的範圍工作，權限不是只藏在按鈕顯示裡。',
  },
  {
    number: '02',
    title: '網路不好，現場也不能停',
    body: '市集日的基本記錄優先。離線暫存與同步流程是工作流的一部分，不把網路訊號當成出攤前提。',
  },
  {
    number: '03',
    title: '把忙碌整理成一份報告',
    body: '週／月結算、單場復盤與設計版 PDF，把散落的紀錄整理成品牌可以真正拿來回看的成果。',
  },
  {
    number: '04',
    title: '資料不夠，就誠實說不夠',
    body: '分析會標示資料完整度與限制。Féria 的目標不是做更多圖表，而是讓建議值得被相信。',
  },
];

const plans = [
  {
    name: 'Free',
    role: '開始記錄',
    description: '讓一個小品牌可以真的完成日常出攤，不只是短期試用。',
    features: '市集、商品、成交、成本與基本結算',
  },
  {
    name: 'Pro',
    role: '看懂下一步',
    description: '給想看懂市集與商品表現、開始建立決策節奏的品牌主。',
    features: '分析、比較、行動建議、完整報告與 PDF',
    featured: true,
  },
  {
    name: 'Team',
    role: '一起營運',
    description: '給已有夥伴協助現場記錄、需要清楚角色與共同工作流的品牌。',
    features: '包含 Pro 能力、角色權限、團隊流程與證據能力',
  },
];

function ProductFrame({ scene, compact = false }) {
  const frameClass = scene.frame === 'phone' ? 'story-frame story-frame-phone' : 'story-frame story-frame-browser';

  return (
    <div className={`${frameClass}${compact ? ' story-frame-compact' : ''}`}>
      {scene.frame === 'browser' && (
        <div className="story-browser-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <p>Féria｜出攤筆記</p>
        </div>
      )}
      <div className="story-frame-media">
        <Image
          src={scene.image}
          alt={scene.alt}
          fill
          sizes={scene.frame === 'phone' ? '(max-width: 760px) 72vw, 320px' : '(max-width: 760px) 92vw, 680px'}
        />
      </div>
    </div>
  );
}

export default function LaunchExperience() {
  const [activeScene, setActiveScene] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveScene(Number(entry.target.dataset.scene));
          }
        });
      },
      { rootMargin: '-34% 0px -46% 0px', threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="launch-page">
      <section id="top" className="launch-hero" aria-labelledby="launch-title">
        <div className="launch-hero-aura" aria-hidden="true" />
        <div className="launch-shell launch-hero-inner">
          <p className="launch-kicker">FÉRIA · MARKET BRAND OPERATING SYSTEM</p>
          <h1 id="launch-title">
            每一次出攤，
            <span>都留下下一次更好的方向。</span>
          </h1>
          <p className="launch-hero-copy">
            Féria｜出攤筆記，為市集品牌打造。從現場快速記錄，到收攤後看懂市集、商品與成本，
            把忙碌的一天慢慢累積成品牌自己的經營方法。
          </p>
          <div className="launch-actions">
            <a className="launch-button launch-button-primary" href={PRODUCT_DEMO_URL} target="_blank" rel="noreferrer">
              立即體驗 Demo <span aria-hidden="true">↗</span>
            </a>
            <a className="launch-button launch-button-ghost" href="#features">
              看看怎麼運作 <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="launch-demo-note">不需註冊 · 使用固定範例資料 · 不會寫入你的品牌紀錄</p>

          <div className="launch-product-stage" aria-label="Féria 桌面版產品畫面預覽">
            <div className="launch-stage-chip launch-stage-chip-left" aria-hidden="true">現場記錄</div>
            <div className="launch-stage-chip launch-stage-chip-right" aria-hidden="true">市集分析</div>
            <div className="launch-browser">
              <div className="launch-browser-bar" aria-hidden="true">
                <span />
                <span />
                <span />
                <p>Féria｜出攤筆記</p>
              </div>
              <div className="launch-browser-media">
                <Image
                  src="/screenshots/feria-home-desktop.png"
                  alt="Féria 今日首頁公開展示畫面"
                  fill
                  priority
                  sizes="(max-width: 760px) 94vw, 1100px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="product" className="launch-manifesto">
        <div className="launch-shell launch-manifesto-inner">
          <p className="launch-section-label">WHY FÉRIA</p>
          <h2>
            不是多一套記帳工具。
            <span>是把忙亂的市集日，變成可以理解的經營資料。</span>
          </h2>
          <div className="launch-outcomes" aria-label="Féria 核心工作流程">
            <div><strong>01</strong><p>現場先記得下來</p></div>
            <div><strong>02</strong><p>收攤後看得明白</p></div>
            <div><strong>03</strong><p>下一場更有方向</p></div>
          </div>
        </div>
      </section>

      <section id="features" className="story-section" aria-labelledby="story-title">
        <div className="launch-shell story-heading">
          <p className="launch-section-label">FROM MARKET DAY TO NEXT MOVE</p>
          <h2 id="story-title">往下滑，看一場市集如何留下價值。</h2>
        </div>

        <div className="launch-shell story-layout">
          <div className="story-steps">
            {storyScenes.map((scene, index) => (
              <article
                key={scene.kicker}
                className={`story-step${activeScene === index ? ' is-active' : ''}`}
                data-scene={index}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
              >
                <p className="story-kicker">{scene.kicker}</p>
                <h3>{scene.title}</h3>
                <p className="story-body">{scene.body}</p>
                <div className="story-tags" aria-label="功能摘要">
                  {scene.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="story-mobile-visual">
                  <ProductFrame scene={scene} compact />
                </div>
              </article>
            ))}
          </div>

          <aside className="story-sticky-visual" aria-label="Féria 功能畫面">
            <div className="story-visual-stage">
              {storyScenes.map((scene, index) => (
                <div
                  key={scene.image}
                  className={`story-visual-layer story-visual-${scene.frame}${activeScene === index ? ' is-active' : ''}`}
                  aria-hidden={activeScene !== index}
                >
                  <ProductFrame scene={scene} />
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="insight-section" aria-labelledby="insight-title">
        <div className="launch-shell insight-copy">
          <p className="launch-section-label launch-section-label-light">AFTER MARKET</p>
          <h2 id="insight-title">今天賣得好不好，<br />不該只靠感覺。</h2>
          <p>
            Féria 把營收、成交、成本、商品表現與資料完整度放回同一個脈絡，
            讓妳知道這個結論有多可靠，也知道下一步可以做什麼。
          </p>
        </div>
        <div className="launch-shell insight-stage">
          <div className="insight-glow" aria-hidden="true" />
          <div className="insight-window">
            <div className="insight-window-bar" aria-hidden="true"><span /><span /><span /></div>
            <div className="insight-window-media">
              <Image
                src="/screenshots/feria-analytics-desktop.png"
                alt="Féria 市集分析公開展示畫面"
                fill
                sizes="(max-width: 760px) 94vw, 1120px"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="collaboration" className="capability-section" aria-labelledby="capability-title">
        <div className="launch-shell">
          <div className="capability-heading">
            <p className="launch-section-label">BUILT FOR REAL MARKET DAYS</p>
            <h2 id="capability-title">從一個人開始，也能長成一套安心的工作方式。</h2>
          </div>
          <div className="capability-grid">
            {capabilities.map((capability) => (
              <article className="capability-card" key={capability.number}>
                <span>{capability.number}</span>
                <h3>{capability.title}</h3>
                <p>{capability.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="launch-plans" aria-labelledby="plans-title">
        <div className="launch-shell">
          <div className="plans-heading">
            <p className="launch-section-label">FREE · PRO · TEAM</p>
            <h2 id="plans-title">先把品牌站穩，再決定需要多少力量。</h2>
            <p>正式付費方案與價格仍在發布準備中。現在先公開每個層級真正要解決的問題。</p>
          </div>
          <div className="launch-plan-list">
            {plans.map((plan) => (
              <article className={`launch-plan${plan.featured ? ' is-featured' : ''}`} key={plan.name}>
                <div className="launch-plan-name">
                  <span>{plan.role}</span>
                  <h3>{plan.name}</h3>
                </div>
                <p className="launch-plan-description">{plan.description}</p>
                <p className="launch-plan-features">{plan.features}</p>
                <div className="launch-plan-status">準備中</div>
              </article>
            ))}
          </div>
          <p className="plans-disclaimer">部分 Pro 與 Team 能力目前僅供產品預覽；正式開放時間、價格與訂閱條款將於發布前確認。</p>
        </div>
      </section>

      <section className="release-note-section" aria-label="目前產品狀態">
        <div className="launch-shell release-note-grid">
          <div>
            <span className="release-dot release-dot-live" aria-hidden="true" />
            <p>公開 Demo</p>
            <strong>現在可體驗</strong>
          </div>
          <div>
            <span className="release-dot" aria-hidden="true" />
            <p>真實品牌帳號</p>
            <strong>發布驗證中</strong>
          </div>
          <div>
            <span className="release-dot" aria-hidden="true" />
            <p>付費訂閱</p>
            <strong>尚未開放</strong>
          </div>
        </div>
      </section>

      <section id="vision" className="finale-section" aria-labelledby="finale-title">
        <div className="finale-orb finale-orb-one" aria-hidden="true" />
        <div className="finale-orb finale-orb-two" aria-hidden="true" />
        <div className="launch-shell finale-inner">
          <p className="launch-section-label">PUBLIC DEMO</p>
          <h2 id="finale-title">現在，就走進一次完整的出攤體驗。</h2>
          <p>不需註冊。Demo 使用虛構品牌與固定營運資料，可以自由探索目前的產品方向。</p>
          <a className="launch-button launch-button-primary launch-button-large" href={PRODUCT_DEMO_URL} target="_blank" rel="noreferrer">
            開啟 Féria Demo <span aria-hidden="true">↗</span>
          </a>
          <p className="finale-quote">「每個小品牌，都值得擁有自己的經營方法。」</p>
        </div>
      </section>
    </main>
  );
}
