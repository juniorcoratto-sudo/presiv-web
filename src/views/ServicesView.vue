<script setup>
import { onMounted } from 'vue'
import PageHeader from '../components/PageHeader.vue'
import ServiceCard from '../components/ServiceCard.vue'
import EstadoPeticion from '../components/EstadoPeticion.vue'
import { usePeticion } from '../composables/usePeticion'
import { serviceService } from '../services/serviceService'

const { datos: servicios, cargando, error, ejecutar } = usePeticion(
  () => serviceService.listar(),
  { valorInicial: [] },
)

onMounted(ejecutar)
</script>

<template>
  <PageHeader
    antetitulo="Qué hacemos"
    titulo="Servicios"
    texto="Trabajos con maquinaria pesada para productores agrícolas, propietarios de terrenos, empresas constructoras y particulares."
    imagen="/img/oruga-implemento-desmonte.jpg"
  />

  <section class="seccion seccion--gris" aria-label="Lista de servicios">
    <div class="contenedor">
      <EstadoPeticion
        :cargando="cargando"
        :error="error"
        :vacio="servicios.length === 0"
        texto-cargando="Cargando servicios…"
        @reintentar="ejecutar"
      >
        <div class="lista">
          <ServiceCard
            v-for="(s, i) in servicios"
            :key="s.id"
            :servicio="s"
            :numero="i + 1"
            :invertida="i % 2 === 1"
          />
        </div>
      </EstadoPeticion>
    </div>
  </section>

  <section class="seccion seccion--amarilla" aria-labelledby="servicios-cta">
    <div class="contenedor cta">
      <div>
        <h2 id="servicios-cta">¿No sabe qué servicio necesita?</h2>
        <p>Cuéntenos cómo está su terreno y le orientamos.</p>
      </div>
      <RouterLink to="/contacto" class="btn btn--oscuro">Contactarnos</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.lista {
  display: grid;
  gap: var(--esp-4);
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
