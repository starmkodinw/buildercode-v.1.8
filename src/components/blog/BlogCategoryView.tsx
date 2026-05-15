import Link from "next/link";
import type { BlogPost, BlogLocale } from "@/lib/blog";

const categoryTranslations = {
  th: {
    backLabel: "← บทความทั้งหมด",
    navbarTitle: "หมวดหมู่บทความ",
    category: "หมวดหมู่",
    postCount: (n: number) => `${n} บทความ`,
    otherCategories: "หมวดหมู่อื่นๆ",
    minRead: "นาที",
    dateLocale: "th-TH",
  },
  en: {
    backLabel: "← All Articles",
    navbarTitle: "Blog Category",
    category: "Category",
    postCount: (n: number) => `${n} article${n > 1 ? "s" : ""}`,
    otherCategories: "Other Categories",
    minRead: "min read",
    dateLocale: "en-US",
  },
  lo: {
    backLabel: "← ບົດຄວາມທັງໝົດ",
    navbarTitle: "ໝວດໝູ່ບົດຄວາມ",
    category: "ໝວດໝູ່",
    postCount: (n: number) => `${n} ບົດຄວາມ`,
    otherCategories: "ໝວດໝູ່ອື່ນໆ",
    minRead: "ນາທີ",
    dateLocale: "lo-LA",
  },
};

export default function BlogCategoryView({
  posts,
  category,
  locale = "th",
  allPosts,
}: {
  posts: BlogPost[];
  category: string;
  locale?: BlogLocale;
  allPosts: BlogPost[];
}) {
  const t = categoryTranslations[locale];
  const base = locale === "th" ? "" : `/${locale}`;

  const categories = Array.from(new Set(allPosts.map((p) => p.category)));

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "SiamDEX",
        item: `https://siamdex.com${base}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: locale === "th" ? "บทความ" : "Blog",
        item: `https://siamdex.com${base}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category,
        item: `https://siamdex.com${base}/blog/category/${encodeURIComponent(category.toLowerCase())}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[120px]" />
      </div>

      {/* Navbar */}
      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link
          href={`${base}/blog`}
          className="text-sm font-semibold text-white/70 hover:text-white transition-colors"
        >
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
            <span className="text-sm text-white/40 mb-1">
              {t.postCount(posts.length)}
            </span>
          </div>
          {/* Category filter bar */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`${base}/blog/category/${encodeURIComponent(cat.toLowerCase())}`}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg
                             border ${category.toLowerCase() == cat.toLowerCase() ? "bg-blue-500/20 border border-blue-500/30 text-blue-300" : "border-white/10 text-white/50 hover:border-blue-500/30 hover:text-blue-300 hover:bg-blue-500/5 transition-all duration-200"} `}
                >
                  {cat}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Posts — featured (มีรูป) */}
        {posts.filter((p) => p.coverImage).length > 0 && (
          <div className="flex flex-col gap-6 mb-8">
            {posts
              .filter((p) => p.coverImage)
              .map((post) => (
                <Link
                  key={post.slug}
                  href={`${base}/blog/${post.slug}`}
                  className="group rounded-2xl border border-white/8 bg-white/[0.02]
                           hover:border-blue-500/20 hover:bg-blue-500/5
                           overflow-hidden transition-all duration-200"
                >
                  <div
                    className="relative w-full overflow-hidden"
                    style={{ aspectRatio: "1200/630" }}
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] font-semibold text-blue-300 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors leading-snug mb-2">
                      {post.title}
                    </h2>
                    <p className="text-xs text-white/55 leading-relaxed line-clamp-2 mb-4">
                      {post.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-white/35">
                        {new Date(post.publishedAt).toLocaleDateString(
                          t.dateLocale,
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </span>
                      <span className="text-xs font-semibold text-blue-400 group-hover:text-blue-300 transition-colors flex items-center gap-1">
                        {locale === "th"
                          ? "อ่านต่อ"
                          : locale === "lo"
                            ? "ອ່ານຕໍ່"
                            : "Read more"}
                        <span className="group-hover:translate-x-0.5 transition-transform">
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        )}

        {/* Posts — ไม่มีรูป */}
        {posts.filter((p) => !p.coverImage).length > 0 && (
          <div className="flex flex-col gap-3">
            {posts
              .filter((p) => !p.coverImage)
              .map((post) => (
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
                        <span className="text-[10px] font-semibold text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                          {post.category}
                        </span>
                        <span className="text-[10px] text-white/30">
                          {post.readingTime} {t.minRead}
                        </span>
                      </div>
                      <h2 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors leading-snug mb-1.5">
                        {post.title}
                      </h2>
                      <p className="text-xs text-white/50 leading-relaxed line-clamp-1">
                        {post.description}
                      </p>
                    </div>
                    <svg
                      className="w-4 h-4 text-white/20 group-hover:text-blue-400 shrink-0 mt-0.5 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                  <div className="mt-3 text-[10px] text-white/25">
                    {new Date(post.publishedAt).toLocaleDateString(
                      t.dateLocale,
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </div>
                </Link>
              ))}
          </div>
        )}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </div>
  );
}
