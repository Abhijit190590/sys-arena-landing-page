import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { CookieConsent } from "@/components/landing/cookie-consent";
import { Preloader } from "@/components/landing/preloader";
import { SITE } from "@/lib/site";
import "./globals.css";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair-display", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${playfairDisplay.variable} ${manrope.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Preloader />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
