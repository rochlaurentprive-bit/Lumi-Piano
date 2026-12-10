const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('lumiNative', {
  lights: keys => ipcRenderer.send('lights', keys),
  status: () => ipcRenderer.invoke('kstatus'),
});
