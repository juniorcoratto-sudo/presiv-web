<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import ProjectCard from '../components/ProjectCard.vue'
import BarraFiltros from '../components/BarraFiltros.vue'
import EstadoPeticion from '../components/EstadoPeticion.vue'
import { usePeticion } from '../composables/usePeticion'
import { projectService } from '../services/projectService'
import { coincide } from '../utils/texto'

const { datos: proyectos, cargando, error, ejecutar } = usePeticion(
  () => projectService.listar(),
  { valorInicial: [] },
)
onMounted(ejecutar)

const busqueda = ref('')
const servicio = ref('')

const servicios = computed(() => [...new Set(proyectos.value.map((p) => p.servicio).filter(Boolean))])

const filtrados = computed(() =>
  proyectos.value.filter(
    (p) =>
      (!servicio.value || p.servicio === servicio.value) &&
      coincide(busqueda.value, p.nombre, p.ubicacion, p.servicio, p.descripcion),
  ),
)
</script>

<template>
  <PageHeader
    antetitulo="Trabajos realizados"
    titulo="Proyectos"
    texto="Trabajos reales de PRESIV S.R.L. en San Ignacio de Velasco y la región."
  />

  <section class="seccion seccion--gris" aria-labelledby="proyectos-titulo">
    <div class="contenedor">
      <h2 id="proyectos-titulo" class="sr-only">Galería de proyectos</h2>

      <EstadoPeticion
        :cargando="cargando"
        :error="error"
        :vacio="proyectos.length === 0"
        texto-cargando="Cargando proyectos…"
        texto-vacio="Muy pronto publicaremos aquí los trabajos realizados por PRESIV S.R.L."
        @reintentar="ejecutar"
      >
        <BarraFiltros
          v-model:busqueda="busqueda"
          v-model:categoria="servicio"
          :opciones="servicios"
          etiqueta-busqueda="Buscar proyecto"
          placeholder="Ej.: nombre o ubicación…"
          etiqueta-categoria="Filtrar por servicio"
          :total="proyectos.length"
          :mostrados="filtrados.length"
        />

        <ul v-if="filtrados.length" class="grilla">
          <li v-for="p in filtrados" :key="p.id">
            <ProjectCard :proyecto="p" />
          </li>
        </ul>
        <p v-else class="sin-resultados">No hay proyectos que coincidan con la búsqueda.</p>
      </EstadoPeticion>
    </div>
  </section>

  <section class="seccion seccion--amarilla" aria-labelledby="proyectos-cta">
    <div class="contenedor cta">
      <div>
        <h2 id="proyectos-cta">¿Su terreno puede ser el próximo?</h2>
        <p>Solicite una cotización sin compromiso.</p>
      </div>
      <RouterLink to="/cotizar" class="btn btn--oscuro">Solicitar cotización</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.grilla {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--esp-3);
  margin-top: var(--esp-3);
}

.sin-resultados {
  margin-top: var(--esp-3);
  padding: var(--esp-3);
  background: var(--c-blanco);
  border-left: 6px solid var(--c-acero);
}

.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--esp-3);
}

.cta h2,
.cta p {
  margin-bottom: var(--esp-1);
}
</style>
