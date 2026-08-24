import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Féria｜出攤筆記 — 為市集日常而生的營運工具',
  description: '把市集安排、現場成交、市集筆記、成交照片與營運回顧，整理成小品牌真正看得懂的經營日常。',
  openGraph: {
    title: 'Féria｜出攤筆記',
    description: '每一次出攤，都值得留下來。為市集品牌打造的營運工具。',
    type: 'website',
    locale: 'zh_TW',
    siteName: 'Féria｜出攤筆記',
    images: [{ url: '/og.png', width: 1736, height: 912, alt: 'Féria｜把每一次出攤，收進日常裡。' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Féria｜出攤筆記',
    description: '每一次出攤，都值得留下來。為市集品牌打造的營運工具。',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
