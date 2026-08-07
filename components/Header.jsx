import Image from 'next/image';

const PRODUCT_DEMO_URL = 'https://markit-app-mocha.vercel.app/demo';

export default function Header() {
  return (
    <header className="site-header">
      <div className="launch-shell header-inner">
        <a href="#top" className="brand-link" aria-label="回到 Féria 首頁">
          <Image src="/logo.svg" alt="" width={34} height={34} className="brand-logo" priority />
          <span>
            <strong>Féria</strong>
            <small>出攤筆記</small>
          </span>
        </a>

        <nav className="primary-nav" aria-label="主要導覽">
          <a href="#product">產品</a>
          <a href="#features">怎麼運作</a>
          <a href="#collaboration">能力</a>
          <a href="#plans">方案</a>
        </nav>

        <a
          href={PRODUCT_DEMO_URL}
          target="_blank"
          rel="noreferrer"
          className="header-demo-button"
        >
          體驗 Demo <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
