import { useState } from "react";
import { useLocation } from "wouter";
import { StatsCard } from "@/components/StatsCard";
import { HealthRecordCard } from "@/components/HealthRecordCard";
import { FileUploadZone } from "@/components/FileUploadZone";
import { ShareDialog } from "@/components/ShareDialog";
import { WalletButton } from "@/components/WalletButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Shield, Files, Share2, Users, HardDrive, Plus, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// TODO: Remove mock data
const mockRecords = [
  {
    id: "1",
    fileName: "Blood Test Results - January 2025.pdf",
    fileType: "pdf",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    category: "Lab Results",
  },
  {
    id: "2",
    fileName: "MRI Scan - Knee.dcm",
    fileType: "dcm",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
    category: "Imaging",
  },
  {
    id: "3",
    fileName: "Vaccination Records.json",
    fileType: "json",
    uploadedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14),
    category: "Immunization",
  },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [connected, setConnected] = useState(true);
  const [address] = useState("7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU");
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleDisconnect = () => {
    setConnected(false);
    setLocation("/");
  };

  const handleShare = (recordId: string) => {
    const record = mockRecords.find((r) => r.id === recordId);
    if (record) {
      setSelectedRecord(record.fileName);
      setShareDialogOpen(true);
    }
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setLocation("/")}>
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Health Vault</span>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <WalletButton
                connected={connected}
                address={connected ? address : undefined}
                onConnect={() => setConnected(true)}
                onDisconnect={handleDisconnect}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Health Vault</h1>
          <p className="text-muted-foreground">
            Securely manage your encrypted health records
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard
            title="Total Records"
            value={mockRecords.length}
            icon={Files}
            description="Encrypted files"
          />
          <StatsCard
            title="Shared Items"
            value="7"
            icon={Share2}
          />
          <StatsCard
            title="Shared With"
            value="3"
            icon={Users}
            description="Healthcare providers"
          />
          <StatsCard
            title="Storage Used"
            value="156 MB"
            icon={HardDrive}
            description="of 10 GB"
          />
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex-1 w-full sm:max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search health records..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" data-testid="button-filter">
              <Filter className="h-4 w-4" />
            </Button>
            <Button onClick={() => setShowUploadDialog(true)} data-testid="button-upload-new">
              <Plus className="h-4 w-4 mr-2" />
              Upload Record
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {mockRecords
            .filter((record) =>
              record.fileName.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((record) => (
              <HealthRecordCard
                key={record.id}
                {...record}
                onDownload={() => console.log("Download", record.id)}
                onShare={() => handleShare(record.id)}
                onDelete={() => console.log("Delete", record.id)}
              />
            ))}
        </div>
      </main>

      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="max-w-2xl" data-testid="dialog-upload">
          <DialogHeader>
            <DialogTitle>Upload Health Record</DialogTitle>
          </DialogHeader>
          <FileUploadZone
            onFileSelect={(file) => {
              console.log("File selected:", file.name);
              setTimeout(() => setShowUploadDialog(false), 2000);
            }}
          />
        </DialogContent>
      </Dialog>

      <ShareDialog
        open={shareDialogOpen}
        onOpenChange={setShareDialogOpen}
        recordName={selectedRecord}
      />
    </div>
  );
}
