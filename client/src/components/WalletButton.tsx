import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Wallet, Power, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface WalletButtonProps {
  connected?: boolean;
  onConnect?: () => void;
  onDisconnect?: () => void;
  address?: string;
}

export function WalletButton({
  connected = false,
  onConnect,
  onDisconnect,
  address,
}: WalletButtonProps) {
  const [showDialog, setShowDialog] = useState(false);
  const [phantomInstalled, setPhantomInstalled] = useState(false);

  useEffect(() => {
    // Check if Phantom is installed
    const isPhantomInstalled = typeof window !== 'undefined' && 
      (window as any).phantom?.solana?.isPhantom;
    setPhantomInstalled(isPhantomInstalled);
  }, []);

  const handleConnect = () => {
    if (phantomInstalled) {
      // Directly connect to Phantom
      onConnect?.();
    } else {
      // Show dialog with download link
      setShowDialog(true);
    }
  };

  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
  };

  if (connected && address) {
    return (
      <Button
        variant="outline"
        onClick={onDisconnect}
        data-testid="button-wallet-disconnect"
      >
        <Wallet className="h-4 w-4 mr-2" />
        <span className="font-mono text-sm">{truncateAddress(address)}</span>
        <Power className="h-3 w-3 ml-2" />
      </Button>
    );
  }

  return (
    <>
      <Button onClick={handleConnect} data-testid="button-wallet-connect">
        <div className="h-4 w-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded mr-2" />
        Connect Phantom
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent data-testid="dialog-phantom-install">
          <DialogHeader>
            <DialogTitle>Install Phantom Wallet</DialogTitle>
            <DialogDescription>
              Phantom wallet is required to access your health vault
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
              <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold">Phantom Wallet</h3>
                <p className="text-sm text-muted-foreground">
                  The trusted Solana wallet for secure transactions
                </p>
              </div>
            </div>
            <Button 
              className="w-full" 
              onClick={() => window.open('https://phantom.app/download', '_blank')}
              data-testid="button-download-phantom"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Download Phantom Wallet
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              After installing, refresh this page to connect
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
