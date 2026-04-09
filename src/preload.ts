// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
    hideWindow: () => ipcRenderer.send('hide-window'),
    openSettings: () => ipcRenderer.send('open-settings'),
    scanPorts: (isShowAll: boolean) => ipcRenderer.invoke('scan-ports', isShowAll),
    getIcon: (id: string) => ipcRenderer.invoke('get-icon', id)
});