import CoinPage, {
  generateMetadata as baseMeta,
  generateStaticParams,
} from "@/app/(th)/coins/[coin]/page"
import type { Metadata } from "next"

export { generateStaticParams }

export async function generateMetadata(props: any): Promise<Metadata> {
  return baseMeta({ ...props, locale: "en" })
}

// ต้องเป็น async ด้วย ← ตรงนี้สำคัญ
export default async function EnCoinPage(props: any) {
  return CoinPage({ ...props, locale: "en" })  // ← call แบบ function ไม่ใช่ JSX
}