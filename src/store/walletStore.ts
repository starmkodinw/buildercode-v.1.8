import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WalletState {
  address: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  setAddress: (address: string | null) => void;
  setConnecting: (val: boolean) => void;
  setError: (err: string | null) => void;
  disconnect: () => void;
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set) => ({
      address: null,
      isConnected: false,
      isConnecting: false,
      error: null,

      setAddress: (address) =>
        set({ address, isConnected: !!address, error: null }),

      setConnecting: (val) => set({ isConnecting: val }),

      setError: (err) => set({ error: err, isConnecting: false }),

      disconnect: () => set({ address: null, isConnected: false, error: null }),
    }),
    {
      name: "SiamDEX-wallet",
      partialize: (state) => ({
        address: state.address,
        isConnected: state.isConnected,
      }),
    },
  ),
);
