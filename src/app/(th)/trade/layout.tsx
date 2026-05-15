import Sidebar from "@/components/layout/Sidebar";
import TradeTopBar from "@/components/layout/TradeTopBar";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://siamdex.com"),
  title: "เทรดคริปโต ทอง หุ้นสหรัฐฯ แบบ Real-time",
  description: "เข้าถึงตลาดการเงินโลกผ่าน SiamDEX เทรดคริปโต ทองคำ และหุ้นสหรัฐฯ ด้วยค่าธรรมเนียมที่ต่ำที่สุด ระบบรันบน Hyperliquid L1 รวดเร็ว โปร่งใส ไม่ต้องทำ KYC",
  keywords: [
    "เทรดคริปโต",
    "เทรดทองคำ",
    "เทรดหุ้นสหรัฐ",
    "Hyperliquid ไทย",
    "Perpetual Trading",
    "เทรดไม่มีค่าธรรมเนียม",
    "On-chain Trading",
    "SiamDEX Trade",
    "DEX Trading Platform",
  ],
  alternates: {
    canonical: "https://siamdex.com/trade",
    languages: {
      th: "https://siamdex.com/trade",
      "x-default": "https://siamdex.com/trade",
    },
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    siteName: "SiamDEX",
    title: "SiamDEX Trade | เทรดคริปโตและสินทรัพย์ทั่วโลก",
    description: "เทรดคริปโต ทองคำ และหุ้นสหรัฐฯ แบบ On-chain รวดเร็วที่สุดบนระบบ Hyperliquid",
    url: "https://siamdex.com/trade",
    images: [
      {
        url: "/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "SiamDEX Trade Terminal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SiamDEX Trade | ระบบเทรด On-chain ความเร็วสูง",
    description: "ไม่ต้อง KYC เทรดได้ทันที คริปโต ทอง หุ้น จบในที่เดียว",
    images: ["/ogimage2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function TradeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen flex flex-col bg-bg-tertiary overflow-hidden">
      <TradeTopBar />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar ซ่อนบน mobile */}
        <div className="hidden md:block">
          <Sidebar />
        </div>
        {/* pb-16 เผื่อ bottom nav บน mobile */}
        <main className="flex-1 overflow-hidden md:pb-0 pb-16">{children}</main>
      </div>
      {/* Bottom nav แสดงเฉพาะ mobile */}
      <MobileBottomNav />
    </div>
  );
}