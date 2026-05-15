import { getBlogPost, getAllBlogPosts } from "@/lib/blog"
import BlogPostView from "@/components/blog/BlogPostView"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const post = getBlogPost(decodedSlug, "en");
  if (!post) return { title: "Article not found" };

  return {
    title: `${post.title}`,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `https://siamdex.com/en/blog/${post.slug}`,
      languages: {
        th: `https://siamdex.com/blog/${post.slug}`,
        en: `https://siamdex.com/en/blog/${post.slug}`,
        lo: `https://siamdex.com/lo/blog/${post.slug}`,
        "x-default": `https://siamdex.com/blog/${post.slug}`,
      },
    },
    openGraph: {
      locale: "en_US",
      alternateLocale: ["th_TH", "lo_LA"],
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
      url: `https://siamdex.com/en/blog/${post.slug}`,
      images: [{ url: "/ogimage2.webp", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@siamdex",
      title: post.title,
      description: post.description,
      images: ["/ogimage2.webp"],
    },
    robots: { index: true, follow: true },
  }
}

export function generateStaticParams() {
  return getAllBlogPosts("en").map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPost(decodeURIComponent(slug), "en")
  if (!post) notFound()

  const all = getAllBlogPosts("en")
  const idx = all.findIndex((p) => p.slug === post.slug)
  const related = [...all.slice(idx + 1), ...all.filter((p) => p.slug !== post.slug)].slice(0, 3)

  return <BlogPostView post={post} relatedPosts={related} locale="en" />
}