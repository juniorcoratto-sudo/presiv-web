<script setup>
// Componente reutilizable que muestra, según corresponda:
//   - un indicador de carga,
//   - un mensaje de error con botón "Reintentar",
//   - un mensaje cuando no hay registros,
//   - o el contenido (slot por defecto) cuando todo salió bien.
defineProps({
  cargando: { type: Boolean, default: false },
  error: { type: String, default: '' },
  vacio: { type: Boolean, default: false },
  textoCargando: { type: String, default: 'Cargando información…' },
  textoVacio: { type: String, default: 'Todavía no hay registros para mostrar.' },
})

defineEmits(['reintentar'])
</script>

<template>
  <div v-if="cargando" class="estado estado--cargando" role="status">
    <span class="estado__giro" aria-hidden="true"></span>
    <span>{{ textoCargando }}</span>
  </div>

  <div v-else-if="error" class="estado estado--error" role="alert">
    <p class="estado__mensaje">{{ error }}</p>
    <button type="button" class="btn btn--oscuro btn--chico" @click="$emit('reintentar')">
      Reintentar
    </button>
  </div>

  <div v-else-if="vacio" class="estado" role="status">
    <p class="estado__mensaje">{{ textoVacio }}</p>
  </div>

  <slot v-else />
</template>

<style scoped>
.estado {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--esp-2);
  margin-top: var(--esp-4);
  padding: var(--esp-3);
  background: var(--c-blanco);
  border: 1px solid var(--c-borde);
  border-left: 6px solid var(--c-acero);
  color: var(--c-tinta);
}

/* Mientras carga se reserva espacio, para que lo que está debajo (y el pie de página)
   no aparezca en pantalla y luego sea empujado hacia abajo cuando llegan los datos. */
.estado--cargando {
  margin-bottom: 45vh;
}

.estado--error {
  border-left-color: #B42318;
}

.estado__mensaje {
  margin: 0;
  flex: 1 1 260px;
}

/* Indicador de carga: un bloque amarillo que gira */
.estado__giro {
  width: 22px;
  height: 22px;
  border: 4px solid var(--c-borde);
  border-top-color: var(--c-amarillo);
  border-radius: 50%;
  animation: girar 0.8s linear infinite;
}

@keyframes girar {
  to { transform: rotate(360deg); }
}
</style>
