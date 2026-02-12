import { app, BrowserWindow, Tray, Menu } from 'electron';
import * as path from 'path';

let mainWindow: BrowserWindow | null = null;
let splashWindow: BrowserWindow | null = null;
let aboutWindow: BrowserWindow | null = null;
let tray: Tray | null = null;

function createSplashWindow() {
  splashWindow = new BrowserWindow({
    width: 300,
    height: 300,
    frame: false,
    resizable: false,
    transparent: true,
    alwaysOnTop: true,
    center: true
  });

  splashWindow.loadFile(path.join(__dirname, '../../src/renderer/splash.html'));
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    minWidth: 800,
    minHeight: 600,
    backgroundColor: '#20252b',
    title: 'TaskBox – Accueil',
    icon: path.join(__dirname, '../assets/taskbox.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, '../../src/renderer/index.html'));
}

function createAboutWindow() {
  aboutWindow = new BrowserWindow({
    width: 400,
    height: 400,
    parent: mainWindow!,
    modal: true,
    resizable: false,
    title: 'À propos',
    icon: path.join(__dirname, '../assets/taskbox.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    backgroundColor: '#84addf'
  });

  aboutWindow.loadFile(path.join(__dirname, '../../src/renderer/about.html'));
}

function createTray() {
  tray = new Tray(path.join(__dirname, '../assets/taskbox.ico'));

  const menu = Menu.buildFromTemplate([
    { label: 'Afficher TaskBox', click: () => mainWindow?.show() },
    { label: 'Quitter', click: () => app.quit() }
  ]);

  tray.setToolTip('TaskBox');
  tray.setContextMenu(menu);
}

app.whenReady().then(() => {
  createSplashWindow();
  createTray();

  setTimeout(() => {
    splashWindow?.close();
    createMainWindow();
    createAboutWindow();
  }, 3000);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});