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
      <body className="flex min-h-full flex-col bg-[#faf8f4] text-[#181b20]">
        <SampleNoticeBanner />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
