import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Motion from '@/components/Motion';
import Header from '@/components/Header';
import { Footer, Floating } from '@/components/Sections';

const serif = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
});

const sans = Jost({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
});

export const metadata = {
  title: { default: 'Stellar Design Co. — Interior Design · Delhi NCR, Mumbai, Pune, Rajasthan', template: '%s · Stellar Design Co.' },
  description: 'Stellar Design Co. designs homes and commercial spaces across Delhi NCR, Mumbai, Pune and Rajasthan. Desire meets design.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#154046',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Motion />
        <Header />
        <main id="top">{children}</main>
        <Footer />
        <Floating />
      </body>
    </html>
  );
}
