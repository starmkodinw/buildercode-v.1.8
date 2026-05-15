export const aboutLanguageMap = {
  th: {
    navbarTitle: "เกี่ยวกับ SiamDEX",
    heroTitle: "เกี่ยวกับ",
    heroSubtitle:
      "SiamDEX คือ interface ภาษาไทยที่สร้างขึ้นบน Hyperliquid ช่วยให้คนไทยเข้าถึงตลาดโลก โดยไม่ต้องผ่านตัวกลาง ไม่มี KYC และเงินอยู่ในมือคุณตลอดเวลา",
    sections: [
      {
        id: "what-is-siamdex",
        iconType: "image",
        title: "SiamDEX คืออะไร?",
        content: {
          paragraphs: [
            {
              text: "SiamDEX เป็น **Builder Code Interface** ที่สร้างขึ้นบน Hyperliquid ระบบ Builder Code เปิดให้นักพัฒนาสร้าง interface เชื่อมต่อกับ DEX โดยตรง เหมือนกับที่ broker เชื่อมต่อกับตลาดหุ้น",
            },
            {
              text: "SiamDEX ทำหน้าที่เป็น **channel รับส่งคำสั่ง** ระหว่างคุณกับ Hyperliquid ทุกคำสั่ง trade ถูกส่งตรงไปยัง order book ซึ่งมี liquidity จากผู้เทรดทั่วโลก",
            },
            {
              text: "SiamDEX เก็บค่าบริการ **0.01% ต่อ trade** ผ่านระบบ Builder Fee ซึ่งน้อยกว่าค่าธรรมเนียม exchange ไทยทั่วไปที่อยู่ที่ 0.1–0.25% มาก",
            },
          ],
        },
      },
      {
        id: "what-is-hyperliquid",
        iconType: "emoji",
        icon: "⚡",
        title: "Hyperliquid คืออะไร?",
        content: {
          paragraphs: [
            {
              text: "Hyperliquid คือ **Decentralized Exchange (DEX)** สำหรับเทรด perpetual futures บน Layer-1 blockchain ของตัวเอง ออกแบบมาเพื่อให้ได้ความเร็วและ UX เทียบเท่ากับ centralized exchange แต่โปร่งใสไม่มีตัวกลางถือเงิน",
            },
          ],
          stats: [
            { value: "$10B+", label: "Volume/วัน" },
            { value: "#1", label: "DEX by volume" },
            { value: "200+", label: "สินทรัพย์" },
          ],
          footerText:
            "ทุก transaction ถูก settle บน blockchain แบบ real-time ไม่มีบริษัทหรือองค์กรใดถือเงินของผู้ใช้",
        },
      },
      {
        id: "perps-vs-hip3",
        iconType: "emoji",
        icon: "🏛️",
        title: "Perps vs HIP-3 — สองประเภทตลาดบน Hyperliquid",
        content: {
          grid: [
            {
              title: "Perps (HL Official)",
              type: "official",
              items: [
                "✓ Hyperliquid สร้างและดูแลเอง",
                "✓ BTC, ETH, SOL, HYPE ฯลฯ",
                "✓ Liquidity สูง volume หนัก",
                "✓ ผ่านการ verify จาก HL",
              ],
            },
            {
              title: "HIP-3 (Community)",
              type: "community",
              items: [
                "✓ ใครก็ได้มาสร้างตลาด",
                "✓ ทอง น้ำมัน หุ้น ดัชนี อื่นๆ",
                "✓ เช่น xyz exchange สร้าง GOLD",
                "⚠ Liquidity อาจต่างกันในแต่ละคู่",
              ],
            },
          ],
          description:
            "**HIP-3** คือระบบที่ Hyperliquid เปิดให้ใครก็ได้มาสร้าง perpetual market ของตัวเอง เหมือน App Store ที่ developer ทุกคนสามารถส่ง app เข้ามาได้",
          highlight: {
            title: "🔮 ภาพในอนาคต",
            text: "เมื่อ HIP-3 เติบโตขึ้น จะมี exchange ใหม่ๆ เข้ามาสร้างตลาดเพิ่มขึ้นเรื่อยๆ Hyperliquid กำลังสร้าง infrastructure ให้ตลาดการเงินระดับโลกกระจายศูนย์และเข้าถึงได้โดยทุกคน",
          },
        },
      },
      {
        id: "liquidity-opportunity",
        iconType: "emoji",
        icon: "🌏",
        title: "ทำไม Liquidity จากทั่วโลก = โอกาสสำหรับคนไทย",
        content: {
          paragraphs: [
            {
              text: "Hyperliquid รวม liquidity จากผู้เทรดทั่วโลก เมื่อคุณเปิด position และทำกำไรได้ กำไรนั้น **มาจาก pool เงินระดับโลก** ไม่ใช่แค่ตลาดไทย",
            },
          ],
          callout: {
            title: "💡 กำไรที่ได้คือเงินต่างประเทศจริงๆ",
            text: "เทรดบน USDC → ถอนเข้า MetaMask → โอนเข้า Exchange ไทย → ขายเป็นบาท → โอนเข้าบัญชีธนาคาร นี่คืออีกหนึ่งช่องทางในการนำเงินต่างประเทศเข้าไทยโดยไม่ต้องออกจากบ้าน",
          },
          footerText:
            "แน่นอนว่าการเทรดมีความเสี่ยง ผู้เทรดอาจขาดทุนได้เช่นกัน SiamDEX แนะนำให้ศึกษาให้ดีก่อนเทรด และเริ่มต้นด้วยจำนวนเงินที่รับความเสี่ยงได้",
        },
      },
    ],
    FAQ: [
      {
        q: "SiamDEX ถือเงินของผมไว้หรือเปล่า?",
        a: "ไม่ครับ SiamDEX ไม่ได้ถือเงินหรือ private key ของคุณ เงินทั้งหมดอยู่ใน Hyperliquid ซึ่งเป็น on-chain DEX ที่ตรวจสอบได้ทุก transaction คุณควบคุมเงินของตัวเองผ่าน MetaMask ตลอดเวลา",
      },
      {
        q: "Builder Code คืออะไร และมีผลกับการเทรดยังไง?",
        a: "Builder Code เป็นระบบที่ Hyperliquid เปิดให้นักพัฒนาสร้าง interface เชื่อมต่อกับ DEX โดยเก็บค่าบริการเล็กน้อย (0.01%) ต่อ trade SiamDEX ใช้ Builder Code ในการ sustain การพัฒนา platform ให้ดีขึ้นต่อเนื่อง ค่าธรรมเนียมรวมยังถูกกว่า exchange ไทยมาก",
      },
      {
        q: "ปลอดภัยมั้ย? มีความเสี่ยงอะไรบ้าง?",
        a: "Hyperliquid เป็น DEX ที่ทุก transaction settle บน blockchain โปร่งใสและตรวจสอบได้ อย่างไรก็ตาม การเทรด perpetual futures มีความเสี่ยงสูง โดยเฉพาะเมื่อใช้ leverage คุณอาจสูญเสียเงินลงทุนทั้งหมดได้ ควรศึกษาให้เข้าใจก่อนเทรด",
      },
      {
        q: "ทำไมต้อง Sign ใน MetaMask ตอน Setup?",
        a: "การ sign ใน MetaMask เป็นการ authorize ให้ SiamDEX ส่งคำสั่ง trade แทนคุณได้โดยไม่ต้อง sign ทุกครั้ง เหมือนกับการมอบอำนาจให้ผู้จัดการพอร์ต แต่คุณยังควบคุมการถอนเงินเองตลอดเวลา สามารถยกเลิกได้ที่ app.hyperliquid.xyz/API",
      },
      {
        q: "ถอนเงินกลับเป็นบาทได้ยังไง?",
        a: "ถอน USDC ออกมาที่ MetaMask → โอน USDC เข้า Exchange ไทย โดยเลือก Network เป็น Arbitrum → ขาย USDC เป็น THB ใน Exchange ไทย → โอนเงินบาทเข้าบัญชีธนาคาร ทั้งกระบวนการใช้เวลาประมาณ 30-60 นาที",
      },
    ],
    faqTitle: "คำถามที่พบบ่อย",
    ctaTitle: "พร้อมเริ่มต้นแล้วหรือยัง?",
    ctaSubtitle: "อ่านคู่มือทีละขั้นตอน หรือเริ่มเทรดได้เลย",
    ctaTrade: "เริ่มเทรดเลย",
    ctaGuide: "อ่านคู่มือ",
  },
  en: {
    navbarTitle: "About SiamDEX",
    heroTitle: "About",
    heroSubtitle:
      "SiamDEX is a Thai-localized interface built on Hyperliquid, providing seamless access to global markets with no intermediaries, no KYC, and full self-custody of your funds.",
    sections: [
      {
        id: "what-is-siamdex",
        iconType: "image",
        title: "What is SiamDEX?",
        content: {
          paragraphs: [
            {
              text: "SiamDEX is a **Builder Code Interface** built on top of Hyperliquid. The Builder Code system allows developers to create custom interfaces that connect directly to the DEX, similar to how brokers connect to a stock exchange.",
            },
            {
              text: "SiamDEX acts as a **transaction channel** between you and Hyperliquid. Every trade order is sent directly to the global order book, tapping into deep liquidity from traders worldwide.",
            },
            {
              text: "SiamDEX applies a small **0.01% service fee per trade** via the Builder Fee system, which remains significantly lower than typical local exchanges (0.1%–0.25%).",
            },
          ],
        },
      },
      {
        id: "what-is-hyperliquid",
        iconType: "emoji",
        icon: "⚡",
        title: "What is Hyperliquid?",
        content: {
          paragraphs: [
            {
              text: "Hyperliquid is a **Decentralized Exchange (DEX)** for trading perpetual futures on its own Layer-1 blockchain. It is designed to offer speed and UX comparable to centralized exchanges while remaining transparent and non-custodial.",
            },
          ],
          stats: [
            { value: "$10B+", label: "Daily Volume" },
            { value: "#1", label: "DEX by volume" },
            { value: "200+", label: "Assets" },
          ],
          footerText:
            "Every transaction is settled on-chain in real-time. No company or centralized entity holds user funds.",
        },
      },
      {
        id: "perps-vs-hip3",
        iconType: "emoji",
        icon: "🏛️",
        title: "Perps vs HIP-3 — Two Market Types on Hyperliquid",
        content: {
          grid: [
            {
              title: "Perps (HL Official)",
              type: "official",
              items: [
                "✓ Built and maintained by Hyperliquid",
                "✓ BTC, ETH, SOL, HYPE, etc.",
                "✓ High liquidity and massive volume",
                "✓ Verified by the HL team",
              ],
            },
            {
              title: "HIP-3 (Community)",
              type: "community",
              items: [
                "✓ Permissionless market creation",
                "✓ Gold, Oil, Stocks, Indices, etc.",
                "✓ e.g., xyz exchange creates GOLD",
                "⚠ Liquidity varies by provider",
              ],
            },
          ],
          description:
            "**HIP-3** is a system that allows anyone to create their own perpetual markets on Hyperliquid, functioning like an App Store where developers can deploy their own trading pairs.",
          highlight: {
            title: "🔮 The Future Vision",
            text: "As HIP-3 grows, more specialized exchanges will enter the ecosystem. Hyperliquid is building the infrastructure to make global financial markets decentralized and accessible to everyone.",
          },
        },
      },
      {
        id: "liquidity-opportunity",
        iconType: "emoji",
        icon: "🌏",
        title: "Global Liquidity = Local Opportunity",
        content: {
          paragraphs: [
            {
              text: "Hyperliquid aggregates liquidity from global traders. When you open a position and profit, those gains **come from a global capital pool**, not just a local market.",
            },
          ],
          callout: {
            title: "💡 Real Foreign Capital Inflow",
            text: "Trade with USDC → Withdraw to MetaMask → Transfer to local exchange → Sell for local currency. This provides a direct path to earn global wealth from the comfort of your home.",
          },
          footerText:
            "Trading involves significant risk. Users may lose their entire investment. SiamDEX encourages thorough research and trading only with capital you can afford to lose.",
        },
      },
    ],
    FAQ: [
      {
        q: "Does SiamDEX hold my funds?",
        a: "No. SiamDEX never holds your funds or private keys. All assets stay on Hyperliquid, an on-chain DEX where every transaction is verifiable. You maintain full control through your MetaMask at all times.",
      },
      {
        q: "What is Builder Code and how does it affect my trades?",
        a: "Builder Code is a protocol-level feature that allows developers to build interfaces for the DEX. It includes a small service fee (0.01%) per trade, which helps sustain continuous platform development. Even with this fee, total costs are usually much lower than traditional exchanges.",
      },
      {
        q: "Is it safe? What are the risks?",
        a: "Hyperliquid is a transparent DEX with all transactions settled on the blockchain. However, trading perpetual futures carries high risk, especially when using leverage. You should fully understand these risks before trading.",
      },
      {
        q: "Why do I need to 'Sign' in MetaMask during setup?",
        a: "Signing authorizes SiamDEX to send trade orders on your behalf without requiring a signature for every single trade. It's similar to granting 'trading power of attorney' to a portfolio manager, but you retain sole control over withdrawals. You can revoke this anytime at app.hyperliquid.xyz/API.",
      },
      {
        q: "How do I withdraw my profits?",
        a: "Withdraw USDC to MetaMask → Transfer USDC to your local exchange (using Arbitrum Network) → Sell USDC for your local currency → Transfer to your bank account. The process typically takes 30-60 minutes.",
      },
    ],
    faqTitle: "Frequently Asked Questions",
    ctaTitle: "Ready to get started?",
    ctaSubtitle: "Follow our step-by-step guide or start trading now.",
    ctaTrade: "Trade Now",
    ctaGuide: "View Guide",
  },
  lo: {
    navbarTitle: "ກ່ຽວກັບ SiamDEX",
    heroTitle: "ກ່ຽວກັບ",
    heroSubtitle:
      "SiamDEX ແມ່ນ interface ພາສາລາວທີ່ສ້າງຂຶ້ນເທິງ Hyperliquid ຊ່ວຍໃຫ້ຄົນລາວເຂົ້າເຖິງຕະຫຼາດໂລກ ໂດຍບໍ່ຕ້ອງຜ່ານຕົວທັງ, ບໍ່ມີ KYC ແລະ ເງິນຢູ່ໃນມືທ່ານຕະຫຼອດເວລາ",
    sections: [
      {
        id: "what-is-siamdex",
        iconType: "image",
        title: "SiamDEX ແມ່ນຫຍັງ?",
        content: {
          paragraphs: [
            {
              text: "SiamDEX ເປັນ **Builder Code Interface** ທີ່ສ້າງຂຶ້ນເທິງ Hyperliquid. ລະບົບ Builder Code ເປີດໃຫ້ນັກພັດທະນາສ້າງ interface ເຊື່ອມຕໍ່ກັບ DEX ໂດຍກົງ ຄືກັບທີ່ broker ເຊື່ອມຕໍ່ກັບຕະຫຼາດຮຸ້ນ",
            },
            {
              text: "SiamDEX ເຮັດໜ້າທີ່ເປັນ **channel ຮັບສົ່ງຄຳສັ່ງ** ລະຫວ່າງທ່ານກັບ Hyperliquid. ທຸກຄຳສັ່ງ trade ຖືກສົ່ງກົງໄປຫາ order book ເຊິ່ງມີ liquidity ຈາກຜູ້ເທຣດທົ່ວໂລກ",
            },
            {
              text: "SiamDEX ເກັບຄ່າບໍລິການ **0.01% ຕໍ່ trade** ຜ່ານລະບົບ Builder Fee ເຊິ່ງໜ້ອຍກວ່າຄ່າທຳນຽມ exchange ທົ່ວໄປ (0.1–0.25%) ຫຼາຍ",
            },
          ],
        },
      },
      {
        id: "what-is-hyperliquid",
        iconType: "emoji",
        icon: "⚡",
        title: "Hyperliquid ແມ່ນຫຍັງ?",
        content: {
          paragraphs: [
            {
              text: "Hyperliquid ຄື **Decentralized Exchange (DEX)** ສຳລັບເທຣດ perpetual futures ເທິງ Layer-1 blockchain ຂອງຕົນເອງ ອອກແບບມາເພື່ອໃຫ້ໄດ້ຄວາມໄວ ແລະ UX ທຽບເທົ່າກັບ centralized exchange ແຕ່ໂປ່ງໃສ ບໍ່ມີຕົວທັງຖືເງິນ",
            },
          ],
          stats: [
            { value: "$10B+", label: "Volume/ມື້" },
            { value: "#1", label: "DEX by volume" },
            { value: "200+", label: "ສິນຊັບ" },
          ],
          footerText:
            "ທຸກ transaction ຖືກ settle ເທິງ blockchain ແບບ real-time ບໍ່ມີບໍລິສັດ ຫຼື ອົງກອນໃດຖືເງິນຂອງຜູ້ໃຊ້",
        },
      },
      {
        id: "perps-vs-hip3",
        iconType: "emoji",
        icon: "🏛️",
        title: "Perps vs HIP-3 — ສອງປະເພດຕະຫຼາດເທິງ Hyperliquid",
        content: {
          grid: [
            {
              title: "Perps (HL Official)",
              type: "official",
              items: [
                "✓ Hyperliquid ສ້າງ ແລະ ເບິ່ງແຍງເອງ",
                "✓ BTC, ETH, SOL, HYPE ແລະອື່ນໆ",
                "✓ Liquidity ສູງ volume ຫຼາຍ",
                "✓ ຜ່ານການ verify ຈາກ HL",
              ],
            },
            {
              title: "HIP-3 (Community)",
              type: "community",
              items: [
                "✓ ໃຜກໍໄດ້ມາສ້າງຕະຫຼາດ",
                "✓ ຄຳ, ນ້ຳມັນ, ຮຸ້ນ, ດັດຊະນີ ແລະອື່ນໆ",
                "✓ ເຊັ່ນ xyz exchange ສ້າງ GOLD",
                "⚠ Liquidity ອາດແຕກຕ່າງກັນໃນແຕ່ລະຄູ່",
              ],
            },
          ],
          description:
            "**HIP-3** ຄືລະບົບທີ່ Hyperliquid ເປີດໃຫ້ໃຜກໍໄດ້ມາສ້າງ perpetual market ຂອງຕົນເອງ ເໝືອນກັບ App Store ທີ່ developer ທຸກຄົນສາມາດສົ່ງ app ເຂົ້າໄດ້",
          highlight: {
            title: "🔮 ພາບໃນອະນາຄົດ",
            text: "ເມື່ອ HIP-3 ເຕີບໂຕຂຶ້ນ ຈະມີ exchange ໃໝ່ໆ ເຂົ້າມາສ້າງຕະຫຼາດເພີ່ມຂຶ້ນເລື້ອຍໆ. Hyperliquid ກຳລັງສ້າງ infrastructure ໃຫ້ຕະຫຼາດການເງິນລະດັບໂລກກະຈາຍສູນ ແລະ ເຂົ້າເຖິງໄດ້ໂດຍທຸກຄົນ",
          },
        },
      },
      {
        id: "liquidity-opportunity",
        iconType: "emoji",
        icon: "🌏",
        title: "ເປັນຫຍັງ Liquidity ຈາກທົ່ວໂລກ = ໂອກາດສຳລັບຄົນລາວ",
        content: {
          paragraphs: [
            {
              text: "Hyperliquid ລວມ liquidity ຈາກຜູ້ເທຣດທົ່ວໂລກ. ເມື່ອທ່ານເປີດ position ແລະ ເຮັດກຳໄລໄດ້ ກຳໄລນັ້ນ **ມາຈາກ pool ເງິນລະດັບໂລກ** ບໍ່ແມ່ນແຕ່ຕະຫຼາດພາຍໃນ",
            },
          ],
          callout: {
            title: "💡 ກຳໄລທີ່ໄດ້ຄືເງິນຕ່າງປະເທດແທ້ໆ",
            text: "ເທຣດດ້ວຍ USDC → ຖອນເຂົ້າ MetaMask → ໂອນເຂົ້າ Exchange ທີ່ຮອງຮັບ → ຂາຍເປັນເງິນກີບ → ໂອນເຂົ້າບັນຊີທະນາຄານ. ນີ້ແມ່ນອີກໜຶ່ງຊ່ອງທາງໃນການຫາເງິນຕ່າງປະເທດໂດຍບໍ່ຕ້ອງອອກຈາກເຮືອນ",
          },
          footerText:
            "ແນ່ນອນວ່າການເທຣດມີຄວາມສ່ຽງ ຜູ້ເທຣດອາດຂາດທຶນໄດ້ເຊັ່ນກັນ. SiamDEX ແນະນຳໃຫ້ສຶກສາໃຫ້ດີກ່ອນເທຣດ ແລະ ເລີ່ມຕົ້ນດ້ວຍຈຳນວນເງິນທີ່ຮັບຄວາມສ່ຽງໄດ້",
        },
      },
    ],
    FAQ: [
      {
        q: "SiamDEX ຖືເງິນຂອງຂ້ອຍໄວ້ຫຼືບໍ່?",
        a: "ບໍ່. SiamDEX ບໍ່ໄດ້ຖືເງິນ ຫຼື private key ຂອງທ່ານ. ເງິນທັງໝົດຢູ່ໃນ Hyperliquid ເຊິ່ງເປັນ on-chain DEX ທີ່ກວດສອບໄດ້ທຸກ transaction. ທ່ານຄວບຄຸມເງິນຂອງຕົນເອງຜ່ານ MetaMask ຕະຫຼອດເວລາ",
      },
      {
        q: "Builder Code ແມ່ນຫຍັງ ແລະ ມີຜົນກັບການເທຣດແນວໃດ?",
        a: "Builder Code ແມ່ນລະບົບທີ່ Hyperliquid ເປີດໃຫ້ນັກພັດທະນາສ້າງ interface ເຊື່ອມຕໍ່ກັບ DEX ໂດຍເກັບຄ່າບໍລິການເລັກນ້ອຍ (0.01%) ຕໍ່ trade. SiamDEX ໃຊ້ Builder Code ເພື່ອພັດທະນາ platform ໃຫ້ດີຂຶ້ນຢ່າງຕໍ່ເນື່ອງ ຄ່າທຳນຽມລວມຍັງຖືກກວ່າ exchange ທົ່ວໄປຫຼາຍ",
      },
      {
        q: "ປອດໄພຫຼືບໍ່? ມີຄວາມສ່ຽງຫຍັງແດ່?",
        a: "Hyperliquid ເປັນ DEX ທີ່ທຸກ transaction settle ເທິງ blockchain ໂປ່ງໃສ ແລະ ກວດສອບໄດ້. ແນວໃດກໍຕາມ ການເທຣດ perpetual futures ມີຄວາມສ່ຽງສູງ ໂດຍສະເພາະເມື່ອໃຊ້ leverage ທ່ານອາດສູນເສຍເງິນລົງທຶນທັງໝົດໄດ້ ຄວນສຶກສາໃຫ້ເຂົ້າໃຈກ່ອນເທຣດ",
      },
      {
        q: "ເປັນຫຍັງຕ້ອງ Sign ໃນ MetaMask ຕອນ Setup?",
        a: "ການ sign ໃນ MetaMask ແມ່ນການ authorize ໃຫ້ SiamDEX ສົ່ງຄຳສັ່ງ trade ແທນທ່ານໄດ້ໂດຍບໍ່ຕ້ອງ sign ທຸກຄັ້ງ ຄືກັບການມອບອຳນາດໃຫ້ຜູ້ຈັດການພອດ ແຕ່ທ່ານຍັງຄວບຄຸມການຖອນເງິນເອງຕະຫຼອດເວລາ ສາມາດຍົກເລີກໄດ້ທີ່ app.hyperliquid.xyz/API",
      },
      {
        q: "ຖອນເງິນກັບເປັນເງິນກີບໄດ້ແນວໃດ?",
        a: "ຖອນ USDC ອອກມາທີ່ MetaMask → ໂອນ USDC ເຂົ້າ Exchange ທີ່ຮອງຮັບ (ເລືອກ Network ເປັນ Arbitrum) → ຂາຍ USDC ເປັນເງິນກີບ ຫຼື ບາດ → ໂອນເຂົ້າບັນຊີທະນາຄານ. ທັງໝົດໃຊ້ເວລາປະມານ 30-60 ນາທີ",
      },
    ],
    faqTitle: "ຄຳຖາມທີ່ພົບເລື້ອຍ",
    ctaTitle: "ພ້ອມເລີ່ມຕົ້ນແລ້ວຫຼືຍັງ?",
    ctaSubtitle: "ອ່ານຄູ່ມືເທື່ອລະຂັ້ນຕອນ ຫຼື ເລີ່ມເທຣດໄດ້ເລີຍ",
    ctaTrade: "ເລີ່ມເທຣດເລີຍ",
    ctaGuide: "ອ່ານຄູ່ມື",
  },
};
