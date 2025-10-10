import { useState, useCallback } from "react";
import { Upload, FileCheck, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface FileUploadZoneProps {
  onFileSelect?: (file: File) => void;
  uploading?: boolean;
  progress?: number;
}

export function FileUploadZone({ onFileSelect, uploading, progress = 0 }: FileUploadZoneProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        setSelectedFile(file);
        onFileSelect?.(file);
      }
    },
    [onFileSelect]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onFileSelect?.(file);
    }
  };

  return (
    <Card
      className={`p-8 border-2 border-dashed transition-colors ${
        dragActive ? "border-primary bg-primary/5" : "border-border"
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      data-testid="card-file-upload"
    >
      <input
        type="file"
        id="file-upload"
        className="hidden"
        onChange={handleChange}
        accept=".pdf,.jpg,.jpeg,.png,.dcm,.xml,.json"
        data-testid="input-file-upload"
      />
      <label
        htmlFor="file-upload"
        className="flex flex-col items-center justify-center cursor-pointer"
      >
        {uploading ? (
          <div className="text-center w-full">
            <Loader2 className="h-12 w-12 text-primary mx-auto mb-4 animate-spin" />
            <p className="text-sm font-medium mb-2">Encrypting and uploading...</p>
            <Progress value={progress} className="w-full max-w-xs mx-auto" />
            <p className="text-xs text-muted-foreground mt-2">{progress}% complete</p>
          </div>
        ) : selectedFile ? (
          <div className="text-center">
            <FileCheck className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <p className="text-sm font-medium">{selectedFile.name}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        ) : (
          <div className="text-center">
            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-sm font-medium mb-1">
              Drop your health records here or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              PDF, JPEG, PNG, DICOM, XML, JSON (max 50MB)
            </p>
          </div>
        )}
      </label>
    </Card>
  );
}
