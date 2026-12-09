// ===== Actividad 03 · DOM, eventos y formularios =====

// 1) El array de la Actividad 02
const armas = [
  { nombre: 'Classic', tipo: 'Pistola', precio: 0, cargador: 12 },
  { nombre: 'Sheriff', tipo: 'Pistola', precio: 800, cargador: 6 },
  { nombre: 'Spectre', tipo: 'Subfusil', precio: 1600, cargador: 30 },
  { nombre: 'Judge', tipo: 'Escopeta', precio: 1850, cargador: 7 },
  { nombre: 'Bulldog', tipo: 'Rifle', precio: 2050, cargador: 24 },
  { nombre: 'Phantom', tipo: 'Rifle', precio: 2900, cargador: 30 },
  { nombre: 'Vandal', tipo: 'Rifle', precio: 2900, cargador: 25 },
  { nombre: 'Operator', tipo: 'Francotirador', precio: 4700, cargador: 5 },
];

// 2) Referencias a elementos del DOM
const contenedor = document.getElementById('tarjetas');
const buscador = document.getElementById('buscador');
const contador = document.getElementById('contador');
const formulario = document.getElementById('formulario');
const mensaje = document.getElementById('mensaje');

// 3) Crear una tarjeta con JavaScript (nada escrito a mano en el HTML)
const crearTarjeta = (arma) => {
  const tarjeta = document.createElement('article');
  tarjeta.className = arma.nueva ? 'tarjeta nueva' : 'tarjeta';

  const titulo = document.createElement('h3');
  titulo.textContent = arma.nombre;

  const tipo = document.createElement('span');
  tipo.className = 'tipo';
  tipo.textContent = arma.tipo;

  const datos = document.createElement('ul');
  datos.innerHTML = `
    <li>Precio: $${arma.precio}</li>
    <li>Cargador: ${arma.cargador} balas</li>
  `;

  tarjeta.append(titulo, tipo, datos);
  return tarjeta;
};

// 4) Dibujar las tarjetas que coinciden con el texto del buscador
const renderizar = () => {
  const texto = buscador.value.trim().toLowerCase();

  const visibles = armas.filter((arma) =>
    arma.nombre.toLowerCase().includes(texto) || arma.tipo.toLowerCase().includes(texto)
  );

  contenedor.innerHTML = '';

  if (visibles.length === 0) {
    contenedor.innerHTML = '<p class="vacio">No se encontró ninguna arma.</p>';
  } else {
    visibles.forEach((arma) => contenedor.appendChild(crearTarjeta(arma)));
  }

  contador.textContent = `Mostrando ${visibles.length} de ${armas.length} armas`;
};

// 5) Buscador en tiempo real con el evento input
buscador.addEventListener('input', renderizar);

// 6) Formulario: validar campos vacíos y agregar una tarjeta sin recargar
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault(); // evita que la página se recargue

  const campos = ['nombre', 'tipo', 'precio', 'cargador'];
  let valido = true;

  campos.forEach((campo) => {
    const input = document.getElementById(campo);
    const error = document.getElementById(`error-${campo}`);

    if (input.value.trim() === '') {
      error.textContent = `El campo ${campo} es obligatorio.`;
      input.classList.add('invalido');
      valido = false;
    } else {
      error.textContent = '';
      input.classList.remove('invalido');
    }
  });

  if (!valido) {
    mensaje.textContent = 'Completa todos los campos antes de agregar.';
    mensaje.className = 'mensaje mal';
    return;
  }

  const nuevaArma = {
    nombre: document.getElementById('nombre').value.trim(),
    tipo: document.getElementById('tipo').value.trim(),
    precio: Number(document.getElementById('precio').value),
    cargador: Number(document.getElementById('cargador').value),
    nueva: true,
  };

  armas.push(nuevaArma);
  renderizar();

  mensaje.textContent = `"${nuevaArma.nombre}" se agregó al catálogo.`;
  mensaje.className = 'mensaje ok';
  formulario.reset();
});

// 7) Primer dibujado al cargar la página
renderizar();
