import AboutView from "@/components/about/AboutView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get to know SiamDEX — Thai Builder Interface on Hyperliquid",
  description: "SiamDEX is a Thai language interface connected to Hyperliquid, the world's #1 DEX. Trade crypto, stocks, gold, and oil 100% on-chain through the Builder Code system. Fees as low as 0.01%, no KYC required, and your funds remain in your hands at all times.",
  alternates: {
    canonical: "https://siamdex.com/en/about",
    languages: {
      th: "https://siamdex.com/about",
      en: "https://siamdex.com/en/about",
      lo: "https://siamdex.com/lo/about",
      "x-default": "https://siamdex.com/about",
    },
  },
  openGraph: {
    title: "Get to know SiamDEX — The new global trading alternative for Thai people",
    description: "Access tens of billions of dollars in daily liquidity on Hyperliquid. Trade global assets through the HIP-3 system—transparent, secure, and verifiable on the Blockchain.",
    url: "https://siamdex.com/en/about",
    siteName: "SiamDEX",
    images: [
      {
        url: "https://siamdex.com/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "SiamDEX About Page",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "Get to know SiamDEX — Trade Crypto, Stocks, Gold, and Oil on DEX",
    description: "Thai language interface connecting to Hyperliquid. Trade global assets 100% on-chain without intermediaries.",
    images: ["https://siamdex.com/ogimage2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function EnAboutPage() {
  return <AboutView lang="en" />;
}