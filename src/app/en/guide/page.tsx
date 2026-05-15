import GuideView from "@/components/guide/GuideView";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://siamdex.com"),
  title: "SiamDEX Trading Guide: From MetaMask Setup to Withdrawing to Thai Banks",
  description: "Detailed step-by-step tutorial: How to set up MetaMask, transfer USDC via Arbitrum, how to trade Long/Short on Hyperliquid, and professionally withdrawing profits back to Thai Exchanges.",
  keywords: [
    "How to use MetaMask",
    "Hyperliquid trading tutorial",
    "SiamDEX guide",
    "Trade crypto without KYC",
    "How to deposit on Arbitrum",
    "Withdraw from MetaMask to Thailand",
    "DEX trading guide",
    "Trade gold, stocks, and crypto in one place",
  ],
  alternates: {
    canonical: "https://siamdex.com/en/guide",
    languages: {
      th: "https://siamdex.com/guide",
      en: "https://siamdex.com/en/guide",
      lo: "https://siamdex.com/lo/guide",
      "x-default": "https://siamdex.com/guide",
    },
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    siteName: "SiamDEX",
    title: "SiamDEX Getting Started Guide — Step-by-Step from Zero to Trading",
    description: "No need for banks, no KYC required. Start trading global assets via MetaMask. The only guide you need for every step is here.",
    url: "https://siamdex.com/en/guide",
    images: [
      {
        url: "https://siamdex.com/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "SiamDEX User Guide - On-chain Trading Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to trade Crypto, Stocks, and Gold without KYC? Read the SiamDEX Guide",
    description: "Summary of MetaMask installation and Hyperliquid usage for Thai users, easy to understand in 5 minutes.",
    images: ["https://siamdex.com/ogimage2.webp"],
  },
};

export default function EnGuidePage() {
  return <GuideView lang="en" />;
}