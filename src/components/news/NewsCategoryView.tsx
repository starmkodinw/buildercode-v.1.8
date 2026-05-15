import Link from "next/link"
import type { NewsArticle, NewsLocale } from "@/lib/news"

const categoryTranslations = {
  th: {
    backLabel: "← ข่าวทั้งหมด",
    navbarTitle: "หมวดหมู่ข่าว",
    category: "หมวดหมู่",
    postCount: (n: number) => `${n} ข่าว`,
    otherCategories: "หมวดหมู่อื่นๆ",
    minRead: "นาที",
    dateLocale: "th-TH",
    readMore: "อ่านต่อ",
    moreNews: "ข่าวอื่นๆ",
  },
  en: {
    backLabel: "← All News",
    navbarTitle: "News Category",
    category: "Category",
    postCount: (n: number) => `${n} article${n > 1 ? "s" : ""}`,
    otherCategories: "Other Categories",
    minRead: "min read",
    dateLocale: "en-US",
    readMore: "Read more",
    moreNews: "More News",
  },
  lo: {
    backLabel: "← ຂ່າວທັງໝົດ",
    navbarTitle: "ໝວດໝູ່ຂ່າວ",
    category: "ໝວດໝູ່",
    postCount: (n: number) => `${n} ຂ່າວ`,
    otherCategories: "ໝວດໝູ່ອື່ນໆ",
    minRead: "ນາທີ",
    dateLocale: "lo-LA",
    readMore: "ອ່ານຕໍ່",
    moreNews: "ຂ່າວອື່ນໆ",
  },
}

const categoryColor: Record<string, string> = {
  ตลาด:       "text-amber-300  bg-amber-500/10  border-amber-500/20",
  DeFi:        "text-purple-300 bg-purple-500/10 border-purple-500/20",
  Hyperliquid: "text-blue-300   bg-blue-500/10   border-blue-500/20",
  crypto:      "text-green-300  bg-green-500/10  border-green-500/20",
  "HIP-3":     "text-teal-300   bg-teal-500/10   border-teal-500/20",
  เศรษฐกิจ:   "text-white      bg-gray-500/10   border-white/20",
}

export default function NewsCategoryView({
  news,
  category,
  locale = "th",
  allNews,
}: {
  news: NewsArticle[]
  category: string
  locale?: NewsLocale
  allNews: NewsArticle[]
}) {
  const t = categoryTranslations[locale]
  const base = locale === "th" ? "" : `/${locale}`

  const categories = Array.from(
    new Set(allNews.map((n) => n.category))
  )

  const featured = news.filter((n) => n.coverImage)
  const rest = news.filter((n) => !n.coverImage)

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SiamDEX", item: `https://siamdex.com${base}` },
      { "@type": "ListItem", position: 2, name: locale === "th" ? "ข่าว" : "News", item: `https://siamdex.com${base}/news` },
      { "@type": "ListItem", position: 3, name: category, item: `https://siamdex.com${base}/news/category/${encodeURIComponent(category)}` },
    ],
  }

  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-500/6 blur-[100px]" />
      </div>

      {/* Navbar */}
      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link href={`${base}/news`} className="text-sm font-semibold text-white/70 hover:text-white transition-colors">
          {t.backLabel}
        </Link>
        <span className="text-xs text-white/50">{t.navbarTitle}</span>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="mb-10 space-y-3">
          <p className="text-[11px] font-semibold text-blue-400/70 tracking-widest uppercase">
            {t.category}
          </p>
          <div className="flex items-end gap-3">
            <h1 className="text-3xl font-black tracking-tight">{category}</h1>
            <span className="text-sm text-white/40 mb-1">{t.postCount(news.length)}</span>
          </div>

          {/* Category filter */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`${base}/news/category/${encodeURIComponent(cat.toLowerCase())}`}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg
                             border ${category.toLowerCase() == cat.toLowerCase() ? "bg-blue-500/20 border border-blue-500/30 text-blue-300" : "border-white/10 text-white/50 hover:border-blue-500/30 hover:text-blue-300 hover:bg-blue-500/5 transition-all duration-200"} `}
                >
                  {cat}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Featured — มีรูป */}
        {featured.length > 0 && (
          <div className="flex flex-col gap-6 mb-8">
            {featured.map((article) => (
              <Link
                key={article.slug}
                href={`${base}/news/${article.slug}`}
                className="group rounded-2xl border border-white/8 bg-white/[0.02]
                           hover:border-blue-500/20 hover:bg-blue-500/5
                           overflow-hidden transition-all duration-200"
              >
                <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1200/630" }}>
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${categoryColor[article.category] ?? "text-white/70 bg-white/10 border-white/20"}`}>
                      {article.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-2.5 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[10px] text-white/70 font-medium">
                      {article.readingTime} {t.minRead}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors leading-snug mb-2">
                    {article.title}
                  </h2>
                  <p className="text-xs text-white/55 leading-relaxed line-clamp-2 mb-4">
                    {article.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-white/35">
                      {new Date(article.publishedAt).toLocaleDateString(t.dateLocale, {
                        year: "numeric", month: "long", day: "numeric",
                      })}
                    </span>
                    <span className="text-xs font-semibold text-blue-400 group-hover:text-blue-300 transition-colors flex items-center gap-1">
                      {t.readMore}
                      <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Divider */}
        {featured.length > 0 && rest.length > 0 && (
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-[10px] text-white/30 tracking-widest uppercase">{t.moreNews}</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>
        )}

        {/* Rest — ไม่มีรูป */}
        {rest.length > 0 && (
          <div className="flex flex-col gap-3">
            {rest.map((article) => (
              <Link
                key={article.slug}
                href={`${base}/news/${article.slug}`}
                className="group rounded-2xl border border-white/8 bg-white/[0.02]
                           hover:border-blue-500/20 hover:bg-blue-500/5
                           p-5 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${categoryColor[article.category] ?? "text-white/70 bg-white/10 border-white/20"}`}>
                        {article.category}
                      </span>
                      <span className="text-[10px] text-white/30">
                        {article.readingTime} {t.minRead}
                      </span>
                    </div>
                    <h2 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors leading-snug mb-1.5">
                      {article.title}
                    </h2>
                    <p className="text-xs text-white/50 leading-relaxed line-clamp-1">
                      {article.description}
                    </p>
                  </div>
                  <svg className="w-4 h-4 text-white/20 group-hover:text-blue-400 shrink-0 mt-0.5 transition-colors"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="mt-3 text-[10px] text-white/25">
                  {new Date(article.publishedAt).toLocaleDateString(t.dateLocale, {
                    year: "numeric", month: "long", day: "numeric",
                  })}
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>

      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </div>
  )
}