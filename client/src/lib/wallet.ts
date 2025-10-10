// Mock wallet service - will be replaced with real Solana wallet integration
class WalletService {
  private _address: string | null = null;
  private _connected: boolean = false;
  private listeners: Set<() => void> = new Set();

  constructor() {
    // Restore state from localStorage
    const stored = localStorage.getItem('wallet_state');
    if (stored) {
      try {
        const { address, connected } = JSON.parse(stored);
        this._address = address;
        this._connected = connected;
      } catch (e) {
        // Ignore parse errors
      }
    }
  }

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

  private persist() {
    localStorage.setItem('wallet_state', JSON.stringify({
      address: this._address,
      connected: this._connected
    }));
  }

  connect() {
    // TODO: Replace with real Solana wallet connection
    this._address = "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU";
    this._connected = true;
    this.persist();
    this.notify();
  }

  disconnect() {
    this._address = null;
    this._connected = false;
    this.persist();
    this.notify();
  }
}

export const walletService = new WalletService();
