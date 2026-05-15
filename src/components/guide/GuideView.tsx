"use client";
import { useState } from "react";
import Link from "next/link";
import { guideLanguageMap } from "@/lib/translations/guide";

export default function GuideView({ lang }: { lang: "th" | "en" | "lo" }) {
  const t = guideLanguageMap[lang];
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-500/6 blur-[100px]" />
      </div>

      <div className="relative z-10 border-b border-white/5 bg-[#080c14]/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link
          href={`/${lang === "th" ? "" : lang}`}
          className="text-sm font-semibold text-white/70 hover:text-white transition-colors"
        >
          ← SiamDEX
        </Link>
        <span className="text-xs text-white/50">{t.navbarTitle}</span>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">
        <div className="mb-10 text-center space-y-3">
          <h1 className="text-3xl font-black tracking-tight">
            {t.heroTitle} <span className="text-blue-400">SiamDEX</span>
          </h1>
          <p className="text-white/60 text-sm leading-relaxed max-w-lg mx-auto">
            {t.heroSubtitle}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-8 overflow-x-auto pb-2">
          {t.steps.map((step, i) => (
            <div key={step.id} className="flex items-center gap-2 shrink-0">
              <button
                onClick={() =>
                  setActiveStep(activeStep === step.id ? null : step.id)
                }
                className={`w-9 h-9 rounded-full text-sm font-bold transition-all duration-200 ${
                  activeStep === step.id
                    ? "bg-blue-500 text-white"
                    : "bg-white/5 border border-white/10 text-white/40"
                }`}
              >
                {step.id}
              </button>
              {i < t.steps.length - 1 && (
                <div className="w-8 h-px bg-white/10" />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          {t.steps.map((step) => {
            const isOpen = activeStep === step.id;
            return (
              <div
                key={step.id}
                className={`rounded-2xl border overflow-hidden transition-all duration-200 ${
                  isOpen
                    ? "border-blue-500/20 bg-blue-500/5"
                    : "border-white/8 bg-white/[0.02]"
                }`}
              >
                <button
                  onClick={() => setActiveStep(isOpen ? null : step.id)}
                  className="w-full flex items-center gap-4 px-6 py-5 text-left"
                >
                  <span className="text-2xl shrink-0">{step.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] text-white/50 font-mono mb-0.5">
                      {t.stepLabel} {step.id}/{t.steps.length}
                    </div>
                    <div className="text-sm font-bold text-white">
                      {step.title}
                    </div>
                    <div className="text-xs text-white/50 mt-0.5">
                      {step.summary}
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-white/8 px-6 py-6 flex flex-col gap-6">
                    {step.content.map((section, i) => (
                      <div key={i}>
                        <h3
                          className={`text-sm font-bold mb-2 ${section.warning ? "text-red-400" : "text-white"}`}
                        >
                          {section.heading}
                        </h3>
                        {section.text && (
                          <p
                            className={`text-sm leading-relaxed ${section.warning ? "text-red-400/80 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3" : "text-white/65"}`}
                          >
                            {section.text}
                          </p>
                        )}
                        {section.steps && (
                          <ol className="flex flex-col gap-2.5">
                            {section.steps.map((s, j) => (
                              <li key={j} className="flex items-start gap-3">
                                <span className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                  {j + 1}
                                </span>
                                <span className="text-sm text-white/65 leading-relaxed">
                                  {s}
                                </span>
                              </li>
                            ))}
                          </ol>
                        )}
                      </div>
                    ))}
                    {step.id < t.steps.length ? (
                      <button
                        onClick={() => setActiveStep(step.id + 1)}
                        className="w-full py-2.5 rounded-xl text-sm font-bold bg-blue-600 text-white"
                      >
                        {t.nextButton}: {t.steps[step.id].title} →
                      </button>
                    ) : (
                      <Link
                        href={`/trade`}
                        className="block w-full py-2.5 rounded-xl text-sm font-bold text-center bg-green-600 text-white"
                      >
                        {t.doneButton} →
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Further Reading Section */}
        <div className="mt-10 space-y-4">
          {/* Header */}
          <div className="text-center space-y-1">
            <p className="text-sm font-semibold text-white/50 tracking-widest uppercase">
              {t.furtherReading.overline}
            </p>
            <h2 className="text-xl font-black text-white">
              {t.furtherReading.title}
            </h2>
            <p className="text-sm text-white/60 mx-auto leading-relaxed">
              {t.furtherReading.subtitle}
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Blog Card */}
            <Link
              href={lang === "th" ? "/blog" : `/${lang}/blog`}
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
                    {t.furtherReading.blog.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-md font-bold text-white mb-1">
                    {t.furtherReading.blog.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {t.furtherReading.blog.desc}
                  </p>
                </div>

                {/* Sample topics */}
                <div className="flex flex-wrap gap-1.5">
                  {t.furtherReading.blog.tags.map((tag) => (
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
                  {t.furtherReading.blog.cta}
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </div>
            </Link>

            {/* News Card */}
            <Link
              href={lang === "th" ? "/news" : `/${lang}/news`}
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
                    {t.furtherReading.news.badge}
                  </div>
                </div>

                <div>
                  <h3 className="text-md font-bold text-white mb-1">
                    {t.furtherReading.news.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {t.furtherReading.news.desc}
                  </p>
                </div>

                {/* Sample topics */}
                <div className="flex flex-wrap gap-1.5">
                  {t.furtherReading.news.tags.map((tag) => (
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
                  {t.furtherReading.news.cta}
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
              {t.bottomNudge}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
