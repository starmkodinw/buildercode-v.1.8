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
  const news = getNewsByCategory(decoded, "en")
  if (news.length === 0) return { title: "Category Not Found" }

  return {
    title: `News in "${decoded}"`,
    description: `Collection of news in the ${decoded} category from SiamDEX, updated daily.`,
    alternates: {
      canonical: `https://siamdex.com/en/news/category/${category}`,
      languages: {
        th: `https://siamdex.com/news/category/${category}`,
        en: `https://siamdex.com/en/news/category/${category}`,
        lo: `https://siamdex.com/lo/news/category/${category}`,
        "x-default": `https://siamdex.com/news/category/${category}`,
      },
    },
    openGraph: {
      title: `News in "${decoded}"`,
      description: `Daily news updates in the ${decoded} category from SiamDEX`,
      url: `https://siamdex.com/en/news/category/${category}`,
      type: "website",
      images: [{ url: "https://siamdex.com/ogimage2.webp", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@siamdex",
      title: `News in "${decoded}"`,
      description: `Collection of news in the ${decoded} category from SiamDEX, updated daily.`,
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
  const news = getNewsByCategory(decoded, "en")
  if (news.length === 0) notFound()

  return (
    <NewsCategoryView
      news={news}
      category={decoded}
      locale="en"
      allNews={getAllNews("en")}
    />
  )
}