import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getNewsByCategory, getAllNewsCategorySlugs, getAllNews } from "@/lib/news"
import NewsCategoryView from "@/components/news/NewsCategoryView"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category } = await params
  const decoded = decodeURIComponent(category)
  const news = getNewsByCategory(decoded, "th")
  if (news.length === 0) return { title: "ไม่พบหมวดหมู่" }

  return {
    title: `ข่าวหมวด "${decoded}"`,
    description: `รวมข่าวหมวด ${decoded} จาก SiamDEX อัพเดทรายวัน`,
    alternates: {
      canonical: `https://siamdex.com/news/category/${category}`,
      languages: {
        th: `https://siamdex.com/news/category/${category}`,
        en: `https://siamdex.com/en/news/category/${category}`,
        lo: `https://siamdex.com/lo/news/category/${category}`,
        "x-default": `https://siamdex.com/news/category/${category}`,
      },
    },
    openGraph: {
      title: `ข่าวหมวด "${decoded}"`,
      description: `รวมข่าวหมวด ${decoded} จาก SiamDEX`,
      url: `https://siamdex.com/news/category/${category}`,
      type: "website",
      images: [{ url: "https://siamdex.com/ogimage2.webp", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@siamdex",
      title: `ข่าวหมวด "${decoded}"`,
      description: `รวมข่าวหมวด ${decoded} จาก SiamDEX อัพเดทรายวัน`,
      images: ["https://siamdex.com/ogimage2.webp"],
    },
    robots: { index: true, follow: true },
  }
}

export async function generateStaticParams() {
  return getAllNewsCategorySlugs().map((category) => ({
    category: encodeURIComponent(category.toLowerCase()),
  }))
}

export default async function NewsCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const decoded = decodeURIComponent(category)
  const news = getNewsByCategory(decoded, "th")
  if (news.length === 0) notFound()

  return (
    <NewsCategoryView
      news={news}
      category={decoded}
      locale="th"
      allNews={getAllNews("th")}
    />
  )
}