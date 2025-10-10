import { Upload, Shield, Brain, Share2 } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: Upload,
    title: "Upload",
    description: "Upload your health records from any device",
  },
  {
    number: 2,
    icon: Shield,
    title: "Encrypt",
    description: "Data is encrypted on your device using Web Crypto API",
  },
  {
    number: 3,
    icon: Brain,
    title: "Analyze",
    description: "AI processes encrypted data via Arcium MPC network",
  },
  {
    number: 4,
    icon: Share2,
    title: "Share",
    description: "Grant time-limited access to healthcare providers",
  },
];

export function HowItWorks() {
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to secure your health data forever
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connection lines for desktop */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-border" style={{ left: '12.5%', right: '12.5%' }} />
          
          {steps.map((step, index) => (
            <div key={index} className="relative" data-testid={`step-${index}`}>
              <div className="flex flex-col items-center text-center">
                <div className="relative z-10 mb-4">
                  <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {step.number}
                  </div>
                </div>
                <div className="mb-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
