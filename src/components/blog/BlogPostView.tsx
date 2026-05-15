import Link from "next/link"
import type { BlogPost } from "@/lib/blog"
import AssetCards from "@/components/blog/AssetCardsBlog"
import { COIN_INFO_BY_LOCALE, getCoinImageUrl } from "@/lib/coins"
import CoinImage from "@/components/CoinImage"
import AuthorCard from "@/components/blog/AuthorCard"
import { AUTHORS } from "@/lib/authors"
import { guideLanguageMap } from "@/lib/translations/guide";

const blogPostTranslations = {
  th: {
    backLabel: "← บทความทั้งหมด",
    minRead: "นาที",
    ctaTitle: "พร้อมเริ่มเทรดแล้วหรือยัง?",
    ctaSub: "เริ่มต้นได้เลยหรืออ่านคู่มือก่อน",
    ctaButton: "เริ่มเทรดเลย →",
    ctaGuide: "อ่านคู่มือ",
    relatedPosts: "บทความที่น่าสนใจ",
    relatedAssets: "สินทรัพย์ที่น่าสนใจ",
    howToTrade: "วิธีเทรด",
    moreAssets: "และอีก 200+ รายการ",
    dateLocale: "th-TH",
  },
  en: {
    backLabel: "← All Articles",
    minRead: "min read",
    ctaTitle: "Ready to Start Trading?",
    ctaSub: "Start now or read the guide first",
    ctaButton: "Start Trading →",
    ctaGuide: "Read Guide",
    relatedPosts: "Related Articles",
    relatedAssets: "Assets You Can Trade",
    howToTrade: "How to Trade",
    moreAssets: "and 200+ more",
    dateLocale: "en-US",
  },
  lo: {
    backLabel: "← ບົດຄວາມທັງໝົດ",
    minRead: "ນາທີ",
    ctaTitle: "ພ້ອມເລີ່ມເທຣດແລ້ວຫຼືຍັງ?",
    ctaSub: "ເລີ່ມໄດ້ເລີຍ ຫຼື ອ່ານຄູ່ມືກ່ອນ",
    ctaButton: "ເລີ່ມເທຣດເລີຍ →",
    ctaGuide: "ອ່ານຄູ່ມື",
    relatedPosts: "ບົດຄວາມທີ່ໜ້າສົນໃຈ",
    relatedAssets: "ຊັບສິນທີ່ໜ້າສົນໃຈ",
    howToTrade: "ວິທີເທຣດ",
    moreAssets: "ແລະ 200+ ລາຍການ",
    dateLocale: "lo-LA",
  },
}

export default function BlogPostView({
  post,
  relatedPosts,
  locale = "th",
}: {
  post: BlogPost
  relatedPosts: BlogPost[]
  locale?: "th" | "en" | "lo"
}) {
  const t = blogPostTranslations[locale]
  const tGuide = guideLanguageMap[locale];
  const base = locale === "th" ? "" : `/${locale}`
  const coverImage = post.coverImage || "/ogimage2.webp";
  const coverImageUrl = `https://siamdex.com${coverImage}`
  const author = AUTHORS[post.authorId]

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: new Date(post.publishedAt).toISOString(),
    "dateModified": new Date().toISOString(),
    inLanguage: locale === "th" ? "th-TH" : locale === "lo" ? "lo-LA" : "en-US",
    image: {
      "@type": "ImageObject",
      url: coverImageUrl,
      width: 1200,
      height: 630,
    },
    author: {
      "@type": "Organization",
      name: author?.nameEn ?? "SiamDEX Team",
      url: "https://siamdex.com",
    },
    publisher: {
      "@type": "Organization",
      name: "SiamDEX",
      url: "https://siamdex.com",
      logo: {
        "@type": "ImageObject",
        url: "https://siamdex.com/siamdex.webp",
      },
    },
    url: `https://siamdex.com${base}/blog/${post.slug}`,
    articleSection: post.category,
    keywords: post.keywords,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://siamdex.com${base}/blog/${post.slug}`,
    },
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SiamDEX", item: `https://siamdex.com${base}` },
      { "@type": "ListItem", position: 2, name: t.relatedPosts.replace("Related ", "").replace("บทความ", "บทความ"), item: `https://siamdex.com${base}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://siamdex.com${base}/blog/${post.slug}` },
    ],
  }

  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-500/6 blur-[100px]" />
      </div>

      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link href={`${base}/blog`} className="text-sm font-semibold text-white/70 hover:text-white transition-colors">
          {t.backLabel}
        </Link>
        <span className="text-xs text-white/50">{post.readingTime} {t.minRead}</span>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8 space-y-4">
          <div className="flex items-center gap-2">
            <Link
              href={`${base}/blog/category/${encodeURIComponent(post.category.toLowerCase())}`}
              className="text-[10px] font-semibold text-blue-300 bg-blue-500/10
                        border border-blue-500/20 px-2 py-0.5 rounded-full
                        hover:bg-blue-500/20 transition-colors"
            >
              {post.category}
            </Link>
            <span className="text-[11px] text-white/50">
              {new Date(post.publishedAt).toLocaleDateString(t.dateLocale, {
                year: "numeric", month: "long", day: "numeric",
              })}
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight leading-snug">{post.title}</h1>
          <p className="text-white/60 text-sm leading-relaxed">{post.description}</p>
          <div className="h-px bg-gradient-to-r from-blue-500/30 via-white/5 to-transparent" />
        </div>

        {/* Cover Image — เพิ่มตรงนี้ */}
        {post.coverImage && (
          <div className="relative w-full mb-8 rounded-2xl overflow-hidden">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-auto object-cover"
              style={{ aspectRatio: "1200/630" }}
            />
            {/* subtle gradient overlay ด้านล่าง */}
            <div className="absolute bottom-0 left-0 right-0 h-16 
                            bg-gradient-to-t from-[#080c14]/60 to-transparent 
                            pointer-events-none" />
          </div>
        )}

        {/* Content */}
        <div className="prose-siamdex" dangerouslySetInnerHTML={{ __html: post.content }} />

        {/* Author */}
        <div className="mt-10">
          <p className="text-xs text-white/30 mb-3 tracking-widest uppercase">
            {locale === "th" ? "เขียนโดย" : locale === "lo" ? "ຂຽນໂດຍ" : "Written by"}
          </p>
          <AuthorCard authorId={post.authorId} locale={locale} />
        </div>

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-10 pb-10 border-b border-white/8">
            <h3 className="text-xs font-semibold text-white/60 mb-4 tracking-widest uppercase">
              {t.relatedPosts}
            </h3>
            <div className="flex flex-col gap-3">
              {relatedPosts.map((p) => (
                <Link key={p.slug} href={`${base}/blog/${p.slug}`}
                  className="flex items-center justify-between gap-4 p-4
                             rounded-xl border border-white/8 bg-white/[0.02]
                             hover:border-blue-500/20 hover:bg-blue-500/5
                             transition-all duration-200 group">
                  <span className="text-sm text-white/70 group-hover:text-white transition-colors leading-snug">
                    {p.title}
                  </span>
                  <svg className="w-4 h-4 text-white/20 group-hover:text-blue-400 shrink-0 transition-colors"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Further Reading Section */}
        <div className="mt-10 space-y-4">
          {/* Header */}
          <div className="text-center space-y-1">
            <p className="text-sm font-semibold text-white/50 tracking-widest uppercase">
              {tGuide.furtherReading.overline}
            </p>
            <h2 className="text-xl font-black text-white">
              {tGuide.furtherReading.title}
            </h2>
            <p className="text-sm text-white/60 mx-auto leading-relaxed">
              {tGuide.furtherReading.subtitle}
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Blog Card */}
            <Link
              href={locale === "th" ? "/blog" : `/${locale}/blog`}
              className="group relative rounded-2xl border border-white/8 bg-white/[0.02]
                 hover:border-blue-500/50 hover:bg-blue-500/5
                 p-5 transition-all duration-300 overflow-hidden"
            >
              {/* glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full bg-blue-500/5 blur-2xl 
                      opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              />

              <div className="relative flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">📚</span>
                  <span
                    className="text-[10px] font-semibold text-blue-400/80 
                           bg-blue-500/10 border border-blue-500/20 
                           px-2 py-0.5 rounded-full"
                  >
                    {tGuide.furtherReading.blog.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-md font-bold text-white mb-1">
                    {tGuide.furtherReading.blog.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {tGuide.furtherReading.blog.desc}
                  </p>
                </div>

                {/* Sample topics */}
                <div className="flex flex-wrap gap-1.5">
                  {tGuide.furtherReading.blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-white/40 bg-white/5 
                                        border border-white/8 px-2 py-0.5 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className="flex items-center gap-1 text-xs font-semibold text-blue-400 
                        group-hover:text-blue-300 transition-colors"
                >
                  {tGuide.furtherReading.blog.cta}
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </div>
            </Link>

            {/* News Card */}
            <Link
              href={locale === "th" ? "/news" : `/${locale}/news`}
              className="group relative rounded-2xl border border-white/8 bg-white/[0.02]
                 hover:border-green-500/50 hover:bg-green-500/5
                 p-5 transition-all duration-300 overflow-hidden"
            >
              {/* glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full bg-green-500/5 blur-2xl 
                      opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              />

              <div className="relative flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl">📰</span>
                  <div
                    className="flex items-center gap-1.5 text-[10px] font-semibold text-green-400/70
                           bg-green-500/10 border border-green-500/20 
                           px-2 py-0.5 rounded-full"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    {tGuide.furtherReading.news.badge}
                  </div>
                </div>

                <div>
                  <h3 className="text-md font-bold text-white mb-1">
                    {tGuide.furtherReading.news.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {tGuide.furtherReading.news.desc}
                  </p>
                </div>

                {/* Sample topics */}
                <div className="flex flex-wrap gap-1.5">
                  {tGuide.furtherReading.news.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] text-white/40 bg-white/5 
                                        border border-white/8 px-2 py-0.5 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className="flex items-center gap-1 text-xs font-semibold text-green-400 
                        group-hover:text-green-300 transition-colors"
                >
                  {tGuide.furtherReading.news.cta}
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Bottom nudge */}
          <div
            className="rounded-2xl border border-blue-200/10 bg-blue-400/10 px-5 py-4
                  flex items-center gap-4"
          >
            <span className="text-xl shrink-0">💡</span>
            <p className="text-xs text-white font-bold leading-relaxed">
              {tGuide.bottomNudge}
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="relative mt-8 rounded-2xl overflow-hidden border border-blue-500/20 p-8 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-indigo-600/5 to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
          <div className="relative">
            <h3 className="text-base font-black text-white mb-1">{t.ctaTitle}</h3>
            <p className="text-sm text-white/50 mb-6">{t.ctaSub}</p>
            <div className="flex items-center justify-center gap-3">
              <Link href={`${base}/trade`}
                className="px-6 py-2.5 rounded-xl text-sm font-bold
                           bg-gradient-to-r from-blue-600 to-blue-500 text-white
                           shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40
                           hover:scale-[1.02] transition-all duration-200">
                {t.ctaButton}
              </Link>
              <Link href={`${base}/guide`}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold
                           border border-white/15 text-white/75
                           hover:border-white/30 hover:text-white hover:bg-white/5
                           transition-all duration-200">
                {t.ctaGuide}
              </Link>
            </div>
          </div>
        </div>

        <AssetCards />

        {/* Related assets */}
        <div className="mt-10">
          <h3 className="text-xs font-semibold text-white/60 mb-4 tracking-widest uppercase">
            {t.relatedAssets}
          </h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(COIN_INFO_BY_LOCALE[locale]).map(([c, i]) => (
              <Link key={c} href={`${base}/coins/${c.toLowerCase()}`}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold
                            rounded-lg border border-white/10 text-white/55
                            hover:border-blue-500/30 hover:text-blue-300 hover:bg-blue-500/5
                            transition-all duration-200
                            ${i.isHip3 ? "bg-blue-500/10 border-blue-500/20 text-blue-300" : ""}`}>
                <CoinImage src={getCoinImageUrl(c, i)} alt={c} size={14} className="rounded-sm" />
                {i.nameTh} ({c})
              </Link>
            ))}
          </div>
        </div>
      </div>

      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </div>
  )
}