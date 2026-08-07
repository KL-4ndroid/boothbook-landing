import Image from 'next/image';

const PRODUCT_DEMO_URL = 'https://markit-app-mocha.vercel.app/demo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="launch-shell footer-layout">
        <div className="footer-brand">
          <Image src="/logo.svg" alt="" width={38} height={38} />
          <div>
            <strong>Féria｜出攤筆記</strong>
            <p>為市集品牌打造的營運工具</p>
          </div>
        </div>

        <nav aria-label="頁尾導覽">
          <a href="#product">產品</a>
          <a href="#features">怎麼運作</a>
          <a href="#plans">方案</a>
          <a href={PRODUCT_DEMO_URL} target="_blank" rel="noreferrer">Demo ↗</a>
        </nav>

        <p className="copyright">© 2026 Féria</p>
      </div>
    </footer>
  );
}
