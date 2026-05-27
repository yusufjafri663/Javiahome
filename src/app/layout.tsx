'use client';

import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>Javea Home | Luxury Modular Homes</title>
        <meta name="description" content="Precision-engineered luxury modular homes by Javea Home. Redefining modern living with sustainable, premium craftsmanship." />
      </head>
      <body className={`${playfair.variable} ${inter.variable} font-sans bg-midnight text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
