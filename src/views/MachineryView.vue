<script setup>
import { ref, computed, onMounted } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import MachineryCard from '../components/MachineryCard.vue'
import BarraFiltros from '../components/BarraFiltros.vue'
import EstadoPeticion from '../components/EstadoPeticion.vue'
import { usePeticion } from '../composables/usePeticion'
import { machineryService } from '../services/machineryService'
import { coincide } from '../utils/texto'

const { datos: maquinas, cargando, error, ejecutar } = usePeticion(
  () => machineryService.listar(),
  { valorInicial: [] },
)
onMounted(ejecutar)

// Búsqueda y filtro: se aplican sobre los datos ya cargados (computed),
// así el resultado cambia al instante mientras el usuario escribe.
const busqueda = ref('')
const tipo = ref('')

const tipos = computed(() => [...new Set(maquinas.value.map((m) => m.tipo).filter(Boolean))])

const filtradas = computed(() =>
  maquinas.value.filter(
    (m) =>
      (!tipo.value || m.tipo === tipo.value) &&
      coincide(busqueda.value, m.nombre, m.tipo, m.marca, m.modelo, m.descripcion),
  ),
)

// Galería: fotos reales de las orugas de la empresa (las tres son amarillas,
// por eso no se asignan a una unidad concreta).
const galeria = [
  { src: '/img/oruga-amarilla-frente.jpg', alt: 'Oruga amarilla con hoja topadora, vista de frente' },
  { src: '/img/oruga-implemento-desmonte.jpg', alt: 'Oruga con rastrillo de desmonte en un terreno despejado' },
  { src: '/img/oruga-sobre-remolque.jpg', alt: 'Oruga cargada sobre el remolque para su traslado' },
]
</script>

<template>
  <PageHeader
    antetitulo="Equipo de trabajo"
    titulo="Maquinaria"
    texto="Orugas, tractor e implementos con los que realizamos cada trabajo."
    imagen="/img/oruga-amarilla-frente.jpg"
  />

  <section class="seccion seccion--gris" aria-labelledby="catalogo-titulo">
    <div class="contenedor">
      <h2 id="catalogo-titulo" class="titulo-seccion">Catálogo de equipos</h2>

      <EstadoPeticion
        :cargando="cargando"
        :error="error"
        :vacio="maquinas.length === 0"
        texto-cargando="Cargando maquinaria…"
        texto-vacio="Todavía no hay equipos registrados."
        @reintentar="ejecutar"
      >
        <div class="barra">
          <BarraFiltros
            v-model:busqueda="busqueda"
            v-model:categoria="tipo"
            :opciones="tipos"
            etiqueta-busqueda="Buscar equipo"
            placeholder="Ej.: oruga, D50, Volvo…"
            :total="maquinas.length"
            :mostrados="filtradas.length"
          />
        </div>

        <ul v-if="filtradas.length" class="grilla">
          <li v-for="m in filtradas" :key="m.id">
            <MachineryCard :maquina="m" />
          </li>
        </ul>
        <p v-else class="sin-resultados">
          No hay equipos que coincidan con la búsqueda.
        </p>
      </EstadoPeticion>
    </div>
  </section>

  <section class="seccion" aria-labelledby="galeria-titulo">
    <div class="contenedor">
      <span class="antetitulo">En el trabajo</span>
      <h2 id="galeria-titulo" class="titulo-seccion">Nuestras orugas</h2>
      <ul class="galeria">
        <li v-for="f in galeria" :key="f.src">
          <img :src="f.src" :alt="f.alt" loading="lazy" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.barra {
  margin-top: var(--esp-4);
}

.grilla {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: var(--esp-3);
  margin-top: var(--esp-3);
}

.sin-resultados {
  margin-top: var(--esp-3);
  padding: var(--esp-3);
  background: var(--c-blanco);
  border-left: 6px solid var(--c-acero);
}

.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--esp-2);
  margin-top: var(--esp-4);
}

.galeria img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}
</style>
