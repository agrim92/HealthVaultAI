import { Lock, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface EncryptionBadgeProps {
  status: "encrypted" | "processing" | "decrypted";
  size?: "sm" | "default";
}

export function EncryptionBadge({ status, size = "default" }: EncryptionBadgeProps) {
  const variants = {
    encrypted: {
      icon: Lock,
      text: "Encrypted",
      className: "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
    },
    processing: {
      icon: ShieldCheck,
      text: "Processing",
      className: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800",
    },
    decrypted: {
      icon: ShieldCheck,
      text: "Decrypted",
      className: "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800",
    },
  };

  const config = variants[status];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={config.className} data-testid={`badge-encryption-${status}`}>
      <Icon className={size === "sm" ? "h-3 w-3 mr-1" : "h-3.5 w-3.5 mr-1.5"} />
      {config.text}
    </Badge>
  );
}
