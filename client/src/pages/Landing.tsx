import { useState, useEffect } from "react";
import { LandingHero } from "@/components/LandingHero";
import { FeatureGrid } from "@/components/FeatureGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { WalletButton } from "@/components/WalletButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import { useLocation } from "wouter";
import { walletService } from "@/lib/wallet";

export default function Landing() {
  const [, setLocation] = useLocation();
  const [connected, setConnected] = useState(!!walletService.address);
  const [address, setAddress] = useState(walletService.address || "");

  useEffect(() => {
    const unsubscribe = walletService.subscribe(() => {
      setConnected(!!walletService.address);
      setAddress(walletService.address || "");
    });
    return () => unsubscribe();
  }, []);

  const handleGetStarted = () => {
    if (connected) {
      setLocation("/dashboard");
    } else {
      walletService.connect();
      setTimeout(() => setLocation("/dashboard"), 500);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Health Vault</span>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <WalletButton
                connected={connected}
                address={connected ? address : undefined}
                onConnect={() => walletService.connect()}
                onDisconnect={() => walletService.disconnect()}
              />
            </div>
          </div>
        </div>
      </header>

      <main>
        <LandingHero onGetStarted={handleGetStarted} />
        <FeatureGrid />
        <HowItWorks />
        
        <div className="py-24 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Secure Your Health Data?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              No signup needed. Connect your Solana wallet to get started.
            </p>
            <Button size="lg" onClick={handleGetStarted} data-testid="button-cta">
              Create Your Vault Now
            </Button>
          </div>
        </div>
      </main>

      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="font-semibold">Private Health Vault</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Powered by Arcium on Solana • Encrypted with Web Crypto API
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
