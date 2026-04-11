interface Window {
  electronAPI: {
    scanPorts: (isShowAll: boolean) => Promise<PortInfo[]>;
    getIcon: (id: string) => Promise<string>;
    getStore: (key: string, defaultValue: boolean) => Promise<boolean>;
    getStartUp: () => boolean;
    hideWindow: () => void;
    exportAsJson: () => void;
    openLink: (url: string) => void;
    openExplorer: (path: string) => void;
    openTerminal: (path: string) => void;
    killProcess: (pid: number) => void;
    setStore: (key: string, value: boolean) => void;
    setStartUp: (value: boolean) => void;
  }
}

interface PortInfo {
  id: string;
  port: number;
  pid: number;
  projectName: string;
  processName: string;
  projectDirectory: string;
  processDirectory: string;
}