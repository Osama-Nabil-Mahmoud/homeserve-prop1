import React from "react";
import type { Metadata } from "next";
import { Inter, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { SettingsProvider } from "@/context/SettingsProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoSansArabic = Noto_Sans_Arabic({ 
  subsets: ["arabic"], 
  variable: "--font-noto-arabic",
  weight: ['400', '500', '600', '700'] 
});

export const metadata: Metadata = {
  title: "HomeServe Pro | خدمات منزلية محترفة",
  description: "أفضل منصة لحجز خدمات الصيانة المنزلية في مصر",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${inter.variable} ${notoSansArabic.variable} antialiased bg-slate-50 text-slate-900`}>
        <SettingsProvider>
          {children}
        </SettingsProvider>
      </body>
    </html>
  );
}