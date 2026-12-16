<script setup>
// Barra reutilizable de búsqueda + filtro por categoría.
// Usa v-model para los dos valores:
//   <BarraFiltros v-model:busqueda="texto" v-model:categoria="tipo" :opciones="tipos" />
import { useId } from 'vue'

defineProps({
  opciones: { type: Array, default: () => [] },
  etiquetaBusqueda: { type: String, default: 'Buscar' },
  placeholder: { type: String, default: 'Escriba para buscar…' },
  etiquetaCategoria: { type: String, default: 'Filtrar por tipo' },
  total: { type: Number, default: 0 },
  mostrados: { type: Number, default: 0 },
})

const busqueda = defineModel('busqueda', { type: String, default: '' })
const categoria = defineModel('categoria', { type: String, default: '' })

const id = useId()

function limpiar() {
  busqueda.value = ''
  categoria.value = ''
}
</script>

<template>
  <div class="filtros" role="search">
    <div class="filtros__campo filtros__campo--busqueda">
      <label :for="`${id}-buscar`">{{ etiquetaBusqueda }}</label>
      <input
        :id="`${id}-buscar`"
        v-model.trim="busqueda"
        type="search"
        :placeholder="placeholder"
        autocomplete="off"
      />
    </div>

    <div v-if="opciones.length" class="filtros__campo">
      <label :for="`${id}-categoria`">{{ etiquetaCategoria }}</label>
      <select :id="`${id}-categoria`" v-model="categoria">
        <option value="">Todos</option>
        <option v-for="o in opciones" :key="o" :value="o">{{ o }}</option>
      </select>
    </div>

    <button
      v-if="busqueda || categoria"
      type="button"
      class="btn btn--contorno btn--chico filtros__limpiar"
      @click="limpiar"
    >
      Limpiar filtros
    </button>
  </div>

  <!-- aria-live: los lectores de pantalla anuncian el resultado al filtrar -->
  <p class="filtros__resultado" aria-live="polite">
    Mostrando {{ mostrados }} de {{ total }}
  </p>
</template>

<style scoped>
.filtros {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--esp-2);
  padding: var(--esp-3);
  background: var(--c-blanco);
  border: 1px solid var(--c-borde);
  border-top: 4px solid var(--c-amarillo);
}

.filtros__campo {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  flex: 1 1 180px;
}

.filtros__campo--busqueda {
  flex: 3 1 260px;
}

.filtros label {
  font-family: var(--f-titulos);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-size: 0.95rem;
}

.filtros input,
.filtros select {
  min-height: 48px;
  padding: 0.6rem 0.8rem;
  border: 2px solid var(--c-acero);
  border-radius: var(--radio);
  background: var(--c-blanco);
}

.filtros input:focus,
.filtros select:focus {
  border-color: var(--c-tinta);
}

.filtros__limpiar {
  min-height: 48px;
  color: var(--c-tinta);
}

.filtros__limpiar:hover {
  background: var(--c-tinta);
  color: var(--c-blanco);
  border-color: var(--c-tinta);
}

.filtros__resultado {
  margin: var(--esp-2) 0 0;
  color: var(--c-acero);
  font-size: 0.95rem;
}
</style>
