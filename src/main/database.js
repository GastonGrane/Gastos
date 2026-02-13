const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');
const { app } = require('electron');

// Ruta donde se guardará la base de datos
const dbPath = path.join(app.getPath('userData'), 'gastos.db');
let db;

// Inicializar la base de datos y crear la tabla si no existe
async function initDatabase() {
  const SQL = await initSqlJs();
  
  // Cargar la base de datos si existe, o crear una nueva
  let buffer;
  if (fs.existsSync(dbPath)) {
    buffer = fs.readFileSync(dbPath);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }
  
  // Crear tabla gastos si no existe
  const createTable = `
    CREATE TABLE IF NOT EXISTS gastos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      monto REAL NOT NULL,
      categoria TEXT NOT NULL,
      fecha TEXT NOT NULL,
      descripcion TEXT
    )
  `;
  
  db.run(createTable);
  saveDatabase();
  console.log('Base de datos inicializada en:', dbPath);
  
  insertarDatosEjemplo();
}

// Insertar datos de ejemplo para facilitar pruebas y visualización
function insertarDatosEjemplo() {
  const stmt = db.prepare('SELECT COUNT(*) as count FROM gastos');
  stmt.step();
  const result = stmt.getAsObject();
  stmt.free();
  
  // Si ya hay gastos, no insertar nada
  if (result.count > 0) {
    return;
  }
  
  console.log('Insertando datos de ejemplo...');
  
  const gastosEjemplo = [
    // 2025 - Varios meses
    { monto: 450.00, categoria: 'Alimentación', fecha: '2025-03-15', descripcion: 'Compra mensual supermercado' },
    { monto: 120.00, categoria: 'Transporte', fecha: '2025-03-20', descripcion: 'Combustible' },
    { monto: 200.00, categoria: 'Entretenimiento', fecha: '2025-04-10', descripcion: 'Concierto' },
    { monto: 80.00, categoria: 'Servicios', fecha: '2025-04-15', descripcion: 'Internet' },
    { monto: 350.00, categoria: 'Salud', fecha: '2025-05-05', descripcion: 'Dentista' },
    { monto: 95.00, categoria: 'Transporte', fecha: '2025-05-12', descripcion: 'Mantenimiento auto' },
    { monto: 180.00, categoria: 'Alimentación', fecha: '2025-06-08', descripcion: 'Restaurantes' },
    { monto: 250.00, categoria: 'Educación', fecha: '2025-06-20', descripcion: 'Libros y cursos' },
    { monto: 400.00, categoria: 'Otros', fecha: '2025-07-14', descripcion: 'Electrodomésticos' },
    { monto: 150.00, categoria: 'Entretenimiento', fecha: '2025-07-25', descripcion: 'Vacaciones' },
    { monto: 220.00, categoria: 'Alimentación', fecha: '2025-08-10', descripcion: 'Compra supermercado' },
    { monto: 90.00, categoria: 'Servicios', fecha: '2025-08-15', descripcion: 'Teléfono' },
    { monto: 175.00, categoria: 'Salud', fecha: '2025-09-05', descripcion: 'Farmacia y medicamentos' },
    { monto: 300.00, categoria: 'Educación', fecha: '2025-09-18', descripcion: 'Curso online' },
    { monto: 130.00, categoria: 'Transporte', fecha: '2025-10-08', descripcion: 'Combustible y peajes' },
    { monto: 280.00, categoria: 'Alimentación', fecha: '2025-10-22', descripcion: 'Compra mensual' },
    { monto: 420.00, categoria: 'Otros', fecha: '2025-11-10', descripcion: 'Ropa y calzado' },
    { monto: 160.00, categoria: 'Entretenimiento', fecha: '2025-11-25', descripcion: 'Salidas y cine' },
    { monto: 500.00, categoria: 'Alimentación', fecha: '2025-12-15', descripcion: 'Cena de navidad' },
    { monto: 350.00, categoria: 'Otros', fecha: '2025-12-20', descripcion: 'Regalos navideños' },
    { monto: 180.00, categoria: 'Entretenimiento', fecha: '2025-12-24', descripcion: 'Fiesta navidad' },
    { monto: 250.00, categoria: 'Transporte', fecha: '2025-12-28', descripcion: 'Viaje fin de año' },
    
    // Enero 2026
    { monto: 320.00, categoria: 'Alimentación', fecha: '2026-01-05', descripcion: 'Compra semanal supermercado' },
    { monto: 85.00, categoria: 'Transporte', fecha: '2026-01-06', descripcion: 'Combustible' },
    { monto: 140.00, categoria: 'Entretenimiento', fecha: '2026-01-10', descripcion: 'Cine y cena' },
    { monto: 95.00, categoria: 'Servicios', fecha: '2026-01-12', descripcion: 'Internet y streaming' },
    { monto: 210.00, categoria: 'Alimentación', fecha: '2026-01-15', descripcion: 'Compra supermercado' },
    { monto: 45.00, categoria: 'Transporte', fecha: '2026-01-18', descripcion: 'Taxi y uber' },
    { monto: 280.00, categoria: 'Salud', fecha: '2026-01-20', descripcion: 'Consulta médica' },
    { monto: 110.00, categoria: 'Entretenimiento', fecha: '2026-01-22', descripcion: 'Subscripciones' },
    { monto: 190.00, categoria: 'Alimentación', fecha: '2026-01-25', descripcion: 'Compra supermercado' },
    { monto: 75.00, categoria: 'Otros', fecha: '2026-01-28', descripcion: 'Productos varios' },
    { monto: 350.00, categoria: 'Educación', fecha: '2026-01-30', descripcion: 'Curso de programación' },
    
    // Febrero 2026 (hasta el 10)
    { monto: 240.00, categoria: 'Alimentación', fecha: '2026-02-02', descripcion: 'Compra mensual supermercado' },
    { monto: 70.00, categoria: 'Transporte', fecha: '2026-02-03', descripcion: 'Combustible' },
    { monto: 165.00, categoria: 'Servicios', fecha: '2026-02-05', descripcion: 'Luz, agua y gas' },
    { monto: 95.00, categoria: 'Entretenimiento', fecha: '2026-02-06', descripcion: 'Salida con amigos' },
    { monto: 55.00, categoria: 'Salud', fecha: '2026-02-07', descripcion: 'Farmacia' },
    { monto: 135.00, categoria: 'Alimentación', fecha: '2026-02-08', descripcion: 'Compra semanal' },
    { monto: 85.00, categoria: 'Otros', fecha: '2026-02-09', descripcion: 'Productos de limpieza' },
    { monto: 120.00, categoria: 'Entretenimiento', fecha: '2026-02-10', descripcion: 'Restaurante' },
  ];
  
  gastosEjemplo.forEach(gasto => {
    const stmt = db.prepare(`
      INSERT INTO gastos (monto, categoria, fecha, descripcion)
      VALUES (?, ?, ?, ?)
    `);
    stmt.bind([gasto.monto, gasto.categoria, gasto.fecha, gasto.descripcion || null]);
    stmt.step();
    stmt.free();
  });
  
  saveDatabase();
  console.log('Datos de ejemplo insertados correctamente');
}

// Guardar la base de datos en disco
function saveDatabase() {
  const data = db.export();
  fs.writeFileSync(dbPath, data);
}

// Ejecutar una query SQL y retornar resultados
function ejecutarQuery(query, params = []) {
  const stmt = db.prepare(query);
  stmt.bind(params);
  const results = [];
  while (stmt.step()) {
    results.push(stmt.getAsObject());
  }
  stmt.free();
  return results;
}

// Obtener gastos con filtros opcionales (mes, año, categoría)
function obtenerGastos(mes = null, anio = null, categoria = null) {
  let query = 'SELECT * FROM gastos';
  const params = [];
  const conditions = [];
  
  if (anio) {
    if (mes) {
      const mesStr = String(mes).padStart(2, '0');
      conditions.push('fecha LIKE ?');
      params.push(`${anio}-${mesStr}%`);
    } else {
      conditions.push('fecha LIKE ?');
      params.push(`${anio}%`);
    }
  }
  
  if (categoria && categoria !== 'todas') {
    conditions.push('categoria = ?');
    params.push(categoria);
  }
  
  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }
  
  query += ' ORDER BY fecha DESC';
  return ejecutarQuery(query, params);
}

// Agregar un nuevo gasto
function agregarGasto(gasto) {
  const { monto, categoria, fecha, descripcion } = gasto;
  ejecutarQuery(
    'INSERT INTO gastos (monto, categoria, fecha, descripcion) VALUES (?, ?, ?, ?)',
    [monto, categoria, fecha, descripcion || null]
  );
  saveDatabase();
  return gasto;
}

// Editar un gasto existente
function editarGasto(id, gasto) {
  const { monto, categoria, fecha, descripcion } = gasto;
  ejecutarQuery(
    'UPDATE gastos SET monto = ?, categoria = ?, fecha = ?, descripcion = ? WHERE id = ?',
    [monto, categoria, fecha, descripcion || null, id]
  );
  saveDatabase();
  return { id, ...gasto };
}

// Eliminar un gasto
function eliminarGasto(id) {
  ejecutarQuery('DELETE FROM gastos WHERE id = ?', [id]);
  saveDatabase();
  return { success: true };
}

module.exports = {
  initDatabase,
  obtenerGastos,
  agregarGasto,
  editarGasto,
  eliminarGasto
};
