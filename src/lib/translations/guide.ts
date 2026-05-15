export type StepContent = {
  heading: string;
  text?: string;
  warning?: boolean;
  steps?: string[];
};

export type GuideStep = {
  id: number;
  title: string;
  emoji: string;
  summary: string;
  content: StepContent[];
};

export const guideLanguageMap = {
  th: {
    navbarTitle: "คู่มือการใช้งาน SiamDEX",
    heroTitle: "เริ่มต้นใช้งาน",
    heroSubtitle:
      "คู่มือฉบับสมบูรณ์สำหรับผู้เริ่มต้น ตั้งแต่ติดตั้ง MetaMask จนถึงถอนกำไรกลับเข้าประเทศ",
    stepLabel: "ขั้นตอนที่",
    nextButton: "ถัดไป",
    doneButton: "🎉 พร้อมแล้ว! ไปเทรดเลย",
    steps: [
      {
        id: 1,
        title: "ติดตั้ง MetaMask",
        emoji: "🦊",
        summary:
          "MetaMask คือกระเป๋าเงิน crypto บน browser ที่ใช้เชื่อมต่อกับ SiamDEX",
        content: [
          {
            heading: "MetaMask คืออะไร?",
            text: "MetaMask เป็น browser extension ที่ทำหน้าที่เป็น 'กระเป๋าเงิน' สำหรับ crypto ของคุณ ไม่มีธนาคารกลาง ไม่มี KYC เงินอยู่ในการควบคุมของคุณ 100%",
          },
          {
            heading: "วิธีติดตั้ง",
            steps: [
              "เปิด Chrome หรือ Firefox",
              "ไปที่ metamask.io แล้วกด 'Download'",
              "กด 'Add to Chrome' เพื่อติดตั้ง extension",
              "กด 'Create a new wallet' เพื่อสร้างกระเป๋าใหม่",
              "ตั้ง password ที่แข็งแรง",
              "จด Secret Recovery Phrase (12 คำ) เก็บไว้ในที่ปลอดภัย ห้ามบอกใคร!",
            ],
          },
          {
            heading: "⚠️ สำคัญมาก",
            warning: true,
            text: "Secret Recovery Phrase (Seed Phrase) คือกุญแจสำคัญของกระเป๋าคุณ ถ้าหายหรือถูกขโมย เงินทั้งหมดจะหายไปตลอดกาล ไม่มีใครช่วยกู้คืนได้ เขียนลงกระดาษแล้วเก็บไว้ในที่ปลอดภัย ห้ามถ่ายรูปหรือเก็บในโทรศัพท์",
          },
          {
            heading: "เชื่อมต่อกับ SiamDEX",
            steps: [
              "กลับมาที่ SiamDEX แล้วกปุ่ม 'เชื่อมต่อกระเป๋า' มุมขวาบน",
              "MetaMask จะ popup ขึ้นมา กด 'Connect'",
              "เสร็จแล้ว! จะเห็น address ของคุณปรากฏขึ้น",
            ],
          },
        ],
      },
      {
        id: 2,
        title: "เตรียม USDC บน Arbitrum",
        emoji: "💵",
        summary:
          "SiamDEX ใช้ USDC บน Arbitrum network เป็น collateral ในการเทรด",
        content: [
          {
            heading: "ทำไมต้องเป็น USDC บน Arbitrum?",
            text: "Hyperliquid (DEX ที่อยู่เบื้องหลัง SiamDEX) รองรับ USDC บน Arbitrum network USDC คือ stablecoin มูลค่า 1:1 กับ USD ส่วน Arbitrum คือ blockchain ที่ค่าธรรมเนียมถูกมากเมื่อเทียบกับ Ethereum",
          },
          {
            heading: "ซื้อ USDC จาก Exchange ไทย แล้วโอนเข้า MetaMask",
            steps: [
              "Login แล้วไปที่เมนู 'ซื้อขาย' เลือกคู่ USDC/THB",
              "ซื้อ USDC ในจำนวนที่ต้องการ (ขั้นต่ำ deposit ที่ SiamDEX คือ 5 USDC)",
              "ไปที่เมนู 'ถอน' แล้วเลือก USDC",
              "เลือก Network เป็น 'Arbitrum One (ARB)' — สำคัญมาก ต้องเลือก ARB เท่านั้น",
              "วาง MetaMask address ของคุณในช่อง Address",
              "ยืนยันการถอน รอประมาณ 5-15 นาที USDC จะเข้า MetaMask",
            ],
          },
          {
            heading: "ตรวจสอบว่าได้รับ USDC แล้ว",
            steps: [
              "เปิด MetaMask แล้วรอสักครู่ ปกติ USDC จะขึ้นอัตโนมัติ",
              "ถ้าไม่เห็น USDC ให้ตรวจสอบ network ก่อน — MetaMask มักจะ default อยู่ที่ Ethereum",
              "กดเปลี่ยน network เป็น 'Arbitrum One' แล้ว USDC จะปรากฏขึ้นมา",
            ],
          },
        ],
      },
      {
        id: 3,
        title: "Deposit USDC",
        emoji: "📥",
        summary:
          "โอน USDC จาก MetaMask เข้า Hyperliquid เพื่อใช้เป็นเงินทุนในการเทรด",
        content: [
          {
            heading: "ทำไมต้อง Deposit?",
            text: "การเทรดบน Hyperliquid ต้องมีเงินใน account ของ Hyperliquid ก่อน ไม่ใช่ใน MetaMask โดยตรง การ deposit คือการโอนเงินข้ามจาก Arbitrum เข้าสู่ระบบ Hyperliquid ผ่าน bridge",
          },
          {
            heading: "วิธี Deposit",
            steps: [
              "กดปุ่ม 'Deposit / Withdraw' ใน SiamDEX (มุมขวาบน)",
              "เลือก tab 'ฝากเงิน'",
              "ใส่จำนวน USDC ที่ต้องการ (ขั้นต่ำ 5 USDC)",
              "กด 'ฝาก USDC'",
              "MetaMask จะ popup ขึ้น กด 'Confirm' 2 ครั้ง (ครั้งแรก approve, ครั้งสองโอน)",
              "รอประมาณ 1-2 นาที เงินจะเข้า Hyperliquid account",
            ],
          },
          {
            heading: "ค่าธรรมเนียม",
            text: "การ deposit มีค่า gas fee บน Arbitrum ประมาณ $0.01-0.10 ซึ่งถูกมาก ต้องมี ETH นิดหน่อยใน MetaMask สำหรับ gas ถ้าไม่มี ETH ให้ถอน ETH จาก exchange มาด้วยสักเล็กน้อย",
          },
        ],
      },
      {
        id: 4,
        title: "Setup Trading",
        emoji: "⚡",
        summary:
          "ขั้นตอนนี้ทำแค่ครั้งเดียว เพื่อ authorize ให้ SiamDEX เทรดได้โดยไม่ต้อง sign ทุกครั้ง",
        content: [
          {
            heading: "Setup Trading คืออะไร?",
            text: "เมื่อคุณเทรดบน DEX ปกติ คุณต้อง sign ทุก transaction ใน MetaMask ซึ่งช้ามาก Hyperliquid แก้ปัญหานี้ด้วยการให้คุณสร้าง 'Agent Wallet' ซึ่งเป็นกระเป๋าชั่วคราวที่ได้รับ authorization ให้เทรดแทนคุณ คุณยังควบคุมเงินทั้งหมดอยู่ แค่ไม่ต้อง sign ทุกครั้ง",
          },
          {
            heading: "ต้อง Sign 2 ครั้งคืออะไร?",
            steps: [
              "Sign ครั้งที่ 1 — ApproveBuilderFee: อนุญาตให้ SiamDEX เก็บค่าบริการเล็กน้อย (0.01%) จากทุก trade",
              "Sign ครั้งที่ 2 — ApproveAgent: สร้างและอนุญาต Agent Wallet ให้เทรดแทนคุณได้",
            ],
          },
          {
            heading: "วิธี Setup",
            steps: [
              "กดปุ่ม 'Setup Trading' ที่ปรากฏในหน้าเทรด",
              "MetaMask จะ popup ครั้งแรก อ่านแล้วกด 'Sign'",
              "MetaMask จะ popup ครั้งที่สอง กด 'Sign' อีกครั้ง",
              "เสร็จแล้ว! ปุ่ม Setup จะหายไป และจะเห็น OrderForm พร้อมใช้งาน",
            ],
          },
          {
            heading: "ปลอดภัยมั้ย?",
            text: "Agent Wallet มีสิทธิ์แค่ 'เทรด' เท่านั้น ไม่สามารถถอนเงินออกได้ การถอนเงินยังต้องใช้ MetaMask ของคุณเสมอ นอกจากนี้คุณสามารถยกเลิก Agent ได้ตลอดเวลาที่ app.hyperliquid.xyz/API",
          },
        ],
      },
      {
        id: 5,
        title: "เปิด/ปิด Position",
        emoji: "📈",
        summary:
          "วิธีเทรด Long/Short บน SiamDEX พร้อมคำอธิบาย leverage และ margin",
        content: [
          {
            heading: "Long vs Short คืออะไร?",
            text: "Long = คุณคิดว่าราคาจะขึ้น → ซื้อก่อน ขายทีหลัง / Short = คุณคิดว่าราคาจะลง → ยืมมาขายก่อน ซื้อคืนทีหลังในราคาต่ำกว่า",
          },
          {
            heading: "Leverage คืออะไร?",
            text: "Leverage คือการยืมเงินมาเพิ่มขนาด position เช่น มีเงิน $100 ใช้ leverage 10x = เปิด position ขนาด $1,000 กำไรและขาดทุนถูกขยายตาม leverage ด้วย leverage สูงขึ้น = เสี่ยงมากขึ้น",
          },
          {
            heading: "วิธีเปิด Position",
            steps: [
              "เลือก asset ที่ต้องการจาก tab bar ด้านบน",
              "เลือก Long (สีเขียว) หรือ Short (สีแดง)",
              "เลือก Market (ราคาตลาดทันที) หรือ Limit (ตั้งราคาเอง)",
              "ใส่จำนวน USDC ที่ต้องการใช้ใน 'Amount'",
              "ปรับ Leverage ตามต้องการ (แนะนำ 2-5x สำหรับมือใหม่)",
              "กด 'Place Order' รอ transaction ดำเนินการ",
            ],
          },
          {
            heading: "วิธีปิด Position",
            steps: [
              "เลื่อนลงมาที่ section 'Positions' ด้านล่าง",
              "จะเห็น position ที่เปิดอยู่พร้อม PnL ปัจจุบัน",
              "กดปุ่ม 'ปิด' ข้างขวาของ position ที่ต้องการ",
              "ระบบจะปิด position ด้วย market order ทันที",
            ],
          },
          {
            heading: "⚠️ Liquidation คืออะไร?",
            warning: true,
            text: "ถ้าราคาเคลื่อนไหวสวนทางจนขาดทุนถึงระดับ Liquidation Price ระบบจะปิด position อัตโนมัติและคุณจะเสีย margin ทั้งหมด ยิ่ง leverage สูงยิ่ง Liquidation Price ใกล้ราคาเข้า ระวังให้ดี!",
          },
        ],
      },
      {
        id: 6,
        title: "Withdraw เงินออก",
        emoji: "📤",
        summary:
          "ถอน USDC จาก Hyperliquid กลับเข้า MetaMask แล้วโอนไปยัง exchange",
        content: [
          {
            heading: "วิธี Withdraw",
            steps: [
              "กดปุ่ม 'Deposit / Withdraw' มุมขวาบน",
              "เลือก tab 'ถอนเงิน'",
              "ใส่จำนวน USDC ที่ต้องการถอน หรือกด MAX",
              "กด 'ถอน USDC'",
              "MetaMask จะ popup กด 'Sign'",
              "รอประมาณ 3-5 นาที USDC จะเข้า MetaMask",
            ],
          },
          {
            heading: "ค่าธรรมเนียม",
            text: "Hyperliquid เก็บค่าธรรมเนียม Withdraw 1 USDC ต่อครั้ง ดังนั้นถ้าจะถอนควรถอนทีเดียวมากกว่าถอนทีละน้อยหลายครั้ง",
          },
          {
            heading: "โอนจาก MetaMask กลับ Exchange",
            steps: [
              "เปิด Exchange ไทย แล้วไปที่หน้า Deposit",
              "เลือก USDC และ Network เป็น 'Arbitrum'",
              "Copy deposit address ของ exchange",
              "เปิด MetaMask → Send → วาง address → ใส่จำนวน → Confirm",
              "รอประมาณ 5-10 นาทีเงินจะเข้า exchange",
            ],
          },
        ],
      },
    ],
    furtherReading: {
      overline: "ก่อนเริ่มเทรด",
      title: "เพิ่มความรู้ให้ตัวเองก่อน",
      subtitle:
        "นักเทรดที่ดีต้องรู้ก่อนลงมือ อ่านบทความและข่าวล่าสุดเพื่อตัดสินใจอย่างมีข้อมูล",
      blog: {
        badge: "บทความ",
        title: "บทความให้ความรู้",
        desc: "เรียนรู้การเทรด crypto หุ้น และสินทรัพย์ต่างๆ พื้นฐานจนถึงขั้นสูง",
        tags: ["Leverage คืออะไร", "Long vs Short", "DeFi vs CEX"],
        cta: "อ่านบทความทั้งหมด",
      },
      news: {
        badge: "ล่าสุด",
        title: "ข่าวตลาดล่าสุด",
        desc: "ติดตามข่าว crypto หุ้น และ macro เพื่อจับจังหวะตลาดได้แม่นยำขึ้น",
        tags: ["Bitcoin ราคาวันนี้", "Fed Rate", "ข่าว AI Stocks"],
        cta: "ดูข่าวทั้งหมด",
      },
    },
    bottomNudge:
      "เทรดเดอร์ที่ประสบความสำเร็จมักใช้เวลา 80% ศึกษาตลาด และ 20% เทรดจริง อย่าเร่งรีบ",
  },
  en: {
    navbarTitle: "SiamDEX User Guide",
    heroTitle: "Getting Started with",
    heroSubtitle:
      "Complete beginner's guide from MetaMask setup to withdrawing your profits.",
    stepLabel: "Step",
    nextButton: "Next",
    doneButton: "🎉 Ready! Let's Trade",
    steps: [
      {
        id: 1,
        title: "Install MetaMask",
        emoji: "🦊",
        summary:
          "MetaMask is a browser-based crypto wallet used to connect with SiamDEX.",
        content: [
          {
            heading: "What is MetaMask?",
            text: "MetaMask is a browser extension that serves as your personal crypto wallet. No central bank, no KYC—you have 100% control over your funds.",
          },
          {
            heading: "How to Install",
            steps: [
              "Open Chrome or Firefox.",
              "Visit metamask.io and click 'Download'.",
              "Click 'Add to Chrome' to install the extension.",
              "Click 'Create a new wallet' to set up a new account.",
              "Create a strong password.",
              "Securely write down your Secret Recovery Phrase (12 words). Never share it with anyone!",
            ],
          },
          {
            heading: "⚠️ Crucial Information",
            warning: true,
            text: "Your Secret Recovery Phrase (Seed Phrase) is the master key to your wallet. If lost or stolen, your funds are gone forever with no way to recover them. Write it on paper and store it safely. Do not take photos or save it on your phone.",
          },
          {
            heading: "Connecting to SiamDEX",
            steps: [
              "Return to SiamDEX and click the 'Connect Wallet' button in the top right corner.",
              "A MetaMask popup will appear; click 'Connect'.",
              "Done! Your wallet address will now be displayed.",
            ],
          },
        ],
      },
      {
        id: 2,
        title: "Prepare USDC on Arbitrum",
        emoji: "💵",
        summary:
          "SiamDEX uses USDC on the Arbitrum network as trading collateral.",
        content: [
          {
            heading: "Why USDC on Arbitrum?",
            text: "Hyperliquid (the DEX powering SiamDEX) supports USDC on the Arbitrum network. USDC is a stablecoin pegged 1:1 to the USD, while Arbitrum is a blockchain with significantly lower fees compared to Ethereum.",
          },
          {
            heading: "Buy USDC from Exchange and Transfer to MetaMask",
            steps: [
              "Log in to your local exchange and go to the 'Trade' menu for the USDC pair.",
              "Purchase the amount of USDC you need (Minimum deposit for SiamDEX is 5 USDC).",
              "Go to the 'Withdraw' menu and select USDC.",
              "Select 'Arbitrum One (ARB)' as the network—this is critical. You MUST choose ARB.",
              "Paste your MetaMask address into the Address field.",
              "Confirm the withdrawal. Wait 5-15 minutes for the USDC to appear in your MetaMask.",
            ],
          },
          {
            heading: "Check your Balance",
            steps: [
              "Open MetaMask and wait a moment; USDC usually appears automatically.",
              "If you don't see it, check your network—MetaMask often defaults to Ethereum.",
              "Switch the network to 'Arbitrum One' to see your USDC balance.",
            ],
          },
        ],
      },
      {
        id: 3,
        title: "Deposit USDC",
        emoji: "📥",
        summary:
          "Transfer USDC from MetaMask to Hyperliquid to fund your trading account.",
        content: [
          {
            heading: "Why do I need to Deposit?",
            text: "Trading on Hyperliquid requires funds to be in your Hyperliquid account, not directly in MetaMask. Depositing moves your funds from Arbitrum into the Hyperliquid system via a bridge.",
          },
          {
            heading: "How to Deposit",
            steps: [
              "Click the 'Deposit / Withdraw' button on SiamDEX (top right).",
              "Select the 'Deposit' tab.",
              "Enter the amount of USDC (Minimum 5 USDC).",
              "Click 'Deposit USDC'.",
              "MetaMask will popup twice: first to 'Approve' and second to 'Confirm' the transfer.",
              "Wait 1-2 minutes for the funds to reflect in your Hyperliquid account.",
            ],
          },
          {
            heading: "Gas Fees",
            text: "Depositing incurs a gas fee on Arbitrum (approx. $0.01 - $0.10). You must have a small amount of ETH in your MetaMask to cover this. If you don't have ETH, withdraw a small amount from an exchange to your MetaMask.",
          },
        ],
      },
      {
        id: 4,
        title: "Setup Trading",
        emoji: "⚡",
        summary:
          "A one-time setup to authorize SiamDEX to trade without requiring a signature for every action.",
        content: [
          {
            heading: "What is Setup Trading?",
            text: "Standard DEX trading usually requires signing every transaction in MetaMask, which is slow. Hyperliquid solves this by creating an 'Agent Wallet'—a temporary wallet authorized to trade on your behalf while you retain full control over your funds.",
          },
          {
            heading: "Why sign twice?",
            steps: [
              "Signature 1 — ApproveBuilderFee: Authorizes SiamDEX to collect a small service fee (0.01%) per trade.",
              "Signature 2 — ApproveAgent: Creates and authorizes the Agent Wallet to execute trades for you.",
            ],
          },
          {
            heading: "How to Setup",
            steps: [
              "Click the 'Setup Trading' button on the trading page.",
              "The first MetaMask popup will appear; read and click 'Sign'.",
              "The second MetaMask popup will appear; click 'Sign' again.",
              "Done! The setup button will disappear, and the Order Form will be ready.",
            ],
          },
          {
            heading: "Is it safe?",
            text: "The Agent Wallet only has permission to 'Trade'. It cannot withdraw funds. Withdrawals always require your primary MetaMask signature. You can revoke the Agent at any time at app.hyperliquid.xyz/API.",
          },
        ],
      },
      {
        id: 5,
        title: "Open/Close Positions",
        emoji: "📈",
        summary:
          "How to trade Long/Short on SiamDEX, including leverage and margin explained.",
        content: [
          {
            heading: "Long vs Short",
            text: "Long = You believe the price will go up (Buy now, sell later). / Short = You believe the price will go down (Borrow to sell now, buy back later at a lower price).",
          },
          {
            heading: "What is Leverage?",
            text: "Leverage allows you to trade with more money than you have. For example, $100 with 10x leverage opens a $1,000 position. Both profits and losses are amplified. Higher leverage = Higher risk.",
          },
          {
            heading: "How to Open a Position",
            steps: [
              "Select your desired asset from the top tab bar.",
              "Choose Long (Green) or Short (Red).",
              "Select Market (Instant price) or Limit (Set your own price).",
              "Enter the USDC amount in the 'Amount' field.",
              "Adjust Leverage (2-5x is recommended for beginners).",
              "Click 'Place Order' and wait for the transaction to process.",
            ],
          },
          {
            heading: "How to Close a Position",
            steps: [
              "Scroll down to the 'Positions' section.",
              "Locate your open position and current PnL.",
              "Click the 'Close' button on the right of the position.",
              "The system will instantly close the position via a market order.",
            ],
          },
          {
            heading: "⚠️ What is Liquidation?",
            warning: true,
            text: "If the price moves against you and your losses reach the Liquidation Price, the system will automatically close your position, and you will lose your entire margin. Higher leverage brings the Liquidation Price closer to your entry—be careful!",
          },
        ],
      },
      {
        id: 6,
        title: "Withdraw Funds",
        emoji: "📤",
        summary:
          "Withdraw USDC from Hyperliquid back to MetaMask and transfer to an exchange.",
        content: [
          {
            heading: "How to Withdraw",
            steps: [
              "Click 'Deposit / Withdraw' in the top right corner.",
              "Select the 'Withdraw' tab.",
              "Enter the amount of USDC or click MAX.",
              "Click 'Withdraw USDC'.",
              "Sign the MetaMask popup.",
              "Wait 3-5 minutes for the USDC to arrive in your MetaMask.",
            ],
          },
          {
            heading: "Withdrawal Fees",
            text: "Hyperliquid charges a flat 1 USDC fee per withdrawal. It is more cost-effective to withdraw larger amounts less frequently.",
          },
          {
            heading: "Transfer from MetaMask to Exchange",
            steps: [
              "Open your local exchange and go to the 'Deposit' page.",
              "Select USDC and the 'Arbitrum' network.",
              "Copy the deposit address from the exchange.",
              "Open MetaMask → Send → Paste address → Enter amount → Confirm.",
              "Wait 5-10 minutes for the funds to arrive at the exchange.",
            ],
          },
        ],
      },
    ],
    furtherReading: {
      overline: "Before You Trade",
      title: "Level Up Your Knowledge First",
      subtitle:
        "Smart traders do their research first. Read our articles and latest news before placing your first trade.",
      blog: {
        badge: "Articles",
        title: "Educational Blog",
        desc: "Learn trading fundamentals to advanced strategies for crypto, stocks, and more.",
        tags: ["What is Leverage", "Long vs Short", "DeFi vs CEX"],
        cta: "Read All Articles",
      },
      news: {
        badge: "Live",
        title: "Latest Market News",
        desc: "Stay updated on crypto, stocks, and macro news to time the market better.",
        tags: ["Bitcoin Today", "Fed Rate", "AI Stocks News"],
        cta: "View All News",
      },
    },
    bottomNudge:
      "Successful traders spend 80% of their time studying the market and 20% actually trading. Don't rush.",
  },
  lo: {
    navbarTitle: "ຄູ່ມືການນຳໃຊ້ SiamDEX",
    heroTitle: "ເລີ່ມຕົ້ນນຳໃຊ້",
    heroSubtitle:
      "ຄູ່ມືສະບັບສົມບູນສຳລັບຜູ້ເລີ່ມຕົ້ນ ຕັ້ງແຕ່ຕິດຕັ້ງ MetaMask ຈົນຮອດການຖອນກຳໄລ",
    stepLabel: "ຂັ້ນຕອນທີ",
    nextButton: "ຕໍ່ໄປ",
    doneButton: "🎉 ພ້ອມແລ້ວ! ໄປເທຣດເລີຍ",
    steps: [
      {
        id: 1,
        title: "ຕິດຕັ້ງ MetaMask",
        emoji: "🦊",
        summary:
          "MetaMask ແມ່ນກະເປົາເງິນ crypto ເທິງ browser ທີ່ໃຊ້ເຊື່ອມຕໍ່ກັບ SiamDEX.",
        content: [
          {
            heading: "MetaMask ແມ່ນຫຍັງ?",
            text: "MetaMask ເປັນ browser extension ທີ່ເຮັດໜ້າທີ່ເປັນ 'ກະເປົາເງິນ' ສຳລັບ crypto ຂອງທ່ານ. ບໍ່ມີທະນາຄານກາງ, ບໍ່ມີ KYC, ເງິນຢູ່ໃນການຄວບຄຸມຂອງທ່ານ 100%.",
          },
          {
            heading: "ວິທີຕິດຕັ້ງ",
            steps: [
              "ເປີດ Chrome ຫຼື Firefox.",
              "ໄປທີ່ metamask.io ແລ້ວກົດ 'Download'.",
              "ກົດ 'Add to Chrome' ເພື່ອຕິດຕັ້ງ extension.",
              "ກົດ 'Create a new wallet' ເພື່ອສ້າງກະເປົາໃໝ່.",
              "ຕັ້ງ password ທີ່ແຂງແຮງ.",
              "ຈົດ Secret Recovery Phrase (12 ຄຳ) ເກັບໄວ້ໃນບ່ອນທີ່ປອດໄພ. ຫ້າມບອກໃຜເດັດຂາດ!",
            ],
          },
          {
            heading: "⚠️ ສຳຄັນຫຼາຍ",
            warning: true,
            text: "Secret Recovery Phrase (Seed Phrase) ແມ່ນກຸນແຈສຳຄັນຂອງກະເປົາທ່ານ. ຖ້າເສຍ ຫຼື ຖືກລັກ, ເງິນທັງໝົດຈະຫາຍໄປຕະຫຼອດການ. ບໍ່ມີໃຜຊ່ວຍກູ້ຄືນໄດ້. ຂຽນໃສ່ເຈ້ຍແລ້ວເກັບໄວ້ໃຫ້ດີ, ຫ້າມຖ່າຍຮູບ ຫຼື ເກັບໄວ້ໃນໂທລະສັບ.",
          },
          {
            heading: "ເຊື່ອມຕໍ່ກັບ SiamDEX",
            steps: [
              "ກັບມາທີ່ SiamDEX ແລ້ວກົດປຸ່ມ 'ເຊື່ອມຕໍ່ກະເປົາ' ມຸມຂວາເທິງ.",
              "MetaMask ຈະ popup ຂຶ້ນມາ, ກົດ 'Connect'.",
              "ສຳເລັດ! ທ່ານຈະເຫັນ address ຂອງທ່ານປາກົດຂຶ້ນ.",
            ],
          },
        ],
      },
      {
        id: 2,
        title: "ຕຽມ USDC ບົນ Arbitrum",
        emoji: "💵",
        summary:
          "SiamDEX ໃຊ້ USDC ບົນ Arbitrum network ເປັນ collateral ໃນການເທຣດ.",
        content: [
          {
            heading: "ເປັນຫຍັງຕ້ອງເປັນ USDC ບົນ Arbitrum?",
            text: "Hyperliquid (DEX ທີ່ຢູ່ເບື້ອງຫຼັງ SiamDEX) ຮອງຮັບ USDC ບົນ Arbitrum network. USDC ແມ່ນ stablecoin ມູນຄ່າ 1:1 ກັບ USD, ສ່ວນ Arbitrum ແມ່ນ blockchain ທີ່ຄ່າທຳນຽມຖືກຫຼາຍເມື່ອທຽບກັບ Ethereum.",
          },
          {
            heading: "ຊື້ USDC ຈາກ Exchange ແລ້ວໂອນເຂົ້າ MetaMask",
            steps: [
              "Login ເຂົ້າ Exchange ຂອງທ່ານ ແລ້ວໄປທີ່ເມນູ 'ຊື້ຂາຍ' ເລືອກຄູ່ USDC.",
              "ຊື້ USDC ໃນຈຳນວນທີ່ຕ້ອງການ (ຂັ້ນຕ່ຳ deposit ທີ່ SiamDEX ແມ່ນ 5 USDC).",
              "ໄປທີ່ເມນູ 'ຖອນ' ແລ້ວເລືອກ USDC.",
              "ເລືອກ Network ເປັນ 'Arbitrum One (ARB)' — ສຳຄັນຫຼາຍ ຕ້ອງເລືອກ ARB ເທົ່ານັ້ນ.",
              "ວາງ address ຈາກ MetaMask ຂອງທ່ານໃນຊ່ອງ Address.",
              "ຢືນຢັນການຖອນ, ລໍຖ້າປະມານ 5-15 ນາທີ USDC ຈະເຂົ້າ MetaMask.",
            ],
          },
          {
            heading: "ກວດສອບວ່າໄດ້ຮັບ USDC ແລ້ວ",
            steps: [
              "ເປີດ MetaMask ແລ້ວລໍຖ້າຈັກບຶດ, ປົກກະຕິ USDC ຈະຂຶ້ນອັດຕະໂນມັດ.",
              "ຖ້າບໍ່ເຫັນ USDC ໃຫ້ກວດສອບ network ກ່ອນ — MetaMask ມັກຈະ default ຢູ່ທີ່ Ethereum.",
              "ກົດປ່ຽນ network ເປັນ 'Arbitrum One' ແລ້ວ USDC ຈະປາກົດຂຶ້ນມາ.",
            ],
          },
        ],
      },
      {
        id: 3,
        title: "Deposit USDC",
        emoji: "📥",
        summary:
          "ໂອນ USDC ຈາກ MetaMask ເຂົ້າ Hyperliquid ເພື່ອໃຊ້ເປັນທຶນໃນການເທຣດ.",
        content: [
          {
            heading: "ເປັນຫຍັງຕ້ອງ Deposit?",
            text: "ການເທຣດບົນ Hyperliquid ຕ້ອງມີເງິນໃນ account ຂອງ Hyperliquid ກ່ອນ, ບໍ່ແມ່ນໃນ MetaMask ໂດຍກົງ. ການ deposit ຄືການໂອນເງິນຂ້າມຈາກ Arbitrum ເຂົ້າສູ່ລະບົບ Hyperliquid ຜ່ານ bridge.",
          },
          {
            heading: "ວິທີ Deposit",
            steps: [
              "ກົດປຸ່ມ 'Deposit / Withdraw' ໃນ SiamDEX (ມຸມຂວາເທິງ).",
              "ເລືອກ tab 'ຝາກເງິນ'.",
              "ໃສ່ຈຳນວນ USDC ທີ່ຕ້ອງການ (ຂັ້ນຕ່ຳ 5 USDC).",
              "ກົດ 'ຝາກ USDC'.",
              "MetaMask ຈະ popup ຂຶ້ນມາ, ກົດ 'Confirm' 2 ຄັ້ງ (ຄັ້ງທຳອິດ approve, ຄັ້ງທີສອງໂອນ).",
              "ລໍຖ້າປະມານ 1-2 ນາທີ ເງິນຈະເຂົ້າ Hyperliquid account.",
            ],
          },
          {
            heading: "ຄ່າທຳນຽມ (Gas Fee)",
            text: "ການ deposit ມີຄ່າ gas ບົນ Arbitrum ປະມານ $0.01-0.10 ເຊິ່ງຖືກຫຼາຍ. ທ່ານຕ້ອງມີ ETH ໜ້ອຍໜຶ່ງໃນ MetaMask ສຳລັບຄ່າ gas. ຖ້າບໍ່ມີ ETH ໃຫ້ຖອນ ETH ຈາກ exchange ມາໄວ້ຈຳນວນໜຶ່ງ.",
          },
        ],
      },
      {
        id: 4,
        title: "Setup Trading",
        emoji: "⚡",
        summary:
          "ຂັ້ນຕອນນີ້ເຮັດແຕ່ຄັ້ງດຽວ ເພື່ອອະນຸຍາດໃຫ້ SiamDEX ເທຣດໄດ້ໂດຍບໍ່ຕ້ອງ sign ທຸກຄັ້ງ.",
        content: [
          {
            heading: "Setup Trading ແມ່ນຫຍັງ?",
            text: "ເມື່ອທ່ານເທຣດບົນ DEX ປົກກະຕິ, ທ່ານຕ້ອງ sign ທຸກ transaction ໃນ MetaMask ເຊິ່ງຊ້າຫຼາຍ. Hyperliquid ແກ້ບັນຫານີ້ດ້ວຍການໃຫ້ທ່ານສ້າງ 'Agent Wallet' ເຊິ່ງເປັນກະເປົາຊົ່ວຄາວທີ່ໄດ້ຮັບອະນຸຍາດໃຫ້ເທຣດແທນທ່ານ. ທ່ານຍັງຄວບຄຸມເງິນທັງໝົດຄືເກົ່າ, ແຄ່ວ່າບໍ່ຕ້ອງ sign ທຸກຄັ້ງ.",
          },
          {
            heading: "ຕ້ອງ Sign 2 ຄັ້ງແມ່ນຫຍັງ?",
            steps: [
              "Sign ຄັ້ງທີ 1 — ApproveBuilderFee: ອະນຸຍາດໃຫ້ SiamDEX ເກັບຄ່າບໍລິການເລັກນ້ອຍ (0.01%) ຈາກທຸກ trade.",
              "Sign ຄັ້ງທີ 2 — ApproveAgent: ສ້າງ ແລະ ອະນຸຍາດ Agent Wallet ໃຫ້ເທຣດແທນທ່ານໄດ້.",
            ],
          },
          {
            heading: "ວິທີ Setup",
            steps: [
              "ກົດປຸ່ມ 'Setup Trading' ທີ່ປາກົດໃນໜ້າເທຣດ.",
              "MetaMask ຈະ popup ຄັ້ງທຳອິດ, ອ່ານແລ້ວກົດ 'Sign'.",
              "MetaMask ຈະ popup ຄັ້ງທີສອງ, ກົດ 'Sign' ອີກຄັ້ງ.",
              "ສຳເລັດ! ປຸ່ມ Setup ຈະຫາຍໄປ ແລະ ທ່ານສາມາດສົ່ງ Order ໄດ້ທັນທີ.",
            ],
          },
          {
            heading: "ປອດໄພຫຼືບໍ່?",
            text: "Agent Wallet ມີສິດແຄ່ 'ເທຣດ' ເທົ່ານັ້ນ, ບໍ່ສາມາດຖອນເງິນອອກໄດ້. ການຖອນເງິນຍັງຕ້ອງໃຊ້ MetaMask ຂອງທ່ານສະເໝີ. ນອກຈາກນີ້ທ່ານສາມາດຍົກເລີກ Agent ໄດ້ຕະຫຼອດເວລາທີ່ app.hyperliquid.xyz/API.",
          },
        ],
      },
      {
        id: 5,
        title: "ເປີດ/ປິດ Position",
        emoji: "📈",
        summary:
          "ວິທີເທຣດ Long/Short ບົນ SiamDEX ພ້ອມຄຳອະທິບາຍ leverage ແລະ margin.",
        content: [
          {
            heading: "Long vs Short ແມ່ນຫຍັງ?",
            text: "Long = ທ່ານຄິດວ່າລາຄາຈະຂຶ້ນ → ຊື້ກ່ອນ ຂາຍທີຫຼັງ / Short = ທ່ານຄິດວ່າລາຄາຈະລົງ → ຢືມມາຂາຍກ່ອນ ຊື້ຄືນທີຫຼັງໃນລາຄາທີ່ຕ່ຳກວ່າ.",
          },
          {
            heading: "Leverage ແມ່ນຫຍັງ?",
            text: "Leverage ແມ່ນການຢືມເງິນມາເພີ່ມຂະໜາດ position. ເຊັ່ນ: ມີເງິນ $100 ໃຊ້ leverage 10x = ເປີດ position ຂະໜາດ $1,000. ກຳໄລ ແລະ ຂາດທຶນຈະຖືກຂະຫຍາຍຕາມ leverage. ຍິ່ງ leverage ສູງ = ຍິ່ງສ່ຽງ!",
          },
          {
            heading: "ວິທີເປີດ Position",
            steps: [
              "ເລືອກ asset ທີ່ຕ້ອງການຈາກ tab bar ດ້ານເທິງ.",
              "ເລືອກ Long (ສີຂຽວ) ຫຼື Short (ສີແດງ).",
              "ເລືອກ Market (ລາຄາຕະຫຼາດທັນທີ) ຫຼື Limit (ຕັ້ງລາຄາເອງ).",
              "ໃສ່ຈຳນວນ USDC ທີ່ຕ້ອງການໃຊ້ໃນ 'Amount'.",
              "ປັບ Leverage ຕາມຕ້ອງການ (ແນະນຳ 2-5x ສຳລັບມືໃໝ່).",
              "ກົດ 'Place Order' ລໍຖ້າ transaction ດຳເນີນການ.",
            ],
          },
          {
            heading: "ວິທີປິດ Position",
            steps: [
              "ເລື່ອນລົງມາທີ່ section 'Positions' ດ້ານລຸ່ມ.",
              "ຈະເຫັນ position ທີ່ເປີດຢູ່ ພ້ອມກຳໄລ/ຂາດທຶນ (PnL) ປັດຈຸບັນ.",
              "ກົດປຸ່ມ 'ປິດ' ຂ້າງຂວາຂອງ position ທີ່ຕ້ອງການ.",
              "ລະບົບຈະປິດ position ດ້ວຍ market order ທັນທີ.",
            ],
          },
          {
            heading: "⚠️ Liquidation ແມ່ນຫຍັງ?",
            warning: true,
            text: "ຖ້າລາຄາເຄື່ອນໄຫວສວນທາງຈົນຂາດທຶນເຖິງລະດັບ Liquidation Price, ລະບົບຈະປິດ position ອັດຕະໂນມັດ ແລະ ທ່ານຈະເສຍເງິນ margin ທັງໝົດ. ຍິ່ງ leverage ສູງ ຍິ່ງ Liquidation Price ໃກ້ລາຄາເຂົ້າ. ລະວັງໃຫ້ດີ!",
          },
        ],
      },
      {
        id: 6,
        title: "Withdraw ເງິນອອກ",
        emoji: "📤",
        summary:
          "ຖອນ USDC ຈາກ Hyperliquid ກັບເຂົ້າ MetaMask ແລ້ວໂອນໄປຍັງ exchange.",
        content: [
          {
            heading: "ວິທີ Withdraw",
            steps: [
              "ກົດປຸ່ມ 'Deposit / Withdraw' ມຸມຂວາເທິງ.",
              "ເລືອກ tab 'ຖອນເງິນ'.",
              "ໃສ່ຈຳນວນ USDC ທີ່ຕ້ອງການຖອນ ຫຼື ກົດ MAX.",
              "ກົດ 'ຖອນ USDC'.",
              "MetaMask ຈະ popup ຂຶ້ນມາ, ກົດ 'Sign'.",
              "ລໍຖ້າປະມານ 3-5 ນາທີ USDC ຈະເຂົ້າ MetaMask.",
            ],
          },
          {
            heading: "ຄ່າທຳນຽມ",
            text: "Hyperliquid ເກັບຄ່າທຳນຽມ Withdraw 1 USDC ຕໍ່ຄັ້ງ. ດັ່ງນັ້ນ ຖ້າຈະຖອນ ຄວນຖອນເທື່ອລະຫຼາຍໆ ຈະຄຸ້ມກວ່າຖອນເທື່ອລະໜ້ອຍ.",
          },
          {
            heading: "ໂອນຈາກ MetaMask ກັບ Exchange",
            steps: [
              "ເປີດ Exchange ຂອງທ່ານ ແລ້ວໄປທີ່ໜ້າ Deposit.",
              "ເລືອກ USDC ແລະ Network ເປັນ 'Arbitrum'.",
              "Copy deposit address ຂອງ exchange.",
              "ເປີດ MetaMask → Send → ວາງ address → ໃສ່ຈຳນວນ → Confirm.",
              "ລໍຖ້າປະມານ 5-10 ນາທີ ເງິນຈະເຂົ້າ exchange ແລ້ວທ່ານສາມາດຂາຍເປັນເງິນກີບເຂົ້າບັດໄດ້.",
            ],
          },
        ],
      },
    ],
    furtherReading: {
      overline: "ກ່ອນເລີ່ມເທຣດ",
      title: "ເພີ່ມຄວາມຮູ້ໃຫ້ຕົວເອງກ່ອນ",
      subtitle:
        "ນັກເທຣດທີ່ດີຕ້ອງຮູ້ກ່ອນລົງມື. ອ່ານບົດຄວາມ ແລະ ຂ່າວລ່າສຸດ ເພື່ອຕັດສິນໃຈຢ່າງມີຂໍ້ມູນ",
      blog: {
        badge: "ບົດຄວາມ",
        title: "ບົດຄວາມໃຫ້ຄວາມຮູ້",
        desc: "ຮຽນຮູ້ການເທຣດ crypto ຫຸ້ນ ແລະ ຊັບສິນຕ່າງໆ ຈາກພື້ນຖານຮອດຂັ້ນສູງ",
        tags: ["Leverage ແມ່ນຫຍັງ", "Long vs Short", "DeFi vs CEX"],
        cta: "ອ່ານບົດຄວາມທັງໝົດ",
      },
      news: {
        badge: "ລ່າສຸດ",
        title: "ຂ່າວຕະຫຼາດລ່າສຸດ",
        desc: "ຕິດຕາມຂ່າວ crypto ຫຸ້ນ ແລະ macro ເພື່ອຈັບຈັງຫວະຕະຫຼາດໄດ້ຖືກຕ້ອງ",
        tags: ["Bitcoin ລາຄາມື້ນີ້", "Fed Rate", "ຂ່າວ AI Stocks"],
        cta: "ເບິ່ງຂ່າວທັງໝົດ",
      },
    },
    bottomNudge:
      "ນັກເທຣດທີ່ສຳເລັດມັກໃຊ້ເວລາ 80% ສຶກສາຕະຫຼາດ ແລະ 20% ເທຣດຈິງ. ຢ່າຮີບ",
  },
};
