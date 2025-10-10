import { useState } from 'react';
import { FileUploadZone } from '../FileUploadZone';

export default function FileUploadZoneExample() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (file: File) => {
    console.log('File selected:', file.name);
    setUploading(true);
    
    // Simulate upload progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setUploading(false);
          setProgress(0);
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="p-4 max-w-2xl">
      <FileUploadZone
        onFileSelect={handleFileSelect}
        uploading={uploading}
        progress={progress}
      />
    </div>
  );
}
