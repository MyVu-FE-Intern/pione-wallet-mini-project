import { useState, useCallback, useEffect } from "react";
import { BrowserProvider, formatEther } from "ethers";
import { PIONE_ZERO_CONFIG } from "../config/network";

interface WalletState {
  address: string | null;
  balance: string | null;
  chainId: string | null;
  isConnecting: boolean;
  error: string | null;
}

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    address: null,
    balance: null,
    chainId: null,
    isConnecting: false,
    error: null,
  });
  
//hàm đọc số dư ví từ blockchain và cập nhật state
  const refreshBalance = useCallback(async (address: string) => {
    if (!window.ethereum) return;
    const provider = new BrowserProvider(window.ethereum);
    const balanceWei = await provider.getBalance(address);
    setState((prev) => ({ ...prev, balance: formatEther(balanceWei) }));
  }, []);  

}