"use client"

import { useState } from "react"
import type { CoinMeta } from "@/lib/coins";
import type { Locale } from "@/lib/translations/coins"

const TYPE_CONFIG = {
  founding: { icon: "🏗️", color: "bg-purple-500/40 border-purple-500/40 text-purple-300" },
  product:  { icon: "⚡", color: "bg-blue-500/40   border-blue-500/40   text-blue-300"   },
  crash:    { icon: "📉", color: "bg-red-500/40    border-red-500/40    text-red-300"    },
  milestone:{ icon: "🏆", color: "bg-yellow-500/40 border-yellow-500/40 text-yellow-300" },
  ai:       { icon: "🤖", color: "bg-green-500/40  border-green-500/40  text-green-300"  },
  record:   { icon: "🚀", color: "bg-orange-500/40 border-orange-500/40 text-orange-300" },
}

const historyT = {
  th: {
    headerSuffix: "สรุปใน 5 นาที",
    timeline: "Timeline",
    funFactLabel: "รู้หรือไม่?",
    historyTitle: (nameTh: string, coin: string) => `ประวัติ ${nameTh} (${coin})`,
  },
  en: {
    headerSuffix: "in 5 Minutes",
    timeline: "Timeline",
    funFactLabel: "Did You Know?",
    historyTitle: (nameTh: string, coin: string) => `History of ${coin}`,
  },
  lo: {
    headerSuffix: "ສະຫຼຸບໃນ 5 ນາທີ",
    timeline: "Timeline",
    funFactLabel: "ທ່ານຮູ້ບໍ?",
    historyTitle: (nameTh: string, coin: string) => `ປະຫວັດ ${coin}`,
  },
} as const

export default function CoinHistory({
  info,
  coin,
  locale = "th",
}: {
  info: CoinMeta
  coin: string
  locale?: Locale
}) {
  const [expanded, setExpanded] = useState<number | null>(null)

  if (!info.history) return null
  const { summary, milestones, funFact } = info.history
  const t = historyT[locale]

  return (
    <section id={`${coin}-history`}>
      <div className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm p-6 space-y-6">

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-bold text-white">
            {t.historyTitle(info.nameTh, coin)} {t.headerSuffix}
            <span className="sr-only"> — สรุปฉบับย่อ timeline สำคัญ</span>
          </h2>
          <span className="shrink-0 text-[10px] font-semibold text-blue-300
                          bg-blue-500/10 border border-blue-500/20
                          px-2 py-1 rounded-full whitespace-nowrap">
            {t.timeline}
          </span>
        </div>

        {/* Summary */}
        <p className="text-sm text-white/70 leading-relaxed">{summary}</p>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-white/10" />

          <div className="flex flex-col gap-1">
            {milestones.map((m, i) => {
              const cfg = TYPE_CONFIG[m.type]
              const open = expanded === i

              return (
                <button
                  key={i}
                  onClick={() => setExpanded(open ? null : i)}
                  className="relative flex items-start gap-4 text-left
                          rounded-xl py-3
                          hover:bg-white/[0.03] transition-colors group"
                >
                  {/* dot */}
                  <div className={`
                    relative z-10 shrink-0 w-10 h-10 rounded-full
                    flex items-center justify-center text-base
                    border ${cfg.color}
                    transition-transform group-hover:scale-110
                  `}>
                    {cfg.icon}
                  </div>

                  <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-bold font-mono text-white/40 pt-1">
                        {m.year}
                      </span>
                      <span className="text-sm font-semibold text-white/90 leading-tight">
                        {m.event}
                      </span>
                      <span className={`
                        ml-auto shrink-0 text-white/30 transition-transform duration-200
                        ${open ? "rotate-180" : ""}
                      `}>
                        ▾
                      </span>
                    </div>

                    {/* detail — expandable */}
                    <div className={`
                      overflow-hidden transition-all duration-300
                      ${open ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"}
                    `}>
                      <p className="text-sm text-white/60 leading-relaxed pr-2">
                        {m.detail}
                      </p>
                      {m.sourceUrl && (
                        <a
                          href={m.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          className="inline-flex items-center gap-1 mt-2
                                     text-[11px] text-blue-400/60 hover:text-blue-400
                                     transition-colors"
                        >
                          ↗ source
                        </a>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Fun Fact */}
        <div className="flex items-start gap-3 rounded-xl
                        bg-yellow-500/5 border border-yellow-500/20 p-4">
          <span className="text-xl shrink-0">💡</span>
          <div>
            <p className="text-[11px] font-bold text-yellow-400 mb-1 uppercase tracking-wide">
              {t.funFactLabel}
            </p>
            <p className="text-sm text-white/70 leading-relaxed">{funFact}</p>
          </div>
        </div>

      </div>
    </section>
  )
}