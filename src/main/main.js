const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const db = require('./database');

// Hot reload en modo desarrollo
try {
  require('electron-reloader')(module, {
    debug: true,
    watchRenderer: true
  });
} catch (_) { }

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  
  // Abre DevTools en modo desarrollo (útil para ver errores y debuggear)
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }
}

// Cuando Electron esté listo, crear la ventana
app.whenReady().then(async () => {
  // Inicializar la base de datos
  await db.initDatabase();
  
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Cerrar la app cuando se cierran todas las ventanas (excepto en macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// ============ IPC Handlers (comunicación entre frontend y backend) ============

ipcMain.handle('obtener-gastos', async (event, mes, anio, categoria) => {
  return db.obtenerGastos(mes, anio, categoria);
});

ipcMain.handle('agregar-gasto', async (event, gasto) => {
  return db.agregarGasto(gasto);
});

ipcMain.handle('editar-gasto', async (event, id, gasto) => {
  return db.editarGasto(id, gasto);
});

ipcMain.handle('eliminar-gasto', async (event, id) => {
  return db.eliminarGasto(id);
});
