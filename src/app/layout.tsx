import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const displayFont = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Javea Home | Luxury Modular Homes by Yusuf",
  description: "Precision-engineered luxury modular homes. Villas, smart homes, tiny homes, resort cabins & more. Delivered in weeks. Founded by Yusuf.",
  keywords: ["modular homes", "luxury prefab", "Javea Home", "smart homes", "Yusuf"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable} font-body`}>
        {children}
      </body>
    </html>
  );
}
