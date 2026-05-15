"use client";

import { useConnect, useDisconnect, useAccount } from "wagmi";
import { metaMask } from "wagmi/connectors";
import { useWalletStore } from "@/store/walletStore";
import { useEffect } from "react";

export function useWallet() {
  const { connect, isPending } = useConnect();
  const { disconnect: wagmiDisconnect } = useDisconnect();
  const { address, isConnected } = useAccount();

  const { setAddress, setConnecting, setError, disconnect: storeDisconnect } =
    useWalletStore();

  useEffect(() => {
    setAddress(address ?? null);
  }, [address, setAddress]);

  useEffect(() => {
    setConnecting(isPending);
  }, [isPending, setConnecting]);

  const connectMetaMask = async () => {
    try {
      setError(null);
      connect({ connector: metaMask() }); // ระบุ MetaMask ชัดๆ
    } catch (err) {
      setError("เชื่อมต่อไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
    }
  };

  const disconnectWallet = () => {
    wagmiDisconnect();
    storeDisconnect();
  };

  return {
    address,
    isConnected,
    isPending,
    connectMetaMask,
    disconnectWallet,
  };
}