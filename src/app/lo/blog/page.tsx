import { getAllBlogPosts } from "@/lib/blog"
import BlogListView from "@/components/blog/BlogListView"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "SiamDEX Blog — ຄູ່ມືການເທຣດ Crypto ເປັນພາສາລາວ",
  description: "ຄູ່ມືການເທຣດ Crypto ຕັ້ງແຕ່ເລີ່ມຕົ້ນຈົນເຖິງລະດັບສູງ. ຮຽນຮູ້ວິທີການເທຣດບົນ Hyperliquid DEX.",
  alternates: {
    canonical: "https://siamdex.com/lo/blog",
    languages: {
      th: "https://siamdex.com/blog",
      en: "https://siamdex.com/en/blog",
      lo: "https://siamdex.com/lo/blog",
      "x-default": "https://siamdex.com/blog",
    },
  },
  openGraph: {
    title: "SiamDEX Blog",
    description: "ຄູ່ມືການເທຣດ Crypto ຕັ້ງແຕ່ເລີ່ມຕົ້ນຈົນເຖິງລະດັບສູງ.",
    url: "https://siamdex.com/lo/blog",
    type: "website",
    images: [{ url: "/ogimage2.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "SiamDEX Blog",
    description: "ຄູ່ມືການເທຣດ Crypto ຕັ້ງແຕ່ເລີ່ມຕົ້ນຈົນເຖິງລະດັບສູງ.",
    images: ["/ogimage2.webp"],
  },
  robots: { index: true, follow: true },
}

export default function BlogPage() {
  return <BlogListView posts={getAllBlogPosts("lo")} locale="lo" />
}