import type { Metadata } from "next"
import { getAllNews } from "@/lib/news"
import NewsListView from "@/components/news/NewsListView"

export const metadata: Metadata = {
  title: "ข่าว Crypto & ตลาดการเงิน",
  description: "ติดตามข่าว crypto หุ้น ทอง น้ำมัน และตลาดการเงินล่าสุด อัพเดทรายวันโดยทีม SiamDEX",
  keywords: ["ข่าว crypto", "ข่าวตลาด", "SiamDEX", "bitcoin ราคาวันนี้", "crypto ไทย"],
  alternates: {
    canonical: "https://siamdex.com/news",
    languages: {
      th: "https://siamdex.com/news",
      en: "https://siamdex.com/en/news",
      lo: "https://siamdex.com/lo/news",
      "x-default": "https://siamdex.com/news",
    },
  },
  openGraph: {
    title: "ข่าว Crypto & ตลาดการเงิน",
    description: "ติดตามข่าว crypto หุ้น ทอง น้ำมัน และตลาดการเงินล่าสุด",
    url: "https://siamdex.com/news",
    type: "website",
    images: [{ url: "/ogimage2.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "ข่าว Crypto & ตลาดการเงิน",
    description: "ติดตามข่าว crypto และตลาดการเงินล่าสุด",
    images: ["/ogimage2.webp"],
  },
  robots: { index: true, follow: true },
}

export default function NewsPage() {
  return <NewsListView news={getAllNews("th")} locale="th" />
}