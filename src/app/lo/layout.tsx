import type { Metadata } from "next";
import "../globals.css";
import { notoSansLao, jetbrainsMono } from "../fonts"
import Providers from "@/components/common/Providers";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://siamdex.com"),
  title: {
    default: "ເທຣດ ນ້ຳມັນ, ຄຳ, ຄຣິບໂຕ, ຮຸ້ນ | SiamDEX",
    template: "%s | SiamDEX",
  },
  description:
    "ເທຣດ ຄຣິບໂຕ, ຮຸ້ນ, ຄຳ, ນ້ຳມັນ ທີ່ SiamDEX — ໂປ່ງໃສ, ປອດໄພ, ໄວ, ຄ່າທຳນຽມຕ່ຳ, ເປີດ 24/7 ບໍ່ຕ້ອງຢັ້ງຢືນຕົວຕົນ (KYC).",
  keywords: [
    "SiamDEX",
    "ເທຣດຄຣິບໂຕ",
    "hyperliquid DEX",
    "ເທຣດຄຳອອນລາຍ",
    "ເທຣດນ້ຳມັນ",
    "ເທຣດຮຸ້ນອາເມລິກາ",
    "exchange ບໍ່ມີ KYC",
    "ເທຣດ USDC",
    "decentralized exchange",
    "perpetual futures",
  ],
  alternates: {
    canonical: "https://siamdex.com/lo",
    languages: {
      th: "https://siamdex.com",
      en: "https://siamdex.com/en",
      lo: "https://siamdex.com/lo",
      "x-default": "https://siamdex.com",
    },
  },
  openGraph: {
    type: "website",
    locale: "lo_LA",
    alternateLocale: ["th_TH", "en_US"],
    siteName: "SiamDEX",
    title: "SiamDEX — ເທຣດ ຄຣິບໂຕ, ຮຸ້ນ, ຄຳ, ນ້ຳມັນ",
    description:
      "ເທຣດ ຄຣິບໂຕ, ຮຸ້ນ, ຄຳ, ນ້ຳມັນ ທີ່ SiamDEX — ໂປ່ງໃສ, ປອດໄພ, ໄວ, ຄ່າທຳນຽມຕ່ຳ, ເປີດ 24/7 ບໍ່ຕ້ອງຢັ້ງຢືນຕົວຕົນ (KYC).",
    url: "https://siamdex.com/lo",
    images: [
      {
        url: "/ogimage2.webp",
        width: 1200,
        height: 630,
        alt: "SiamDEX — ການເທຣດຄຣິບໂຕ ທີ່ໂປ່ງໃສ ວ່ອງໄວ ແລະ ປອດໄພ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@siamdex",
    title: "SiamDEX",
    description:
      "ເທຣດ ຄຣິບໂຕ, ຮຸ້ນ, ຄຳ, ນ້ຳມັນ ເທິງ DEX. ໂປ່ງໃສ ວ່ອງໄວ ປອດໄພ.",
    images: ["/ogimage2.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function LoLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://siamdex.com//#organization",
        "name": "SiamDEX",
        "url": "https://siamdex.com/lo",
        "logo": {
          "@type": "ImageObject",
          "url": "https://siamdex.com/siamdex.webp"
        },
        "description": "SiamDEX ແມ່ນແພລະຕະຟອມ Decentralized Exchange (DEX) ທີ່ຮວບຮວມ ຄຣິບໂຕເຄີເຣນຊີ, ຮຸ້ນສະຫະລັດ, ຄຳ ແລະ ນ້ຳມັນ ໄວ້ໃນບ່ອນດຽວ. ເທຣດໄດ້ທັນທີໂດຍບໍ່ຕ້ອງ KYC ພ້ອມສະພາບຄ່ອງລະດັບໂລກຈາກ Hyperliquid.",
        "slogan": "ເທຣດໄວ, ແຮງ, ບໍ່ມີວັນຢຸດ 24/7",
        "foundingDate": "2026-03-18",
        "foundingLocation": {
          "@type": "Place",
          "name": "Thailand"
        },
        "areaServed": {
            "@type": "Place",
            "name": "Worldwide"
        },
        "sameAs": [
          "https://www.tiktok.com/@siamdex4"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://siamdex.com/lo/#website",
        "url": "https://siamdex.com/lo",
        "name": "SiamDEX",
        "publisher": { "@id": "https://siamdex.com/lo/#organization" },
        "inLanguage": "lo-LA"
      }
    ]
  };

  return (
    <html lang="lo" className={`${notoSansLao.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SpeedInsights />
        <Analytics />
        <Providers>{children}</Providers>
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}