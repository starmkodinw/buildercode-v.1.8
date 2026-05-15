import Sidebar from "@/components/layout/Sidebar";
import TradeTopBar from "@/components/layout/TradeTopBar";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://siamdex.com"),
  title: "ติดตามราคาตลาดโลกแบบสดๆ (Live)",
  description: "รายงานราคาคริปโต ทองคำ น้ำมัน และดัชนีหุ้นโลกแบบ Real-time ตลอด 24 ชั่วโมง ไม่พลาดทุกความเคลื่อนไหวสำคัญของตลาดผ่าน SiamDEX Live Dashboard",
  keywords: [
    "ราคาคริปโตสด",
    "ราคาทองคำวันนี้",
    "ราคาน้ำมันโลก",
    "กราฟหุ้นสหรัฐสด",
    "Live Trading Dashboard",
    "ราคาเหรียญคริปโต",
    "Market Watch",
    "SiamDEX Live",
  ],
  alternates: {
    canonical: "https://siamdex.com/live",
    languages: {
      th: "https://siamdex.com/live",
      "x-default": "https://siamdex.com/live",
    },
  },
  openGraph: {
    type: "article",
    locale: "th_TH",
    siteName: "SiamDEX",
    title: "SiamDEX Live | ข้อมูลตลาดคริปโตและหุ้นโลกแบบสดๆ",
    description: "ดูราคาและกราฟสดๆ ของทุกสินทรัพย์ทั่วโลก ครบจบในหน้าเดียวที่ SiamDEX",
    url: "https://siamdex.com/live",
    images: [
      {
        url: "/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "SiamDEX Live Market Data",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SiamDEX Live | ตลาดคริปโตและราคาโลก Real-time",
    description: "ติดตามราคาทอง หุ้น คริปโต แบบวินาทีต่อวินาที",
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
    <div className="flex flex-col bg-bg-tertiary overflow-hidden">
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