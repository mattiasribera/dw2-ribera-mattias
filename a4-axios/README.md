# Actividad 04 · Consumo de API con Axios

**Estudiante:** Ribera Mattias
**Repositorio:** https://github.com/mattiasribera/dw2-ribera-mattias

## 1. Checklist
- [x] Axios con async/await
- [x] Mensaje "Cargando..."
- [x] 10 usuarios con nombre, email y ciudad
- [x] try/catch con mensaje de error visible

## 2. Código principal
Ver [app.js](app.js).

## 3. Captura de pantalla del resultado
![Cargando](captura-cargando.png)
![Usuarios](captura-usuarios.png)
![Error](captura-error.png)

## 4. Explicación
Mi código usa Axios con async/await para pedir la lista de usuarios a la API de JSONPlaceholder.
Mientras espera la respuesta muestra el texto "Cargando..." y, cuando llegan los datos, crea una tarjeta por cada uno de los 10 usuarios con su nombre, email y ciudad.
Toda la petición está dentro de un try/catch, así que si falla (lo pruebo con el botón "Probar error") aparece un mensaje de error visible en la página.
Aprendí a trabajar con código asíncrono, a esperar la respuesta de un servidor sin bloquear la página y a manejar los errores para que el usuario sepa qué pasó.
