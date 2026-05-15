// export const dynamic = "force-dynamic"
export const revalidate = 3600
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HistoricalPriceChart from "./HistoricalPriceChart";
import CoinHistory from "./CoinHistory"
import { coinsTranslations, type Locale } from "@/lib/translations/coins"
import { COIN_INFO_BY_LOCALE, COIN_INFO, COIN_INFO_EN, CoinMeta, getCoinImageUrl } from "@/lib/coins"
import { getNewsByCoin, NewsArticle } from "@/lib/news"
import CoinImage from "@/components/CoinImage"
import { guideLanguageMap } from "@/lib/translations/guide";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;

// ── Fetch price ───────────────────────────────────────────────

async function fetchCoinPrice(coin: string, meta: CoinMeta): Promise<{
  markPx: string; prevDayPx: string; openInterest: string; dayNtlVlm: string;
} | null> {
  try {
    if (meta.isHip3 && meta.dex && meta.ticker) {
      // HIP-3 — fetch จาก dex แยก
      const res = await fetch(`${BASE_URL}/info`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "metaAndAssetCtxs", dex: meta.dex }),
        next: { revalidate: 60 },
      })
      const [dexMeta, dexCtxs] = await res.json()
      const idx = (dexMeta?.universe ?? []).findIndex(
        (a: any) => a.name === meta.ticker || a.name === `${meta.dex}:${meta.ticker}`
      )
      if (idx === -1) return null
      const ctx = dexCtxs[idx]
      return {
        markPx:       ctx?.markPx ?? "0",
        prevDayPx:    ctx?.prevDayPx ?? "0",
        openInterest: ctx?.openInterest ?? "0",
        dayNtlVlm:    ctx?.dayNtlVlm ?? "0",
      }
    }

    // Regular perp
    const res = await fetch(`${BASE_URL}/info`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "metaAndAssetCtxs" }),
      next: { revalidate: 60 },
    })
    const [meta2, ctxs] = await res.json()
    const idx = meta2.universe.findIndex((a: any) => a.name === coin)
    if (idx === -1) return null
    return ctxs[idx]
  } catch {
    return null
  }
}

// ── Formatters ────────────────────────────────────────────────

function fmtPrice(px: string) {
  const n = Number(px)
  if (!n) return "—"
  return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function fmtChange(mark: string, prev: string) {
  const m = Number(mark), p = Number(prev)
  if (!p) return { text: "—", positive: true }
  const pct = ((m - p) / p) * 100
  return { text: `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`, positive: pct >= 0 }
}

function fmtVol(v: string) {
  const n = Number(v)
  if (!n) return "—"
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`
  if (n >= 1_000_000)     return `$${(n / 1_000_000).toFixed(2)}M`
  return `$${(n / 1_000).toFixed(1)}K`
}

// ── Structured Data (JSON-LD) ─────────────────────────────────
function generateStructuredData(
  info: CoinMeta,
  coin: string,
  ctx: any | null,
  STEPS: string[],
  locale: Locale  // ← เพิ่ม parameter นี้
) {
  const t = coinsTranslations[locale]

  // locale prefix สำหรับ URL
  const baseUrl = "https://siamdex.com"
  const localePrefix = locale === "th" ? "" : `/${locale}`
  const coinUrl = `${baseUrl}${localePrefix}/coins/${coin.toLowerCase()}`

  // ── HowTo ──────────────────────────────────────────────────
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": t.howToName(info.nameTh, coin),
    "description": t.howToDesc(info.nameEn),
    "totalTime": "PT10M",
    "supply": [
      { "@type": "HowToSupply", "name": "MetaMask Wallet" },
      { "@type": "HowToSupply", "name": "USDC" },
    ],
    "tool": [
      { "@type": "HowToTool", "name": "SiamDEX" },
      { "@type": "HowToTool", "name": "Hyperliquid" },
    ],
    "step": STEPS.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step,
      "text": step,
      "url": `${coinUrl}#steps`,
    })),
  }

  // ── FAQ ────────────────────────────────────────────────────
  const faqItems = [
    ...t.faq(coin, info.nameTh, !!info.isHip3),
    // เพิ่ม FAQ จาก history ถ้ามี
    ...(info.history ? [
      {
        q: `${info.nameTh} (${coin}) ${locale === "th" ? "ก่อตั้งเมื่อไหร่?" : locale === "lo" ? "ກໍ່ຕັ້ງເມື່ອໃດ?" : "When was it founded?"}`,
        a: info.history.milestones.find(m => m.type === "founding")?.detail
          ?? `${coinUrl}`,
      },
      {
        q: `${info.nameTh} (${coin}) ${locale === "th" ? "มีประวัติอย่างไร?" : locale === "lo" ? "ມີປະຫວັດແນວໃດ?" : "What is the history?"}`,
        a: info.history.summary,
      },
    ] : []),
  ]

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(({ q, a }) => ({
      "@type": "Question",
      "name": q,
      "acceptedAnswer": { "@type": "Answer", "text": a },
    })),
  }

  // ── Breadcrumb ─────────────────────────────────────────────
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": t.breadcrumbHome,
        "item": locale === "th" ? baseUrl : `${baseUrl}${localePrefix}`,
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": t.breadcrumbAssets,
        "item": `${baseUrl}${localePrefix}/coins`,
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": t.breadcrumbCurrent(info.nameTh, coin),
        "item": coinUrl,
      },
    ],
  }

  // ── FinancialProduct ───────────────────────────────────────
  const financialProductSchema = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    "name": `${info.nameEn} Perpetual Futures`,
    "description": info.description,
    "category": info.category,
    "provider": {
      "@type": "Organization",
      "name": "SiamDEX",
      "url": baseUrl,
    },
    "url": coinUrl,
    ...(ctx?.markPx ? {
      "offers": {
        "@type": "Offer",
        "price": Number(ctx.markPx).toFixed(2),
        "priceCurrency": "USD",
      },
    } : {}),
  }

  // ── Article (history) ──────────────────────────────────────
  const historyArticleSchema = info.history ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": t.articleHeadline(info.nameTh, coin),
    "description": info.history.summary,
    "url": `${coinUrl}#${coin.toLowerCase()}-history`,
    "datePublished": "2026-03-18",
    "dateModified": new Date().toISOString().split("T")[0],
    "image": {
      "@type": "ImageObject",
      "url": `${baseUrl}/ogimage2.webp`,
      "width": 1200,
      "height": 630,
    },
    "author": {
      "@type": "Organization",
      "name": "SiamDEX Team",
      "url": baseUrl,
    },
    "publisher": {
      "@type": "Organization",
      "name": "SiamDEX",
      "url": baseUrl,
      logo: {
        "@type": "ImageObject",
        url: "https://siamdex.com/siamdex.webp",
      },
    },
    "about": {
      "@type": "Thing",
      "name": info.nameEn,
    },
    "inLanguage": locale === "th" ? "th-TH" : locale === "lo" ? "lo-LA" : "en-US",
  } : null

  return {
    howToSchema,
    faqSchema,
    breadcrumbSchema,
    financialProductSchema,
    historyArticleSchema,
  }
}

// ── Fetch Historical Candles (7 วัน / 30 วัน) ───────────────────
async function fetchHistoricalCandles(
  coin: string,
  meta: CoinMeta,
  interval: "1h" | "1d",
  days: number
): Promise<any[]> {
  try {
    const endTime = Date.now();
    const startTime = endTime - days * 24 * 60 * 60 * 1000;

    let coinParam = coin;
    if (meta.isHip3 && meta.dex && meta.ticker) {
      coinParam = `${meta.dex}:${meta.ticker}`;
    }
    
    if (coinParam.toLowerCase() === "kbonk" || coinParam.toLowerCase() === "kpepe") {
      // KBONK -> kBONK, KPEPE -> kPEPE
      coinParam = "k" + coinParam.toUpperCase().slice(1)
    }
    
    const res = await fetch(`${BASE_URL}/info`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "candleSnapshot",
        req: { coin: coinParam, interval, startTime, endTime },
      }),
      cache: "no-store", // cache 5 นาที
    });

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// ── Fetch All Coins Data (รองรับทั้ง Regular Perp และ HIP-3) ─────
async function fetchAllCoinsData() {
  try {
    // 1. Fetch Regular Perps (default dex = "")
    const regularRes = await fetch(`${BASE_URL}/info`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "metaAndAssetCtxs" }),
      next: { revalidate: 60 },
    });
    const [regularMeta, regularCtxs] = await regularRes.json();

    const allData: Record<string, { meta: CoinMeta; ctx: any }> = {};

    for (const [key, meta] of Object.entries(COIN_INFO)) {
      let ctx = null;

      if (meta.isHip3 && meta.dex && meta.ticker) {
        // === HIP-3: ต้อง fetch แยกตาม dex ===
        try {
          const hipRes = await fetch(`${BASE_URL}/info`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
              type: "metaAndAssetCtxs", 
              dex: meta.dex 
            }),
            next: { revalidate: 60 },
          });

          const [dexMeta, dexCtxs] = await hipRes.json();

          const idx = (dexMeta?.universe ?? []).findIndex(
            (a: any) => 
              a.name === meta.ticker || 
              a.name === `${meta.dex}:${meta.ticker}`
          );

          if (idx !== -1) {
            ctx = dexCtxs[idx];
          }
        } catch (e) {
          console.error(`Failed to fetch HIP-3 for ${key}`, e);
        }
      } else {
        // === Regular Perp ===
        const idx = regularMeta?.universe?.findIndex((a: any) => a.name === key);
        if (idx !== -1) {
          ctx = regularCtxs[idx];
        }
      }

      allData[key] = { meta, ctx };
    }

    return allData;
  } catch (error) {
    console.error("Failed to fetch all coins data", error);
    return {};
  }
}

// ── Metadata ──────────────────────────────────────────────────

export async function generateMetadata({
  params,
  locale = "th",
}: {
  params: Promise<{ coin: string }>
  locale?: Locale
}): Promise<Metadata> {
  const { coin: coinParam } = await params
  const coin = coinParam.toUpperCase()
  const info = COIN_INFO[coin]
  if (!info) return { title: "ไม่พบสินทรัพย์" }

  const t = coinsTranslations[locale]
  const OG_LOCALE = { th: "th_TH", en: "en_US", lo: "lo_LA" } as const                                                                                                                                
  const ALT_LOCALES = {                                                                                                                                                                               
    th: ["en_US", "lo_LA"],                                                                                                                                                                           
    en: ["th_TH", "lo_LA"],                                                                                                                                                                           
    lo: ["th_TH", "en_US"],                                                                                                                                                                           
  } as const  

  return {
    title: t.metaTitle(info.nameTh, coin),
    description: t.metaDesc(info.nameEn),
    keywords: t.metaKeywords(info.nameTh, coin),
    alternates: {
      canonical: `https://siamdex.com${locale === "th" ? "" : `/${locale}`}/coins/${coin.toLowerCase()}`,
      languages: {
        th: `https://siamdex.com/coins/${coin.toLowerCase()}`,
        en: `https://siamdex.com/en/coins/${coin.toLowerCase()}`,
        lo: `https://siamdex.com/lo/coins/${coin.toLowerCase()}`,
        "x-default": `https://siamdex.com/coins/${coin.toLowerCase()}`,
      },
    },
    openGraph: {
      type: "article",
      locale: OG_LOCALE[locale],
      alternateLocale: [...ALT_LOCALES[locale]],
      url: `https://siamdex.com${locale === "th" ? "" : `/${locale}`}/coins/${coin.toLowerCase()}`,
      title: t.ogTitle(info.nameTh, coin),
      description: t.ogDesc(coin),
      images: [
        {
          url: "/ogimage2.webp",
          width: 1200,
          height: 630,
          alt: "SiamDEX — Transparent Fast Secure Crypto Trading",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@siamdex",
      title: t.ogTitle(info.nameTh, coin),
      description: t.ogDesc(coin),
      images: ["/ogimage2.webp"],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export function generateStaticParams() {
  return Object.keys(COIN_INFO).map(coin => ({ coin: coin.toLowerCase() }))
}

// ── Page ──────────────────────────────────────────────────────

export default async function CoinPage({
  params,
  locale = "th",
}: {
  params: Promise<{ coin: string }>
  locale?: Locale
}) {
  const { coin: coinParam } = await params
  const coin = coinParam.toUpperCase()
  const info = COIN_INFO_BY_LOCALE[locale][coin] ?? COIN_INFO[coin] // fallback TH
  const infoEN = COIN_INFO_EN[coin]

  if (!info) notFound()

  const t = coinsTranslations[locale]
  const tGuide = guideLanguageMap[locale];

  const ctx = await fetchCoinPrice(coin, info)
  const change = ctx ? fmtChange(ctx.markPx, ctx.prevDayPx) : null

  const STEPS = t.steps(coin, !!info.isHip3)

  const {
    howToSchema,
    faqSchema,
    breadcrumbSchema,
    financialProductSchema,
    historyArticleSchema,
  } = generateStructuredData(info, coin, ctx, STEPS, locale)

  const allData = await fetchAllCoinsData();
  const candles = await fetchHistoricalCandles(coin, info, "1d", 30)
  const coinNews = getNewsByCoin(coin, locale as any)

  // วิธีใช้:
  // const result = checkMilestoneMismatch(COIN_INFO_TH, COIN_INFO_EN);
  // console.log(result, "-------------------");

  return (
    <div className="min-h-screen bg-[#080c14] text-white">

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-500/6 blur-[100px]" />
      </div>

      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link href={locale === "th" ? "/" : `/${locale}`} className="flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white transition-colors">
          ← SiamDEX
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/50">{info.category}</span>
          {info.isHip3 && (
            <span className="text-[10px] font-semibold text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
              HIP-3 · {info.dex}
            </span>
          )}
        </div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12 flex flex-col gap-6">

        {/* Hero */}
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <CoinImage
              src={getCoinImageUrl(coin, info)}
              alt={`${info.nameEn} logo`}
              size={56}
              className="rounded-2xl p-1"
            />
            <div>
              <h1 className="text-3xl font-black tracking-tight">
                {t.howToTrade}<span className="text-blue-400 mx-2">{info.nameTh}</span>({coin})
              </h1>
              <p className="text-white/60 text-sm mb-2">
                {info.isHip3 ? t.subHeroHip3 : t.subHeroPerp}
              </p>
              <Link
                href={`${locale.toLowerCase() == "th" ? "" : `/${locale.toLowerCase()}`}/coins/category/${infoEN.category.toLowerCase()}`}
                className="hover:cursor-pointer"
              >
                <span className="shrink-0 text-[10px] font-semibold text-blue-300
                                bg-blue-500/10 border border-blue-500/20
                                px-2 py-1 rounded-full whitespace-nowrap">
                  {infoEN.category}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        {ctx && (
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: t.currentPrice, value: `$${fmtPrice(ctx.markPx)}`, cls: "text-white" },
              { label: t.change24h,    value: change?.text ?? "—", cls: change?.positive ? "text-green-400" : "text-red-400" },
              { label: t.volume24h,    value: fmtVol(ctx.dayNtlVlm), cls: "text-white" },
              { label: t.openInterest, value: fmtVol(String(Number(ctx.openInterest) * Number(ctx.markPx))), cls: "text-white" }
            ].map(s => (
              <div key={s.label} className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-4">
                <div className="text-[11px] text-white/50 mb-1">{s.label}</div>
                <div className={`text-base font-bold font-mono ${s.cls}`}>{s.value}</div>
              </div>
            ))}
          </div>
        )}

        {/* Description */}
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-6">
          <h2 className="font-bold text-white mb-3">{info.nameEn}{" "}{t.whatIs}</h2>
          <p className="text-sm text-white/75 leading-relaxed">{info.description}</p>
        </div>

        {/* Why trade */}
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-6">
          <h2 className="font-bold text-white mb-4">{t.whyTradeTitle}{" "}{info.nameTh}{" "}{t.whyTradeSuffix}</h2>
          <ul className="flex flex-col gap-3">
            {info.whyTrade.map((w, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-white/75">
                <span className="text-green-400 shrink-0 mt-0.5 font-bold">✓</span>
                {w}
              </li>
            ))}
          </ul>
        </div>

        {/* Comparison Table - แยก Regular vs HIP-3 + Highlight ตัวเองเป็นแถวแรก */}
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-6">
          <h2 className="font-bold text-white mb-5">
            {t.compare} {info.nameTh} ({coin}) {info.isHip3 ? t.comparisonTitleHip3 : t.comparisonTitlePerp}
          </h2>

          {(() => {
            const isCurrentHip3 = !!info.isHip3;
            let comparisonList = Object.entries(COIN_INFO)
              .filter(([c, m]) => !!m.isHip3 === isCurrentHip3);

            comparisonList.sort((a, b) => {
              if (a[0] === coin) return -1;
              if (b[0] === coin) return 1;
              return 0;
            });

            comparisonList = comparisonList.slice(0, 9);

            if (comparisonList.length <= 1) {
              return (
                <p className="text-white/50 text-sm py-8 text-center">
                  {t.noComparison}
                </p>
              );
            }

            return (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-white/50 text-xs">
                      <th className="text-left py-3 px-4">{t.tableAsset}</th>
                      <th className="text-right py-3 px-4">{t.tablePrice}</th>
                      <th className="text-right py-3 px-4">{t.tableVolume}</th>
                      <th className="text-right py-3 px-4">{t.tableOI}</th>
                      <th className="text-right py-3 px-4">{t.tableChange}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {comparisonList.map(([c, metaInfo]) => {
                      const isCurrentCoin = c === coin;
                      const data = allData[c];
                      const ctxData = data?.ctx;
                      const changeData = ctxData ? fmtChange(ctxData.markPx, ctxData.prevDayPx) : null;

                      return (
                        <tr
                          key={c}
                          className={`
                            transition-colors
                            ${isCurrentCoin
                              ? 'bg-blue-500/10 border-l-4 border-blue-500'
                              : 'hover:bg-white/5'
                            }
                          `}
                        >
                          <td className="py-4 px-4 font-medium">
                            <Link
                              href={`/${locale === "th" ? "" : locale + "/"}coins/${c.toLowerCase()}`}
                              className={`flex items-center gap-2 ${isCurrentCoin ? 'text-blue-400 font-semibold' : 'hover:text-blue-400'}`}
                            >
                              <CoinImage
                                src={getCoinImageUrl(c, metaInfo)}
                                alt={c}
                                size={20}
                                className="rounded-md"
                              />
                              {metaInfo.nameTh} ({c})
                            </Link>
                          </td>
                          <td className="py-4 px-4 text-right font-mono">
                            ${ctxData?.markPx ? `${ctxData.markPx}` : "—"}
                          </td>
                          <td className="py-4 px-4 text-right font-mono">
                            {ctxData ? fmtVol(ctxData.dayNtlVlm) : "—"}
                          </td>
                          <td className="py-4 px-4 text-right font-mono">
                            {ctxData
                              ? fmtVol(String(Number(ctxData.openInterest || 0) * Number(ctxData.markPx || 0)))
                              : "—"
                            }
                          </td>
                          <td className={`py-4 px-4 text-right font-mono ${changeData?.positive ? "text-green-400" : "text-red-400"}`}>
                            {changeData?.text || "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            );
          })()}
        </div>

        {/* Risk */}
        <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
          <h2 className="font-bold text-red-400 mb-2">{t.riskTitle}</h2>
          <p className="text-sm text-white/70 leading-relaxed">{info.risk}</p>
        </div>

        {/* Historical Performance */}
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-6">
          <h2 className="font-bold text-white mb-6">
            {t.priceHistoryTitle} {info.nameTh} ({coin})
          </h2>
          <div className="grid grid-cols-1">
            <HistoricalPriceChart
              candles={candles}
              title={t.chartLabel}
              color="#3b82f6"
            />
          </div>
        </div>

        {info.history && (
          <CoinHistory info={info} coin={coin} locale={locale} />
        )}

        {/* News Section */}
        {coinNews.length > 0 && (
          <section
            id={`${locale}-${coin.toLowerCase()}-news`}
            aria-label={`${t.news1} ${info.nameTh}`}
            className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
                {t.news1} {info.nameTh} ({coin})
              </h2>
              <span className="text-[11px] text-white/40 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                {coinNews.length} {t.news2}
              </span>
            </div>

            <ul className="flex flex-col divide-y divide-white/8 max-h-[360px] overflow-scroll" role="list">
              {coinNews.map((article, i) => (
                <li key={i} className="group py-4 first:pt-0 last:pb-0">
                  <a
                    href={`${locale.toLowerCase() == "th" ? "" : `/${locale}`}/news/${article.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-4 hover:opacity-90 transition-opacity"
                    aria-label={article.title}
                  >
                    {/* Thumbnail */}
                    {article.coverImage && (
                      <div className="shrink-0 w-[320px] h-[180px] rounded-xl overflow-hidden bg-white/5">
                        <img
                          src={article.coverImage}
                          alt={article.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          width={1600}
                          height={900}
                        />
                      </div>
                    )}

                    {/* Text */}
                    <div className="flex flex-col justify-between min-w-0 flex-1 gap-1">
                      <h3 className="text-sm font-semibold text-white/90 leading-snug line-clamp-3 group-hover:text-blue-300 transition-colors">
                        {article.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] text-white/40 flex-wrap">
                        {(article.publishedAt) && (
                          <time dateTime={article.publishedAt}>
                            {new Date(article.publishedAt ?? "").toLocaleDateString(
                              locale === "th" ? "th-TH" : locale === "lo" ? "lo-LA" : "en-US",
                              { year: "numeric", month: "short", day: "numeric" }
                            )}
                          </time>
                        )}
                        <span className="ml-auto text-white/25 group-hover:text-blue-400 transition-colors">↗</span>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            {coinNews.length > 5 && (
              <div className="mt-4 pt-4 border-t border-white/8 text-center">
                <a
                  href={`${locale === "th" ? "" : `/${locale}`}/news?coin=${coin.toLowerCase()}`}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  {t.news3} {coinNews.length} {t.news2} →
                </a>
              </div>
            )}
          </section>
        )}

        {/* Steps */}
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-6">
          <h2 className="font-bold text-white mb-5">
            {t.stepsTitle} {info.nameTh} {t.stepsSuffix}
          </h2>
          <ol className="flex flex-col gap-4">
            {STEPS.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-white/75">
                <span className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30
                                text-blue-300 text-[11px] font-bold
                                flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* FAQ */}
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-6">
          <h2 className="font-bold text-white mb-5">
            {t.faqTitle} {info.nameTh}
          </h2>
          <div className="flex flex-col gap-6 text-sm">
            {t.faq(coin, info.nameTh, !!info.isHip3).map((faq, i) => (
              <div key={i} className="border-b border-white/10 pb-6 last:border-b-0 last:pb-0">
                <h3 className="font-semibold text-white mb-2 flex items-start gap-2">
                  <span className="text-blue-400">Q:</span>{" "}{faq.q}
                </h3>
                <p className="text-white/70 pl-5">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Further Reading Section */}
        <div className="mt-4 space-y-4 pt-10 border-t border-white/8">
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
        <div className="relative rounded-2xl overflow-hidden border border-blue-500/20 p-8 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-indigo-600/5 to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
          <div className="relative">
            <h3 className="text-base font-black text-white mb-1">
              {t.ctaTitle} {info.nameTh} {t.ctaTitleSuffix}
            </h3>
            <p className="text-sm text-white/50 mb-6">{t.ctaSubtitle}</p>
            <div className="flex items-center justify-center gap-3">
              <Link
                href="/trade"
                className="px-6 py-2.5 rounded-xl text-sm font-bold
                          bg-gradient-to-r from-blue-600 to-blue-500 text-white
                          shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40
                          hover:scale-[1.02] transition-all duration-200"
              >
                {t.ctaButton} {coin} {t.ctaButtonSuffix}
              </Link>
              <Link
                href={locale === "th" ? "/guide" : `/${locale}/guide`}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold
                          border border-white/15 text-white/75
                          hover:border-white/30 hover:text-white hover:bg-white/5
                          transition-all duration-200"
              >
                {t.ctaGuide}
              </Link>
            </div>
          </div>
        </div>

        {/* Related */}
        <div>
          <h3 className="text-xs font-semibold text-white/40 mb-3 tracking-widest uppercase">
            {t.relatedTitle}
          </h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(COIN_INFO_BY_LOCALE[locale])
              .map(([c, i]) => (
                <Link
                  key={c}
                  href={`/${locale === "th" ? "" : locale + "/"}coins/${c.toLowerCase()}`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold
                              rounded-lg border border-white/10 text-white/55
                              hover:border-blue-500/30 hover:text-blue-300 hover:bg-blue-500/5
                              transition-all duration-200 
                              ${i.isHip3 ? "bg-blue-500/10 border-blue-500/20 text-blue-300" : ""} 
                              ${c === coin ? "bg-blue-600 border-blue-500 text-white/100" : ""}`}
                >
                  <CoinImage
                    src={getCoinImageUrl(c, i)}
                    alt={c}
                    size={14}
                    className="rounded-sm"
                  />
                  {i.nameTh} ({c})
                </Link>
              ))}
          </div>
        </div>
      </div>

      {/* Structured Data - ใส่ท้ายสุดก่อนปิด div หลัก */}
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(financialProductSchema) }} />
      {historyArticleSchema && (
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(historyArticleSchema) }} />
      )}
    </div>
  )
}