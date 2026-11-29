const { app, BrowserWindow, ipcMain, clipboard } = require('electron');
const path = require('node:path');

function createWindow() {
  const win = new BrowserWindow({
    width: 980,
    height: 720,
    minWidth: 760,
    minHeight: 560,
    backgroundColor: '#090a0f',
    title: 'ZYVENN NAMEGEN',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.loadFile('index.html');
}

ipcMain.handle('copy-text', (_event, value) => {
  if (typeof value !== 'string' || value.length > 100000) return false;
  clipboard.writeText(value);
  return true;
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});