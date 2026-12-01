const { app, BrowserWindow, Menu, dialog, shell } = require("electron");
const { autoUpdater } = require("electron-updater");
const path = require("path");

if (!app.requestSingleInstanceLock()) app.quit();

let win;
let manualCheck = false;

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 720, minWidth: 640, minHeight: 360,
    backgroundColor: "#07060f", title: "NEON ASHES", autoHideMenuBar: true,
    icon: path.join(__dirname, "build", "icon.png"),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, "game", "index.html"));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("before-input-event", (e, i) => {
    if (i.type !== "keyDown") return;
    if (i.key === "F11") { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (i.key === "F9") { checkUpdates(true); e.preventDefault(); }   // chercher une mise à jour à la main
  });
}

function checkUpdates(manual) {
  manualCheck = !!manual;
  if (!app.isPackaged) {
    if (manual) dialog.showMessageBox(win, { message: "Les mises à jour ne fonctionnent que dans la version installée." });
    return;
  }
  autoUpdater.checkForUpdates().catch(() => {
    if (manual) dialog.showMessageBox(win, { message: "Impossible de joindre le serveur de mises à jour." });
  });
}

function setupUpdater() {
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on("update-available", (i) => {
    if (manualCheck) dialog.showMessageBox(win, { message: `Mise à jour ${i.version} trouvée, téléchargement en cours…` });
  });
  autoUpdater.on("update-not-available", () => {
    if (manualCheck) dialog.showMessageBox(win, { message: `NEON ASHES ${app.getVersion()} est à jour.` });
  });
  autoUpdater.on("update-downloaded", (i) => {
    const r = dialog.showMessageBoxSync(win, {
      type: "info", buttons: ["Redémarrer maintenant", "Plus tard"], defaultId: 0, cancelId: 1,
      message: `La version ${i.version} est prête.`,
      detail: "Ta sauvegarde est conservée. Le jeu redémarre pour installer la mise à jour."
    });
    if (r === 0) autoUpdater.quitAndInstall();
  });
  autoUpdater.on("error", (e) => console.error("updater:", e && e.message));
  checkUpdates(false);
  setInterval(() => checkUpdates(false), 30 * 60 * 1000);
}

app.whenReady().then(() => { createWindow(); setupUpdater(); });
app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on("window-all-closed", () => app.quit());
