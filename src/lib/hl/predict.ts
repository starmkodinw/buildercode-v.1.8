const TESTNET_API = "https://api.hyperliquid-testnet.xyz/info"

async function hlPost<T>(body: Record<string, unknown>): Promise<T> {
  const res = await fetch(TESTNET_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`HL testnet API error: ${res.status}`)
  return res.json()
}

// ── Raw types ──────────────────────────────────────────────────

interface RawSideSpec { name: string }

interface RawOutcome {
  outcome: number
  name: string
  description: string
  sideSpecs: RawSideSpec[]
}

interface RawOutcomeMeta {
  outcomes: RawOutcome[]
  questions: unknown[]
}

type AllMids = Record<string, string>

export interface RawCandle {
  t: number    // open time ms
  T: number    // close time ms
  s: string    // symbol e.g. "#90"
  i: string    // interval
  o: string    // open
  c: string    // close
  h: string    // high
  l: string    // low
  v: string    // volume (USDC notional)
  n: number    // number of trades
}

// ── Recurring description parser ──────────────────────────────

interface RecurringSpec {
  underlying: string
  expiry: Date
  targetPrice: number
  period: string
}

function parseRecurringDesc(desc: string): RecurringSpec | null {
  try {
    const parts: Record<string, string> = {}
    desc.split("|").forEach((p) => {
      const idx = p.indexOf(":")
      if (idx !== -1) parts[p.slice(0, idx)] = p.slice(idx + 1)
    })
    if (!parts.expiry || !parts.underlying || !parts.targetPrice) return null

    // "20260326-0300" → "2026-03-26T03:00:00Z"
    const e = parts.expiry
    const expiryStr = `${e.slice(0,4)}-${e.slice(4,6)}-${e.slice(6,8)}T${e.slice(9,11)}:${e.slice(11,13)}:00Z`

    return {
      underlying:  parts.underlying,
      expiry:      new Date(expiryStr),
      targetPrice: Number(parts.targetPrice),
      period:      parts.period ?? "1d",
    }
  } catch {
    return null
  }
}

function periodToThai(period: string): string {
  const map: Record<string, string> = {
    "15m": "15 นาที", "1h": "1 ชั่วโมง",
    "4h": "4 ชั่วโมง", "1d": "1 วัน", "7d": "1 สัปดาห์",
  }
  return map[period] ?? period
}

// ── coin format ───────────────────────────────────────────────
// outcome asset = #<outcomeId><sideIndex>
// side 0 = Yes, side 1 = No

function outcomeCoin(outcomeId: number, side: 0 | 1 = 0): string {
  return `#${outcomeId}${side}`
}

// ── LiveMarket ────────────────────────────────────────────────

export type MarketType = "priceBinary" | "categorical"

export interface LiveMarket {
  outcomeId: number
  coin: string          // "#90"
  name: string
  titleTh: string
  descriptionTh: string
  slug: string
  type: MarketType
  sideNames: [string, string]
  expiryTime: number
  yesPrice: number
  noPrice: number
  volume24h: number     // คำนวณจาก candles
  change24h: number     // pct เทียบ candle 24h ที่แล้ว
  underlying?: string
  targetPrice?: number
  period?: string
  isExpired: boolean   // ← ใหม่
}

// ── CandlePoint สำหรับ chart ──────────────────────────────────

export interface CandlePoint {
  t: string    // label เช่น "25 มี.ค."
  ts: number   // timestamp ms
  yes: number  // close price
  vol: number  // volume
}

// ── Candle fetch ──────────────────────────────────────────────

export async function fetchCandles(
  coin: string,
  interval = "1h",
  lookbackMs = 7 * 24 * 60 * 60 * 1000
): Promise<RawCandle[]> {
  const endTime   = Date.now()
  const startTime = endTime - lookbackMs

  return hlPost<RawCandle[]>({
    type: "candleSnapshot",
    req: { coin, interval, startTime, endTime },
  })
}

export function parseCandlePoints(raw: RawCandle[]): CandlePoint[] {
  return raw.map((c) => ({
    t:   new Date(c.t).toLocaleDateString("th-TH", { month: "short", day: "numeric" }),
    ts:  c.t,
    yes: Number(c.c),
    vol: Number(c.v),
  }))
}

// ── คำนวณ volume24h และ change24h จาก candles 1h ──────────────

function calcStatsFrom1hCandles(candles: RawCandle[], currentPrice: number): {
  volume24h: number
  change24h: number
} {
  const now        = Date.now()
  const ms24h      = 24 * 60 * 60 * 1000
  const cutoff24h  = now - ms24h
  const cutoff48h  = now - ms24h * 2

  const last24h = candles.filter((c) => c.t >= cutoff24h)
  const prev24h = candles.filter((c) => c.t >= cutoff48h && c.t < cutoff24h)

  const volume24h = last24h.reduce((s, c) => s + Number(c.v), 0)

  // หา close ล่าสุดของ prev24h เพื่อเทียบ change
  const prevClose = prev24h.length > 0
    ? Number(prev24h[prev24h.length - 1].c)
    : null

  const change24h = prevClose && prevClose > 0
    ? ((currentPrice - prevClose) / prevClose) * 100
    : 0

  return { volume24h, change24h }
}

// ── Main: fetchLiveMarkets ────────────────────────────────────

export async function fetchLiveMarkets(): Promise<LiveMarket[]> {
  const [meta, allMids] = await Promise.all([
    hlPost<RawOutcomeMeta>({ type: "outcomeMeta" }),
    hlPost<AllMids>({ type: "allMids" }),
  ])

  const activeOutcomes = meta.outcomes  // ← เอาออกทั้งหมด ไม่ filter อะไรก่อน

  const candleResults = await Promise.allSettled(
    activeOutcomes.map((raw) =>
      fetchCandles(outcomeCoin(raw.outcome, 0), "1h", 48 * 60 * 60 * 1000)  // ← #90, #21460 (ถูก)
    )
  )

  const results: LiveMarket[] = []

  activeOutcomes.forEach((raw, i) => {
    const coin    = outcomeCoin(raw.outcome, 0)   // Yes side สำหรับ price/candle
    const coinNo  = outcomeCoin(raw.outcome, 1)   // No side (reserve ไว้ใช้ทีหลัง)
    const midStr   = allMids[coin]
    const yesPrice = midStr && !isNaN(Number(midStr)) ? Number(midStr) : 0.5

    const candles = candleResults[i].status === "fulfilled"
      ? candleResults[i].value
      : []

    const { volume24h, change24h } = calcStatsFrom1hCandles(candles, yesPrice)

    const sideNames: [string, string] = [
      raw.sideSpecs[0]?.name ?? "Yes",
      raw.sideSpecs[1]?.name ?? "No",
    ]

    if (raw.name === "Recurring") {
      const spec = parseRecurringDesc(raw.description)
      if (!spec) return

      // ← ลบ if (spec.expiry < Date.now()) return ออก — แสดงทุก market
      const isExpired = spec.expiry.getTime() < Date.now()

      results.push({
        outcomeId:    raw.outcome,
        coin: coin,
        name:         raw.name,
        titleTh:      `${spec.underlying} จะเกิน $${spec.targetPrice.toLocaleString()} ภายใน ${periodToThai(spec.period)}?`,
        descriptionTh: `ราคา ${spec.underlying} จะต้องแตะเหนือ $${spec.targetPrice.toLocaleString()} ภายใน ${periodToThai(spec.period)} อ้างอิงจาก HyperCore mark price`,
        slug:         `${spec.underlying.toLowerCase()}-above-${spec.targetPrice}-${spec.period}-${raw.outcome}`,
        type:         "priceBinary",
        sideNames,
        expiryTime:   spec.expiry.getTime(),
        isExpired,                          // ← เพิ่ม field นี้
        yesPrice,
        noPrice:      1 - yesPrice,
        volume24h,
        change24h,
        underlying:   spec.underlying,
        targetPrice:  spec.targetPrice,
        period:       spec.period,
      })
      return
    }

    // Categorical
    results.push({
      outcomeId:    raw.outcome,
      coin,
      name:         raw.name,
      titleTh:      raw.name,
      descriptionTh: raw.description || raw.name,
      slug:         raw.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + `-${raw.outcome}`,
      type:         "categorical",
      sideNames,
      expiryTime:   0,
      isExpired:    false,
      yesPrice,
      noPrice:      1 - yesPrice,
      volume24h,
      change24h,
    })
  })

  return results
}

export interface L2Level {
  px: string
  sz: string
  n: number
}

export interface L2Book {
  coin: string
  time: number
  levels: [L2Level[], L2Level[]]  // [bids, asks]
}

export async function fetchL2Book(coin: string): Promise<L2Book> {
  return hlPost<L2Book>({ type: "l2Book", coin })
}