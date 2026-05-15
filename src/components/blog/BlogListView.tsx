import Link from "next/link"
import type { BlogPost } from "@/lib/blog"

const blogListTranslations = {
  th: {
    backLabel: "← SiamDEX",
    navbarTitle: "บทความและคู่มือ",
    heading: "บทความ",
    subheading: "คู่มือเทรด crypto ภาษาไทย สำหรับมือใหม่จนถึงขั้นสูง",
    dateLocale: "th-TH",
    minRead: "นาที",
  },
  en: {
    backLabel: "← SiamDEX",
    navbarTitle: "Articles & Guides",
    heading: "Blog",
    subheading: "Crypto trading guides in English, from beginner to advanced.",
    dateLocale: "en-US",
    minRead: "min read",
  },
  lo: {
    backLabel: "← SiamDEX",
    navbarTitle: "ບົດຄວາມ ແລະ ຄູ່ມື",
    heading: "ບົດຄວາມ",
    subheading: "ຄູ່ມືເທຣດ crypto ສຳລັບຜູ້ເລີ່ມຕົ້ນຈົນຮອດຂັ້ນສູງ",
    dateLocale: "lo-LA",
    minRead: "ນາທີ",
  },
}

export default function BlogListView({
  posts,
  locale = "th",
}: {
  posts: BlogPost[]
  locale?: "th" | "en" | "lo"
}) {
  const t = blogListTranslations[locale]
  const base = locale === "th" ? "" : `/${locale}`

  // แยก featured (มีรูป) กับ ปกติ
  const featured = posts.filter((p) => p.coverImage)
  const rest = posts.filter((p) => !p.coverImage)

  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-500/6 blur-[100px]" />
      </div>

      {/* Navbar */}
      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link
          href={base || "/"}
          className="text-sm font-semibold text-white/70 hover:text-white transition-colors"
        >
          {t.backLabel}
        </Link>
        <span className="text-xs text-white/50">{t.navbarTitle}</span>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">

        {/* Heading */}
        <div className="mb-10 space-y-2">
          <h1 className="text-3xl font-black tracking-tight">
            {t.heading} <span className="text-blue-400">SiamDEX</span>
          </h1>
          <p className="text-white/60 text-sm">{t.subheading}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {Array.from(new Set(posts.map((p) => p.category))).map((cat) => (
            <Link
              key={cat}
              href={`${base}/blog/category/${encodeURIComponent(cat.toLowerCase())}`}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg
                        border border-white/10 text-white/50
                        hover:border-blue-500/30 hover:text-blue-300 hover:bg-blue-500/5
                        transition-all duration-200"
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Featured posts — มี cover image */}
        {featured.length > 0 && (
          <div className="flex flex-col gap-6 mb-8">
            {featured.map((post) => (
              <Link
                key={post.slug}
                href={`${base}/blog/${post.slug}`}
                className="group rounded-2xl bg-white/[0.02]
                           hover:border-blue-500/20 hover:bg-blue-500/5
                           overflow-hidden transition-all duration-200"
              >
                {/* Cover image */}
                <div className="relative w-full overflow-hidden"
                     style={{ aspectRatio: "1200/630" }}>
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover
                               group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  {/* gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t
                                  from-[#080c14] via-[#080c14]/20 to-transparent" />

                  {/* category badge — overlay บนรูป */}
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-semibold text-blue-300
                                     bg-blue-500/20 backdrop-blur-sm
                                     border border-blue-500/30
                                     px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>

                  {/* reading time — overlay บนรูป */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5
                                  bg-black/40 backdrop-blur-sm border border-white/10
                                  rounded-full px-2.5 py-1">
                    <svg className="w-3 h-3 text-white/60" fill="none"
                         stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.75 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span className="text-[10px] text-white/70 font-medium">
                      {post.readingTime} {t.minRead}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-lg font-bold text-white
                                 group-hover:text-blue-300 transition-colors
                                 leading-snug mb-2">
                    {post.title}
                  </h2>
                  <p className="text-xs text-white/55 leading-relaxed line-clamp-2 mb-4">
                    {post.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-white/35">
                      {new Date(post.publishedAt).toLocaleDateString(t.dateLocale, {
                        year: "numeric", month: "long", day: "numeric",
                      })}
                    </span>
                    <span className="text-xs font-semibold text-blue-400
                                     group-hover:text-blue-300 transition-colors
                                     flex items-center gap-1">
                      {locale === "th" ? "อ่านต่อ" : locale === "lo" ? "ອ່ານຕໍ່" : "Read more"}
                      <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Divider ถ้ามีทั้งสองกลุ่ม */}
        {featured.length > 0 && rest.length > 0 && (
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/8" />
            <span className="text-[10px] text-white/30 tracking-widest uppercase">
              {locale === "th" ? "บทความอื่นๆ" : locale === "lo" ? "ບົດຄວາມອື່ນໆ" : "More Articles"}
            </span>
            <div className="flex-1 h-px bg-white/8" />
          </div>
        )}

        {/* Rest — ไม่มี cover image */}
        {rest.length > 0 && (
          <div className="flex flex-col gap-3">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`${base}/blog/${post.slug}`}
                className="group rounded-2xl border border-white/8 bg-white/[0.02]
                           hover:border-blue-500/20 hover:bg-blue-500/5
                           p-5 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-semibold text-blue-300
                                       bg-blue-500/10 border border-blue-500/20
                                       px-2 py-0.5 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-[10px] text-white/30">
                        {post.readingTime} {t.minRead}
                      </span>
                    </div>
                    <h2 className="text-sm font-bold text-white
                                   group-hover:text-blue-300 transition-colors
                                   leading-snug mb-1.5">
                      {post.title}
                    </h2>
                    <p className="text-xs text-white/50 leading-relaxed line-clamp-1">
                      {post.description}
                    </p>
                  </div>
                  <svg className="w-4 h-4 text-white/20 group-hover:text-blue-400
                                  shrink-0 mt-0.5 transition-colors"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="mt-3 text-[10px] text-white/25">
                  {new Date(post.publishedAt).toLocaleDateString(t.dateLocale, {
                    year: "numeric", month: "long", day: "numeric",
                  })}
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}