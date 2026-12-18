<script setup>
// CRUD de proyectos. El campo "Servicio" ofrece como opciones los servicios
// que existen en la API, para que el filtro público por servicio funcione.
import { computed, onMounted } from 'vue'
import TablaCrud from '../../components/admin/TablaCrud.vue'
import { projectService } from '../../services/projectService'
import { serviceService } from '../../services/serviceService'
import { usePeticion } from '../../composables/usePeticion'

const { datos: servicios, ejecutar: cargarServicios } = usePeticion(
  () => serviceService.listar(),
  { valorInicial: [] },
)
onMounted(cargarServicios)

const columnas = [
  { clave: 'nombre', etiqueta: 'Nombre' },
  { clave: 'servicio', etiqueta: 'Servicio' },
  { clave: 'ubicacion', etiqueta: 'Ubicación' },
  { clave: 'fotos', etiqueta: 'Fotos', formato: (fotos) => (fotos?.length ? `${fotos.length}` : '—') },
]

// computed: si los servicios todavía no cargaron (o fallaron), el campo pasa a ser texto libre
const campos = computed(() => [
  { clave: 'nombre', etiqueta: 'Nombre', tipo: 'texto', obligatorio: true, minimo: 5, ancho: true },
  servicios.value.length
    ? { clave: 'servicio', etiqueta: 'Servicio', tipo: 'select', obligatorio: true, opciones: servicios.value.map((s) => s.nombre) }
    : { clave: 'servicio', etiqueta: 'Servicio', tipo: 'texto', obligatorio: true },
  { clave: 'ubicacion', etiqueta: 'Ubicación', tipo: 'texto', obligatorio: true },
  { clave: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea', obligatorio: true, minimo: 10, ancho: true },
  {
    clave: 'fotos',
    etiqueta: 'Fotos',
    tipo: 'lista',
    ayuda: 'Una ruta por línea, ej.: /img/obra-1.jpg. La primera es la foto principal.',
    ancho: true,
  },
])
</script>

<template>
  <div class="contenedor">
    <TablaCrud
      titulo="Proyectos"
      descripcion="Trabajos realizados que aparecen en la página pública «Proyectos»."
      nombre-singular="proyecto"
      :servicio="projectService"
      :columnas="columnas"
      :campos="campos"
    />
  </div>
</template>
