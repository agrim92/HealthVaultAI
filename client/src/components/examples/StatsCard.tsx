import { StatsCard } from '../StatsCard';
import { Files, Users, Share2, HardDrive } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard
        title="Total Records"
        value="24"
        icon={Files}
        description="Encrypted files"
      />
      <StatsCard
        title="Shared Items"
        value="7"
        icon={Share2}
        trend={{ value: 12, positive: true }}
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
  );
}
