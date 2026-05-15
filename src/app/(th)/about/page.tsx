import AboutView from "@/components/about/AboutView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "รู้จัก SiamDEX — Builder Interface ภาษาไทยบน Hyperliquid",
  description: "SiamDEX คือ Interface ภาษาไทยที่เชื่อมต่อกับ Hyperliquid DEX อันดับ 1 ของโลก เทรดคริปโต หุ้น ทอง น้ำมัน แบบ On-chain 100% ผ่านระบบ Builder Code ค่าธรรมเนียมต่ำเพียง 0.01% ไม่ต้อง KYC และเงินอยู่ในมือคุณตลอดเวลา",
  alternates: {
    canonical: "https://siamdex.com/about",
    languages: {
      th: "https://siamdex.com/about",
      en: "https://siamdex.com/en/about",
      lo: "https://siamdex.com/lo/about",
      "x-default": "https://siamdex.com/about",
    },
  },
  openGraph: {
    title: "รู้จัก SiamDEX — ทางเลือกใหม่ของการเทรดระดับโลกสำหรับคนไทย",
    description: "เข้าถึง Liquidity ระดับหมื่นล้านดอลลาร์ต่อวันบน Hyperliquid เทรดสินทรัพย์ทั่วโลกผ่านระบบ HIP-3 โปร่งใส ปลอดภัย และตรวจสอบได้บน Blockchain",
    url: "https://siamdex.com/about",
    siteName: "SiamDEX",
    images: [
      {
        url: "https://siamdex.com/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "SiamDEX About Page",
      },
    ],
    locale: "th_TH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "รู้จัก SiamDEX — เทรดคริปโต หุ้น ทอง น้ำมัน บน DEX",
    description: "อินเทอร์เฟซภาษาไทยเชื่อมต่อ Hyperliquid เทรดสินทรัพย์ทั่วโลกแบบ On-chain 100% ไม่ต้องผ่านตัวกลาง",
    images: ["https://siamdex.com/ogimage2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ThAboutPage() {
  return <AboutView lang="th" />;
}