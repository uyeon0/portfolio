import type { Metadata, Viewport } from 'next';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Sparkle from '@/components/Sparkle';
import { meta } from '@/content/site';
import { token } from 'styled-system/tokens';
import './globals.css';

export const metadata: Metadata = {
  title: { default: meta.title, template: `%s · ${meta.title}` },
  description: meta.description,
};

export const viewport: Viewport = {
  themeColor: token('colors.ground'),
};

type Props = Readonly<{ children: React.ReactNode; modal: React.ReactNode }>;

export default function RootLayout({ children, modal }: Props) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        {modal}
        <Sparkle />
      </body>
    </html>
  );
}
