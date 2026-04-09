import { app, BrowserWindow, Menu, Tray, screen, nativeImage, Notification, IpcMain, ipcMain } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import { scanPorts } from './scripts/scanner';
import { getIconAsBase64 } from './scripts/extractIcon';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

export const icon = nativeImage.createFromDataURL(
  'data:image/png;base64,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'
);

const toggleWindow = () => {
  const existingWindow = BrowserWindow.getAllWindows()[0];

  if (existingWindow) {
    existingWindow.show();
    existingWindow.focus();
    return;
  }

  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 450,
    height: 300,
    frame: false,
    resizable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    icon: icon,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.setBounds({
    x: width - 470,
    y: height - 300,
  });

  mainWindow.setOpacity(0.8);

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }
};

let notified = false;

ipcMain.on('hide-window', () => {
  BrowserWindow.getAllWindows()[0]?.hide();

  if (!notified) {
    new Notification({
      title: 'Portr',
      body: 'Portr arka planda çalışıyor.',
      icon: icon
    }).show();

    notified = true;
  }
});

let icons: Record<string, string> = {};

ipcMain.handle('scan-ports', async () => {
  const ports = await scanPorts();

  icons = Object.fromEntries(
    ports.map(p => [String(p.id), p.processDirectory])
  );

  return ports;
});

ipcMain.handle('get-icon', (_event, id: string) => {
  const path = icons[id];
  if (!path) return null;

  return getIconAsBase64(path);
});

app.setAppUserModelId('com.portr.app');

let tray: Tray;

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', () => {
  tray = new Tray(icon);
  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show App', click: () => {
        toggleWindow();
      }
    },
    { label: 'Quit', click: () => { app.quit(); } }
  ]);
  tray.setToolTip('Portr {n} process'); //buraya açık processlerin sayısı gelecek
  tray.setContextMenu(contextMenu);
  tray.on('click', () => { toggleWindow(); });
  toggleWindow();
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    toggleWindow();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
