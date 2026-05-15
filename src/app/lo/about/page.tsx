import AboutView from "@/components/about/AboutView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ຮູ້ຈັກກັບ SiamDEX — Builder Interface ພາສາລາວບົນ Hyperliquid",
  description: "SiamDEX ຄື Interface ພາສາລາວທີ່ເຊື່ອມຕໍ່ກັບ Hyperliquid DEX ອັນດັບ 1 ຂອງໂລກ ເທຣດຄຣິບໂຕ, ຮຸ້ນ, ຄຳ, ນ້ຳມັນ ແບບ On-chain 100% ຜ່ານລະບົບ Builder Code ຄ່າທຳນຽມຕ່ຳພຽງ 0.01% ບໍ່ຕ້ອງ KYC ແລະ ເງິນຢູ່ໃນມືຂອງທ່ານຕະຫຼອດເວລາ",
  alternates: {
    canonical: "https://siamdex.com/lo/about",
    languages: {
      th: "https://siamdex.com/about",
      en: "https://siamdex.com/en/about",
      lo: "https://siamdex.com/lo/about",
      "x-default": "https://siamdex.com/about",
    },
  },
  openGraph: {
    title: "ຮູ້ຈັກກັບ SiamDEX — ທາງເລືອກໃໝ່ຂອງການເທຣດລະດັບໂລກສຳລັບຄົນລາວ",
    description: "ເຂົ້າເຖິງ Liquidity ລະດັບໝື່ນລ້ານໂດລາຕໍ່ວັນບົນ Hyperliquid ເທຣດສິນຊັບທົ່ວໂລກຜ່ານລະບົບ HIP-3 ໂປ່ງໃສ, ປອດໄພ ແລະ ກວດສອບໄດ້ບົນ Blockchain",
    url: "https://siamdex.com/lo/about",
    siteName: "SiamDEX",
    images: [
      {
        url: "https://siamdex.com/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "SiamDEX About Page",
      },
    ],
    locale: "lo_LA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "ຮູ້ຈັກກັບ SiamDEX — ເທຣດຄຣິບໂຕ, ຮຸ້ນ, ຄຳ, ນ້ຳມັນ ບົນ DEX",
    description: "ອິນເຕີເຟຊພາສາລາວເຊື່ອມຕໍ່ Hyperliquid ເທຣດສິນຊັບທົ່ວໂລກແບບ On-chain 100% ບໍ່ຕ້ອງຜ່ານຕົວແທນກາງ",
    images: ["https://siamdex.com/ogimage2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function LoAboutPage() {
  return <AboutView lang="lo" />;
}