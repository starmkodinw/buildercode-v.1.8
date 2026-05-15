export interface AssetMeta {
  name: string;
  szDecimals: number;
  maxLeverage: number;
  onlyIsolated?: boolean;
}

export interface PerpMeta {
  universe: AssetMeta[];
}

export interface MidPrice {
  [asset: string]: string; // e.g. { "BTC": "104250.0" }
}

export interface UserState {
  marginSummary: {
    accountValue: string;
    totalMarginUsed: string;
    totalNtlPos: string;
    totalRawUsd: string;
  };
  crossMarginSummary: {
    accountValue: string;
    totalMarginUsed: string;
    totalNtlPos: string;
    totalRawUsd: string;
  };
  assetPositions: AssetPosition[];
  withdrawable: string;
}

export interface AssetPosition {
  position: {
    coin: string;
    szi: string;          // size (positive = long, negative = short)
    entryPx: string;      // entry price
    positionValue: string;
    unrealizedPnl: string;
    returnOnEquity: string;
    leverage: {
      type: "cross" | "isolated";
      value: number;
      rawUsd: string;
    };
    marginUsed: string;
    liquidationPx: string | null;
  };
  type: "oneWay";
}

export interface OpenOrder {
  coin: string;
  side: "A" | "B";       // A = Ask (sell), B = Bid (buy)
  limitPx: string;
  sz: string;
  oid: number;
  timestamp: number;
  origSz: string;
}

export interface TradeHistory {
  coin: string;
  side: "A" | "B";
  px: string;
  sz: string;
  time: number;
  closedPnl: string;
  hash: string;
  dir: string;
}

export interface OrderRequest {
  coin: string;
  isBuy: boolean;
  sz: number;
  limitPx: number;
  orderType: { limit: { tif: "Gtc" | "Ioc" | "Alo" } } | { market: {} };
  reduceOnly: boolean;
}

export interface BuilderConfig {
  b: string;  // builder address
  f: number;  // fee in bps
}