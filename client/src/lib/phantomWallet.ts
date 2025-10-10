import { useState, useEffect, useCallback } from 'react';
import { PublicKey } from '@solana/web3.js';

// Direct Phantom wallet integration
export function usePhantomWallet() {
  const [address, setAddress] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const connect = useCallback(async () => {
    try {
      setConnecting(true);
      
      const phantom = (window as any).phantom?.solana;
      
      if (!phantom?.isPhantom) {
        throw new Error('Phantom wallet not installed');
      }
      
      const response = await phantom.connect();
      const publicKey = new PublicKey(response.publicKey.toString());
      
      setAddress(publicKey.toString());
      setConnected(true);
      setConnecting(false);
    } catch (error) {
      console.error('Failed to connect Phantom:', error);
      setConnecting(false);
      throw error;
    }
  }, []);
  
  const disconnect = useCallback(async () => {
    try {
      const phantom = (window as any).phantom?.solana;
      
      if (phantom) {
        await phantom.disconnect();
      }
      
      setAddress(null);
      setConnected(false);
    } catch (error) {
      console.error('Failed to disconnect Phantom:', error);
    }
  }, []);

  // Listen for account changes
  useEffect(() => {
    const phantom = (window as any).phantom?.solana;
    
    if (phantom) {
      phantom.on('accountChanged', (publicKey: any) => {
        if (publicKey) {
          setAddress(publicKey.toString());
          setConnected(true);
        } else {
          setAddress(null);
          setConnected(false);
        }
      });
    }
  }, []);

  return {
    address,
    connected,
    connecting,
    connect,
    disconnect,
  };
}
