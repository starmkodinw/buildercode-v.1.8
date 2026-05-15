"use client";
import Image from "next/image";
import Link from "next/link";
import { aboutLanguageMap } from "@/lib/translations/about";

export default function AboutView({ lang }: { lang: "th" | "en" | "lo" }) {
  const t = aboutLanguageMap[lang];

  // ฟังก์ชันสำหรับช่วยแปลง **text** ให้เป็น <strong>
  const renderText = (text: string) => {
    return text.split(/(\*\*.*?\*\*)/g).map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="text-white font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  const renderContent = (section: any) => {
    const { content } = section;

    return (
      <div className="flex flex-col gap-4 text-sm text-white/70 leading-relaxed">
        {/* 1. Paragraphs */}
        {content.paragraphs?.map((p: any, i: number) => (
          <p key={i}>{renderText(p.text)}</p>
        ))}

        {/* 2. Stats Grid (สำหรับ Hyperliquid) */}
        {content.stats && (
          <div className="grid grid-cols-3 gap-3 my-2">
            {content.stats.map((s: any) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-center"
              >
                <div className="text-base font-bold text-white">{s.value}</div>
                <div className="text-[11px] text-white/40 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* 3. Perps vs HIP-3 Grid */}
        {content.grid && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-2">
            {content.grid.map((card: any) => (
              <div
                key={card.title}
                className={`rounded-xl border p-4 ${
                  card.type === "official"
                    ? "border-white/8 bg-white/[0.03]"
                    : "border-blue-500/20 bg-blue-500/5"
                }`}
              >
                <p
                  className={`text-xs font-bold mb-3 uppercase tracking-wide ${
                    card.type === "official" ? "text-white" : "text-blue-300"
                  }`}
                >
                  {card.title}
                </p>
                <ul className="flex flex-col gap-2 text-xs text-white/55">
                  {card.items.map((item: string, idx: number) => (
                    <li key={idx} className="flex gap-2">
                      <span className="shrink-0">{item.split(" ")[0]}</span>
                      <span>{item.split(" ").slice(1).join(" ")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* 4. Description (ธรรมดา) */}
        {content.description && <p>{renderText(content.description)}</p>}

        {/* 5. Highlight (กล่องภาพในอนาคต) */}
        {content.highlight && (
          <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-4">
            <p className="text-sm font-semibold text-blue-300 mb-1">
              {content.highlight.title}
            </p>
            <p className="text-sm text-white/60">
              {renderText(content.highlight.text)}
            </p>
          </div>
        )}

        {/* 6. Callout (กล่องสีเขียว) */}
        {content.callout && (
          <div className="rounded-xl border border-green-500/20 bg-green-500/5 px-4 py-4">
            <p className="text-sm text-green-400 font-medium mb-1">
              {content.callout.title}
            </p>
            <p className="text-sm text-white/60">
              {renderText(content.callout.text)}
            </p>
          </div>
        )}

        {/* 7. Footer Text */}
        {content.footerText && (
          <p className="text-xs text-white/40 mt-2">
            {renderText(content.footerText)}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-500/6 blur-[100px]" />
      </div>

      {/* Navbar */}
      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link
          href={lang === "th" ? "/" : `/${lang}`}
          className="text-sm font-semibold text-white/70 hover:text-white transition-colors"
        >
          ← SiamDEX
        </Link>
        <span className="text-xs text-white/50">{t.navbarTitle}</span>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12 flex flex-col gap-6">
        {/* Hero */}
        <div className="text-center space-y-4 mb-4">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5
                          border border-blue-500/20 bg-blue-500/5 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-xs text-blue-300 font-medium">
              Builder Code on Hyperliquid
            </span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            {t.heroTitle} <span className="text-blue-400">SiamDEX</span>
          </h1>
          <p className="text-white/60 leading-relaxed max-w-xl mx-auto text-sm">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Sections */}
        {t.sections.map((s: any) => (
          <div
            key={s.id}
            className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-6"
          >
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/8
                              flex items-center justify-center shrink-0 text-xl"
              >
                {s.iconType === "image" ? (
                  <Image
                    src="/siamdex.webp"
                    alt="SiamDEX"
                    width={26}
                    height={26}
                    className="rounded-lg"
                  />
                ) : (
                  s.icon
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-bold text-white mb-4">{s.title}</h2>
                {renderContent(s)}
              </div>
            </div>
          </div>
        ))}

        {/* FAQ */}
        <div className="mt-8">
          <h2 className="text-sm font-bold text-white mb-4 tracking-widest uppercase">
            {t.faqTitle}
          </h2>
          <div className="flex flex-col gap-3">
            {t.FAQ.map((item: any, i: number) => (
              <div
                key={i}
                className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-5"
              >
                <p className="text-sm font-semibold text-white mb-2">
                  {item.q}
                </p>
                <p className="text-sm text-white/60 leading-relaxed">
                  {renderText(item.a)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="relative rounded-3xl overflow-hidden border border-blue-500/20 p-8 text-center mt-6">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-indigo-600/5 to-transparent" />
          <div className="relative z-10">
            <h3 className="text-base font-black text-white mb-1">
              {t.ctaTitle}
            </h3>
            <p className="text-sm text-white/40 mb-6">{t.ctaSubtitle}</p>
            <div className="flex items-center justify-center gap-3">
              <Link
                href="/trade"
                className="px-6 py-2.5 rounded-xl text-sm font-bold
                           bg-gradient-to-r from-blue-600 to-blue-500 text-white
                           shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40
                           hover:scale-[1.02] transition-all duration-200"
              >
                {t.ctaTrade} →
              </Link>
              <Link
                href={lang === "th" ? "/guide" : `/${lang}/guide`}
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
      </div>
    </div>
  );
}