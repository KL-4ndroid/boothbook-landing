import './globals.css';

export const metadata = {
  title: 'Féria｜出攤筆記｜市集品牌營運工具',
  description: '為市集品牌打造的營運工具。記錄市集、商品、成交與成本，收攤後用可信的分析與報告做出下一次決定。',
  openGraph: {
    title: 'Féria｜出攤筆記',
    description: '從現場快速記錄，到收攤後看懂品牌營運。',
    type: 'website',
    locale: 'zh_TW',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
