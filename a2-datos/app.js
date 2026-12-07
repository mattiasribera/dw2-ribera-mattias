// ===== Actividad 02 · Objetos, arrays y JSON =====

// 1) Array de 8 objetos con 4 propiedades cada uno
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

console.log('Catálogo completo:');
console.table(armas);

// 2) filter: solo los rifles
const rifles = armas.filter((arma) => arma.tipo === 'Rifle');
console.log('filter → solo rifles:');
console.table(rifles);

// 3) map: transformar cada arma en un texto con su precio
const etiquetas = armas.map((arma) => `${arma.nombre} - $${arma.precio}`);
console.log('map → etiquetas de precio:', etiquetas);

// 4) reduce: total y promedio de precios
const total = armas.reduce((suma, arma) => suma + arma.precio, 0);
const promedio = total / armas.length;
console.log(`reduce → total: $${total} | promedio: $${promedio.toFixed(2)}`);

// 5) localStorage: guardar con JSON.stringify y leer con JSON.parse
localStorage.setItem('armas', JSON.stringify(armas));

const textoGuardado = localStorage.getItem('armas');
console.log('Guardado en localStorage (texto JSON):', textoGuardado);

const armasLeidas = JSON.parse(textoGuardado);
console.log(`Leído con JSON.parse: ${armasLeidas.length} armas. La primera es ${armasLeidas[0].nombre}.`);
console.table(armasLeidas);
