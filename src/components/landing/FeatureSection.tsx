import Link from "next/link"
import type { Locale } from "@/lib/translations/coins"

const featureTranslations = {
  th: {
    features: [
      {
        icon: "💵",
        title: "กำไรเป็น USD จริงๆ",
        desc: "Hyperliquid รวม liquidity จากทั่วโลก ถอนเข้า Exchange ไทย แปลงเป็นบาทได้ทันที",
        color: "#22c55e",
      },
      {
        icon: "🇹🇭",
        title: "แปลภาษาไทย",
        desc: "UI และคำแนะนำทุกจุดเป็นภาษาไทย มีคู่มือทีละขั้นตอนสำหรับมือใหม่",
        color: "#3b82f6",
      },
      {
        icon: "🔒",
        title: "ไม่มีตัวกลาง ไม่มี KYC",
        desc: "คุณถือ private key เอง ไม่ต้องสมัคร ไม่ต้องถ่ายบัตร เงินอยู่ในมือคุณเสมอ",
        color: "#f59e0b",
      },
    ],
    stepsTitle: "เริ่มต้นง่ายๆ 4 ขั้นตอน",
    steps: [
      { num: "01", label: "ซื้อ USDC",  sub: "จาก Exchange ไทย" },
      { num: "02", label: "Deposit",    sub: "ฝากเงินเข้า" },
      { num: "03", label: "เทรด",       sub: "200+ สินทรัพย์" },
      { num: "04", label: "ถอนกำไร",    sub: "เข้า Exchange ไทย" },
    ],
    stepsGuide: "อ่านคู่มือทีละขั้นตอน",
    ctaTitle: "เทรดเร็ว แรง ไม่มีวันหยุด",
    ctaSub: "กับ SiamDEX — หนึ่งใน DEX ที่ดีที่สุดของไทย",
    ctaButton: "เริ่มเทรดเลย →",
  },
  en: {
    features: [
      {
        icon: "💵",
        title: "Real USD Profits",
        desc: "Hyperliquid aggregates global liquidity. Withdraw to a exchange and convert to Baht instantly.",
        color: "#22c55e",
      },
      {
        icon: "🌏",
        title: "English Interface",
        desc: "Full English UI with step-by-step guides for beginners to get started quickly.",
        color: "#3b82f6",
      },
      {
        icon: "🔒",
        title: "No Middleman, No KYC",
        desc: "You hold your own private key. No sign-up, no ID required. Your funds are always in your control.",
        color: "#f59e0b",
      },
    ],
    stepsTitle: "Get Started in 4 Easy Steps",
    steps: [
      { num: "01", label: "Buy USDC",     sub: "from Exchange" },
      { num: "02", label: "Deposit",      sub: "fund your account" },
      { num: "03", label: "Trade",        sub: "200+ assets" },
      { num: "04", label: "Withdraw",     sub: "back to Exchange" },
    ],
    stepsGuide: "Read the step-by-step guide",
    ctaTitle: "Trade Fast, Hard, Never Stops",
    ctaSub: "with SiamDEX — one of the best DEXs for traders",
    ctaButton: "Start Trading →",
  },
  lo: {
    features: [
      {
        icon: "💵",
        title: "ກຳໄລເປັນ USD ຈິງໆ",
        desc: "Hyperliquid ລວມ liquidity ຈາກທົ່ວໂລກ ຖອນເຂົ້າ Exchange ໄທ ແປງເປັນບາດໄດ້ທັນທີ",
        color: "#22c55e",
      },
      {
        icon: "🇱🇦",
        title: "ແປເປັນພາສາລາວ",
        desc: "UI ແລະຄຳແນະນຳທຸກຈຸດເປັນພາສາລາວ ມີຄູ່ມືທີລະຂັ້ນຕອນສຳລັບຜູ້ເລີ່ມຕົ້ນ",
        color: "#3b82f6",
      },
      {
        icon: "🔒",
        title: "ບໍ່ມີຕົວກາງ ບໍ່ມີ KYC",
        desc: "ທ່ານຖື private key ເອງ ບໍ່ຕ້ອງສະໝັກ ບໍ່ຕ້ອງຖ່າຍບັດ ເງິນຢູ່ໃນມືທ່ານສະເໝີ",
        color: "#f59e0b",
      },
    ],
    stepsTitle: "ເລີ່ມຕົ້ນງ່າຍໆ 4 ຂັ້ນຕອນ",
    steps: [
      { num: "01", label: "ຊື້ USDC",     sub: "ຈາກ Exchange ໄທ" },
      { num: "02", label: "Deposit",      sub: "ຝາກເງິນເຂົ້າ" },
      { num: "03", label: "ເທຣດ",         sub: "200+ ຊັບສິນ" },
      { num: "04", label: "ຖອນກຳໄລ",     sub: "ເຂົ້າ Exchange ໄທ" },
    ],
    stepsGuide: "ອ່ານຄູ່ມືທີລະຂັ້ນຕອນ",
    ctaTitle: "ເທຣດໄວ ແຮງ ບໍ່ມີວັນຢຸດ",
    ctaSub: "ກັບ SiamDEX — ໜຶ່ງໃນ DEX ທີ່ດີທີ່ສຸດ",
    ctaButton: "ເລີ່ມເທຣດເລີຍ →",
  },
}

export default function FeatureSection({ locale = "th" }: { locale?: Locale }) {
  const t = featureTranslations[locale]
  const base = locale === "th" ? "" : `/${locale}`

  return (
    <section className="px-8 pb-24 space-y-6">

      {/* Features grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {t.features.map((f, i) => (
          <div
            key={f.title}
            className="group relative rounded-2xl border border-white/8
                       bg-white/[0.03] backdrop-blur-sm p-5 sm:p-6 overflow-hidden
                       hover:border-white/15 transition-all duration-300
                       animate-fadeUp"
            style={{ animationDelay: `${0.1 * i}s`, opacity: 0 }}
          >
            <div
              className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-10"
              style={{ backgroundColor: f.color }}
            />
            <div className="flex items-start gap-4 sm:block">
              <div className="text-2xl shrink-0 sm:mb-4">{f.icon}</div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-white mb-1 sm:mb-2">{f.title}</h3>
                <p className="text-xs text-white/45 leading-relaxed">{f.desc}</p>
              </div>
            </div>
            <div
              className="hidden sm:block mt-4 w-8 h-0.5 rounded-full"
              style={{ backgroundColor: f.color }}
            />
          </div>
        ))}
      </div>

      {/* Steps */}
      <div className="relative rounded-2xl border border-white/8
                      bg-white/[0.03] backdrop-blur-sm p-8 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/3 to-transparent pointer-events-none" />

        <h3 className="text-sm font-bold text-white/70 text-center mb-8 tracking-widest uppercase">
          {t.stepsTitle}
        </h3>

        <div className="relative flex items-start justify-between gap-4">
          <div className="absolute top-5 left-[12.5%] right-[12.5%] h-px
                          bg-gradient-to-r from-blue-500/20 via-blue-500/40 to-blue-500/20" />
          {t.steps.map((s) => (
            <div key={s.num} className="flex-1 flex flex-col items-center gap-2 relative z-10">
              <div className="w-10 h-10 rounded-full border border-blue-500/30
                              bg-blue-500/10 flex items-center justify-center
                              text-blue-400 text-xs font-black
                              shadow-lg shadow-blue-500/10">
                {s.num}
              </div>
              <div className="text-center">
                <div className="text-xs font-bold text-white">{s.label}</div>
                <div className="text-[10px] text-white/35">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href={`${base}/guide`}
            className="inline-flex items-center gap-2 text-xs text-blue-400
                       hover:text-blue-300 font-semibold transition-colors group"
          >
            {t.stepsGuide}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative rounded-2xl overflow-hidden border border-blue-500/20 p-8 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-indigo-600/5 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
        <div className="relative">
          <div className="text-2xl font-black text-white mb-2">{t.ctaTitle}</div>
          <div className="text-sm text-white/40 mb-6">{t.ctaSub}</div>
          <Link
            href={`/trade`}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl
                       bg-gradient-to-r from-blue-600 to-blue-500 text-white
                       font-bold text-sm shadow-lg shadow-blue-500/30
                       hover:shadow-blue-500/50 hover:scale-[1.02]
                       transition-all duration-200"
          >
            {t.ctaButton}
          </Link>
        </div>
      </div>

    </section>
  )
}