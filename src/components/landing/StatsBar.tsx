import type { Locale } from "@/lib/translations/coins"

const statsTranslations = {
  th: [
    { value: "$10B+", label: "Volume/วัน",   sub: "ทั่วโลก" },
    { value: "1M+",   label: "Users",        sub: "ทั่วโลก" },
    { value: "200+",  label: "สินทรัพย์",    sub: "ที่รองรับ" },
    { value: "24/7",  label: "ไม่มีวันหยุด", sub: "เทรดได้ตลอด" },
  ],
  en: [
    { value: "$10B+", label: "Volume/Day",  sub: "Worldwide" },
    { value: "1M+",   label: "Users",       sub: "Worldwide" },
    { value: "200+",  label: "Assets",      sub: "Supported" },
    { value: "24/7",  label: "Never Stops", sub: "Trade Anytime" },
  ],
  lo: [
    { value: "$10B+", label: "ວໍລຸ່ມ/ວັນ",    sub: "ທົ່ວໂລກ" },
    { value: "1M+",   label: "ຜູ້ໃຊ້",        sub: "ທົ່ວໂລກ" },
    { value: "200+",  label: "ຊັບສິນ",        sub: "ຮອງຮັບ" },
    { value: "24/7",  label: "ບໍ່ມີວັນຢຸດ",   sub: "ເທຣດໄດ້ຕະຫຼອດ" },
  ],
}

export default function StatsBar({ locale = "th" }: { locale?: Locale }) {
  const STATS = statsTranslations[locale]
  
  return (
    <section className="px-4 sm:px-8 pb-16">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className="relative rounded-2xl border border-white/8 bg-white/[0.03]
                       backdrop-blur-sm p-4 sm:p-5 text-center overflow-hidden
                       hover:border-blue-500/20 hover:bg-white/[0.05]
                       transition-all duration-300 animate-fadeUp"
            style={{ animationDelay: `${0.1 * i}s`, opacity: 0 }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/3 to-transparent" />
            <div className="relative">
              <div className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {s.value}
              </div>
              <div className="text-xs font-semibold text-white/60 mt-0.5">{s.label}</div>
              <div className="text-[10px] text-white/30 mt-0.5">{s.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}