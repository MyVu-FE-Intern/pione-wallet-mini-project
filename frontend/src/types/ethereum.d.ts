// MetaMask (và các ví trình duyệt khác) tự động "tiêm" (inject) đối tượng
// window.ethereum vào trang web khi extension được cài. TypeScript mặc định
// không biết về đối tượng này, nên phải khai báo type thủ công ở đây.

export interface EthereumProvider {
    isMetaMask?: boolean;
    request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
    on: (event: string, callback: (...args: unknown[]) => void) => void;
    removeListener: (event: string, callback: (...args: unknown[]) => void) => void;
  }
  
  declare global {
    interface Window {
      ethereum?: EthereumProvider;
    }
  }