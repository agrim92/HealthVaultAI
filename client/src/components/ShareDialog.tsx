import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Copy, Check } from "lucide-react";
import { format } from "date-fns";

interface ShareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  recordName: string;
  onShare?: (recipientAddress: string, expiryDate?: Date) => void;
}

export function ShareDialog({ open, onOpenChange, recordName, onShare }: ShareDialogProps) {
  const [recipientAddress, setRecipientAddress] = useState("");
  const [expiryDate, setExpiryDate] = useState<Date>();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (recipientAddress) {
      console.log("Sharing with:", recipientAddress, "Expires:", expiryDate);
      onShare?.(recipientAddress, expiryDate);
      onOpenChange(false);
      setRecipientAddress("");
      setExpiryDate(undefined);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="dialog-share-record">
        <DialogHeader>
          <DialogTitle>Share Health Record</DialogTitle>
          <DialogDescription>
            Grant access to "{recordName}" with another wallet
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="recipient">Recipient Wallet Address</Label>
            <Input
              id="recipient"
              placeholder="Enter Solana wallet address"
              value={recipientAddress}
              onChange={(e) => setRecipientAddress(e.target.value)}
              className="font-mono text-sm"
              data-testid="input-recipient-address"
            />
          </div>

          <div className="space-y-2">
            <Label>Access Expiry (Optional)</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                  data-testid="button-select-expiry"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {expiryDate ? format(expiryDate, "PPP") : "No expiration"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={expiryDate}
                  onSelect={setExpiryDate}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="pt-2 border-t">
            <Button
              variant="outline"
              className="w-full"
              onClick={handleCopyLink}
              data-testid="button-copy-link"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Shareable Link
                </>
              )}
            </Button>
          </div>

          <Button
            className="w-full"
            onClick={handleShare}
            disabled={!recipientAddress}
            data-testid="button-share-confirm"
          >
            Share Record
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
