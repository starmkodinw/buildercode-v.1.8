import type { NewsArticle } from "@/lib/news";
import Link from "next/link";
import { COIN_INFO_BY_LOCALE, getCoinImageUrl } from "@/lib/coins";
import CoinImage from "@/components/CoinImage";
import { guideLanguageMap } from "@/lib/translations/guide";

interface Props {
  article: NewsArticle;
  isFirst: boolean;
  locale?: "th" | "en" | "lo"  // ← เพิ่ม
}

const newsTranslations = {
  th: {
    readyToTrade: "พร้อมเริ่มเทรดแล้วหรือยัง?",
    readyToTradeSub: "เริ่มต้นได้เลยหรืออ่านคู่มือก่อน",
    startTrading: "เริ่มเทรดเลย →",
    readGuide: "อ่านคู่มือ",
    relatedAssets: "สินทรัพย์ที่น่าสนใจ",
    dateLocale: "th-TH",
  },
  en: {
    readyToTrade: "Ready to Start Trading?",
    readyToTradeSub: "Start now or read the guide first",
    startTrading: "Start Trading →",
    readGuide: "Read Guide",
    relatedAssets: "Assets You Can Trade",
    dateLocale: "en-US",
  },
  lo: {
    readyToTrade: "ພ້ອມເລີ່ມເທຣດແລ້ວຫຼືຍັງ?",
    readyToTradeSub: "ເລີ່ມໄດ້ເລີຍ ຫຼື ອ່ານຄູ່ມືກ່ອນ",
    startTrading: "ເລີ່ມເທຣດເລີຍ →",
    readGuide: "ອ່ານຄູ່ມື",
    relatedAssets: "ຊັບສິນທີ່ໜ້າສົນໃຈ",
    dateLocale: "lo-LA",
  },
}

const categoryColor: Record<NewsArticle["category"], string> = {
  ตลาด: "text-amber-300  bg-amber-500/10  border-amber-500/20",
  DeFi: "text-purple-300 bg-purple-500/10 border-purple-500/20",
  Hyperliquid: "text-blue-300   bg-blue-500/10   border-blue-500/20",
  crypto: "text-green-300  bg-green-500/10  border-green-500/20",
  "HIP-3": "text-teal-300   bg-teal-500/10   border-teal-500/20",
  เศรษฐกิจ: "text-white      bg-gray-500/10   border-white",
};

export default function NewsArticleCard({
  article,
  isFirst,
  locale = "th",  // ← รับ locale
}: Props) {
  const t = newsTranslations[locale]
  const tGuide = guideLanguageMap[locale === "lo" ? "lo" : locale === "en" ? "en" : "th"]
  const base = locale === "th" ? "" : `/${locale}`

  return (
    <article className="max-w-3xl mx-auto px-6 py-12">
      {/* Meta */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href={`${base}/news/category/${encodeURIComponent(article.category.toLowerCase())}`}
          className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border hover:opacity-80 transition-opacity ${categoryColor[article.category] ?? "text-white/70 bg-white/10 border-white/20"}`}
        >
          {article.category}
        </Link>
        <span className="text-[11px] text-white/50">
          {new Date(article.publishedAt).toLocaleDateString(t.dateLocale, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>

      {/* Title */}
      <h1
        className={`font-black tracking-tight leading-snug mb-4 ${
          isFirst ? "text-2xl" : "text-xl"
        }`}
      >
        {article.title}
      </h1>

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed mb-8">
        {article.description}
      </p>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-blue-500/30 via-white/5 to-transparent mb-8" />

      {/* Cover Image — เพิ่มตรงนี้ */}
      {article.coverImage && (
        <div className="relative w-full mb-8 rounded-2xl overflow-hidden">
          <img
            src={article.coverImage}
            alt={article.title}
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
      <div
        className="news-content"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      {/* Further Reading Section */}
      <div className="mt-10 space-y-4 pt-10 border-t border-white/8">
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
            href={`${base}/blog`}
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
            href={`${base}/news`}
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
        <div className="relative">
          <h3 className="text-base font-black text-white mb-1">{t.readyToTrade}</h3>
          <p className="text-sm text-white/50 mb-6">{t.readyToTradeSub}</p>
          <div className="flex items-center justify-center gap-3">
            <Link href={`${base}/trade`} className="px-6 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-200">
              {t.startTrading}
            </Link>
            <Link href={`${base}/guide`} className="px-6 py-2.5 rounded-xl text-sm font-semibold border border-white/15 text-white/75 hover:border-white/30 hover:text-white hover:bg-white/5 transition-all duration-200">
              {t.readGuide}
            </Link>
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="mt-6">
        <h3 className="text-xs font-semibold text-white/60 mb-4 tracking-widest uppercase">
          {t.relatedAssets}
        </h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(COIN_INFO_BY_LOCALE[locale]).map(([c, i]) => (
            <Link key={c} href={`${base}/coins/${c.toLowerCase()}`}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-white/10 text-white/55 hover:border-blue-500/30 hover:text-blue-300 hover:bg-blue-500/5 transition-all duration-200 ${i.isHip3 ? "bg-blue-500/10 border-blue-500/20 text-blue-300" : ""}`}>
              <CoinImage src={getCoinImageUrl(c, i)} alt={c} size={14} className="rounded-sm" />
              {i.nameTh} ({c})
            </Link>
          ))}
        </div>
      </div>

    </article>
  );
}
