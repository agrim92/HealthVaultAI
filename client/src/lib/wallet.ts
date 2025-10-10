import { useWallet } from '@solana/wallet-adapter-react';
import { useWalletModal } from '@solana/wallet-adapter-react-ui';

// Custom hook that wraps Solana wallet adapter
export function useSolanaWallet() {
  const { publicKey, connected, disconnect, connecting } = useWallet();
  const { setVisible } = useWalletModal();

  return {
    address: publicKey?.toString() || null,
    connected,
    connecting,
    connect: () => setVisible(true),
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
