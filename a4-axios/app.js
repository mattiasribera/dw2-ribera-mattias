// ===== Actividad 04 · Consumo de API con Axios =====

// 1) URL de la API y referencias a elementos del DOM
const URL_API = 'https://jsonplaceholder.typicode.com/users';

const contenedor = document.getElementById('usuarios');
const estado = document.getElementById('estado');
const btnCargar = document.getElementById('btn-cargar');
const btnError = document.getElementById('btn-error');

// 2) Crear la tarjeta de un usuario (nombre, email y ciudad)
const crearTarjeta = (usuario) => {
  const tarjeta = document.createElement('article');
  tarjeta.className = 'tarjeta';

  const nombre = document.createElement('h3');
  nombre.textContent = usuario.name;

  const email = document.createElement('p');
  email.className = 'email';
  email.textContent = usuario.email;

  const ciudad = document.createElement('p');
  ciudad.className = 'ciudad';
  ciudad.textContent = `Ciudad: ${usuario.address.city}`;

  tarjeta.append(nombre, email, ciudad);
  return tarjeta;
};

// 3) Pedir los usuarios a la API con Axios y async/await
const cargarUsuarios = async (url = URL_API) => {
  contenedor.innerHTML = '';
  estado.textContent = 'Cargando...';
  estado.className = 'estado cargando';

  try {
    const respuesta = await axios.get(url);
    const usuarios = respuesta.data;

    usuarios.forEach((usuario) => contenedor.appendChild(crearTarjeta(usuario)));

    estado.textContent = `Se cargaron ${usuarios.length} usuarios.`;
    estado.className = 'estado ok';
  } catch (error) {
    // Si la petición falla, se muestra un mensaje visible al usuario
    console.error('Error al cargar usuarios:', error);
    estado.textContent = `No se pudieron cargar los usuarios. (${error.message})`;
    estado.className = 'estado mal';
  }
};

// 4) Botones: recargar y probar el caso de error con una URL inválida
btnCargar.addEventListener('click', () => cargarUsuarios());
btnError.addEventListener('click', () => cargarUsuarios(`${URL_API}-no-existe`));

// 5) Primera carga al abrir la página
cargarUsuarios();
