import { useState } from 'react';
import { WalletButton } from '../WalletButton';

export default function WalletButtonExample() {
  const [connected, setConnected] = useState(false);
  const [address] = useState("7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU");

  return (
    <div className="p-4">
      <WalletButton
        connected={connected}
        address={connected ? address : undefined}
        onConnect={() => setConnected(true)}
        onDisconnect={() => setConnected(false)}
      />
    </div>
  );
}
