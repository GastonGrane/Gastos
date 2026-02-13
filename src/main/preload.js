const { contextBridge, ipcRenderer } = require('electron');

// Exponer APIs seguras al frontend
contextBridge.exposeInMainWorld('api', {
  obtenerGastos: (mes, anio, categoria) => ipcRenderer.invoke('obtener-gastos', mes, anio, categoria),
  agregarGasto: (gasto) => ipcRenderer.invoke('agregar-gasto', gasto),
  editarGasto: (id, gasto) => ipcRenderer.invoke('editar-gasto', id, gasto),
  eliminarGasto: (id) => ipcRenderer.invoke('eliminar-gasto', id)
});
