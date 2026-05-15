import { Sarabun, Noto_Sans_Lao, JetBrains_Mono } from "next/font/google"                                                                                                                              
                                                                                                                                                                                                            
export const sarabun = Sarabun({                                                                                                                                                                       
subsets: ["thai", "latin"],                                                                                                                                                                          
weight: ["300", "400", "500", "600", "700"],                                                                                                                                                         
display: "swap",                                                                                                                                                                                     
variable: "--font-sans",                                                                                                                                                                             
})                                                                                                                                                                                                     
                                                                                                                                                                                                    
export const notoSansLao = Noto_Sans_Lao({                                                                                                                                                             
subsets: ["lao"],                                                                                                                                                                                    
weight: ["300", "400", "500", "600", "700"],                                                                                                                                                         
display: "swap",                                                                                                                                                                                     
variable: "--font-sans",  // ← ใช้ variable ชื่อเดียวกับ sarabun                                                                                                                                          
})                                                                                                                                                                                                     
                                                                                                                                                                                                    
export const jetbrainsMono = JetBrains_Mono({                                                                                                                                                          
subsets: ["latin"],                                                                                                                                                                                  
weight: ["400", "500"],                                                                                                                                                                              
display: "swap",                                                                                                                                                                                     
variable: "--font-mono",                                                                                                                                                                             
})        