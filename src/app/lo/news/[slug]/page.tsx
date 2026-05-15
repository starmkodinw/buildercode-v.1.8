import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getNewsArticle, getAllNewsSlugs } from "@/lib/news"
import NewsArticleCard from "@/components/news/NewsArticleCard"
import Link from "next/link"

// ── helpers ───────────────────────────────────────────────────

const safeJsonLd = (obj: unknown) =>
  JSON.stringify(obj).replace(/</g, "\\u003c")

const stripHtml = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&(nbsp|amp|lt|gt|quot|#39);/g, (m) =>
      ({ "&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" }[m] ?? m)
    )
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/\s+/g, " ")
    .trim()

const countWords = (text: string) => {
  try {
    // ลาวไม่มี space แยกคำเหมือนไทย ใช้ th segmenter แทนได้
    const seg = new Intl.Segmenter("th", { granularity: "word" })
    return [...seg.segment(text)].filter((s) => (s as any).isWordLike).length
  } catch {
    return Math.round(text.length / 4)
  }
}

// ── Metadata ──────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getNewsArticle(slug, "lo")
  if (!article) return { title: "Not found" }

  const coverImageUrl = article.coverImage
    ? `https://siamdex.com${article.coverImage}`
    : "https://siamdex.com/ogimage2.webp"

  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords ?? [article.category, "SiamDEX", "crypto news"],
    alternates: {
      canonical: `https://siamdex.com/lo/news/${article.slug}`,
      languages: {
        th: `https://siamdex.com/news/${article.slug}`,
        en: `https://siamdex.com/en/news/${article.slug}`,
        lo: `https://siamdex.com/lo/news/${article.slug}`,
        "x-default": `https://siamdex.com/news/${article.slug}`,
      },
    },
    openGraph: {
      locale: "lo_LA",
      alternateLocale: ["th_TH", "en_US"],
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.publishedAt,
      url: `https://siamdex.com/lo/news/${article.slug}`,
      images: [{ url: coverImageUrl, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@siamdex",
      title: article.title,
      description: article.description,
      images: [coverImageUrl],
    },
    robots: { index: true, follow: true },
  }
}

export function generateStaticParams() {
  return getAllNewsSlugs().map((slug) => ({ slug }))
}

// ── Page ──────────────────────────────────────────────────────

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getNewsArticle(slug, "lo")
  if (!article) notFound()

  const coverImageUrl = article.coverImage
    ? `https://siamdex.com${article.coverImage}`
    : "https://siamdex.com/ogimage2.webp"

  const plainBody = stripHtml(article.content)
  const wordCount = countWords(plainBody)

  const newsArticleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `https://siamdex.com/lo/news/${article.slug}#article`,
    headline: article.title,
    alternativeHeadline: article.description,
    dateline: "ບາງກອກ, ໄທ",
    description: article.description,
    datePublished: new Date(article.publishedAt).toISOString(),
    dateModified: new Date((article as any).updatedAt ?? article.publishedAt).toISOString(),
    url: `https://siamdex.com/lo/news/${article.slug}`,
    inLanguage: "lo",
    isAccessibleForFree: true,
    author: {
      "@type": "Organization",
      name: "SiamDEX",
      url: "https://siamdex.com",
    },
    publisher: {
      "@type": "Organization",
      name: "SiamDEX",
      url: "https://siamdex.com",
      logo: {
        "@type": "ImageObject",
        url: "https://siamdex.com/assets/siamdex.webp",
        width: 512,
        height: 512,
      },
    },
    image: {
      "@type": "ImageObject",
      url: coverImageUrl,
      width: 1200,
      height: 630,
      alt: article.title,
    },
    articleSection: article.category,
    keywords: (article.keywords ?? [article.category, "SiamDEX", "crypto news"]).join(", "),
    articleBody: plainBody,
    wordCount,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://siamdex.com/lo/news/${article.slug}`,
    },
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ໜ້າຫຼັກ", item: "https://siamdex.com/lo" },
      { "@type": "ListItem", position: 2, name: "ຂ່າວ", item: "https://siamdex.com/lo/news" },
      { "@type": "ListItem", position: 3, name: article.title, item: `https://siamdex.com/lo/news/${article.slug}` },
    ],
  }

  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[120px]" />
      </div>

      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link href="/lo/news" className="text-sm font-semibold text-white/70 hover:text-white transition-colors">
          ← ຂ່າວທັງໝົດ
        </Link>
        <span className="text-xs text-white/50">{article.readingTime} ນາທີ</span>
      </div>

      {/* fix: locale="lo" แทน "th" */}
      <NewsArticleCard article={article} isFirst={true} locale="lo" />

      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(newsArticleSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
    </div>
  )
}