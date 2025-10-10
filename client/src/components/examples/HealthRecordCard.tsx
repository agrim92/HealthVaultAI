import { HealthRecordCard } from '../HealthRecordCard';

export default function HealthRecordCardExample() {
  return (
    <div className="p-4 max-w-2xl">
      <HealthRecordCard
        id="1"
        fileName="Blood Test Results - January 2025.pdf"
        fileType="pdf"
        uploadedAt={new Date(Date.now() - 1000 * 60 * 60 * 24 * 3)}
        category="Lab Results"
        encrypted={true}
        onDownload={() => console.log('Download clicked')}
        onShare={() => console.log('Share clicked')}
        onDelete={() => console.log('Delete clicked')}
      />
    </div>
  );
}
