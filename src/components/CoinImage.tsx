"use client"

import { useState } from "react"

export default function CoinImage({
  src,
  alt,
  size = 20,
  className = "",
}: {
  src: string
  alt: string
  size?: number
  className?: string
}) {
  const [imgSrc, setImgSrc] = useState(src)

  return (
    <img
      src={imgSrc}
      alt={alt}
      width={size}
      height={size}
      className={className}
      onError={() => {
        setImgSrc("/fallback/siamdex.webp")
      }}
    />
  )
}