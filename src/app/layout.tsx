import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { CookieConsent } from "@/components/landing/cookie-consent";
import { Preloader } from "@/components/landing/preloader";
import { ReviewPopup } from "@/components/landing/review-popup";
import { getContent } from "@/lib/content/load";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = "SYS-Arena | Tech, Gaming & Events in Odisha";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title,
    description: SITE.description,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "SYS-Arena: where technology meets competitive gaming" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE.description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#071522",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const content = await getContent();

  return (
    <html lang="en-IN" className={inter.variable}>
      <body>
        <Preloader />
        {children}
        <CookieConsent />
        <ReviewPopup reviewUrl={content.site.reviewUrl} />
      </body>
    </html>
  );
}
