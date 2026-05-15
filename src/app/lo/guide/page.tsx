import GuideView from "@/components/guide/GuideView";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://siamdex.com"),
  title: "ຄູ່ມືເທຣດ SiamDEX: ຕິດຕັ້ງ MetaMask ຈົນເຖິງຖອນເງິນເຂົ້າທະນາຄານໄທ",
  description: "ສອນລະອຽດທຸກຂັ້ນຕອນ: ວິທີສະໝັກ MetaMask, ໂອນ USDC ຜ່ານ Arbitrum, ວິທີເທຣດ Long/Short ບົນ Hyperliquid ແລະ ການຖອນກຳໄລກັບ Exchange ໄທແບບມືອາຊີບ",
  keywords: [
    "ວິທີໃຊ້ MetaMask",
    "ສອນເທຣດ Hyperliquid",
    "SiamDEX guide",
    "ເທຣດຄຣິບໂຕ ບໍ່ຕ້ອງ KYC",
    "ວິທີຝາກເງິນ Arbitrum",
    "ຖອນເງິນຈາກ MetaMask ເຂົ້າໄທ",
    "ຄູ່ມືເທຣດ DEX",
    "ເທຣດຄຳ ຮຸ້ນ ຄຣິບໂຕ ໃນບ່ອນດຽວ",
  ],
  alternates: {
    canonical: "https://siamdex.com/lo/guide",
    languages: {
      th: "https://siamdex.com/guide",
      en: "https://siamdex.com/en/guide",
      lo: "https://siamdex.com/lo/guide",
      "x-default": "https://siamdex.com/guide",
    },
  },
  openGraph: {
    type: "article",
    locale: "lo_LA",
    siteName: "SiamDEX",
    title: "ຄູ່ມືເລີ່ມຕົ້ນ SiamDEX — Step-by-Step ຕັ້ງແຕ່ສູນຈົນເທຣດເປັນ",
    description: "ບໍ່ຕ້ອງງໍ້ທະນາຄານ ບໍ່ຕ້ອງເຮັດ KYC ເລີ່ມຕົ້ນເທຣດສິນຊັບທົ່ວໂລກຜ່ານ MetaMask ຄູ່ມືດຽວຈົບທຸກຂັ້ນຕອນຢູ່ທີ່ນີ້",
    url: "https://siamdex.com/lo/guide",
    images: [
      {
        url: "https://siamdex.com/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "ຄູ່ມືການໃຊ້ງານ SiamDEX ແພລດຟອມເທຣດ On-chain",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ເທຣດຄຣິບໂຕ ຮຸ້ນ ຄຳ ແບບບໍ່ຕ້ອງ KYC ເຮັດແນວໃດ? ອ່ານຄູ່ມື SiamDEX",
    description: "ສະຫຼຸບວິທີຕິດຕັ້ງ MetaMask ແລະ ການໃຊ້ງານ Hyperliquid ສຳລັບຄົນໄທ ເຂົ້າໃຈງ່າຍໃນ 5 ນາທີ",
    images: ["https://siamdex.com/ogimage2.webp"],
  },
};

export default function LoGuidePage() {
  return <GuideView lang="lo" />;
}
