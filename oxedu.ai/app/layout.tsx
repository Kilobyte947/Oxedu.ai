import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'OXEDU AI Educational Agents | AI-Powered Education Platform',
  description:
    'AI-powered education platform with emotional recognition and precise subject memory training. Enables highly collaborative learning and integrates global diverse educational concepts.',
  keywords: ['AI education', 'educational agents', 'learning platform', 'OXEDU'],
  authors: [{ name: 'OXEDU AI Team' }],
  openGraph: {
    title: 'OXEDU AI Educational Agents',
    description:
      'AI-powered education platform with emotional recognition and precise subject memory training.',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'OXEDU AI Educational Agents',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OXEDU AI Educational Agents',
    description:
      'AI-powered education platform with emotional recognition and precise subject memory training.',
    images: ['/og-image.png'],
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0f0212',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
