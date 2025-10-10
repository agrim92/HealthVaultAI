import { useState } from 'react';
import { ShareDialog } from '../ShareDialog';
import { Button } from '@/components/ui/button';

export default function ShareDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Share Dialog</Button>
      <ShareDialog
        open={open}
        onOpenChange={setOpen}
        recordName="Blood Test Results.pdf"
        onShare={(address, expiry) => console.log('Shared with:', address, 'Expires:', expiry)}
      />
    </div>
  );
}
