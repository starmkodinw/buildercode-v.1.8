import type { Metadata } from "next";
import "../globals.css";
import { sarabun, jetbrainsMono } from "../fonts"
import Providers from "@/components/common/Providers";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://siamdex.com"),
  title: {
    default: "Trade Oil, Gold, Crypto, Stocks | SiamDEX",
    template: "%s | SiamDEX",
  },
  description:
    "Trade crypto, stocks, gold, oil on SiamDEX — transparent, secure, fast, low fees, 24/7 no KYC required.",
  keywords: [
    "SiamDEX",
    "trade crypto",
    "hyperliquid DEX",
    "trade gold online",
    "trade oil online",
    "trade US stocks",
    "no KYC exchange",
    "USDC trading",
    "decentralized exchange",
    "perpetual futures",
  ],
  alternates: {
    canonical: "https://siamdex.com/en",
    languages: {
      th: "https://siamdex.com",
      en: "https://siamdex.com/en",
      lo: "https://siamdex.com/lo",
      "x-default": "https://siamdex.com",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["th_TH", "lo_LA"],
    siteName: "SiamDEX",
    title: "SiamDEX — Trade Crypto, Stocks, Gold, Oil",
    description:
      "Trade crypto, stocks, gold, oil on SiamDEX — transparent, secure, fast, low fees, 24/7 no KYC required.",
    url: "https://siamdex.com/en",
    images: [
      {
        url: "/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "SiamDEX — Transparent Fast Secure Crypto Trading",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "SiamDEX",
    description:
      "Trade Crypto, Stocks, Gold, Oil on a DEX. Transparent Fast Secure Crypto Trading.",
    images: ["/ogimage2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://siamdex.com/#organization",
        "name": "SiamDEX",
        "url": "https://siamdex.com/en",
        "logo": {
          "@type": "ImageObject",
          "url": "https://siamdex.com/siamdex.webp"
        },
        "description": "SiamDEX is a leading Decentralized Exchange (DEX) platform providing seamless trading for Cryptocurrencies, US Stocks, Gold, and Oil. Trade instantly without KYC, powered by Hyperliquid's world-class liquidity.",
        "slogan": "Trade Fast, Trade Smart, 24/7",
        "foundingDate": "2026-03-18",
        "foundingLocation": {
          "@type": "Place",
          "name": "Thailand"
        },
        "areaServed": {
            "@type": "Place",
            "name": "Worldwide"
        },
        "sameAs": [
          "https://www.tiktok.com/@siamdex4"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://siamdex.com/en/#website",
        "url": "https://siamdex.com/en",
        "name": "SiamDEX",
        "publisher": { "@id": "https://siamdex.com/#organization" },
        "inLanguage": "en-US"
      }
    ]
  };

  return (
    <html lang="en" className={`${sarabun.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SpeedInsights />
        <Analytics />
        <Providers>{children}</Providers>
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}