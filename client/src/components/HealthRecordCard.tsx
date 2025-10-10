import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EncryptionBadge } from "./EncryptionBadge";
import { FileText, Download, Share2, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface HealthRecordCardProps {
  id: string;
  fileName: string;
  fileType: string;
  uploadedAt: Date;
  category?: string;
  encrypted?: boolean;
  onDownload?: () => void;
  onShare?: () => void;
  onDelete?: () => void;
}

export function HealthRecordCard({
  fileName,
  fileType,
  uploadedAt,
  category,
  encrypted = true,
  onDownload,
  onShare,
  onDelete,
}: HealthRecordCardProps) {
  const getFileIcon = () => {
    return <FileText className="h-8 w-8 text-primary" />;
  };

  return (
    <Card className="p-4 hover-elevate" data-testid="card-health-record">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="flex-shrink-0 mt-1">{getFileIcon()}</div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm mb-1 truncate" data-testid="text-record-name">
              {fileName}
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>{fileType.toUpperCase()}</span>
              {category && (
                <>
                  <span>•</span>
                  <span>{category}</span>
                </>
              )}
              <span>•</span>
              <span>{formatDistanceToNow(uploadedAt, { addSuffix: true })}</span>
            </div>
            <div className="mt-2">
              <EncryptionBadge status={encrypted ? "encrypted" : "decrypted"} size="sm" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <Button
            size="icon"
            variant="ghost"
            onClick={onDownload}
            data-testid="button-download"
          >
            <Download className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onShare}
            data-testid="button-share"
          >
            <Share2 className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={onDelete}
            data-testid="button-delete"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
