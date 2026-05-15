import Sidebar from "@/components/layout/Sidebar";
import TradeTopBar from "@/components/layout/TradeTopBar";

export default function TradeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col bg-bg-tertiary overflow-hidden">
      <TradeTopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-hidden">{children}</main>
      </div>
    </div>
  );
}