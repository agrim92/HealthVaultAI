import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { PublicKey } from '@solana/web3.js';

interface PhantomWalletContextType {
  address: string | null;
  connected: boolean;
  connecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
}

const PhantomWalletContext = createContext<PhantomWalletContextType | undefined>(undefined);

export function PhantomWalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);

  // Check if already connected on mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const phantom = (window as any).phantom?.solana;
        
        if (phantom?.isConnected) {
          const publicKey = new PublicKey(phantom.publicKey.toString());
          setAddress(publicKey.toString());
          setConnected(true);
        }
      } catch (error) {
        console.error('Error checking connection:', error);
      }
    };
    
    checkConnection();
  }, []);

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
    } catch (error) {
      console.error('Failed to connect Phantom:', error);
      throw error;
    } finally {
      setConnecting(false);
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
      const handleAccountChanged = (publicKey: any) => {
        if (publicKey) {
          setAddress(publicKey.toString());
          setConnected(true);
        } else {
          setAddress(null);
          setConnected(false);
        }
      };
      
      phantom.on('accountChanged', handleAccountChanged);
      
      return () => {
        phantom.removeListener('accountChanged', handleAccountChanged);
      };
    }
  }, []);

  return (
    <PhantomWalletContext.Provider
      value={{
        address,
        connected,
        connecting,
        connect,
        disconnect,
      }}
    >
      {children}
    </PhantomWalletContext.Provider>
  );
}

export function usePhantomWallet() {
  const context = useContext(PhantomWalletContext);
  
  if (!context) {
    throw new Error('usePhantomWallet must be used within PhantomWalletProvider');
  }
  
  return context;
}
