export type Locale = "th" | "en" | "lo" // lo = ลาว

export const coinsTranslations = {
  th: {
    // Navigation
    backToSiamDEX: "← SiamDEX",
    hip3Label: "HIP-3",

    // Hero
    howToTrade: "วิธีเทรด",
    subHeroPerp: "DEX บน SiamDEX · ไม่มี KYC · กำไรเป็น USD",
    subHeroHip3: "HIP-3 บน SiamDEX · ไม่มี KYC · กำไรเป็น USD",

    // Stats labels
    currentPrice: "ราคาปัจจุบัน",
    change24h: "เปลี่ยนแปลง 24h",
    volume24h: "Volume 24h",
    openInterest: "Open Interest",

    // Section titles
    whatIs: "คืออะไร?",
    whyTradeTitle: "ทำไมถึงเทรด",
    whyTradeSuffix: "บน SiamDEX?",
    compare: "เปรียบเทียบ",
    comparisonTitlePerp: "กับ Perpetual อื่น ๆ",
    comparisonTitleHip3: "กับ HIP-3 อื่น ๆ",
    riskTitle: "⚠️ ความเสี่ยงที่ควรรู้",
    priceHistoryTitle: "ประวัติราคา",
    stepsTitle: "วิธีเทรด",
    stepsSuffix: "บน SiamDEX",
    faqTitle: "คำถามที่พบบ่อยเกี่ยวกับการเทรด",
    relatedTitle: "สินทรัพย์อื่นที่น่าสนใจ",

    // Comparison table headers
    tableAsset: "สินทรัพย์",
    tablePrice: "Price",
    tableVolume: "Volume 24h",
    tableOI: "Open Interest",
    tableChange: "เปลี่ยนแปลง 24h",
    noComparison: "ยังไม่มีสินทรัพย์ประเภทเดียวกันให้เปรียบเทียบ",

    // CTA
    ctaTitle: "พร้อมเทรด",
    ctaTitleSuffix: "แล้วหรือยัง?",
    ctaSubtitle: "เริ่มต้นได้เลยหรืออ่านคู่มือก่อน",
    ctaButton: "เทรด",
    ctaButtonSuffix: "เลย →",
    ctaGuide: "อ่านคู่มือก่อน",

    // news
    news1: "ข่าวล่าสุด",
    news2: "บทความ",
    news3: "ดูข่าวทั้งหมด",

    // Steps
    steps: (coin: string, isHip3: boolean) => [
      "เชื่อมต่อ MetaMask และ Setup Trading (ทำครั้งเดียว)",
      "Deposit USDC เข้า Hyperliquid ผ่าน SiamDEX",
      `เลือก ${coin} จาก Asset Selector${isHip3 ? " (tab HIP-3)" : ""}`,
      "เลือก Long (ราคาขึ้น) หรือ Short (ราคาลง)",
      "ตั้ง Leverage และ Margin ที่ต้องการ",
      "กด Place Order — คำสั่งส่งถึง Hyperliquid ทันที",
      "เมื่อทำกำไร Withdraw USDC เข้า MetaMask → Exchange ไทย → บาท",
    ],

    // FAQ
    faq: (coin: string, nameTh: string, isHip3: boolean) => [
      {
        q: `เทรด ${nameTh} (${coin}) บน SiamDEX ต้องใช้เงินเท่าไหร่?`,
        a: "เริ่มต้นได้ด้วย USDC เพียงเล็กน้อย (ขึ้นอยู่กับ leverage ที่เลือก) แนะนำอย่างน้อย 10-100 USDC เพื่อทดลองเทรดและจัดการความเสี่ยงได้ดี",
      },
      {
        q: `Leverage สูงสุดสำหรับ ${coin} คือเท่าไหร่?`,
        a: isHip3
          ? "ขึ้นอยู่กับ HIP-3 แต่โดยทั่วไปสูงสุด 20x-50x (ตรวจสอบในแพลตฟอร์มก่อนเทรด)"
          : "สูงสุด 40x (ขึ้นกับสินทรัพย์และสภาพตลาด)",
      },
      {
        q: "ฝาก USDC เข้า Hyperliquid ผ่าน SiamDEX อย่างไร?",
        a: "เชื่อมต่อ MetaMask → ไปที่หน้าการถอน/ฝาก → เลือกฝากจาก Exchange ไทย (Binance, Bitkub เป็นต้น) → ทำตามขั้นตอนง่าย ๆ ไม่กี่นาที",
      },
      {
        q: `ความเสี่ยงหลักในการเทรด ${coin} perpetual คืออะไร?`,
        a: "ความผันผวนของราคา, การชำระบัญชี (liquidation) เมื่อใช้ leverage สูง, และความเสี่ยงจาก funding rate",
      },
      {
        q: `ถอนกำไรจาก ${coin} ออกมาเป็นเงินบาทได้ไหม?`,
        a: "ได้ กำไรจะเป็น USDC → ถอนไป MetaMask → โอนไป Exchange ไทย → ขายเป็น THB ได้ทันที",
      },
      {
        q: "SiamDEX เหมาะกับมือใหม่ไหม?",
        a: "เหมาะมาก เพราะมีคู่มือภาษาไทยชัดเจน ขั้นตอนไม่ซับซ้อน และไม่มี KYC",
      },
    ],

    // JSON-LD
    howToName: (nameTh: string, coin: string) =>
      `วิธีเทรด ${nameTh} (${coin}) บน SiamDEX`,
    howToDesc: (nameEn: string) =>
      `คู่มือ step-by-step การเทรด ${nameEn} perpetual ผ่าน SiamDEX สำหรับนักลงทุนไทย ไม่มี KYC เริ่มต้นได้เลย`,
    breadcrumbHome: "หน้าแรก",
    breadcrumbAssets: "สินทรัพย์ทั้งหมด",
    breadcrumbCurrent: (nameTh: string, coin: string) => `เทรด ${nameTh} (${coin})`,
    articleHeadline: (nameTh: string, coin: string) =>
      `ประวัติ ${nameTh} (${coin}) — สรุปฉบับย่อ`,

    // Metadata
    metaTitle: (nameTh: string, coin: string) => `วิธีเทรด ${nameTh} (${coin})`,
    metaDesc: (nameEn: string) =>
      `เทรด ${nameEn} ผ่าน SiamDEX โปร่งใส ปลอดภัย รวดเร็ว ค่าธรรมเนียมต่ำ ไม่มีวันหยุด เสาร์-อาทิตย์ก็เทรดได้`,
    metaKeywords: (nameTh: string, coin: string) => [
      `เทรด ${nameTh}`, `${coin} ราคา`, `${coin} leverage`,
      "hyperliquid ไทย", "เทรด crypto ไทย",
    ],
    ogTitle: (nameTh: string, coin: string) => `วิธีเทรด ${nameTh} (${coin})`,
    ogDesc: (coin: string) => `เทรด ${coin} บนตลาดระดับโลก กำไรเป็น USD ถอนเข้าไทยได้เลย`,

    // 30-day chart label
    chartLabel: "30 วันล่าสุด",

    // History section (ใช้ใน CoinHistory component)
    historyTitle: (nameTh: string, coin: string) => `ประวัติ ${nameTh} (${coin})`,
    historyScreenReaderSuffix: "— สรุปฉบับย่อ timeline สำคัญ",
  },

  en: {
    backToSiamDEX: "← SiamDEX",
    hip3Label: "HIP-3",

    howToTrade: "How to Trade",
    subHeroPerp: "DEX on SiamDEX · No KYC · Earn in USD",
    subHeroHip3: "HIP-3 on SiamDEX · No KYC · Earn in USD",

    currentPrice: "Current Price",
    change24h: "24h Change",
    volume24h: "Volume 24h",
    openInterest: "Open Interest",

    whatIs: "What is it?",
    whyTradeTitle: "Why Trade",
    whyTradeSuffix: "on SiamDEX?",
    compare: "Compare",
    comparisonTitlePerp: "vs Other Perpetuals",
    comparisonTitleHip3: "vs Other HIP-3 Assets",
    riskTitle: "⚠️ Risk Warning",
    priceHistoryTitle: "Price History",
    stepsTitle: "How to Trade",
    stepsSuffix: "on SiamDEX",
    faqTitle: "Frequently Asked Questions about Trading",
    relatedTitle: "Other Assets You May Like",

    tableAsset: "Asset",
    tablePrice: "Price",
    tableVolume: "Volume 24h",
    tableOI: "Open Interest",
    tableChange: "24h Change",
    noComparison: "No similar assets available for comparison",

    ctaTitle: "Ready to Trade",
    ctaTitleSuffix: "?",
    ctaSubtitle: "Start now or read the guide first",
    ctaButton: "Trade",
    ctaButtonSuffix: "Now →",
    ctaGuide: "Read the Guide",

    // news
    "news1": "Latest News",
    "news2": "Article",
    "news3": "View All News",

    steps: (coin: string, isHip3: boolean) => [
      "Connect MetaMask and Setup Trading (one-time only)",
      "Deposit USDC into Hyperliquid via SiamDEX",
      `Select ${coin} from Asset Selector${isHip3 ? " (HIP-3 tab)" : ""}`,
      "Choose Long (price goes up) or Short (price goes down)",
      "Set your Leverage and Margin",
      "Click Place Order — order goes directly to Hyperliquid",
      "When profitable, Withdraw USDC → MetaMask → Exchange → THB",
    ],

    faq: (coin: string, nameTh: string, isHip3: boolean) => [
      {
        q: `How much do I need to trade ${coin} on SiamDEX?`,
        a: "You can start with a small amount of USDC. We recommend at least 10-100 USDC to test trading and manage risk effectively.",
      },
      {
        q: `What is the maximum leverage for ${coin}?`,
        a: isHip3
          ? "Depends on HIP-3 settings, but generally up to 20x-50x (check the platform before trading)"
          : "Up to 40x (depends on the asset and market conditions)",
      },
      {
        q: "How do I deposit USDC into Hyperliquid via SiamDEX?",
        a: "Connect MetaMask → Go to Deposit/Withdraw → Select deposit from a Thai or global exchange → Follow the simple steps, takes only a few minutes",
      },
      {
        q: `What are the main risks of trading ${coin} perpetual futures?`,
        a: "Price volatility, liquidation risk when using high leverage, and funding rate exposure.",
      },
      {
        q: `Can I withdraw ${coin} profits in Thai Baht?`,
        a: "Yes. Profits are in USDC → Withdraw to MetaMask → Transfer to Exchange → Sell for THB",
      },
      {
        q: "Is SiamDEX suitable for beginners?",
        a: "Absolutely. SiamDEX has clear guides in Thai and English, simple steps, and no KYC required.",
      },
    ],

    howToName: (nameTh: string, coin: string) =>
      `How to Trade ${coin} on SiamDEX`,
    howToDesc: (nameEn: string) =>
      `Step-by-step guide to trading ${nameEn} perpetual futures on SiamDEX. No KYC required. Start now.`,
    breadcrumbHome: "Home",
    breadcrumbAssets: "All Assets",
    breadcrumbCurrent: (nameTh: string, coin: string) => `Trade ${coin}`,
    articleHeadline: (nameTh: string, coin: string) =>
      `History of ${coin} — Quick Summary`,

    metaTitle: (nameTh: string, coin: string) => `How to Trade ${coin}`,
    metaDesc: (nameEn: string) =>
      `Trade ${nameEn} on SiamDEX. Transparent, fast, low fees, 24/7 including weekends.`,
    metaKeywords: (nameTh: string, coin: string) => [
      `trade ${coin}`, `${coin} price`, `${coin} leverage`,
      "hyperliquid dex", "crypto perpetual futures",
    ],
    ogTitle: (nameTh: string, coin: string) => `Trade ${coin}`,
    ogDesc: (coin: string) => `Trade ${coin} on a global DEX. Earn in USD, withdraw anytime.`,

    chartLabel: "Last 30 Days",

    historyTitle: (nameTh: string, coin: string) => `History of ${coin}`,
    historyScreenReaderSuffix: "— brief timeline summary",
  },

  lo: {
    backToSiamDEX: "← SiamDEX",
    hip3Label: "HIP-3",

    howToTrade: "ວິທີເທຣດ",
    subHeroPerp: "DEX ໃນ SiamDEX · ບໍ່ມີ KYC · ກຳໄລເປັນ USD",
    subHeroHip3: "HIP-3 ໃນ SiamDEX · ບໍ່ມີ KYC · ກຳໄລເປັນ USD",

    currentPrice: "ລາຄາປັດຈຸບັນ",
    change24h: "ການປ່ຽນແປງ 24h",
    volume24h: "ປະລິມານ 24h",
    openInterest: "Open Interest",

    whatIs: "ແມ່ນຫຍັງ?",
    whyTradeTitle: "ເປັນຫຍັງຕ້ອງເທຣດ",
    whyTradeSuffix: "ໃນ SiamDEX?",
    compare: "ທຽບ",
    comparisonTitlePerp: "ທຽບກັບ Perpetual ອື່ນໆ",
    comparisonTitleHip3: "ທຽບກັບ HIP-3 ອື່ນໆ",
    riskTitle: "⚠️ ຄວາມສ່ຽງທີ່ຄວນຮູ້",
    priceHistoryTitle: "ປະຫວັດລາຄາ",
    stepsTitle: "ວິທີເທຣດ",
    stepsSuffix: "ໃນ SiamDEX",
    faqTitle: "ຄຳຖາມທີ່ພົບເລື້ອຍ",
    relatedTitle: "ຊັບສິນອື່ນທີ່ໜ້າສົນໃຈ",

    tableAsset: "ຊັບສິນ",
    tablePrice: "ລາຄາ",
    tableVolume: "ປະລິມານ 24h",
    tableOI: "Open Interest",
    tableChange: "ການປ່ຽນແປງ 24h",
    noComparison: "ບໍ່ມີຊັບສິນປະເພດດຽວກັນໃຫ້ທຽບ",

    ctaTitle: "ພ້ອມເທຣດ",
    ctaTitleSuffix: "ແລ້ວບໍ?",
    ctaSubtitle: "ເລີ່ມໄດ້ເລີຍ ຫຼື ອ່ານຄູ່ມືກ່ອນ",
    ctaButton: "ເທຣດ",
    ctaButtonSuffix: "ເລີຍ →",
    ctaGuide: "ອ່ານຄູ່ມືກ່ອນ",

    // news
    "news1": "ຂ່າວລ່າສຸດ",
    "news2": "ບົດຄວາມ",
    "news3": "ເບິ່ງຂ່າວທັງໝົດ",

    steps: (coin: string, isHip3: boolean) => [
      "ເຊື່ອມຕໍ່ MetaMask ແລະ ຕັ້ງຄ່າການເທຣດ (ຄັ້ງດຽວ)",
      "ຝາກ USDC ເຂົ້າ Hyperliquid ຜ່ານ SiamDEX",
      `ເລືອກ ${coin} ຈາກ Asset Selector${isHip3 ? " (tab HIP-3)" : ""}`,
      "ເລືອກ Long (ລາຄາຂຶ້ນ) ຫຼື Short (ລາຄາລົງ)",
      "ຕັ້ງ Leverage ແລະ Margin ທີ່ຕ້ອງການ",
      "ກົດ Place Order — ຄຳສັ່ງສົ່ງຫາ Hyperliquid ທັນທີ",
      "ເມື່ອໄດ້ກຳໄລ ຖອນ USDC ໄປ MetaMask → Exchange ໄທ → ບາດ",
    ],

    faq: (coin: string, nameTh: string, isHip3: boolean) => [
      {
        q: `ການເທຣດ ${coin} ໃນ SiamDEX ຕ້ອງໃຊ້ເງິນເທົ່າໃດ?`,
        a: "ສາມາດເລີ່ມດ້ວຍ USDC ໜ້ອຍໆ ແນະນຳຢ່າງໜ້ອຍ 10-100 USDC ເພື່ອທົດລອງ",
      },
      {
        q: `Leverage ສູງສຸດສຳລັບ ${coin} ແມ່ນເທົ່າໃດ?`,
        a: isHip3
          ? "ຂຶ້ນກັບ HIP-3 ແຕ່ໂດຍທົ່ວໄປສູງສຸດ 20x-50x"
          : "ສູງສຸດ 40x (ຂຶ້ນກັບຊັບສິນ ແລະ ສະພາບຕະຫຼາດ)",
      },
      {
        q: "ຝາກ USDC ເຂົ້າ Hyperliquid ຜ່ານ SiamDEX ແນວໃດ?",
        a: "ເຊື່ອມຕໍ່ MetaMask → ໄປທີ່ຝາກ/ຖອນ → ເລືອກຝາກຈາກ Exchange → ເຮັດຕາມຂັ້ນຕອນງ່າຍໆ",
      },
      {
        q: `ຄວາມສ່ຽງຫຼັກໃນການເທຣດ ${coin} ແມ່ນຫຍັງ?`,
        a: "ລາຄາຜັນຜວນ, ການ liquidation ເມື່ອໃຊ້ leverage ສູງ, ແລະ funding rate",
      },
      {
        q: `ຖອນກຳໄລຈາກ ${coin} ເປັນກີບໄດ້ບໍ?`,
        a: "ໄດ້ ກຳໄລເປັນ USDC → ຖອນໄປ MetaMask → ໂອນໄປ Exchange → ຂາຍເປັນສະກຸນທ້ອງຖິ່ນ",
      },
      {
        q: "SiamDEX ເໝາະກັບຜູ້ເລີ່ມຕົ້ນບໍ?",
        a: "ເໝາະຫຼາຍ ເພາະມີຄູ່ມືຊັດເຈນ ຂັ້ນຕອນບໍ່ສັບສົນ ແລະ ບໍ່ຕ້ອງ KYC",
      },
    ],

    howToName: (nameTh: string, coin: string) =>
      `ວິທີເທຣດ ${coin} ໃນ SiamDEX`,
    howToDesc: (nameEn: string) =>
      `ຄູ່ມືການເທຣດ ${nameEn} perpetual ຜ່ານ SiamDEX ບໍ່ຕ້ອງ KYC`,
    breadcrumbHome: "ໜ້າຫຼັກ",
    breadcrumbAssets: "ຊັບສິນທັງໝົດ",
    breadcrumbCurrent: (nameTh: string, coin: string) => `ເທຣດ ${coin}`,
    articleHeadline: (nameTh: string, coin: string) =>
      `ປະຫວັດ ${coin} — ສະຫຼຸບຫຍໍ້`,

    metaTitle: (nameTh: string, coin: string) => `ວິທີເທຣດ ${coin}`,
    metaDesc: (nameEn: string) =>
      `ເທຣດ ${nameEn} ຜ່ານ SiamDEX ໂປ່ງໃສ ປອດໄພ ລວດໄວ ຄ່າທຳນຽມຕ່ຳ 24/7`,
    metaKeywords: (nameTh: string, coin: string) => [
      `ເທຣດ ${coin}`, `${coin} ລາຄາ`, `${coin} leverage`,
      "hyperliquid dex", "crypto ລາວ",
    ],
    ogTitle: (nameTh: string, coin: string) => `ເທຣດ ${coin}`,
    ogDesc: (coin: string) => `ເທຣດ ${coin} ໃນ DEX ລະດັບໂລກ ກຳໄລເປັນ USD`,

    chartLabel: "30 ວັນຫຼ້າສຸດ",

    historyTitle: (nameTh: string, coin: string) => `ປະຫວັດ ${coin}`,
    historyScreenReaderSuffix: "— ສະຫຼຸບ timeline ສຳຄັນ",
  },
} as const

export type CoinsT = typeof coinsTranslations.th