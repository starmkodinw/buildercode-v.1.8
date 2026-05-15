"use client";
import type { Locale } from "@/lib/translations/coins"
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic"

const ConnectWalletButton = dynamic(
  () => import("@/components/common/ConnectWalletButton"),
  {
    ssr: false,
    loading: () => (
      <div className="w-32 h-9 rounded-xl bg-white/5 animate-pulse" />
    ),
  }
)

const navTranslations = {
  th: { trade: "เทรด", about: "เกี่ยวกับ", blog: "บทความ", news: "ข่าว" },
  en: { trade: "Trade", about: "About", blog: "Blog", news: "News" },
  lo: { trade: "ເທຣດ", about: "ກ່ຽວກັບ", blog: "ບົດຄວາມ", news: "ຂ່າວ" },
}


export default function Navbar({ locale = "th" }: { locale?: Locale }) {
  const t = navTranslations[locale]
  const base = locale === "th" ? "" : `/${locale}`

  const links = [
    { href: `/trade`, label: t.trade },
    { href: `${base}/about`, label: t.about },
    { href: `${base}/blog`,  label: t.blog },
    { href: `${base}/news`,  label: t.news },
  ]

  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        className="sticky top-0 z-50 border-b border-white/5
                   bg-[#080c14]/80 backdrop-blur-xl px-5 py-3.5
                   flex items-center justify-between"
      >
        {/* Logo */}
        <Link href={locale === "th" ? "/" : `/${locale}`} className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/siamdex.webp" alt="SiamDEX" width={30} height={30} className="rounded-lg" />
          <span className="text-[16px] font-bold tracking-tight">
            Siam<span className="text-blue-400">DEX</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/50 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/live"
            className="flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            Live
          </Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Desktop wallet button */}
          <div className="hidden md:block">
            <ConnectWalletButton />
          </div>

          {/* Mobile: hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-9 h-9
                       rounded-lg border border-white/10 bg-white/[0.04]
                       hover:bg-white/[0.08] transition-colors gap-[5px]"
            onClick={() => setOpen(!open)}
            aria-label="toggle menu"
          >
            <span
              className={`block w-4 h-[1.5px] bg-white/70 transition-transform duration-200
                          ${open ? "translate-y-[6.5px] rotate-45" : ""}`}
            />
            <span
              className={`block w-4 h-[1.5px] bg-white/70 transition-opacity duration-200
                          ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-4 h-[1.5px] bg-white/70 transition-transform duration-200
                          ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-[57px] z-40
                    bg-[#080c14]/95 backdrop-blur-xl border-b border-white/5
                    transition-all duration-200 ease-in-out
                    ${open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"}`}
      >
        <div className="flex flex-col px-5 py-4 gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center py-3 text-[15px] text-white/60
                         hover:text-white border-b border-white/5 last:border-0
                         transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/live"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 py-3 text-[15px] text-white/60
                       hover:text-white border-b border-white/5 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Live
          </Link>

          {/* Wallet button ใน mobile menu */}
          <div className="pt-3">
            <ConnectWalletButton />
          </div>
        </div>
      </div>

      {/* Overlay กด backdrop ปิด menu */}
      {open && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-black/40"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}