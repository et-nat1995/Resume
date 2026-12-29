import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Jersey_10 } from "next/font/google";
import type { ReactNode } from "react";
import { fullName, profile } from "@/content/profile";
import "./globals.css";

const pixelFont = Jersey_10({ weight: "400", subsets: ["latin"], variable: "--font-pixel" });
const bodyFont = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

const title = `${fullName} | ${profile.headline}, ${profile.city}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: { title, description: profile.description, url: "/", siteName: fullName, type: "profile" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f6a9b8" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${pixelFont.variable} ${bodyFont.variable}`} data-scroll-behavior="smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
