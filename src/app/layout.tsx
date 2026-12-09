import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const display = Fredoka({ subsets: ["latin"], variable: "--font-display" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Plushie Haven — Pelukan Hangat di Setiap Sudut Harimu",
  description:
    "Plushie Haven: toko boneka lembut dan menggemaskan untuk UMKM. Temukan Bear, Bunny, Frog, Cat, Penguin, dan Chick favoritmu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
