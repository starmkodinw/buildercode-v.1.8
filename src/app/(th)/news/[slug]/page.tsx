import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getNewsArticle, getAllNewsSlugs } from "@/lib/news"
import NewsArticleCard from "@/components/news/NewsArticleCard"
import Link from "next/link"

// ── helpers ───────────────────────────────────────────────────

// 🔴 fix 1: escape </script> breakout
const safeJsonLd = (obj: unknown) =>
  JSON.stringify(obj).replace(/</g, "\\u003c")

// 🔴 fix 4: strip HTML + decode entities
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

// 🔴 fix 2: word count ภาษาไทย ใช้ Intl.Segmenter
const countWords = (text: string) => {
  try {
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
  // 🟡 fix 8: Next.js 15 decode params ให้แล้ว ไม่ต้อง decodeURIComponent ซ้ำ
  const article = getNewsArticle(slug, "th")
  if (!article) return { title: "ไม่พบข่าว" }

  const coverImageUrl = article.coverImage
    ? `https://siamdex.com${article.coverImage}`
    : "https://siamdex.com/ogimage2.webp"

  return {
    // 🔴 fix 3: ลบ cleanTitle — ใช้ article.title ตรงๆ Next.js handle encoding ให้
    title: article.title,
    description: article.description,
    keywords: article.keywords ?? [article.category, "SiamDEX", "crypto news"],
    alternates: {
      canonical: `https://siamdex.com/news/${article.slug}`,
      languages: {
        th: `https://siamdex.com/news/${article.slug}`,
        // 🟡 fix 12: ใส่ en/lo เฉพาะถ้า route นั้นมีจริง ถ้ายังไม่มีให้ comment ออก
        en: `https://siamdex.com/en/news/${article.slug}`,
        lo: `https://siamdex.com/lo/news/${article.slug}`,
        "x-default": `https://siamdex.com/news/${article.slug}`,
      },
    },
    openGraph: {
      locale: "th_TH",
      alternateLocale: ["en_US", "lo_LA"],
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.publishedAt,
      url: `https://siamdex.com/news/${article.slug}`,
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
  const article = getNewsArticle(slug, "th") // fix 8: ลบ decodeURIComponent
  if (!article) notFound()

  const coverImageUrl = article.coverImage
    ? `https://siamdex.com${article.coverImage}`
    : "https://siamdex.com/ogimage2.webp"

  // fix 2 + 4: plain text + word count
  const plainBody = stripHtml(article.content)
  const wordCount = countWords(plainBody)

  const newsArticleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    // 🟢 fix 11: @id ระดับ root
    "@id": `https://siamdex.com/news/${article.slug}#article`,
    // fix 3: ใช้ article.title ตรงๆ
    headline: article.title,
    // 🟡 fix 6: ลบ alternativeHeadline ที่ตัดกลางคำ ใช้ description แทน
    alternativeHeadline: article.description,
    dateline: "กรุงเทพมหานคร, ไทย",
    description: article.description,
    datePublished: new Date(article.publishedAt).toISOString(),
    // 🟡 fix 7: dateModified แยกจาก publishedAt
    dateModified: new Date((article as any).updatedAt ?? article.publishedAt).toISOString(),
    url: `https://siamdex.com/news/${article.slug}`,
    inLanguage: "th",
    // 🟢 fix 10: isAccessibleForFree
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
    // 🟡 fix 5: keywords เป็น string คั่นด้วย comma
    keywords: (article.keywords ?? [article.category, "SiamDEX", "crypto news"]).join(", "),
    // fix 4: plain text ไม่มี HTML entities
    articleBody: plainBody,
    // fix 2: word count ภาษาไทยถูกต้อง
    wordCount,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://siamdex.com/news/${article.slug}`,
    },
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: "https://siamdex.com" },
      { "@type": "ListItem", position: 2, name: "ข่าว", item: "https://siamdex.com/news" },
      // fix 3: ใช้ article.title ตรงๆ
      { "@type": "ListItem", position: 3, name: article.title, item: `https://siamdex.com/news/${article.slug}` },
    ],
  }

  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[120px]" />
      </div>

      {/* Navbar */}
      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link href="/news" className="text-sm font-semibold text-white/70 hover:text-white transition-colors">
          ← ข่าวทั้งหมด
        </Link>
        <span className="text-xs text-white/50">{article.readingTime} นาที</span>
      </div>

      <NewsArticleCard article={article} isFirst={true} locale="th" />

      {/* fix 1: safeJsonLd แทน JSON.stringify ตรงๆ */}
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(newsArticleSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
    </div>
  )
}