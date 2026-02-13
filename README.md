# CalendarioFIT 

Aplicación de escritorio para gestión de gastos personales construida con Electron.

## 🚀 Inicio Rápido

```bash
npm install
npm run dev
```

## 📁 Estructura del Proyecto

```
CalendarioFIT/
├── src/
│   ├── main/              # Proceso principal de Electron (Node.js)
│   │   ├── main.js        # Punto de entrada, crea ventanas
│   │   ├── database.js    # Lógica SQLite
│   │   └── preload.js     # Puente seguro frontend-backend
│   └── renderer/          # Interfaz de usuario (HTML/CSS/JS)
│       ├── index.html
│       ├── styles.css
│       └── app.js
├── docs/                  # Documentación 
└── package.json
```

## 🛠️ Tecnologías

- **Electron** - Framework para apps de escritorio
- **sql.js** - SQLite en JavaScript (sin compilación nativa)
- **HTML/CSS/JS** - Interfaz vanilla (sin frameworks)

## 📝 Scripts

- `npm start` - Ejecutar en producción
- `npm run dev` - Modo desarrollo con hot reload

## 🗄️ Base de Datos

SQLite almacenada en: `%APPDATA%/calendariofit/gastos.db`

## ✨ Características

- ✅ Agregar/editar/eliminar gastos
- ✅ Filtrar por mes, año y categoría
- ✅ Vista mensual y anual
- ✅ Totales automáticos
- ✅ Datos de ejemplo precargados
- ✅ Diseño responsive

## 📦 Categorías

- Alimentación
- Transporte
- Entretenimiento
- Salud
- Educación
- Servicios
- Otros
