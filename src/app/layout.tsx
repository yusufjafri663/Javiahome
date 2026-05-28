'use client';
import { Inter, Bebas_Neue, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const body = Inter({ subsets: ['latin'], variable: '--font-body', weight: ['400', '500'] });
const display = Bebas_Neue({ subsets: ['latin'], variable: '--font-display', weight: '400' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], variable: '--font-mono', weight: '400' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <head>
        <title>Javea Home | Precision Modular Homes</title>
        <meta name="description" content="Enterprise-grade modular homes. Precision-engineered. Delivered in weeks." />
      </head>
      <body className="font-body">{children}</body>
    </html>
  );
}
