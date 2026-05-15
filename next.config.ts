import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Blog — slug ภาษาไทย → English
      { source: "/blog/วิธีถอนเงิน-crypto-เป็นบาท",                           destination: "/blog/withdraw-crypto-to-thb",               permanent: true },
      { source: "/blog/วิธีเทรด-crypto-ไทย-มือใหม่",                          destination: "/blog/how-to-trade-crypto-thailand",         permanent: true },
      { source: "/blog/เทรดหุ้น-nvidia-ผ่าน-crypto",                          destination: "/blog/trade-nvidia-via-crypto",              permanent: true },
      { source: "/blog/dex-vs-cex-ต่างกันอย่างไร",                            destination: "/blog/dex-vs-cex",                           permanent: true },
      { source: "/blog/hyperliquid-คืออะไร",                                   destination: "/blog/what-is-hyperliquid",                  permanent: true },
      { source: "/blog/leverage-คืออะไร",                                      destination: "/blog/what-is-leverage",                     permanent: true },
      { source: "/blog/metamask-คืออะไร-วิธีติดตั้ง",                         destination: "/blog/what-is-metamask",                     permanent: true },
      { source: "/blog/usdc-คืออะไร",                                          destination: "/blog/what-is-usdc",                         permanent: true },
      { source: "/blog/tvl-คืออะไร",                                           destination: "/blog/what-is-tvl",                          permanent: true },
      { source: "/blog/perpetual-futures-คืออะไร",                             destination: "/blog/what-is-perpetual-futures",            permanent: true },
      { source: "/blog/เทรดทองคำ-crypto-คืออะไร",                             destination: "/blog/trade-gold-crypto",                    permanent: true },

      // Blog — slug ที่ถูก romanize ผิด
      { source: "/blog/100-cum-sap-hun-thi-thuk-khon-tong-ru-pi-2026",         destination: "/blog/100-stock-words-2026",                                      permanent: true },
      { source: "/blog/100-cum-sap-khripto-thi-thuk-khon-tong-ru-pi-2026",     destination: "/blog/100-crypto-words-2026",                                      permanent: true },
      { source: "/blog/hun-khi-rai-reum-ton-long-thun-chabap-mue-mai-pi-2026", destination: "/blog/what-is-stock-2026",                                      permanent: true },
    ];
  },
};

export default nextConfig;