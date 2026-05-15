import { useMemo } from "react";

function UserAvatar({ address, size = 28 }: { address: string; size?: number }) {
  // gen สีจาก address
  const colors = useMemo(() => {
    const hash = address.slice(2, 10)
    const h1 = parseInt(hash.slice(0, 3), 16) % 360
    const h2 = parseInt(hash.slice(3, 6), 16) % 360
    return { from: `hsl(${h1},70%,55%)`, to: `hsl(${h2},70%,40%)` }
  }, [address])

  const id = `grad-${address.slice(2, 8)}`
  const initials = address.slice(2, 4).toUpperCase()

  return (
    <svg width={size} height={size} viewBox="0 0 28 28" className="rounded-full shrink-0">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.from} />
          <stop offset="100%" stopColor={colors.to} />
        </linearGradient>
      </defs>
      <circle cx="14" cy="14" r="14" fill={`url(#${id})`} />
      <text
        x="14" y="18"
        textAnchor="middle"
        fontSize="10"
        fontWeight="bold"
        fill="white"
        fontFamily="monospace"
      >
        {initials}
      </text>
    </svg>
  )
}

export default UserAvatar