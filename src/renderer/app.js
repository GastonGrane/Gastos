let gastoEditando = null;

// Elementos del DOM
const mesFiltro = document.getElementById('mes-filtro');
const anioFiltro = document.getElementById('anio-filtro');
const gastosLista = document.getElementById('gastos-lista');
const modal = document.getElementById('modal-agregar');
const formGasto = document.getElementById('form-gasto');

// Inicializar selector de años (2025-2028)
function inicializarAnios() {
  const anioActual = new Date().getFullYear();
  for (let i = 2025; i <= 2028; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = i;
    if (i === anioActual) option.selected = true;
    anioFiltro.appendChild(option);
  }
}

// Inicializar app
async function init() {
  inicializarAnios();
  const hoy = new Date();
  mesFiltro.value = hoy.getMonth() + 1;
  anioFiltro.value = hoy.getFullYear();
  await cargarGastos();
}

// Cargar gastos de la base de datos
async function cargarGastos() {
  try {
    const mes = parseInt(mesFiltro.value);
    const anio = parseInt(anioFiltro.value);
    const categoria = document.getElementById('categoria-filtro').value;
    
    // Obtener gastos (si mes es 0, obtiene todo el año)
    const gastos = await window.api.obtenerGastos(mes === 0 ? null : mes, anio, categoria);
    
    // Calcular total de los gastos filtrados
    const total = gastos.reduce((sum, gasto) => sum + gasto.monto, 0);
    
    mostrarGastos(gastos);
    mostrarTotal(total);
  } catch (error) {
    console.error('Error al cargar gastos:', error);
    gastosLista.innerHTML = '<p class="mensaje-vacio">Error al cargar los gastos</p>';
  }
}

// Mostrar gastos en la interfaz
function mostrarGastos(gastos) {
  if (gastos.length === 0) {
    gastosLista.innerHTML = '<p class="mensaje-vacio">No hay gastos registrados para este período</p>';
    return;
  }
  
  gastosLista.innerHTML = gastos.map(gasto => {
    const fecha = new Date(gasto.fecha + 'T00:00:00');
    const fechaFormateada = `${fecha.getDate().toString().padStart(2, '0')}/${(fecha.getMonth() + 1).toString().padStart(2, '0')}/${fecha.getFullYear()}`;
    
    return `
      <div class="gasto-item">
        <div class="gasto-fecha">${fechaFormateada}</div>
        <div class="gasto-info">
          <span class="gasto-categoria">${gasto.categoria}</span>
          ${gasto.descripcion ? `<div class="gasto-descripcion">${gasto.descripcion}</div>` : ''}
        </div>
        <div class="gasto-monto">$${gasto.monto.toFixed(2)}</div>
        <div class="gasto-acciones">
          <button class="btn-icon btn-editar" data-id="${gasto.id}">Editar</button>
          <button class="btn-icon btn-eliminar" data-id="${gasto.id}">Eliminar</button>
        </div>
      </div>
    `;
  }).join('');
  
  // Event listeners para botones
  gastosLista.querySelectorAll('.btn-editar').forEach(btn => {
    btn.addEventListener('click', () => editarGastoModal(parseInt(btn.dataset.id)));
  });
  gastosLista.querySelectorAll('.btn-eliminar').forEach(btn => {
    btn.addEventListener('click', () => confirmarEliminar(parseInt(btn.dataset.id)));
  });
}

function mostrarTotal(total) {
  document.getElementById('total-mes').textContent = `$${total.toFixed(2)}`;
}

// Abrir/cerrar modal
function abrirModal() {
  gastoEditando = null;
  const hoy = new Date().toISOString().split('T')[0];
  document.getElementById('fecha').value = hoy;
  document.querySelector('.modal-content h2').textContent = 'Agregar Nuevo Gasto';
  modal.style.display = 'flex';
}

function cerrarModal() {
  modal.style.display = 'none';
  formGasto.reset();
  gastoEditando = null;
}

// Abrir modal para editar
async function editarGastoModal(id) {
  try {
    const mes = parseInt(mesFiltro.value);
    const anio = parseInt(anioFiltro.value);
    const categoria = document.getElementById('categoria-filtro').value;
    
    // Obtener todos los gastos actuales
    const gastos = await window.api.obtenerGastos(mes === 0 ? null : mes, anio, categoria);
    const gasto = gastos.find(g => g.id === id);
    
    if (gasto) {
      gastoEditando = id;
      document.getElementById('monto').value = gasto.monto;
      document.getElementById('categoria').value = gasto.categoria;
      document.getElementById('fecha').value = gasto.fecha;
      document.getElementById('descripcion').value = gasto.descripcion || '';
      document.querySelector('.modal-content h2').textContent = 'Editar Gasto';
      modal.style.display = 'flex';
    }
  } catch (error) {
    console.error('Error al cargar gasto para editar:', error);
    alert('Error al cargar el gasto');
  }
}

// Guardar gasto (agregar o editar)
async function guardarGasto(event) {
  event.preventDefault();
  
  const gastoData = {
    monto: parseFloat(document.getElementById('monto').value),
    categoria: document.getElementById('categoria').value,
    fecha: document.getElementById('fecha').value,
    descripcion: document.getElementById('descripcion').value.trim()
  };
  
  try {
    if (gastoEditando) {
      await window.api.editarGasto(gastoEditando, gastoData);
    } else {
      await window.api.agregarGasto(gastoData);
    }
    cerrarModal();
    await cargarGastos();
  } catch (error) {
    console.error('Error al guardar gasto:', error);
    alert('Error al guardar el gasto');
  }
}

// Eliminar gasto
async function confirmarEliminar(id) {
  if (confirm('¿Estás seguro de que deseas eliminar este gasto?')) {
    try {
      await window.api.eliminarGasto(id);
      await cargarGastos();
    } catch (error) {
      console.error('Error al eliminar gasto:', error);
      alert('Error al eliminar el gasto');
    }
  }
}

// Event Listeners
document.getElementById('btn-agregar').addEventListener('click', abrirModal);
document.querySelector('.close').addEventListener('click', cerrarModal);
document.getElementById('btn-cancelar').addEventListener('click', cerrarModal);
document.getElementById('btn-filtrar').addEventListener('click', cargarGastos);
formGasto.addEventListener('submit', guardarGasto);
window.addEventListener('click', (e) => e.target === modal && cerrarModal());

init();
