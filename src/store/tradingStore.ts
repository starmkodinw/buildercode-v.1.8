import { create } from "zustand";

// ─── Types ────────────────────────────────────────────────────

export interface Fill {
  coin: string;
  px: string;
  sz: string;
  side: string;
  dir: string;
  time: number;
  closedPnl: string;
  fee: string;
}

export interface AssetPosition {
  position: {
    coin: string;
    szi: string;
    entryPx: string;
    positionValue: string;
    unrealizedPnl: string;
    returnOnEquity: string;
    liquidationPx: string;
    marginUsed: string;
    leverage: { type: string; value: number };
  };
  type: string;
}

export interface OpenOrder {
  coin: string;
  side: string;
  sz: string;
  limitPx: string;
  oid: number;
  timestamp: number;
  orderType: string;
  tif: string;
  triggerPx: number;
}

interface TradingState {
  fills: Fill[];
  positions: AssetPosition[];
  openOrders: OpenOrder[];
  availableBuy: number;
  availableSell: number;
  leverage: number;
  maxLeverage: number;
  mids: Record<string, string>;
  address: string | null;
  asset: string;

  setAddress: (address: string | null) => void;
  setAsset: (asset: string) => void;
}


// ─── Store ────────────────────────────────────────────────────

export const useTradingStore = create<TradingState>((set, get) => ({
  fills: [],
  positions: [],
  openOrders: [],
  availableBuy: 0,
  availableSell: 0,
  leverage: 10,
  maxLeverage: 50,
  mids: {},
  address: null,
  asset: "BTC",

  setAddress: (address) => set({ address }),
  setAsset: (asset) => set({ asset }),
}));
