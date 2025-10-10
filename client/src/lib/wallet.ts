// Mock wallet service - will be replaced with real Solana wallet integration
class WalletService {
  private _address: string | null = null;
  private _connected: boolean = false;
  private listeners: Set<() => void> = new Set();

  get address() {
    return this._address;
  }

  get connected() {
    return this._connected;
  }

  subscribe(callback: () => void) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notify() {
    this.listeners.forEach(callback => callback());
  }

  connect() {
    // TODO: Replace with real Solana wallet connection
    this._address = "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU";
    this._connected = true;
    this.notify();
  }

  disconnect() {
    this._address = null;
    this._connected = false;
    this.notify();
  }
}

export const walletService = new WalletService();
