import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AntdThemeProvider from "@/components/providers/ThemeProvider";
import MainLayout from "@/components/layout/MainLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RFQ Market HK - Professional Trading Terminal",
  description: "Bond RFQ trading system prototype",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-HK">
      <body className={`${inter.className} bg-slate-50 text-slate-800 antialiased`}>
        <AntdThemeProvider>
          <MainLayout>
            {children}
          </MainLayout>
        </AntdThemeProvider>
      </body>
    </html>
  );
}
