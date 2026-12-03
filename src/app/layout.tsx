import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SampleNoticeBanner from "@/components/SampleNoticeBanner";
import { clubConfig } from "@/data/club-config";

export const metadata: Metadata = {
  title: {
    default: `${clubConfig.name} | ${clubConfig.tagline}`,
    template: `%s | ${clubConfig.shortName}`,
  },
  description: clubConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#f7f8fa] font-sans text-[#0f172a]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#facc15] focus:px-4 focus:py-2.5 focus:text-base focus:font-bold focus:text-[#07224d] focus:shadow-lg"
        >
          Chuyển đến nội dung chính
        </a>
        <SampleNoticeBanner />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
