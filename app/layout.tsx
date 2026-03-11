import type { Metadata } from "next";
import { Playfair_Display, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["500", "700", "900"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "TechPick.id — Rekomendasi Gadget Terpercaya",
    template: "%s | TechPick.id",
  },
  description:
    "Review jujur dan rekomendasi gadget terbaik dari pengguna nyata. Temukan harga terbaik di Tokopedia & Shopee.",
  keywords: ["review gadget", "rekomendasi hp", "affiliate gadget indonesia", "techpick"],
  openGraph: {
    siteName: "TechPick.id",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${playfair.variable} ${outfit.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
