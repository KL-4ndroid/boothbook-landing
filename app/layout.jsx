import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Féria｜出攤筆記 — 把每一次出攤，收進日常裡',
  description: '把現場記錄、營運回顧、市集筆記與成交照片，整理成妳真正看得懂的經營日常。',
  openGraph: {
    title: 'Féria｜出攤筆記',
    description: '把每一次出攤，收進日常裡。',
    type: 'website',
    locale: 'zh_TW',
    siteName: 'Féria｜出攤筆記',
    images: [{ url: '/og.png', width: 1736, height: 912, alt: 'Féria｜把每一次出攤，收進日常裡。' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Féria｜出攤筆記',
    description: '把每一次出攤，收進日常裡。',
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
