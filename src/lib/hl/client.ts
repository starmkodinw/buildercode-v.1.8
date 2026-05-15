import type {
  PerpMeta,
  MidPrice,
  UserState,
  OpenOrder,
  TradeHistory,
} from "@/types/hyperliquid";

const BASE_URL = process.env.NEXT_PUBLIC_HL_API_URL!;

async function post<T>(body: object): Promise<T> {
  const res = await fetch(`${BASE_URL}/info`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`HL API error: ${res.status}`);
  }

  return res.json() as Promise<T>;
}

// ดึง metadata ของ perp ทั้งหมด (ชื่อ asset, leverage max ฯลฯ)
export async function fetchPerpMeta(): Promise<PerpMeta> {
  return post<PerpMeta>({ type: "meta" });
}

// ดึงราคากลางทุก asset แบบ snapshot
export async function fetchAllMids(): Promise<MidPrice> {
  return post<MidPrice>({ type: "allMids" });
}

// ดึง portfolio + positions ของ user
export async function fetchUserState(address: string): Promise<UserState> {
  return post<UserState>({
    type: "clearinghouseState",
    user: address,
  });
}

// ดึง open orders ของ user
export async function fetchOpenOrders(address: string): Promise<OpenOrder[]> {
  return post<OpenOrder[]>({
    type: "openOrders",
    user: address,
  });
}

// ดึงประวัติการเทรดของ user
export async function fetchTradeHistory(address: string): Promise<TradeHistory[]> {
  return post<TradeHistory[]>({
    type: "userFills",
    user: address,
  });
}

export async function fetchWithdrawable(address: string): Promise<string> {
  const state = await fetchUserState(address);
  return state.withdrawable;
}

export async function fetchWebData2(address: string): Promise<any> {
  const res = await fetch(`${BASE_URL}/info`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "webData2", user: address }),
  });
  return res.json();
}

export async function fetchActiveAssetData(
  address: string,
  coin: string  // ← เปลี่ยนจาก asset: number เป็น coin: string
): Promise<any> {
  const res = await fetch(`https://api.hyperliquid.xyz/info`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "activeAssetData",
      user: address.toLowerCase(),
      coin, // ← ส่ง "BTC", "ETH" ฯลฯ
    }),
  });
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}