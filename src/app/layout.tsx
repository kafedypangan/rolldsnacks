import type { Metadata, Viewport } from "next";
import { Anton, DM_Sans } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://rolldsnacks.com"),
  title: site.meta.title,
  description: site.meta.description,
  openGraph: { siteName: site.meta.siteName, type: "website", images: ["/brand/product-photo-fried-rolls.jpg"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
