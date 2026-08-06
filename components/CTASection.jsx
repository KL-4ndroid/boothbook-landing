const PRODUCT_DEMO_URL = 'https://markit-app-mocha.vercel.app/demo';

export default function CTASection() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container-page cta-layout">
        <div>
          <p className="eyebrow eyebrow-light">PUBLIC DEMO</p>
          <h2 id="cta-title">先看看 Féria 如何整理一場市集。</h2>
          <p>公開展示使用虛構資料，不需要登入，也不會寫入你的品牌紀錄。</p>
        </div>
        <a href={PRODUCT_DEMO_URL} target="_blank" rel="noreferrer" className="button button-light">
          開啟公開展示 <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
