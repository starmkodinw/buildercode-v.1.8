import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COIN_INFO_EN } from "@/lib/coins";
import { fetchAllMids } from "@/lib/hl/client";
import CoinsPageClient from "@/components/coin/CoinspageClient";
import CoinList from "@/components/coin/CoinList"
import CategoryNav from "@/components/coin/CategoryNav"

// ── helpers ───────────────────────────────────────────────────
function fmtPrice(px: string | undefined) {
  if (!px) return null;
  const n = Number(px);
  if (!n) return null;
  if (n >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
  return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 });
}

// category → URL slug (ใช้ encodeURIComponent ให้ handle space / วงเล็บ)
function categoryToSlug(cat: string) {
  return encodeURIComponent(cat.toLowerCase());
}

function slugToCategory(slug: string) {
  return decodeURIComponent(slug).toLowerCase();
}

// unique categories ทั้งหมดใน COIN_INFO_EN
function getAllCategories() {
  return Array.from(new Set(Object.values(COIN_INFO_EN).map((c) => c.category)));
}

// ── static params ─────────────────────────────────────────────
export async function generateStaticParams() {
  return getAllCategories().map((cat) => ({ category: categoryToSlug(cat) }));
}

// ── metadata ──────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const cat = slugToCategory(category);
  const coins = Object.values(COIN_INFO_EN).filter((c) => c.category.toLowerCase() === cat.toLowerCase());
  if (!coins.length) return {};

  const title = `เทรด ${cat} — ${coins.length} รายการ`;
  const description = `รายการสินทรัพย์ประเภท ${cat} กว่า ${coins.length} รายการบน SiamDEX ไม่มี KYC เทรดได้ 24/7 Onchain 100%`;

  return {
    title,
    description,
    keywords: [`เทรด ${cat}`, "SiamDEX", cat, "ไม่มี KYC", "24/7"],
    alternates: {
      canonical: `https://siamdex.com/coins/category/${categoryToSlug(cat)}`,
      languages: {
        th: `https://siamdex.com/coins/category/${categoryToSlug(cat)}`,
        en: `https://siamdex.com/en/coins/category/${categoryToSlug(cat)}`,
        lo: `https://siamdex.com/lo/coins/category/${categoryToSlug(cat)}`,
        "x-default": `https://siamdex.com/coins/category/${categoryToSlug(cat)}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `https://siamdex.com/coins/category/${categoryToSlug(cat)}`,
      type: "website",
      images: [{ url: "https://siamdex.com/coinspage.webp", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@siamdex",
      title: `เทรด ${cat} | SiamDEX`,
      description,
      images: ["/coinspage.webp"],
    },
    robots: { index: true, follow: true },
  };
}

// ── page ──────────────────────────────────────────────────────
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const cat = slugToCategory(category);
  
  const allCoins = Object.entries(COIN_INFO_EN);
  const categoryCoins = allCoins.filter(([, coin]) => coin.category.toLowerCase() === cat);
  if (!categoryCoins.length) notFound();

  const mids = await fetchAllMids();

  const coinData = categoryCoins.map(([key, coin]) => {
    const rawKey = coin.isHip3 && coin.dex && coin.ticker ? `${coin.dex}:${coin.ticker}` : key;
    const price = mids[rawKey] ?? mids[key];
    return { key, coin, price: fmtPrice(price) };
  });

  // schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: "https://siamdex.com" },
      { "@type": "ListItem", position: 2, name: "สินทรัพย์ทั้งหมด", item: "https://siamdex.com/coins" },
      { "@type": "ListItem", position: 3, name: cat, item: `https://siamdex.com/coins/category/${categoryToSlug(cat)}` },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `สินทรัพย์ประเภท ${cat} บน SiamDEX`,
    numberOfItems: categoryCoins.length,
    itemListElement: categoryCoins.slice(0, 20).map(([key, coin], i) => ({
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
        <Link href="/" className="text-sm font-semibold text-white/70 hover:text-white transition-colors">
          ← SiamDEX
        </Link>
        <div className="flex items-center gap-2 text-xs text-white/40">
          <Link href="/coins" className="hover:text-white/70 transition-colors">สินทรัพย์ทั้งหมด</Link>
          <span>/</span>
          <span className="text-white/70">{cat}</span>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">

        {/* Hero */}
        <div className="mb-10 text-center space-y-3">
          <div className="text-xs text-white/40 mb-2">
            <Link href="/coins" className="hover:text-white/60 transition-colors">สินทรัพย์ทั้งหมด</Link>
            {" · "}
            <span>{cat}</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight">
            เทรด <span className="text-blue-400">{cat}</span>
          </h1>
          <p className="text-white/60 text-sm max-w-xl mx-auto leading-relaxed">
            {cat} กว่า {categoryCoins.length} รายการ · ไม่มี KYC · 24/7 · Onchain 100%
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
              href="/coins"
              className="px-6 py-2.5 rounded-xl text-sm font-semibold
                         border border-white/15 text-white/70
                         hover:border-white/30 hover:text-white hover:bg-white/5
                         transition-all duration-200"
            >
              ดูทุก category
            </Link>
          </div>
        </div>

        {/* Coins grid — pre-filtered ตาม category */}
        <CategoryNav currentCategory={cat} locale="th" base="" />
        <CoinList coinData={coinData} category={cat} locale="th" />

      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
    </div>
  );
}