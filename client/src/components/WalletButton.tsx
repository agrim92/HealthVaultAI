import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Wallet, Power } from "lucide-react";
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

  const handleConnect = () => {
    setShowDialog(true);
  };

  const handleWalletSelect = (walletName: string) => {
    console.log(`Connecting to ${walletName}`);
    setShowDialog(false);
    onConnect?.();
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
        <Wallet className="h-4 w-4 mr-2" />
        Connect Wallet
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent data-testid="dialog-wallet-select">
          <DialogHeader>
            <DialogTitle>Connect Wallet</DialogTitle>
            <DialogDescription>
              Choose your Solana wallet to securely access your health vault
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 mt-4">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => handleWalletSelect("Phantom")}
              data-testid="button-wallet-phantom"
            >
              <div className="h-8 w-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg mr-3" />
              Phantom
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => handleWalletSelect("Solflare")}
              data-testid="button-wallet-solflare"
            >
              <div className="h-8 w-8 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg mr-3" />
              Solflare
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => handleWalletSelect("Backpack")}
              data-testid="button-wallet-backpack"
            >
              <div className="h-8 w-8 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg mr-3" />
              Backpack
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
