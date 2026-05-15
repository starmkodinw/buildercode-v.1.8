import type { Locale } from "@/lib/translations/coins"
import Navbar from "@/components/layout/Navbar"
import HeroSection from "@/components/landing/HeroSection"
import TickerBar from "@/components/landing/TickerBar"
import AssetCards from "@/components/landing/AssetCards"
import StatsBar from "@/components/landing/StatsBar"
import FeatureSection from "@/components/landing/FeatureSection"
import { Suspense } from "react"
import FaqSection from "@/components/landing/FaqSection"

export default function HomePage({ locale = "th" }: { locale?: Locale }) {
  return (
    <div className="min-h-screen bg-[#080c14] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/8 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[30%] w-[400px] h-[400px] rounded-full bg-blue-400/6 blur-[80px]" />
      </div>
      <div className="relative z-10">
        <Navbar locale={locale} />

        {/* TickerBar — fetch mids, ใช้ Suspense */}
        <Suspense fallback={
          <div className="border-b border-white/5 bg-white/[0.02] h-9" />
        }>
          <TickerBar locale={locale} />
        </Suspense>

        <div className="max-w-5xl mx-auto">
          <HeroSection locale={locale} />
          
          {/* ไม่มี fetch ไม่มี client — import ปกติ */}
          <StatsBar locale={locale} />

          {/* AssetCards — fetch mids, ใช้ Suspense */}
          <Suspense fallback={
            <div className="px-8 pb-16">
              <div className="h-4 w-32 bg-white/5 rounded mb-5 animate-pulse" />
              <div className="grid grid-cols-3 gap-3">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 h-24 animate-pulse" />
                ))}
              </div>
            </div>
          }>
            <AssetCards locale={locale} />
          </Suspense>

          {/* ไม่มี fetch ไม่มี client — import ปกติ */}
          <FeatureSection locale={locale} />

          <FaqSection locale={locale} />
        </div>
      </div>
    </div>
  )
}