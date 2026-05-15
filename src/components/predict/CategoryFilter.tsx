"use client"

import clsx from "clsx"
import { MarketCategory } from "@/types/predict"

const CATEGORIES: { value: MarketCategory; label: string }[] = [
  { value: "all",      label: "ทั้งหมด" },
  { value: "crypto",   label: "คริปโต" },
  { value: "sports",   label: "กีฬา" },
  { value: "politics", label: "การเมือง" },
  { value: "other",    label: "อื่นๆ" },
]

interface Props {
  selected: MarketCategory
  onChange: (cat: MarketCategory) => void
}

export function CategoryFilter({ selected, onChange }: Props) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onChange(cat.value)}
          className={clsx(
            "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
            selected === cat.value
              ? "bg-bg-tertiary text-text-primary border border-border"
              : "text-text-muted hover:text-text-primary hover:bg-bg-secondary border border-transparent"
          )}
        >
          {cat.label}
        </button>
      ))}
    </div>
  )
}