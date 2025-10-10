import { Card } from "@/components/ui/card";
import { Lock, Brain, Share2, Shield, Cpu, Eye } from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "End-to-End Encryption",
    description:
      "Your health data is encrypted on your device before upload. Only you hold the decryption keys.",
  },
  {
    icon: Brain,
    title: "AI Analytics on Encrypted Data",
    description:
      "Get health insights and analytics without exposing your raw data using Arcium's MPC technology.",
  },
  {
    icon: Share2,
    title: "Permissioned Sharing",
    description:
      "Securely share specific records with healthcare providers using time-limited wallet-based permissions.",
  },
  {
    icon: Shield,
    title: "Blockchain Security",
    description:
      "Built on Solana blockchain with NFT/DID identity for tamper-proof access control.",
  },
  {
    icon: Cpu,
    title: "Private Computations",
    description:
      "Run queries like 'average heart rate' across encrypted records without decryption.",
  },
  {
    icon: Eye,
    title: "Zero-Knowledge Privacy",
    description:
      "Prove properties of your health data without revealing the actual information.",
  },
];

export function FeatureGrid() {
  return (
    <div className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Privacy-First Health Data Management
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Military-grade encryption meets cutting-edge blockchain technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover-elevate" data-testid={`card-feature-${index}`}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
