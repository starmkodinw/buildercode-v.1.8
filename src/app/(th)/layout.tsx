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
    default: "เทรดน้ำมัน ทอง คริปโต หุ้น | SiamDEX",
    template: "%s | SiamDEX",
  },
  description: "เทรด crypto หุ้น ทอง น้ำมัน ผ่าน SiamDEX โปร่งใส ปลอดภัย รวดเร็ว ค่าธรรมเนียมต่ำ ไม่มีวันหยุด เสาร์-อาทิตย์ก็เทรดได้",
  keywords: [
    "SiamDEX",
    "เทรด crypto ไทย",
    "hyperliquid ภาษาไทย",
    "เทรดทอง ออนไลน์",
    "เทรดน้ำมัน ออนไลน์",
    "เทรดหุ้นสหรัฐ",
    "ทำเงินต่างประเทศ",
    "เทรดไม่มี KYC",
    "USDC Exchange ไทย",
    "DEX ภาษาไทย",
  ],
  alternates: {
    canonical: "https://siamdex.com",
    languages: {
      th: "https://siamdex.com",
      en: "https://siamdex.com/en",
      lo: "https://siamdex.com/lo",
      "x-default": "https://siamdex.com",
    },
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    alternateLocale: ["en_US", "lo_LA"],
    siteName: "SiamDEX",
    title: "SiamDEX — แพลตฟอร์มเทรดคริปโต หุ้น ทอง น้ำมัน แบบ On-chain 100%",
    description: "เทรด crypto หุ้น ทอง น้ำมัน ผ่าน SiamDEX โปร่งใส ปลอดภัย รวดเร็ว ค่าธรรมเนียมต่ำ ไม่มีวันหยุด เสาร์-อาทิตย์ก็เทรดได้",
    url: "https://siamdex.com",
    images: [
      {
        url: "/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "SiamDEX — เทรดคริปโตและสินทรัพย์ทั่วโลกผ่านระบบ Decentralized",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "SiamDEX — Trade Crypto, Stocks, Gold & Oil on Decentralized Exchange",
    description: "Trade Crypto, Stocks, Gold, Oil on a DEX. Trade globally with Hyperliquid liquidity via SiamDEX interface.",
    images: ["/ogimage2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://siamdex.com/#organization",
        "name": "SiamDEX",
        "url": "https://siamdex.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://siamdex.com/siamdex.webp"
        },
        "description": "SiamDEX คือแพลตฟอร์ม Decentralized Exchange (DEX) ภาษาไทยที่รวบรวมคริปโตเคอร์เรนซี หุ้นสหรัฐฯ ทองคำ และน้ำมัน ไว้ในที่เดียว เทรดได้ทันทีไม่ต้อง KYC พร้อมสภาพคล่องระดับโลกจาก Hyperliquid",
        "slogan": "เทรดเร็ว แรง ไม่มีวันหยุด 24/7",
        "foundingDate": "2026-03-18",
        "foundingLocation": {
          "@type": "Place",
          "name": "Thailand"
        },
        "areaServed": {
          "@type": "Country",
          "name": "TH"
        },
        "sameAs": [
          "https://www.tiktok.com/@siamdex4"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://siamdex.com/#website",
        "url": "https://siamdex.com",
        "name": "SiamDEX",
        "publisher": { "@id": "https://siamdex.com/#organization" },
        "inLanguage": "th-TH"
      }
    ]
  };

  return (
    <html lang="th" className={`${sarabun.variable} ${jetbrainsMono.variable}`}>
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