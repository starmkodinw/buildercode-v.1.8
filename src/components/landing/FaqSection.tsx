import React from "react";

const faqTranslations = {
  th: {
    title: "คำถามที่พบบ่อย",
    faqs: [
      {
        q: "SiamDEX คืออะไร?",
        a: "แพลตฟอร์มเทรดที่สร้างบน Hyperliquid ระบบ Builder Code เปิดให้นักพัฒนาสร้าง interface เชื่อมต่อกับ DEX โดยตรง เหมือน broker เชื่อมกับตลาดคริปโต หุ้น ทองคำ และน้ำมัน และอื่นๆ ไว้ในที่เดียว โปร่งใส 100% บนบล็อกเชน",
      },
      {
        q: "SiamDEX คือ Exchange ไหม?",
        a: "ไม่ใช่ครับ Exchange จริงๆ ต้องมีระบบ matching engine จับคู่คำสั่งซื้อ-ขาย, ดูแล order book, จัดการ settlement และระบบอื่นๆ อีกมากมาย — SiamDEX ไม่มีระบบหลังบ้านเหล่านั้นเลยแม้แต่อย่างเดียว หน้าที่ของเราคือส่งคำสั่งของคุณไปยัง Hyperliquid โดยตรงเท่านั้น ระบบหลังบ้านทุกอย่างล้วนเป็นของ Hyperliquid ทั้งหมด เราทำแค่ interface ให้คุณใช้งานได้ง่ายขึ้น",
      },
      {
        q: "ต้องยืนยันตัวตน (KYC) ไหม?",
        a: "ไม่ต้องครับ SiamDEX ให้ความสำคัญกับความเป็นส่วนตัว เชื่อมต่อ Wallet แล้วเริ่มเทรดได้ทันที ไม่ต้องกรอกข้อมูลส่วนตัว",
      },
      {
        q: "ค่าธรรมเนียมเป็นอย่างไร?",
        a: "ค่าธรรมเนียมต่ำมาก ต่ำกว่า Exchange แบบปกติ ไม่มีค่าธรรมเนียมแฝง ทุกธุรกรรมตรวจสอบได้ผ่าน Smart Contract",
      },
    ],
  },
  en: {
    title: "Frequently Asked Questions",
    faqs: [
      {
        q: "What is SiamDEX?",
        a: "A trading platform built on Hyperliquid's Builder Code system. It allows developers to create interfaces that connect directly to the DEX, acting like a broker connecting to crypto, stocks, gold, oil, and other markets in one place—100% transparent on the blockchain.",
      },
      {
        q: "Is SiamDEX an Exchange?",
        a: "No. A true Exchange requires a matching engine to pair buy/sell orders, manage order books, handle settlements, and many other systems. SiamDEX possesses none of those backend systems. Our sole function is to route your orders directly to Hyperliquid. All backend operations belong entirely to Hyperliquid; we simply provide an interface to make it easier for you to use.",
      },
      {
        q: "Is KYC (Identity Verification) required?",
        a: "No. SiamDEX prioritizes privacy. You can connect your Wallet and start trading immediately without providing any personal information.",
      },
      {
        q: "What are the fees like?",
        a: "Fees are extremely low—lower than traditional Exchanges. There are no hidden fees, and every transaction is verifiable via Smart Contracts.",
      },
    ],
  },
  lo: {
    title: "ຄຳຖາມທີ່ພົບເລື້ອຍ",
    faqs: [
      {
        q: "SiamDEX ແມ່ນຫຍັງ?",
        a: "ແມ່ນແພລັດຟອມເທຣດທີ່ສ້າງບົນລະບົບ Builder Code ຂອງ Hyperliquid. ເປີດໃຫ້ນັກພັດທະນາສ້າງ interface ເພື່ອເຊື່ອມຕໍ່ກັບ DEX ໂດຍກົງ, ເຮັດໜ້າທີ່ຄືກັບ broker ທີ່ເຊື່ອມຕໍ່ກັບຕະຫຼາດຄຣິບໂຕ, ຮຸ້ນ, ຄຳ, ນ້ຳມັນ ແລະ ອື່ນໆ ໄວ້ໃນບ່ອນດຽວ—ໂປ່ງໃສ 100% ບົນບລັອກເຊນ.",
      },
      {
        q: "SiamDEX ແມ່ນ Exchange ບໍ?",
        a: "ບໍ່ແມ່ນ. Exchange ແທ້ໆ ຕ້ອງມີລະບົບ matching engine ເພື່ອຈັບຄູ່ຄຳສັ່ງຊື້-ຂາຍ, ເບິ່ງແຍງ order book, ຈັດການ settlement ແລະ ລະບົບອື່ນໆ ອີກຫຼາກຫຼາຍ. SiamDEX ບໍ່ມີລະບົບຫຼັງບ້ານເຫຼົ່ານັ້ນເລີຍແມ່ນແຕ່ຢ່າງດຽວ. ໜ້າທີ່ຂອງພວກເຮົາແມ່ນສົ່ງຄຳສັ່ງຂອງທ່ານໄປຫາ Hyperliquid ໂດຍກົງເທົ່ານັ້ນ. ລະບົບຫຼັງບ້ານທຸກຢ່າງແມ່ນເປັນຂອງ Hyperliquid ທັງໝົດ; ພວກເຮົາພຽງແຕ່ເຮັດ interface ໃຫ້ທ່ານໃຊ້ງານໄດ້ງ່າຍຂຶ້ນ.",
      },
      {
        q: "ຕ້ອງຢືນຢັນຕົວຕົນ (KYC) ບໍ?",
        a: "ບໍ່ຕ້ອງ. SiamDEX ໃຫ້ຄວາມສຳຄັນກັບຄວາມເປັນສ່ວນຕົວ. ທ່ານສາມາດເຊື່ອມຕໍ່ Wallet ແລ້ວເລີ່ມເທຣດໄດ້ທັນທີ ໂດຍບໍ່ຕ້ອງກອກຂໍ້ມູນສ່ວນຕົວ.",
      },
      {
        q: "ຄ່າທຳນຽມເປັນແນວໃດ?",
        a: "ຄ່າທຳນຽມຕ່ຳຫຼາຍ, ຕ່ຳກວ່າ Exchange ແບບປົກກະຕິ. ບໍ່ມີຄ່າທຳນຽມແຝງ, ທຸກທຸລະກຳສາມາດກວດສອບໄດ້ຜ່ານ Smart Contract.",
      },
    ],
  },
};

export default function FaqSection({
  locale = "th",
}: {
  locale?: "th" | "en" | "lo";
}) {
  const t = faqTranslations[locale] || faqTranslations.th;

  // สำหรับ Google SEO
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <section className="px-8 pb-24 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header ของ Section */}
      <div className="flex flex-col items-center">
        <h2 className="text-sm font-bold text-white/70 text-center mb-8 tracking-widest uppercase italic">
          {t.title}
        </h2>
      </div>

      {/* FAQ Grid - ใช้สไตล์เดียวกับ Features grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {t.faqs.map((faq, i) => (
          <div
            key={i}
            className="group relative rounded-2xl border border-white/8
                       bg-white/[0.03] backdrop-blur-sm p-6 overflow-hidden
                       hover:border-white/15 transition-all duration-300
                       animate-fadeUp"
            style={{ animationDelay: `${0.2 + 0.1 * i}s`, opacity: 0 }}
          >
            {/* Background Glow Effect เหมือนเพื่อน */}
            <div className="absolute top-0 right-0 w-20 h-20 rounded-full blur-3xl opacity-[0.05] bg-blue-500" />

            <div className="relative z-10">
              <h3 className="text-sm font-bold text-blue-400 mb-3 flex items-start gap-2">
                <span className="opacity-50">Q:</span>
                {faq.q}
              </h3>
              <p className="text-xs text-white/45 leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>

            {/* Bottom Accent Line */}
            <div className="mt-4 w-6 h-0.5 rounded-full bg-white/10 group-hover:bg-blue-500/40 transition-colors" />
          </div>
        ))}
      </div>

      {/* ตกแต่งด้านล่างให้ดูต่อเนื่อง */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent w-full max-w-2xl mx-auto" />
    </section>
  );
}
