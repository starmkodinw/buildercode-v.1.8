import type { Metadata } from "next"
import { getAllNews } from "@/lib/news"
import NewsListView from "@/components/news/NewsListView"

export const metadata: Metadata = {
  title: "Crypto & Financial Market News",
  description: "Follow the latest crypto, stocks, gold, oil and financial market news. Updated daily by the SiamDEX team.",
  keywords: ["crypto news", "market news", "SiamDEX", "bitcoin price today", "DeFi news"],
  alternates: {
    canonical: "https://siamdex.com/en/news",
    languages: {
      th: "https://siamdex.com/news",
      en: "https://siamdex.com/en/news",
      lo: "https://siamdex.com/lo/news",
      "x-default": "https://siamdex.com/news",
    },
  },
  openGraph: {
    title: "Crypto & Financial Market News",
    description: "Follow the latest crypto, stocks, gold and oil market news.",
    url: "https://siamdex.com/en/news",
    type: "website",
    locale: "en_US",
    images: [{ url: "https://siamdex.com/ogimage2.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "Crypto & Financial Market News",
    description: "Follow the latest crypto and financial market news.",
    images: ["https://siamdex.com/ogimage2.webp"],
  },
  robots: { index: true, follow: true },
}

export default function NewsPage() {
  return <NewsListView news={getAllNews("en")} locale="en" />
}