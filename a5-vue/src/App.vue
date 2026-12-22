<script setup>
import { ref, computed } from 'vue'
import Tarjeta from './components/Tarjeta.vue'

// 1) Lista de destinos (cada objeto se convierte en una tarjeta)
const destinos = [
  { id: 1, ciudad: 'Buenos Aires', pais: 'Argentina', region: 'Sudamérica', precio: 320 },
  { id: 2, ciudad: 'Lima', pais: 'Perú', region: 'Sudamérica', precio: 280 },
  { id: 3, ciudad: 'Santiago', pais: 'Chile', region: 'Sudamérica', precio: 300 },
  { id: 4, ciudad: 'Madrid', pais: 'España', region: 'Europa', precio: 890 },
  { id: 5, ciudad: 'Roma', pais: 'Italia', region: 'Europa', precio: 940 },
  { id: 6, ciudad: 'Miami', pais: 'Estados Unidos', region: 'Norteamérica', precio: 610 },
  { id: 7, ciudad: 'Ciudad de México', pais: 'México', region: 'Norteamérica', precio: 540 },
  { id: 8, ciudad: 'Bogotá', pais: 'Colombia', region: 'Sudamérica', precio: 350 },
]

// 2) Texto del buscador, conectado al input con v-model
const busqueda = ref('')

// 3) Destinos filtrados: se recalculan solos cada vez que cambia la búsqueda
const destinosFiltrados = computed(() => {
  const texto = busqueda.value.trim().toLowerCase()
  return destinos.filter(
    (d) => d.ciudad.toLowerCase().includes(texto) || d.pais.toLowerCase().includes(texto),
  )
})
</script>

<template>
  <main class="pagina">
    <h1>Destinos de viaje</h1>

    <label class="buscador">
      Buscar por ciudad o país
      <input v-model="busqueda" type="search" placeholder="Ej.: Lima, España…" />
    </label>

    <p class="contador">{{ destinosFiltrados.length }} de {{ destinos.length }} destinos</p>

    <!-- 4) Una tarjeta por cada destino filtrado -->
    <section class="grilla">
      <Tarjeta
        v-for="d in destinosFiltrados"
        :key="d.id"
        :ciudad="d.ciudad"
        :pais="d.pais"
        :region="d.region"
        :precio="d.precio"
      />
    </section>

    <p v-if="destinosFiltrados.length === 0" class="vacio">
      No hay destinos que coincidan con «{{ busqueda }}».
    </p>
  </main>
</template>

<style>
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #f3f6fa;
}
</style>

<style scoped>
.pagina {
  max-width: 960px;
  margin: 0 auto;
  padding: 40px 20px;
}
h1 {
  margin: 0 0 20px;
  color: #0b1a33;
}
.buscador {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 420px;
  font-weight: 600;
  color: #0b1a33;
}
.buscador input {
  padding: 10px 12px;
  font-size: 1rem;
  border: 1px solid #b8c3d4;
  border-radius: 8px;
}
.contador {
  color: #4a5a74;
}
.grilla {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}
.vacio {
  color: #4a5a74;
}
</style>
