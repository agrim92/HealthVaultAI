import { Button } from "@/components/ui/button";
import { Shield, Lock, Brain, Share2 } from "lucide-react";

interface LandingHeroProps {
  onGetStarted?: () => void;
}

export function LandingHero({ onGetStarted }: LandingHeroProps) {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-3/5" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Shield className="h-4 w-4" />
              Powered by Arcium on Solana
            </div>
            
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
              Your Health Data,
              <span className="text-primary block mt-2">Fully Encrypted</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              Store, manage, and share your health records with military-grade encryption. 
              AI analytics run on encrypted data without ever exposing your personal information.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button size="lg" onClick={onGetStarted} data-testid="button-get-started">
                Create Your Vault
              </Button>
              <Button size="lg" variant="outline" data-testid="button-learn-more">
                Learn How It Works
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm">
                <Lock className="h-4 w-4 text-green-600 dark:text-green-400" />
                <span className="text-muted-foreground">End-to-End Encrypted</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Brain className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-muted-foreground">AI on Encrypted Data</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Share2 className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                <span className="text-muted-foreground">Permissioned Sharing</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-chart-3/20 to-chart-4/20 rounded-3xl blur-3xl" />
              <div className="relative bg-card border border-card-border rounded-3xl p-8 shadow-2xl backdrop-blur">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium">
                      <Lock className="h-3 w-3" />
                      Encrypted
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="h-16 rounded-lg bg-muted/50 animate-pulse" />
                    <div className="h-16 rounded-lg bg-muted/50 animate-pulse delay-75" />
                    <div className="h-16 rounded-lg bg-muted/50 animate-pulse delay-150" />
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                    <span>24 Records Secured</span>
                    <span className="font-mono">***...***</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
