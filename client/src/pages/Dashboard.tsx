import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { StatsCard } from "@/components/StatsCard";
import { HealthRecordCard } from "@/components/HealthRecordCard";
import { FileUploadZone } from "@/components/FileUploadZone";
import { ShareDialog } from "@/components/ShareDialog";
import { WalletButton } from "@/components/WalletButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Shield, Files, Share2, Users, HardDrive, Plus, Search, Filter, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { walletService } from "@/lib/wallet";
import {
  getHealthRecords,
  getUploadURL,
  uploadFileToStorage,
  saveRecordMetadata,
  deleteHealthRecord as deleteRecordApi,
  shareHealthRecord,
  generateEncryptionKey,
  encryptFile,
} from "@/lib/healthRecords";
import { queryClient } from "@/lib/queryClient";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [connected, setConnected] = useState(!!walletService.address);
  const [address, setAddress] = useState(walletService.address || "");
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<{ id: string; name: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [recordName, setRecordName] = useState("");
  const [recordCategory, setRecordCategory] = useState<string>("");

  // Subscribe to wallet changes
  useEffect(() => {
    // Initial state
    setConnected(!!walletService.address);
    setAddress(walletService.address || "");
    
    const unsubscribe = walletService.subscribe(() => {
      setConnected(!!walletService.address);
      setAddress(walletService.address || "");
    });
    return unsubscribe;
  }, []);

  const handleDisconnect = () => {
    walletService.disconnect();
    setLocation("/");
  };

  // Fetch health records
  const { data: records = [], isLoading } = useQuery({
    queryKey: ["/api/health-records"],
    queryFn: async () => {
      if (!walletService.address) return [];
      return await getHealthRecords(walletService.address);
    },
    enabled: !!walletService.address,
  });

  // Handle file selection (step 1)
  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setRecordName(file.name.replace(/\.[^/.]+$/, "")); // Remove extension for default name
  };

  // Handle upload with metadata (step 2)
  const handleUpload = async () => {
    console.log("Upload clicked", { selectedFile, address: walletService.address, recordName });
    
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please select a file first",
        variant: "destructive",
      });
      return;
    }

    if (!walletService.address) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet first",
        variant: "destructive",
      });
      return;
    }

    if (!recordName.trim()) {
      toast({
        title: "Missing information",
        description: "Please enter a record name",
        variant: "destructive",
      });
      return;
    }

    try {
      setUploading(true);
      setUploadProgress(20);

      // Generate encryption key and encrypt file
      const encryptionKey = await generateEncryptionKey();
      const { encryptedData, keyString, ivString } = await encryptFile(selectedFile, encryptionKey);
      setUploadProgress(40);

      // Get presigned URL
      const uploadURL = await getUploadURL(walletService.address);
      setUploadProgress(60);

      // Upload encrypted file
      const encryptedBlob = new Blob([encryptedData], { type: selectedFile.type });
      const encryptedFile = new File([encryptedBlob], selectedFile.name, { type: selectedFile.type });
      await uploadFileToStorage(encryptedFile, uploadURL);
      setUploadProgress(80);

      // Save metadata
      await saveRecordMetadata({
        walletAddress: walletService.address,
        fileName: recordName,
        fileType: selectedFile.type,
        encryptedFileUrl: uploadURL.split("?")[0], // Remove query params
        encryptionKey: keyString,
        encryptionIV: ivString,
        category: recordCategory || null,
      }, walletService.address);

      setUploadProgress(100);

      toast({
        title: "Success",
        description: "Health record uploaded and encrypted successfully",
      });

      // Refresh records
      queryClient.invalidateQueries({ queryKey: ["/api/health-records"] });
      
      setTimeout(() => {
        setShowUploadDialog(false);
        setUploading(false);
        setUploadProgress(0);
        setSelectedFile(null);
        setRecordName("");
        setRecordCategory("");
      }, 500);
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Failed to upload file",
        variant: "destructive",
      });
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (id: string) => {
    if (!walletService.address) return;

    try {
      await deleteRecordApi(id, walletService.address);
      toast({
        title: "Success",
        description: "Record deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/health-records"] });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete record",
        variant: "destructive",
      });
    }
  };

  const handleShare = (recordId: string, recordName: string) => {
    setSelectedRecord({ id: recordId, name: recordName });
    setShareDialogOpen(true);
  };

  const handleShareConfirm = async (recipientAddress: string, expiryDate?: Date) => {
    if (!walletService.address || !selectedRecord) return;

    try {
      await shareHealthRecord(
        selectedRecord.id,
        {
          sharedWith: recipientAddress,
          expiresAt: expiryDate?.toISOString(),
        },
        walletService.address
      );

      toast({
        title: "Success",
        description: `Record shared with ${recipientAddress}`,
      });

      setShareDialogOpen(false);
      setSelectedRecord(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to share record",
        variant: "destructive",
      });
    }
  };

  const filteredRecords = records.filter((record) =>
    record.fileName.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
                onConnect={() => walletService.connect()}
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
            value={records.length}
            icon={Files}
            description="Encrypted files"
          />
          <StatsCard
            title="Shared Items"
            value="0"
            icon={Share2}
          />
          <StatsCard
            title="Shared With"
            value="0"
            icon={Users}
            description="Healthcare providers"
          />
          <StatsCard
            title="Storage Used"
            value="0 MB"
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

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading records...</p>
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="text-center py-12">
            <Files className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              {searchQuery ? "No records found" : "No health records yet. Upload your first record to get started."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRecords.map((record) => (
              <HealthRecordCard
                key={record.id}
                {...record}
                uploadedAt={new Date(record.uploadedAt)}
                category={record.category || undefined}
                onDownload={async () => {
                  try {
                    // encryptedFileUrl is already the correct path (e.g., /objects/uploads/id)
                    const response = await fetch(record.encryptedFileUrl, {
                      headers: {
                        "x-wallet-address": walletService.address || "",
                      },
                      credentials: "include",
                    });
                    
                    if (!response.ok) {
                      throw new Error(`Failed to download file: ${response.status}`);
                    }
                    
                    const blob = await response.blob();
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = record.fileName;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                  } catch (error) {
                    console.error("Download error:", error);
                    toast({
                      title: "Download failed",
                      description: error instanceof Error ? error.message : "Failed to download the file",
                      variant: "destructive",
                    });
                  }
                }}
                onShare={() => handleShare(record.id, record.fileName)}
                onDelete={() => handleDelete(record.id)}
              />
            ))}
          </div>
        )}
      </main>

      <Dialog open={showUploadDialog} onOpenChange={(open) => {
        setShowUploadDialog(open);
        if (!open) {
          setSelectedFile(null);
          setRecordName("");
          setRecordCategory("");
          setUploading(false);
          setUploadProgress(0);
        }
      }}>
        <DialogContent className="max-w-2xl" data-testid="dialog-upload">
          <DialogHeader>
            <DialogTitle>Upload Health Record</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <FileUploadZone
              onFileSelect={handleFileSelect}
              uploading={uploading}
              progress={uploadProgress}
            />
            
            {selectedFile && !uploading && (
              <>
                <div className="space-y-2">
                  <label htmlFor="record-name" className="text-sm font-medium">
                    Record Name
                  </label>
                  <input
                    id="record-name"
                    type="text"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    placeholder="e.g., Blood Test Results"
                    value={recordName}
                    onChange={(e) => setRecordName(e.target.value)}
                    data-testid="input-record-name"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="record-category" className="text-sm font-medium">
                    Category (Optional)
                  </label>
                  <Select value={recordCategory} onValueChange={setRecordCategory}>
                    <SelectTrigger data-testid="select-category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Lab Results">Lab Results</SelectItem>
                      <SelectItem value="Imaging">Imaging</SelectItem>
                      <SelectItem value="Prescription">Prescription</SelectItem>
                      <SelectItem value="Vaccination">Vaccination</SelectItem>
                      <SelectItem value="General">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  onClick={handleUpload}
                  className="w-full"
                  data-testid="button-upload-submit"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Record
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <ShareDialog
        open={shareDialogOpen}
        onOpenChange={setShareDialogOpen}
        recordName={selectedRecord?.name || ""}
        onShare={handleShareConfirm}
      />
    </div>
  );
}
