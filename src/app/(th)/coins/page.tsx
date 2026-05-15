import type { Metadata } from "next";
import Link from "next/link";
import { COIN_INFO_EN } from "@/lib/coins";
import { fetchAllMids } from "@/lib/hl/client";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllNews } from "@/lib/news";
import CoinsPageClient from "@/components/coin/CoinspageClient";

export const metadata: Metadata = {
  title: "สินทรัพย์ทั้งหมด — เทรด Crypto หุ้น ทอง น้ำมัน",
  description:
    "รวมสินทรัพย์กว่า 200 รายการที่เทรดได้บน SiamDEX ทั้ง Crypto, หุ้นสหรัฐ, ทองคำ, น้ำมัน, ดัชนี ไม่มี KYC เทรดได้ 24/7",
  keywords: [
    "SiamDEX",
    "เทรด crypto ไทย",
    "เทรดทอง ออนไลน์",
    "เทรดน้ำมัน ออนไลน์",
    "เทรดหุ้นสหรัฐ",
  ],
  alternates: {
    canonical: "https://siamdex.com/coins",
    languages: {
      th: "https://siamdex.com/coins",
      en: "https://siamdex.com/en/coins",
      lo: "https://siamdex.com/lo/coins",
      "x-default": "https://siamdex.com/coins",
    },
  },
  openGraph: {
    title: "สินทรัพย์ทั้งหมด",
    description: "เทรด Crypto หุ้น ทอง น้ำมัน กว่า 200 รายการ ไม่มี KYC",
    url: "https://siamdex.com/coins",
    type: "website",
    images: [
      { url: "https://siamdex.com/coinspage.webp", width: 1200, height: 630 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "SiamDEX",
    description: "เทรด Crypto, หุ้นสหรัฐ, ทองคำ, น้ำมัน, ดัชนี กว่า 200 รายการ.",
    images: ["/coinspage.webp"],
  },
  robots: { index: true, follow: true },
};

function fmtPrice(px: string | undefined) {
  if (!px) return null;
  const n = Number(px);
  if (!n) return null;
  if (n >= 1000)
    return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
  return n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });
}

export default async function CoinsPage() {
  const mids = await fetchAllMids();
  const blogs = getAllBlogPosts("th").slice(0, 4);
  // new have coverImage
  const news = getAllNews("th")
    .filter((news) => news.coverImage)
    .slice(0, 3);
  const allCoins = Object.entries(COIN_INFO_EN);

  // เตรียม coin data พร้อม price
  const coinData = allCoins.map(([key, coin]) => {
    const rawKey =
      coin.isHip3 && coin.dex && coin.ticker
        ? `${coin.dex}:${coin.ticker}`
        : key;
    const price = mids[rawKey] ?? mids[key];
    return { key, coin, price: fmtPrice(price) };
  });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "หน้าแรก",
        item: "https://siamdex.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "สินทรัพย์ทั้งหมด",
        item: "https://siamdex.com/coins",
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "สินทรัพย์ที่เทรดได้บน SiamDEX",
    numberOfItems: allCoins.length,
    itemListElement: allCoins.slice(0, 20).map(([key, coin], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: coin.nameEn,
      url: `https://siamdex.com/coins/${key.toLowerCase()}`,
    })),
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/6 blur-[100px]" />
      </div>

      {/* Navbar */}
      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-semibold text-white/70 hover:text-white transition-colors"
        >
          ← SiamDEX
        </Link>
        <span className="text-xs text-white/50">สินทรัพย์ทั้งหมด</span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="mb-12 text-center space-y-4">
          <h1 className="text-4xl font-black tracking-tight">
            เทรดได้ทุกสินทรัพย์{" "}
            <span className="text-blue-400">ในที่เดียว</span>
          </h1>
          <p className="text-white/60 text-sm max-w-xl mx-auto leading-relaxed">
            Crypto · หุ้นสหรัฐ · ทองคำ · น้ำมัน · ดัชนี · Forex กว่า{" "}
            {allCoins.length} รายการ ไม่มี KYC · 24/7 · Onchain 100%
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/trade"
              className="px-6 py-2.5 rounded-xl text-sm font-bold
                         bg-gradient-to-r from-blue-600 to-blue-500 text-white
                         shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40
                         hover:scale-[1.02] transition-all duration-200"
            >
              เริ่มเทรดเลย →
            </Link>
            <Link
              href="/guide"
              className="px-6 py-2.5 rounded-xl text-sm font-semibold
                         border border-white/15 text-white/70
                         hover:border-white/30 hover:text-white hover:bg-white/5
                         transition-all duration-200"
            >
              อ่านคู่มือ
            </Link>
          </div>
        </div>

        {/* Category tabs + Coins Grid (client component) */}
        <CoinsPageClient coinData={coinData} locale={"TH"} />

        {/* Latest Blog */}
        <section className="my-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-black text-white">บทความล่าสุด</h2>
            <Link
              href="/blog"
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              ดูทั้งหมด →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {blogs.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-xl border border-white/8 bg-white/[0.02]
                           hover:border-blue-500/20 hover:bg-blue-500/5
                           p-4 transition-all duration-200"
              >
                {post.coverImage && (
                  <div
                    className="w-full rounded-lg overflow-hidden mb-3"
                    style={{ aspectRatio: "16/9" }}
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                  {post.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>

        {/* Latest News */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-black text-white">ข่าวล่าสุด</h2>
            <Link
              href="/news"
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              ดูทั้งหมด →
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {news.map((article) => (
              <Link
                key={article.slug}
                href={`/news/${article.slug}`}
                className="group flex items-start justify-between gap-4 p-4
                           rounded-xl border border-white/8 bg-white/[0.02]
                           hover:border-blue-500/20 hover:bg-blue-500/5
                           transition-all duration-200"
              >
                <div className="flex-1 min-w-0">
                  {article.coverImage && (
                    <div
                      className="w-full rounded-lg overflow-hidden mb-3"
                      style={{ aspectRatio: "16/9" }}
                    >
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shrink-0" />
                      <span className="text-[10px] text-white/40">
                        {article.category}
                      </span>
                    </div>
                    <div className="flex w-full justify-between">
                      <span className="text-sm font-bold text-white group-hover:text-white transition-colors leading-snug">
                        {article.title}
                      </span>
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
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="relative rounded-2xl overflow-hidden border border-blue-500/20 p-10 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-indigo-600/5 to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
          <div className="relative">
            <h2 className="text-2xl font-black text-white mb-2">
              พร้อมเทรดแล้วใช่มั้ย?
            </h2>
            <p className="text-white/50 text-sm mb-6">
              ไม่มี KYC · ไม่มีตัวกลาง · เทรดได้ทุกสินทรัพย์ · 24/7
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link
                href="/trade"
                className="px-8 py-3 rounded-xl text-sm font-bold
                           bg-gradient-to-r from-blue-600 to-blue-500 text-white
                           shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50
                           hover:scale-[1.02] transition-all duration-200"
              >
                เริ่มเทรดเลย →
              </Link>
              <Link
                href="/guide"
                className="px-8 py-3 rounded-xl text-sm font-semibold
                           border border-white/15 text-white/70
                           hover:border-white/30 hover:text-white hover:bg-white/5
                           transition-all duration-200"
              >
                อ่านคู่มือก่อน
              </Link>
            </div>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
    </div>
  );
}
