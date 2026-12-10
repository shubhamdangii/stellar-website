import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';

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
  title: 'Stellar Design Co. — Interior Design · Delhi NCR, Mumbai, Pune, Rajasthan',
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
      <body>{children}</body>
    </html>
  );
}
