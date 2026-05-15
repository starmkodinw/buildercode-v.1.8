import { getAllBlogPosts } from "@/lib/blog"
import BlogListView from "@/components/blog/BlogListView"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "บทความ SiamDEX — คู่มือเทรด Crypto ภาษาไทย",
  description: "รวมบทความคู่มือเทรด crypto ภาษาไทย ตั้งแต่มือใหม่จนถึงขั้นสูง Hyperliquid DEX วิธีเทรด leverage และอื่นๆ",
  alternates: {
    canonical: "https://siamdex.com/blog",
    languages: {
      th: "https://siamdex.com/blog",
      en: "https://siamdex.com/en/blog",
      lo: "https://siamdex.com/lo/blog",
      "x-default": "https://siamdex.com/blog",
    },
  },
  openGraph: {
    title: "บทความ SiamDEX — คู่มือเทรด Crypto ภาษาไทย",
    description: "รวมบทความคู่มือเทรด crypto ภาษาไทย ตั้งแต่มือใหม่จนถึงขั้นสูง",
    url: "https://siamdex.com/blog",
    type: "website",
    images: [{ url: "/ogimage2.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "บทความ SiamDEX",
    description: "คู่มือเทรด crypto ภาษาไทย",
    images: ["/ogimage2.webp"],
  },
  robots: { index: true, follow: true },
}

export default function BlogPage() {
  return <BlogListView posts={getAllBlogPosts()} locale="th" />
}