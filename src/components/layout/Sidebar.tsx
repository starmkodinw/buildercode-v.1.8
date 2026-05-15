"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

function IconChart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  )
}

function IconBriefcase() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/>
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
      <line x1="12" y1="12" x2="12" y2="12.01"/>
    </svg>
  )
}

function IconPredict() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 8v4l3 3"/>
    </svg>
  )
}

function IconLive() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
      <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
      <circle cx="12" cy="20" r="1" fill="currentColor"/>
    </svg>
  )
}

function IconBook() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  )
}

function IconSettings() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  )
}

const NAV_ITEMS = [
  { href: "/trade",     icon: <IconChart />,     label: "Trade"     },
  // { href: "/predict",   icon: <IconPredict />,   label: "ทำนาย"    },
  { href: "/portfolio", icon: <IconBriefcase />, label: "Portfolio" },
  { href: "/live",      icon: <IconLive />,      label: "Live"      },
  { href: "/setting", icon: <IconSettings />, label: "Settings" },
]

const BOTTOM_ITEMS = [
  { href: "/guide",    icon: <IconBook />,     label: "คู่มือ"  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[60px] bg-[#080c14]/95 border-r border-white/5
                      flex flex-col items-center py-3 shrink-0 h-full">

      <div className="flex flex-col items-center gap-0.5 flex-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={clsx(
                "relative w-11 h-11 rounded-xl flex flex-col items-center justify-center gap-1",
                "transition-all duration-200",
                isActive
                  ? "bg-blue-500/20 text-blue-400"
                  : "text-white/50 hover:bg-white/5 hover:text-white/70"
              )}
            >
              {/* {isActive && (
                <span className="absolute left-0 top-2.5 bottom-2.5 w-[3px]
                                 bg-blue-400 rounded-r-full" />
              )} */}
              {item.icon}
              <span className={clsx(
                "text-[9px] font-medium leading-none",
                isActive ? "text-blue-300" : "text-white/50"
              )}>
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>

      {/* <div className="w-8 h-px bg-white/5 my-2" />

      <div className="flex flex-col items-center gap-0.5">
        {BOTTOM_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            className="w-11 h-11 rounded-xl flex flex-col items-center justify-center gap-1
                       text-white/50 hover:bg-white/5 hover:text-white/70
                       transition-all duration-200"
          >
            {item.icon}
            <span className="text-[9px] font-medium leading-none">{item.label}</span>
          </Link>
        ))}
      </div> */}
    </aside>
  )
}