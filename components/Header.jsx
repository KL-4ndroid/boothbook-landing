import Image from 'next/image';

const PRODUCT_DEMO_URL = 'https://markit-app-mocha.vercel.app/demo';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container-page header-inner">
        <a href="#top" className="brand-link" aria-label="回到 Féria 首頁">
          <Image src="/logo.svg" alt="" width={38} height={38} className="brand-logo" priority />
          <span>
            <strong>Féria</strong>
            <small>出攤筆記</small>
          </span>
        </a>

        <nav className="primary-nav" aria-label="主要導覽">
          <a href="#product">產品</a>
          <a href="#features">功能</a>
          <a href="#plans">方案</a>
          <a href="#roadmap">進度</a>
          <a href="#vision">未來</a>
        </nav>

        <a
          href={PRODUCT_DEMO_URL}
          target="_blank"
          rel="noreferrer"
          className="button button-primary header-cta"
        >
          查看公開展示
        </a>
      </div>
    </header>
  );
}
