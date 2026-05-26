import type { Metadata } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const displayFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Javea Home | Luxury Modular Homes by Yusuf",
  description:
    "Redefining modern living through precision-engineered modular homes. Luxury villas, smart homes, tiny homes, resort cabins & more. Founded by Yusuf.",
  keywords: [
    "modular homes",
    "luxury prefab homes",
    "Javea Home",
    "smart homes",
    "eco-friendly homes",
    "modular construction",
    "prefab villas",
    "Yusuf",
  ],
  openGraph: {
    title: "Javea Home | Luxury Modular Homes",
    description:
      "Precision-engineered luxury modular homes. Where innovation meets elegance.",
    url: "https://javeahome.com",
    siteName: "Javea Home",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Javea Home | Luxury Modular Homes",
    description:
      "Precision-engineered luxury modular homes. Where innovation meets elegance.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} font-body`}
      >
        {children}
      </body>
    </html>
  );
}
