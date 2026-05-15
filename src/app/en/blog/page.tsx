import { getAllBlogPosts } from "@/lib/blog"
import BlogListView from "@/components/blog/BlogListView"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "SiamDEX Blog — Crypto Trading Guides in English",
  description: "Crypto trading guides from beginner to advanced. Learn how to trade on Hyperliquid DEX.",
  alternates: {
    canonical: "https://siamdex.com/en/blog",
    languages: {
      th: "https://siamdex.com/blog",
      en: "https://siamdex.com/en/blog",
      lo: "https://siamdex.com/lo/blog",
      "x-default": "https://siamdex.com/blog",
    },
  },
  openGraph: {
    title: "SiamDEX Blog",
    description: "Crypto trading guides from beginner to advanced.",
    url: "https://siamdex.com/en/blog",
    type: "website",
    images: [{ url: "/ogimage2.webp", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "SiamDEX Blog",
    description: "Crypto trading guides from beginner to advanced.",
    images: ["/ogimage2.webp"],
  },
  robots: { index: true, follow: true },
}

export default function BlogPage() {
  return <BlogListView posts={getAllBlogPosts("en")} locale="en" />
}