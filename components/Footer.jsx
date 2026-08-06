import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-page footer-layout">
        <div className="footer-brand">
          <Image src="/logo.svg" alt="" width={42} height={42} />
          <div>
            <strong>Féria｜出攤筆記</strong>
            <p>為市集品牌打造的營運工具</p>
          </div>
        </div>
        <nav aria-label="頁尾導覽">
          <a href="#features">功能</a>
          <a href="#plans">方案</a>
          <a href="#roadmap">發布進度</a>
          <a href="#vision">長期方向</a>
        </nav>
        <p className="copyright">© 2026 Féria</p>
      </div>
    </footer>
  );
}
