import { Inter } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Organic Boost - ASO Agency | App Store Optimization & Motivated App Installs",
  description:
    "Professional ASO agency specializing in App Store Optimization, motivated app installs, and keyword ranking boost for iOS and Android. 2M+ installs generated, 120+ apps promoted.",
  keywords: [
    "ASO agency", "app store optimization", "motivated app installs",
    "app growth agency", "iOS app promotion", "Android app promotion",
    "keyword ranking boost", "organic app growth", "boost app ranking",
    "mobile app marketing",
  ],
  openGraph: {
    title: "Organic Boost - ASO Agency | App Store Optimization & Motivated App Installs",
    description: "Professional ASO agency specializing in App Store Optimization, motivated app installs, and keyword ranking boost for iOS and Android. 2M+ installs generated, 120+ apps promoted.",
    url: "https://organicaso.com",
    siteName: "Organic Boost",
    images: [{ url: "https://organicaso.com/og-image.png", width: 1200, height: 630, alt: "Organic Boost - ASO Agency" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Organic Boost - ASO Agency | App Store Optimization & Motivated App Installs",
    description: "Professional ASO agency specializing in App Store Optimization, motivated app installs, and keyword ranking boost for iOS and Android.",
    images: ["https://organicaso.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark h-full antialiased ${inter.variable}`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
