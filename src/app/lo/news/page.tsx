import type { Metadata } from "next"
import { getAllNews } from "@/lib/news"
import NewsListView from "@/components/news/NewsListView"

export const metadata: Metadata = {
  title: "ຂ່າວ Crypto & ຕະຫຼາດການເງິນ",
  description: "ຕິດຕາມຂ່າວ crypto ຫຸ້ນ ທອງ ນ້ຳມັນ ແລະ ຕະຫຼາດການເງິນລ່າສຸດ ອັບເດດທຸກວັນໂດຍທີມ SiamDEX",
  keywords: ["ຂ່າວ crypto", "ຂ່າວຕະຫຼາດ", "SiamDEX", "bitcoin ລາຄາມື້ນີ້", "DeFi ລາວ"],
  alternates: {
    canonical: "https://siamdex.com/lo/news",
    languages: {
      th: "https://siamdex.com/news",
      en: "https://siamdex.com/en/news",
      lo: "https://siamdex.com/lo/news",
      "x-default": "https://siamdex.com/news",
    },
  },
  openGraph: {
    title: "ຂ່າວ Crypto & ຕະຫຼາດການເງິນ",
    description: "ຕິດຕາມຂ່າວ crypto ຫຸ້ນ ທອງ ນ້ຳມັນ ແລະ ຕະຫຼາດການເງິນລ່າສຸດ",
    url: "https://siamdex.com/lo/news",
    type: "website",
    locale: "lo_LA",
    images: [{ url: "https://siamdex.com/ogimage2.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "ຂ່າວ Crypto & ຕະຫຼາດການເງິນ",
    description: "ຕິດຕາມຂ່າວ crypto ແລະ ຕະຫຼາດການເງິນລ່າສຸດ",
    images: ["https://siamdex.com/ogimage2.webp"],
  },
  robots: { index: true, follow: true },
}

export default function NewsPage() {
  return <NewsListView news={getAllNews("lo")} locale="lo" />
}