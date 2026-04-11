// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
    hideWindow: () => ipcRenderer.send('hide-window'),
    exportAsJson: () => ipcRenderer.send('export-as-json'),
    scanPorts: (isShowAll: boolean) => ipcRenderer.invoke('scan-ports', isShowAll),
    getIcon: (id: string) => ipcRenderer.invoke('get-icon', id),
    openLink: (url: string) => ipcRenderer.invoke('open-link', url),
    openExplorer: (path: string) => ipcRenderer.invoke('open-explorer', path),
    openTerminal: (path: string) => ipcRenderer.invoke('open-terminal', path),
    killProcess: (pid: number) => ipcRenderer.invoke('kill-process', pid),
    getStore: (key: string, defaultValue: boolean) => ipcRenderer.invoke('get-store', key, defaultValue),
    setStore: (key: string, value: boolean) => ipcRenderer.invoke('set-store', key, value),
    getStartUp: () => ipcRenderer.invoke('get-start-up'),
    setStartUp: (value: boolean) => ipcRenderer.invoke('set-start-up', value),
});