export interface ElectronAPI {
  isElectron: boolean;
  loginLocal: (username: string, password: string) => Promise<boolean>;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}

export {};
