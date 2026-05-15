"use client";

import { useState, useCallback, useEffect } from "react";
import { useWebSocket } from "./useWebSocket";

export interface BookLevel {
  price: number;
  size: number;
}

export interface OrderBookData {
  asks: BookLevel[];
  bids: BookLevel[];
}

interface RawLevel {
  px: string;
  sz: string;
  n: number;
}

export function useLiveOrderBook(asset: string): OrderBookData {
  const [book, setBook] = useState<OrderBookData>({ asks: [], bids: [] });

  const handleMessage = useCallback(
    (data: unknown) => {
      const msg = data as {
        channel?: string;
        data?: {
          coin?: string;
          levels?: RawLevel[][];
        };
      };

      if (
        msg.channel === "l2Book" &&
        msg.data?.coin === asset &&
        msg.data?.levels
      ) {
        const [bidLevels, askLevels] = msg.data.levels;

        setBook({
          bids: bidLevels
            .slice(0, 7)
            .map((l) => ({ price: Number(l.px), size: Number(l.sz) })),
          asks: askLevels
            .slice(0, 7)
            .map((l) => ({ price: Number(l.px), size: Number(l.sz) })),
        });
      }
    },
    [asset]
  );

  const { send } = useWebSocket(handleMessage);

  useEffect(() => {
    send({
      method: "subscribe",
      subscription: { type: "l2Book", coin: asset },
    });

    return () => {
      send({
        method: "unsubscribe",
        subscription: { type: "l2Book", coin: asset },
      });
    };
  }, [asset, send]);

  return book;
}