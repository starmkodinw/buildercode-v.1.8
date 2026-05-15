import GuideView from "@/components/guide/GuideView";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://siamdex.com"),
  title: "คู่มือเทรด SiamDEX: ติดตั้ง MetaMask จนถึงถอนเงินเข้าธนาคารไทย",
  description: "สอนละเอียดทุกขั้นตอน: วิธีสมัคร MetaMask, โอน USDC ผ่าน Arbitrum, วิธีเทรด Long/Short บน Hyperliquid และการถอนกำไรกลับ Exchange ไทยแบบมือโปร",
  keywords: [
    "วิธีใช้ MetaMask",
    "สอนเทรด Hyperliquid",
    "SiamDEX guide",
    "เทรดคริปโต ไม่ต้อง KYC",
    "วิธีฝากเงิน Arbitrum",
    "ถอนเงินจาก MetaMask เข้าไทย",
    "คู่มือเทรด DEX",
    "เทรดทอง หุ้น คริปโต ในที่เดียว",
  ],
  alternates: {
    canonical: "https://siamdex.com/guide",
    languages: {
      th: "https://siamdex.com/guide",
      en: "https://siamdex.com/en/guide",
      lo: "https://siamdex.com/lo/guide",
      "x-default": "https://siamdex.com/guide",
    },
  },
  openGraph: {
    type: "article",
    locale: "th_TH",
    siteName: "SiamDEX",
    title: "คู่มือเริ่มต้น SiamDEX — Step-by-Step ตั้งแต่ศูนย์จนเทรดเป็น",
    description: "ไม่ต้องง้อธนาคาร ไม่ต้องทำ KYC เริ่มต้นเทรดสินทรัพย์ทั่วโลกผ่าน MetaMask คู่มือเดียวจบทุกขั้นตอนที่นี่",
    url: "https://siamdex.com/guide",
    images: [
      {
        url: "https://siamdex.com/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "คู่มือการใช้งาน SiamDEX แพลตฟอร์มเทรด On-chain",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "เทรดคริปโต หุ้น ทอง แบบไม่ต้อง KYC ทำอย่างไร? อ่านคู่มือ SiamDEX",
    description: "สรุปวิธีติดตั้ง MetaMask และการใช้งาน Hyperliquid สำหรับคนไทย เข้าใจง่ายใน 5 นาที",
    images: ["https://siamdex.com/ogimage2.webp"],
  },
};

export default function ThGuidePage() {
  return <GuideView lang="th" />;
}