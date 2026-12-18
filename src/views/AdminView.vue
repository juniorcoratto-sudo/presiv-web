<script setup>
// Portada del panel: resumen con la cantidad de registros de cada módulo.
// Las cuatro peticiones GET se hacen en paralelo con Promise.all.
import { computed, onMounted } from 'vue'
import { usePeticion } from '../composables/usePeticion'
import { machineryService } from '../services/machineryService'
import { serviceService } from '../services/serviceService'
import { projectService } from '../services/projectService'
import { quoteService } from '../services/quoteService'
import EstadoPeticion from '../components/EstadoPeticion.vue'

const { datos, cargando, error, ejecutar: cargar } = usePeticion(async () => {
  const [maquinarias, servicios, proyectos, cotizaciones] = await Promise.all([
    machineryService.listar(),
    serviceService.listar(),
    projectService.listar(),
    quoteService.listar(),
  ])
  return { maquinarias, servicios, proyectos, cotizaciones }
})
onMounted(cargar)

// Singular o plural según la cantidad: "1 equipo", "5 equipos"
const plural = (n, singular, plural) => (n === 1 ? singular : plural)

const modulos = computed(() => {
  if (!datos.value) return []
  const { maquinarias, servicios, proyectos, cotizaciones } = datos.value
  const pendientes = cotizaciones.filter((c) => c.estado === 'pendiente').length
  return [
    {
      nombre: 'Solicitudes',
      ruta: 'admin-solicitudes',
      total: cotizaciones.length,
      unidad: plural(cotizaciones.length, 'solicitud', 'solicitudes'),
      detalle: pendientes ? `${pendientes} ${plural(pendientes, 'pendiente', 'pendientes')} de atender` : 'Todas atendidas.',
      destacar: pendientes > 0,
    },
    { nombre: 'Maquinaria', ruta: 'admin-maquinaria', total: maquinarias.length, unidad: plural(maquinarias.length, 'equipo', 'equipos'), detalle: 'Agregar, editar y eliminar equipos.' },
    { nombre: 'Servicios', ruta: 'admin-servicios', total: servicios.length, unidad: plural(servicios.length, 'servicio', 'servicios'), detalle: 'Textos, imágenes y orden de los servicios.' },
    { nombre: 'Proyectos', ruta: 'admin-proyectos', total: proyectos.length, unidad: plural(proyectos.length, 'proyecto', 'proyectos'), detalle: 'Trabajos realizados con sus fotos.' },
  ]
})
</script>

<template>
  <div class="contenedor">
    <h1 class="titulo-seccion">Panel administrativo</h1>
    <div class="aviso-desarrollo aviso-blanco">
      <p>
        <strong>Panel de demostración.</strong> Permite administrar los datos del sitio
        a través de la API REST. No tiene inicio de sesión porque el proyecto usa una API
        simulada (JSON Server), que no gestiona usuarios.
      </p>
    </div>

    <EstadoPeticion :cargando="cargando" :error="error" texto-cargando="Cargando resumen…" @reintentar="cargar">
      <ul class="modulos">
        <li v-for="m in modulos" :key="m.nombre">
          <RouterLink :to="{ name: m.ruta }" class="modulo tarjeta" :class="{ 'modulo--destacado': m.destacar }">
            <h2 class="modulo__nombre">{{ m.nombre }}</h2>
            <p class="modulo__total">{{ m.total }} <span>{{ m.unidad }}</span></p>
            <p class="modulo__detalle">{{ m.detalle }}</p>
            <span class="modulo__ir" aria-hidden="true">Administrar →</span>
          </RouterLink>
        </li>
      </ul>
    </EstadoPeticion>
  </div>
</template>

<style scoped>
.aviso-blanco {
  margin-top: var(--esp-4);
  background: var(--c-blanco);
}

.modulos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--esp-3);
  margin-top: var(--esp-4);
}

.modulo {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: inherit;
  text-decoration: none;
  transition: border-color 0.15s, transform 0.15s;
}

.modulo:hover,
.modulo:focus-visible {
  border-top-color: var(--c-amarillo);
  transform: translateY(-2px);
}

.modulo--destacado {
  border-top-color: var(--c-amarillo);
}

.modulo__nombre {
  margin: 0;
  font-size: 1.5rem;
}

.modulo__total {
  margin: var(--esp-1) 0;
  font-family: var(--f-titulos);
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
}

.modulo__total span {
  font-size: 1.125rem;
  color: var(--c-acero);
}

.modulo__detalle {
  flex: 1;
  margin: 0;
  color: var(--c-acero);
}

.modulo__ir {
  margin-top: var(--esp-2);
  font-family: var(--f-titulos);
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
</style>
