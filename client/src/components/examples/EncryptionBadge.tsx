import { EncryptionBadge } from '../EncryptionBadge';

export default function EncryptionBadgeExample() {
  return (
    <div className="p-4 space-y-2">
      <EncryptionBadge status="encrypted" />
      <EncryptionBadge status="processing" />
      <EncryptionBadge status="decrypted" />
    </div>
  );
}
