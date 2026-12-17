const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  isElectron: true,
  loginLocal: (username, password) =>
    ipcRenderer.invoke('login-local', { username, password }),
});
