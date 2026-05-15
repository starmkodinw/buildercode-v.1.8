// src/lib/hl/websocket.ts

const WS_URL = process.env.NEXT_PUBLIC_HL_WS_URL!;

type MidsCallback = (mids: Record<string, string>) => void;
type OrdersCallback = (orders: unknown[]) => void;
type PositionsCallback = (positions: unknown[]) => void;
type FillsCallback = (fills: unknown[], isSnapshot: boolean) => void;
type ActiveAssetCallback = (data: {
  coin: string;
  availableToTrade: [string, string];
  leverage: { type: string; value: number };
}) => void;
type CandleCallback = (candle: {
  t: number;
  T: number;
  s: string;
  i: string;
  o: string;
  c: string;
  h: string;
  l: string;
  v: string;
}) => void;

class HLWebSocket {
  private ws: WebSocket | null = null;
  private midsCallbacks: Set<MidsCallback> = new Set();
  private ordersCallbacks: Map<string, Set<OrdersCallback>> = new Map();
  private positionsCallbacks: Map<string, Set<PositionsCallback>> = new Map();
  private fillsCallbacks: Map<string, Set<FillsCallback>> = new Map();
  private activeAssetCallbacks: Map<string, Set<ActiveAssetCallback>> =
    new Map();
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private isConnecting = false;
  private subscribedOrderUsers: Set<string> = new Set();
  private subscribedPositionUsers: Set<string> = new Set();
  private subscribedFillUsers: Set<string> = new Set();
  private subscribedActiveAssets: Set<string> = new Set(); // key = `${user}:${coin}`
  private candleCallbacks: Map<string, Set<CandleCallback>> = new Map();
  private subscribedCandles: Set<string> = new Set(); // key = `${coin}:${interval}`

  connect() {
    if (this.ws?.readyState === WebSocket.OPEN) return;
    if (this.isConnecting) return;
    this.isConnecting = true;

    this.ws = new WebSocket(WS_URL);

    this.ws.onopen = () => {
      console.log("[WS] connected");
      this.isConnecting = false;

      if (this.midsCallbacks.size > 0) {
        this._send({ method: "subscribe", subscription: { type: "allMids" } });
      }
      for (const user of this.subscribedOrderUsers) {
        this._send({
          method: "subscribe",
          subscription: { type: "openOrders", dex: "ALL_DEXS", user },
        });
      }
      for (const user of this.subscribedPositionUsers) {
        this._send({
          method: "subscribe",
          subscription: { type: "allDexsClearinghouseState", user },
        });
      }
      for (const user of this.subscribedFillUsers) {
        this._send({
          method: "subscribe",
          subscription: { type: "userFills", user },
        });
      }
      for (const key of this.subscribedActiveAssets) {
        const colonIdx = key.indexOf(":");
        const user = key.slice(0, colonIdx);
        const coin = key.slice(colonIdx + 1); // ← ไม่ split(":") เพราะ HIP-3 มี : ใน coin
        this._send({
          method: "subscribe",
          subscription: { type: "activeAssetData", user, coin },
        });
      }
      for (const key of this.subscribedCandles) {
        const [coin, interval] = key.split(":");
        this._send({
          method: "subscribe",
          subscription: { type: "candle", coin, interval },
        });
      }
    };

    this.ws.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);

        if (msg.channel === "allMids" && msg.data?.mids) {
          this.midsCallbacks.forEach((cb) => cb(msg.data.mids));
        }

        if (msg.channel === "openOrders" && msg.data?.orders) {
          const user = (msg.data.user as string).toLowerCase();
          this.ordersCallbacks.get(user)?.forEach((cb) => cb(msg.data.orders));
        }

        if (
          msg.channel === "allDexsClearinghouseState" &&
          msg.data?.clearinghouseStates
        ) {
          const user = (msg.data.user as string).toLowerCase();
          const positions = (
            msg.data.clearinghouseStates as [string, any][]
          ).flatMap(([dexName, state]) =>
            (state?.assetPositions ?? [])
              .filter((p: any) => Number(p.position.szi) !== 0)
              .map((p: any) => ({
                ...p,
                position: {
                  ...p.position,
                  coin:
                    dexName && !p.position.coin.includes(":")
                      ? `${dexName}:${p.position.coin}`
                      : p.position.coin,
                },
              })),
          );
          this.positionsCallbacks.get(user)?.forEach((cb) => cb(positions));
        }

        if (msg.channel === "userFills" && msg.data?.fills) {
          const user = (msg.data.user as string).toLowerCase();
          const isSnapshot = msg.data.isSnapshot === true;
          this.fillsCallbacks
            .get(user)
            ?.forEach((cb) => cb(msg.data.fills, isSnapshot));
        }

        if (msg.channel === "activeAssetData" && msg.data) {
          const user = (msg.data.user as string).toLowerCase();
          const coin = msg.data.coin as string;
          const key = `${user}:${coin.toLowerCase()}`;
          this.activeAssetCallbacks.get(key)?.forEach((cb) => cb(msg.data));
        }

        if (msg.channel === "candle" && msg.data) {
          const key = `${msg.data.s}:${msg.data.i}`;
          this.candleCallbacks.get(key)?.forEach((cb) => cb(msg.data));
        }
      } catch {}
    };

    this.ws.onclose = () => {
      this.isConnecting = false;
      const hasSubscribers =
        this.midsCallbacks.size > 0 ||
        this.ordersCallbacks.size > 0 ||
        this.positionsCallbacks.size > 0 ||
        this.fillsCallbacks.size > 0 ||
        this.activeAssetCallbacks.size > 0;
      if (hasSubscribers) {
        this.reconnectTimer = setTimeout(() => this.connect(), 3000);
      }
    };

    this.ws.onerror = () => {
      this.isConnecting = false;
      this.ws?.close();
    };
  }

  private _send(data: object) {
    this.ws?.send(JSON.stringify(data));
  }

  onMids(cb: MidsCallback): () => void {
    this.midsCallbacks.add(cb);
    this.connect();
    if (this.ws?.readyState === WebSocket.OPEN) {
      this._send({ method: "subscribe", subscription: { type: "allMids" } });
    }
    return () => {
      this.midsCallbacks.delete(cb);
      this._disconnectIfIdle();
    };
  }

  onOrders(user: string, cb: OrdersCallback): () => void {
    const key = user.toLowerCase();
    if (!this.ordersCallbacks.has(key))
      this.ordersCallbacks.set(key, new Set());
    this.ordersCallbacks.get(key)!.add(cb);
    this.subscribedOrderUsers.add(key);
    this.connect();
    if (this.ws?.readyState === WebSocket.OPEN) {
      this._send({
        method: "subscribe",
        subscription: { type: "openOrders", dex: "ALL_DEXS", user: key },
      });
    }
    return () => {
      this.ordersCallbacks.get(key)?.delete(cb);
      if (this.ordersCallbacks.get(key)?.size === 0) {
        this.ordersCallbacks.delete(key);
        this.subscribedOrderUsers.delete(key);
        if (this.ws?.readyState === WebSocket.OPEN) {
          this._send({
            method: "unsubscribe",
            subscription: { type: "openOrders", dex: "ALL_DEXS", user: key },
          });
        }
      }
      this._disconnectIfIdle();
    };
  }

  onPositions(user: string, cb: PositionsCallback): () => void {
    const key = user.toLowerCase();
    if (!this.positionsCallbacks.has(key))
      this.positionsCallbacks.set(key, new Set());
    this.positionsCallbacks.get(key)!.add(cb);
    this.subscribedPositionUsers.add(key);
    this.connect();
    if (this.ws?.readyState === WebSocket.OPEN) {
      this._send({
        method: "subscribe",
        subscription: { type: "allDexsClearinghouseState", user: key },
      });
    }
    return () => {
      this.positionsCallbacks.get(key)?.delete(cb);
      if (this.positionsCallbacks.get(key)?.size === 0) {
        this.positionsCallbacks.delete(key);
        this.subscribedPositionUsers.delete(key);
        if (this.ws?.readyState === WebSocket.OPEN) {
          this._send({
            method: "unsubscribe",
            subscription: { type: "allDexsClearinghouseState", user: key },
          });
        }
      }
      this._disconnectIfIdle();
    };
  }

  onFills(user: string, cb: FillsCallback): () => void {
    const key = user.toLowerCase();
    if (!this.fillsCallbacks.has(key)) this.fillsCallbacks.set(key, new Set());
    this.fillsCallbacks.get(key)!.add(cb);
    this.subscribedFillUsers.add(key);
    this.connect();
    if (this.ws?.readyState === WebSocket.OPEN) {
      this._send({
        method: "subscribe",
        subscription: { type: "userFills", user: key },
      });
    }
    return () => {
      this.fillsCallbacks.get(key)?.delete(cb);
      if (this.fillsCallbacks.get(key)?.size === 0) {
        this.fillsCallbacks.delete(key);
        this.subscribedFillUsers.delete(key);
        if (this.ws?.readyState === WebSocket.OPEN) {
          this._send({
            method: "unsubscribe",
            subscription: { type: "userFills", user: key },
          });
        }
      }
      this._disconnectIfIdle();
    };
  }

  // activeAssetData — per user+coin, re-subscribe เมื่อ asset เปลี่ยน
  onActiveAsset(
    user: string,
    coin: string,
    cb: ActiveAssetCallback,
  ): () => void {
    // ← ใช้ coin ตรงๆ ไม่ toLowerCase สำหรับ subscription
    // แต่ key ใช้ lowercase เพื่อ lookup
    const key = `${user.toLowerCase()}:${coin.toLowerCase()}`;
    if (!this.activeAssetCallbacks.has(key))
      this.activeAssetCallbacks.set(key, new Set());
    this.activeAssetCallbacks.get(key)!.add(cb);
    this.subscribedActiveAssets.add(`${user.toLowerCase()}:${coin}`); // ← เก็บ coin จริง ไม่ lowercase
    this.connect();
    if (this.ws?.readyState === WebSocket.OPEN) {
      this._send({
        method: "subscribe",
        subscription: {
          type: "activeAssetData",
          user: user.toLowerCase(),
          coin,
        },
      }); // ← coin ไม่ lowercase
    }
    return () => {
      this.activeAssetCallbacks.get(key)?.delete(cb);
      if (this.activeAssetCallbacks.get(key)?.size === 0) {
        this.activeAssetCallbacks.delete(key);
        this.subscribedActiveAssets.delete(`${user.toLowerCase()}:${coin}`);
        if (this.ws?.readyState === WebSocket.OPEN) {
          this._send({
            method: "unsubscribe",
            subscription: {
              type: "activeAssetData",
              user: user.toLowerCase(),
              coin,
            },
          }); // ← coin ไม่ lowercase
        }
      }
      this._disconnectIfIdle();
    };
  }

  onCandle(coin: string, interval: string, cb: CandleCallback): () => void {
    const key = `${coin}:${interval}`;
    if (!this.candleCallbacks.has(key))
      this.candleCallbacks.set(key, new Set());
    this.candleCallbacks.get(key)!.add(cb);
    this.subscribedCandles.add(key);
    this.connect();
    if (this.ws?.readyState === WebSocket.OPEN) {
      this._send({
        method: "subscribe",
        subscription: { type: "candle", coin, interval },
      });
    }
    return () => {
      this.candleCallbacks.get(key)?.delete(cb);
      if (this.candleCallbacks.get(key)?.size === 0) {
        this.candleCallbacks.delete(key);
        this.subscribedCandles.delete(key);
        if (this.ws?.readyState === WebSocket.OPEN) {
          this._send({
            method: "unsubscribe",
            subscription: { type: "candle", coin, interval },
          });
        }
      }
      this._disconnectIfIdle();
    };
  }

  private _disconnectIfIdle() {
    if (
      this.midsCallbacks.size === 0 &&
      this.ordersCallbacks.size === 0 &&
      this.positionsCallbacks.size === 0 &&
      this.fillsCallbacks.size === 0 &&
      this.activeAssetCallbacks.size === 0 &&
      this.candleCallbacks.size === 0
    ) {
      if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
      this.ws?.close();
      this.ws = null;
    }
  }
}

export const hlWS = new HLWebSocket();
