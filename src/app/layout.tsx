'use client';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans' });
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <head>
        <title>Javea Home | Luxury Modular Homes</title>
        <meta name="description" content="Precision-engineered luxury modular homes by Yusuf. Delivered in weeks, not years." />
      </head>
      <body>{children}</body>
    </html>
  );
}
