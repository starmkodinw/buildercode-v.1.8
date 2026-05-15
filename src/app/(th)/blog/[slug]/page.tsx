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
  const post = getBlogPost(decodedSlug, "th");
  if (!post) return { title: "ไม่พบบทความ" };

  const coverImage = post.coverImage || "/ogimage2.webp";
  const coverImageUrl = `https://siamdex.com${coverImage}`
  
  return {
    title: `${post.title}`,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `https://siamdex.com/blog/${post.slug}`,
      languages: {
        th: `https://siamdex.com/blog/${post.slug}`,
        en: `https://siamdex.com/en/blog/${post.slug}`,
        lo: `https://siamdex.com/lo/blog/${post.slug}`,
        "x-default": `https://siamdex.com/blog/${post.slug}`,
      },
    },
    openGraph: {
      locale: "th_TH",
      alternateLocale: ["en_US", "lo_LA"],
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
      url: `https://siamdex.com/blog/${post.slug}`,
      images: [{ url: coverImageUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@siamdex",
      title: post.title,
      description: post.description,
      images: [coverImageUrl],
    },
    robots: { index: true, follow: true },
  }
}

export function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPost(decodeURIComponent(slug), "th")
  if (!post) notFound()

  const all = getAllBlogPosts("th")
  const idx = all.findIndex((p) => p.slug === post.slug)
  const related = [...all.slice(idx + 1), ...all.filter((p) => p.slug !== post.slug)].slice(0, 3)

  return <BlogPostView post={post} relatedPosts={related} locale="th" />
}