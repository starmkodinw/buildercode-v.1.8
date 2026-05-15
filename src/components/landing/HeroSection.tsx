import Link from "next/link"
import Image from "next/image"
import type { Locale } from "@/lib/translations/coins"

const heroTranslations = {
  th: {
    badge: "หนึ่งใน DEX ที่ดีที่สุดของไทย",
    headline1: "เทรดเร็ว แรง ",
    headline2: "ไม่มีวันหยุด",
    sub1: "เทรด",
    sub1Bold: "คริปโต หุ้น ทองคำ น้ำมัน ดัชนี",
    sub2: "บนตลาดโลกสภาพคล่องสูง Block time เพียง",
    sub2Bold: "0.2 วินาที",
    sub3: "เปิดปิดคำสั่งไว และที่สำคัญคือ",
    sub3Bold: "Onchain 100% โปร่งใส ตรวจสอบได้",
    sub4: "ไม่มี KYC · ไม่มีตัวกลาง · ค่าธรรมเนียมต่ำสุด",
    cta: "เริ่มเทรดเลย →",
    guide: "อ่านคู่มือ",
    mockupUrl: "siamdex.com/trade",
    realtimeLabel: "Real-time · Onchain",
    feesLabel: "Low fees",
    feesDesc: "Zero gas\nand low fees",
  },
  en: {
    badge: "One of the Best DEXs for Traders",
    headline1: "Trade Fast,",
    headline2: "Never Stops",
    sub1: "Trade",
    sub1Bold: "Crypto, Stocks, Gold, Oil, Indices",
    sub2: "on global high-liquidity markets. Block time only",
    sub2Bold: "0.2 seconds",
    sub3: "open/close orders instantly. Most importantly,",
    sub3Bold: "100% Onchain, transparent & verifiable",
    sub4: "No KYC · No Middleman · Lowest Fees",
    cta: "Start Trading →",
    guide: "Read Guide",
    mockupUrl: "siamdex.com/trade",
    realtimeLabel: "Real-time · Onchain",
    feesLabel: "Low fees",
    feesDesc: "Zero gas\nand low fees",
  },
  lo: {
    badge: "ໜຶ່ງໃນ DEX ທີ່ດີທີ່ສຸດສຳລັບໄທ",
    headline1: "ເທຣດໄວ ແຮງ",
    headline2: "ບໍ່ມີວັນຢຸດ",
    sub1: "ເທຣດ",
    sub1Bold: "ຄຣິບໂຕ ຫຸ້ນ ທອງ ນ້ຳມັນ ດັດຊະນີ",
    sub2: "ໃນຕະຫຼາດໂລກ Block time ພຽງ",
    sub2Bold: "0.2 ວິນາທີ",
    sub3: "ເປີດປິດຄຳສັ່ງໄວ ແລະສຳຄັນທີ່ສຸດ",
    sub3Bold: "Onchain 100% ໂປ່ງໃສ ກວດສອບໄດ້",
    sub4: "ບໍ່ມີ KYC · ບໍ່ມີຕົວກາງ · ຄ່າທຳນຽມຕ່ຳສຸດ",
    cta: "ເລີ່ມເທຣດເລີຍ →",
    guide: "ອ່ານຄູ່ມື",
    mockupUrl: "siamdex.com/trade",
    realtimeLabel: "Real-time · Onchain",
    feesLabel: "Low fees",
    feesDesc: "Zero gas\nand low fees",
  },
}

export default function HeroSection({ locale = "th" }: { locale?: Locale }) {
  const t = heroTranslations[locale]
  const base = locale === "th" ? "" : `/${locale}`

  return (
    <section className="relative px-6 md:px-8 pt-16 md:pt-24 pb-0 text-center overflow-hidden">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Badge */}
      <div
        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 md:mb-8
                   border border-blue-500/20 bg-blue-500/5 backdrop-blur-sm
                   animate-fadeUp"
        style={{ animationDelay: "0s" }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
        <span className="text-xs text-blue-300 font-medium tracking-wide">
          {t.badge}
        </span>
      </div>

      {/* Headline */}
      <h1
        className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1] mb-4 md:mb-6 animate-fadeUp"
        style={{ animationDelay: "0.1s", opacity: 0 }}
      >
        <span className="text-white block">
          {t.headline1}
        </span>
        <span
          className="bg-gradient-to-r from-blue-400 via-white to-indigo-400 bg-clip-text text-transparent block pb-4"
          style={{ backgroundSize: "200% auto", animation: "textShimmer 4s linear infinite" }}
        >
          {t.headline2}
        </span>
      </h1>

      {/* Subline */}
      <p
        className="text-white/50 text-sm md:text-base leading-relaxed max-w-md mx-auto mb-2 md:mb-3 animate-fadeUp"
        style={{ animationDelay: "0.2s", opacity: 0 }}
      >
        {t.sub1}{" "}
        <strong className="text-white/80">{t.sub1Bold}</strong>{" "}
        {t.sub2}{" "}
        <strong className="text-white/80">{t.sub2Bold}</strong>{" "}
        {t.sub3}{" "}
        <strong className="text-white/80">{t.sub3Bold}</strong>
      </p>

      <p
        className="text-white/25 text-xs mb-8 md:mb-10 animate-fadeUp"
        style={{ animationDelay: "0.25s", opacity: 0 }}
      >
        {t.sub4}
      </p>

      {/* CTA */}
      <div
        className="flex items-center justify-center gap-3 animate-fadeUp"
        style={{ animationDelay: "0.3s", opacity: 0 }}
      >
        <Link
          href={`/trade`}
          className="group relative px-6 md:px-7 py-3 md:py-3.5 rounded-xl font-bold text-sm
                     bg-gradient-to-r from-blue-600 to-blue-500 text-white
                     shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40
                     hover:scale-[1.02] transition-all duration-200 overflow-hidden"
        >
          <span className="relative z-10">{t.cta}</span>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </Link>
        <Link
          href={`${base}/guide`}
          className="px-6 md:px-7 py-3 md:py-3.5 rounded-xl font-semibold text-sm
                     border border-white/10 text-white/70
                     hover:border-white/20 hover:text-white hover:bg-white/5
                     transition-all duration-200"
        >
          {t.guide}
        </Link>
      </div>

      {/* Mockup showcase */}
      <div
        className="relative mt-10 md:mt-14 animate-fadeUp"
        style={{ animationDelay: "0.4s", opacity: 0 }}
      >
        {/* Ambient glow */}
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-blue-600/15 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-48 rounded-full bg-yellow-500/8 blur-[60px] pointer-events-none" />

        <div className="relative mx-auto max-w-5xl px-4">
          {/* Logo float */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-20 md:-bottom-30 w-44 md:w-96 z-20 pointer-events-none select-none">
            <Image
              src="/siamdex.webp"
              alt="SiamDEX"
              width={500}
              height={600}
              sizes="(max-width: 768px) 210px, 280px"
              quality={75}
              className="w-full h-auto object-contain animate-float"
              style={{ filter: "drop-shadow(0 0 32px rgba(59,130,246,0.15)) drop-shadow(0 8px 24px rgba(0,0,0,0.3))" }}
              priority
            />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-6 rounded-full bg-blue-400/20 blur-xl pointer-events-none" />
          </div>

          {/* PC mockup */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
            <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#1a1f2e] border-b border-white/8">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <div className="flex-1 mx-4 px-4 py-1 rounded-lg bg-white/5 text-[11px] text-white/30 text-left">
                {t.mockupUrl}
              </div>
            </div>
            <Image
              src="/assets/pc.webp"
              alt="SiamDEX Trading Interface"
              width={2880}
              height={1552}
              priority          // ← LCP image ต้อง priority
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              className="w-full h-auto object-cover object-top"
            />
            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#080c14]/20 to-transparent pointer-events-none" />
          </div>

          {/* Mobile mockup */}
          <div className="absolute -bottom-6 -right-2 md:-right-6 w-[22%] md:w-[18%] rounded-[18px] md:rounded-[22px] overflow-hidden border border-white/15 shadow-2xl shadow-black/60 ring-1 ring-white/5 z-10">
            <div className="flex items-center justify-between px-3 py-1.5 bg-[#080c14] border-b border-white/8">
              <span className="text-[8px] text-white/40">9:41</span>
              <div className="flex gap-1">
                <span className="text-[8px] text-white/40">●●●</span>
              </div>
            </div>
            <Image
              src="/assets/mobile.webp"
              alt="SiamDEX Mobile"
              width={980}
              height={1544}
              sizes="(max-width: 768px) 160px, 240px"
              quality={75}
              className="w-full h-auto object-cover object-top"
              priority
            />
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#080c142a] to-transparent pointer-events-none" />
          </div>

          {/* Label badges */}
          <div className="absolute -left-3 md:-left-5 top-1/3 items-center gap-2 bg-[#0f1420]/90 backdrop-blur-sm border border-white/10 rounded-xl px-3 py-2 shadow-lg hidden md:flex">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[11px] text-white/70 font-medium whitespace-nowrap">
              {t.realtimeLabel}
            </span>
          </div>

          <div className="absolute -left-3 md:-left-5 bottom-16 bg-[#0f1420]/90 backdrop-blur-sm border border-white/10 rounded-xl px-3 py-2 shadow-lg hidden md:block">
            <div className="text-xs font-bold text-white font-mono">{t.feesLabel}</div>
            <div className="text-[10px] text-white/40 mb-0.5 whitespace-pre-line">{t.feesDesc}</div>
          </div>
        </div>

        <div className="h-10 md:h-14" />
      </div>
    </section>
  )
}