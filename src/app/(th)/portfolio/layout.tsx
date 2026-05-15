import Sidebar from "@/components/layout/Sidebar";
import TradeTopBar from "@/components/layout/TradeTopBar";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false }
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