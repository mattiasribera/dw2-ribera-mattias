<script setup>
// Tarjeta reutilizable: recibe los datos de un destino por props
defineProps({
  ciudad: { type: String, required: true },
  pais: { type: String, required: true },
  region: { type: String, required: true },
  precio: { type: Number, required: true },
})
</script>

<template>
  <article class="tarjeta">
    <p class="region">{{ region }}</p>
    <h2>{{ ciudad }}</h2>
    <p class="pais">{{ pais }}</p>
    <p class="precio">Desde <strong>US$ {{ precio }}</strong></p>
  </article>
</template>

<style scoped>
.tarjeta {
  background: #fff;
  border: 1px solid #dfe5ee;
  border-radius: 12px;
  padding: 18px 20px;
  box-shadow: 0 2px 6px rgba(11, 26, 51, 0.06);
}
.region {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #0f8a7e;
}
h2 {
  margin: 6px 0 2px;
  font-size: 1.35rem;
  color: #0b1a33;
}
.pais {
  margin: 0 0 14px;
  color: #4a5a74;
}
.precio {
  margin: 0;
  color: #0b1a33;
}
</style>
