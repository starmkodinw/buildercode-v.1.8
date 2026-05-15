import type { BuilderConfig } from "@/types/hyperliquid";

export const BUILDER: BuilderConfig = {
  b: process.env.NEXT_PUBLIC_BUILDER_ADDRESS?.toLowerCase()!,
  f: Number(process.env.NEXT_PUBLIC_BUILDER_FEE_BPS ?? 5),
};