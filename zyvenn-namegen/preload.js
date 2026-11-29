const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('namegen', {
  copyText: (value) => ipcRenderer.invoke('copy-text', value)
});