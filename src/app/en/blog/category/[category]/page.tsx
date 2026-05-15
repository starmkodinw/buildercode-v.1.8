import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getPostsByCategory, getAllCategorySlugs, getAllBlogPosts } from "@/lib/blog"
import BlogCategoryView from "@/components/blog/BlogCategoryView"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category } = await params
  const decoded = decodeURIComponent(category)
  const posts = getPostsByCategory(decoded, "en")
  if (posts.length === 0) return { title: "Category Not Found" }

  return {
    title: `Articles in "${decoded}"`,
    description: `Collection of articles in the ${decoded} category from SiamDEX — Your Thai crypto trading guide.`,
    alternates: {
      canonical: `https://siamdex.com/en/blog/category/${category}`,
      languages: {
        th: `https://siamdex.com/blog/category/${category}`,
        en: `https://siamdex.com/en/blog/category/${category}`,
        lo: `https://siamdex.com/lo/blog/category/${category}`,
        "x-default": `https://siamdex.com/blog/category/${category}`,
      },
    },
    openGraph: {
      title: `Articles in "${decoded}"`,
      description: `Explore all articles in the ${decoded} category on SiamDEX`,
      url: `https://siamdex.com/en/blog/category/${category}`,
      type: "website",
      images: [{ url: "https://siamdex.com/ogimage2.webp", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@siamdex",
      title: `Articles in "${decoded}"`,
      description: `Collection of articles in the ${decoded} category from SiamDEX — Your Thai crypto trading guide.`,
      images: ["https://siamdex.com/ogimage2.webp"],
    },
    robots: { index: true, follow: true },
  }
}

export async function generateStaticParams() {
  return getAllCategorySlugs().map((category) => ({
    category: encodeURIComponent(category.toLowerCase()),
  }))
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const decoded = decodeURIComponent(category)
  const posts = getPostsByCategory(decoded, "en")
  if (posts.length === 0) notFound()

  return (
    <BlogCategoryView
      posts={posts}
      category={decoded}
      locale="en"
      allPosts={getAllBlogPosts("en")}
    />
  )
}