# Actividad 01 · JavaScript moderno ES6+

**Estudiante:** Ribera Mattias
**Repositorio:** https://github.com/mattiasribera/dw2-ribera-mattias

## Checklist
- [x] Repositorio público dw2-ribera-mattias
- [x] const / let
- [x] 2 o más arrow functions
- [x] Template literals
- [x] Destructuring de un objeto
- [x] Spread para unir dos arrays

## Código principal
```js
// ===== Actividad 01 · JavaScript moderno ES6+ =====

// 1) const / let
const juego = 'Valorant';
let totalAgentes = 0;

// 2) Objeto para aplicar destructuring
const agente = {
  nombre: 'Jett',
  rol: 'Duelista',
  pais: 'Corea del Sur',
  habilidades: ['Corriente ascendente', 'Viento de cola', 'Nube de humo', 'Tormenta de cuchillas'],
};

// 3) Destructuring de un objeto
const { nombre, rol, pais, habilidades } = agente;

// 4) Arrow functions
const presentar = (nombre, rol) => `${nombre} es un agente de tipo ${rol}.`;
const contarHabilidades = (lista) => lista.length;
const enMayusculas = (lista) => lista.map((texto) => texto.toUpperCase());

// 5) Spread para unir dos arrays
const duelistas = ['Jett', 'Reyna', 'Phoenix'];
const centinelas = ['Sage', 'Killjoy', 'Cypher'];
const equipo = [...duelistas, ...centinelas];

totalAgentes = equipo.length;

// 6) Template literals + console.log
console.log(`=== ${juego} · Actividad 01 ===`);
console.log(presentar(nombre, rol));
console.log(`País de origen: ${pais}`);
console.log(`${nombre} tiene ${contarHabilidades(habilidades)} habilidades:`, habilidades);
console.log('Duelistas:', duelistas);
console.log('Centinelas:', centinelas);
console.log(`Equipo unido con spread (${totalAgentes} agentes):`, equipo);
console.log('Equipo en mayúsculas:', enMayusculas(equipo));
```

## Captura
![captura](https://raw.githubusercontent.com/mattiasribera/dw2-ribera-mattias/main/a1-es6/captura.png)

## Explicación (3 a 5 líneas)
Mi código usa datos de agentes de Valorant y muestra los resultados en la consola del navegador.
Aprendí a trabajar con let y const, y a desestructurar un objeto por sus atributos.
También aprendí a reconocer una colección (objeto) a diferencia de un vector (array), y cómo funcionan las arrow functions, que son la sintaxis moderna para reemplazar la forma típica de escribir funciones.
Usé la concatenación con backticks (template literals) en lugar de unir textos con +.
Todavía tengo dudas con el spread, que usé para unir dos arrays en uno solo.
