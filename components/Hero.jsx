import Image from 'next/image';

const PRODUCT_DEMO_URL = 'https://markit-app-mocha.vercel.app/demo';

export default function Hero() {
  return (
    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-media">
        <Image
          src="/screenshots/feria-home-desktop.png"
          alt=""
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="hero-overlay" />

      <div className="container-page hero-content">
        <div className="hero-copy">
          <div className="status-row" aria-label="目前產品狀態">
            <span>Web 上架準備中</span>
            <span>iOS / Android 優先</span>
          </div>
          <p className="eyebrow eyebrow-light">MARKET BRAND OPERATING SYSTEM</p>
          <h1 id="hero-title">Féria｜出攤筆記</h1>
          <p className="hero-lead">
            為市集品牌打造的營運工具。從現場快速記錄，到收攤後看懂市集、商品與成本，
            讓每一次出攤都留下下一次更好的依據。
          </p>
          <div className="hero-actions">
            <a href="#features" className="button button-light">了解目前功能</a>
            <a href={PRODUCT_DEMO_URL} target="_blank" rel="noreferrer" className="text-link text-link-light">
              開啟公開展示 <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
