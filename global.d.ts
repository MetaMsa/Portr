interface Window {
  electronAPI: {
    scanPorts: (isShowAll: boolean) => Promise<PortInfo[]>;
    getIcon: (id: string) => Promise<string>;
    hideWindow: () => void;
    openSettings: () => void;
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