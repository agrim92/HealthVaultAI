import { useWallet } from '@solana/wallet-adapter-react';
import { useCallback } from 'react';

// Custom hook that wraps Solana wallet adapter for Phantom
export function useSolanaWallet() {
  const { publicKey, connected, disconnect, connecting, select, wallets, connect: walletConnect } = useWallet();

  const connect = useCallback(async () => {
    try {
      // Try to find Phantom wallet
      const phantomWallet = wallets.find(w => w.adapter.name === 'Phantom');
      
      if (phantomWallet) {
        // Select and connect to Phantom
        select(phantomWallet.adapter.name);
        await walletConnect();
      } else {
        // If Phantom not detected via wallet standard, try direct window.phantom
        if ((window as any).phantom?.solana?.isPhantom) {
          // Phantom is installed but not detected, trigger it directly
          await (window as any).phantom.solana.connect();
        } else {
          console.error('Phantom wallet not found');
        }
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  }, [select, wallets, walletConnect]);

  return {
    address: publicKey?.toString() || null,
    connected,
    connecting,
    connect,
    disconnect,
  };
}

// For backward compatibility with existing code
export const walletService = {
  get address() {
    // This won't work outside of React components
    // Components should use useSolanaWallet() hook instead
    return null;
  },
  get connected() {
    return false;
  },
  connect: () => {
    console.warn('Use useSolanaWallet() hook instead of walletService');
  },
  disconnect: () => {
    console.warn('Use useSolanaWallet() hook instead of walletService');
  },
  subscribe: () => () => {},
};
