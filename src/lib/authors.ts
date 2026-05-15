export interface Author {
  id: string
  name: string
  nameEn: string
  slug: string          // /author/somchai
  avatar: string        // /authors/somchai.webp
  role: string          // "นักวิเคราะห์การเงิน"
  roleEn: string
  bio: string           // ประวัติย่อ 2-3 ประโยค
  bioEn: string
  expertise: string[]   // ["Crypto", "DeFi", "Technical Analysis"]
  experience: string    // "5 ปี"
  social: {
    twitter?: string
    linkedin?: string
  }
}

export const AUTHORS: Record<string, Author> = {
  siamdev_team: {
    id: "siamdev_team",
    name: "ทีม SiamDEX",
    nameEn: "SiamDEX Team",
    slug: "siamdex-team",
    avatar: "/authors/siamdex-team.webp",
    role: "ทีมวิเคราะห์และเนื้อหา",
    roleEn: "Research & Content Team",
    bio: "ทีมผู้เชี่ยวชาญด้าน DeFi และตลาดการเงินของ SiamDEX ที่มีประสบการณ์เทรด crypto และสินทรัพย์ดิจิทัลมากกว่า 5 ปี",
    bioEn: "SiamDEX's team of DeFi and financial market experts with over 5 years of experience trading crypto and digital assets.",
    expertise: ["DeFi", "Crypto Trading", "Perpetual Futures", "Technical Analysis"],
    experience: "5+ ปี",
    social: {
      twitter: "https://www.tiktok.com/@siamdex4",
    },
  },
  // เพิ่ม authors จริงๆ ทีหลังได้
}