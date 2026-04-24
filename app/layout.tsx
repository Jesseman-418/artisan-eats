import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Artisan Eats - Farm to Table Fine Dining",
  description:
    "Experience farm-to-table fine dining reimagined in the heart of Portland. Seasonal menus crafted from locally sourced ingredients within 50 miles.",
  keywords: [
    "fine dining",
    "farm to table",
    "Portland restaurant",
    "seasonal menu",
    "private dining",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lato.variable}`}>
      <body>{children}</body>
    </html>
  );
}
