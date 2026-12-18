<script setup>
// Solicitudes de cotización enviadas desde /cotizar.
// Aquí no se crean ni se editan los datos del cliente: solo se cambia el
// estado de la solicitud (PATCH, modifica un único campo) y se pueden eliminar (DELETE).
import { ref, computed, onMounted, useId } from 'vue'
import { quoteService } from '../../services/quoteService'
import { usePeticion } from '../../composables/usePeticion'
import { enlaceWhatsApp } from '../../data/empresa'
import EstadoPeticion from '../../components/EstadoPeticion.vue'

const ESTADOS = [
  { valor: 'pendiente', texto: 'Pendiente' },
  { valor: 'en-proceso', texto: 'En proceso' },
  { valor: 'atendida', texto: 'Atendida' },
]

const idFiltro = useId()

// GET /cotizaciones?_sort=fecha&_order=desc -> las más recientes primero
const { datos: solicitudes, cargando, error, ejecutar: cargar } = usePeticion(
  () => quoteService.listar({ _sort: 'fecha', _order: 'desc' }),
  { valorInicial: [] },
)
onMounted(cargar)

const filtro = ref('')
const visibles = computed(() =>
  filtro.value ? solicitudes.value.filter((s) => s.estado === filtro.value) : solicitudes.value,
)

function contar(estado) {
  return solicitudes.value.filter((s) => s.estado === estado).length
}

function formatearFecha(iso) {
  if (!iso) return 'Sin fecha'
  return new Date(iso).toLocaleString('es-BO', { dateStyle: 'medium', timeStyle: 'short' })
}

function mensajeWhatsApp(s) {
  return `Hola ${s.nombre}, le escribimos de PRESIV S.R.L. por su solicitud de cotización` +
    (s.servicio ? ` de ${s.servicio.toLowerCase()}` : '') + '.'
}

const aviso = ref('')
const errorAccion = ref('')
const ocupadoId = ref(null)

// PATCH /cotizaciones/:id  { estado }
async function cambiarEstado(solicitud, nuevoEstado) {
  const anterior = solicitud.estado
  solicitud.estado = nuevoEstado // se muestra el cambio de inmediato...
  ocupadoId.value = solicitud.id
  aviso.value = ''
  errorAccion.value = ''
  try {
    await quoteService.modificar(solicitud.id, { estado: nuevoEstado })
    const texto = ESTADOS.find((e) => e.valor === nuevoEstado)?.texto
    aviso.value = `La solicitud de ${solicitud.nombre} ahora está «${texto}».`
  } catch (e) {
    solicitud.estado = anterior // ...y se revierte si la API falla
    errorAccion.value = `No se pudo cambiar el estado. ${e.message}`
  } finally {
    ocupadoId.value = null
  }
}

// DELETE /cotizaciones/:id
async function eliminar(solicitud) {
  if (!window.confirm(`¿Eliminar la solicitud de ${solicitud.nombre}? Esta acción no se puede deshacer.`)) return
  ocupadoId.value = solicitud.id
  aviso.value = ''
  errorAccion.value = ''
  try {
    await quoteService.eliminar(solicitud.id)
    solicitudes.value = solicitudes.value.filter((s) => s.id !== solicitud.id)
    aviso.value = `Se eliminó la solicitud de ${solicitud.nombre}.`
  } catch (e) {
    errorAccion.value = `No se pudo eliminar la solicitud. ${e.message}`
  } finally {
    ocupadoId.value = null
  }
}
</script>

<template>
  <div class="contenedor">
    <div class="cabecera">
      <div>
        <h1 class="cabecera__titulo">Solicitudes de cotización</h1>
        <p class="cabecera__texto">Pedidos enviados por clientes desde la página «Solicitar cotización».</p>
      </div>

      <div class="filtro">
        <label :for="idFiltro" class="filtro__etiqueta">Mostrar</label>
        <select :id="idFiltro" v-model="filtro">
          <option value="">Todas ({{ solicitudes.length }})</option>
          <option v-for="e in ESTADOS" :key="e.valor" :value="e.valor">{{ e.texto }} ({{ contar(e.valor) }})</option>
        </select>
      </div>
    </div>

    <p class="aviso" role="status" aria-live="polite" :class="{ 'aviso--visible': aviso }">{{ aviso }}</p>
    <p v-if="errorAccion" class="error" role="alert">{{ errorAccion }}</p>

    <EstadoPeticion
      :cargando="cargando"
      :error="error"
      :vacio="!visibles.length"
      :texto-vacio="filtro ? 'No hay solicitudes con ese estado.' : 'Todavía no llegaron solicitudes de cotización.'"
      texto-cargando="Cargando solicitudes…"
      @reintentar="cargar"
    >
      <ul class="lista">
        <li v-for="s in visibles" :key="s.id" class="solicitud" :class="`solicitud--${s.estado}`">
          <div class="solicitud__cabecera">
            <div>
              <h2 class="solicitud__nombre">{{ s.nombre }}</h2>
              <p class="solicitud__fecha">
                <time :datetime="s.fecha">{{ formatearFecha(s.fecha) }}</time> · Solicitud N.º {{ s.id }}
              </p>
            </div>
            <label class="solicitud__estado">
              <span class="sr-only">Estado de la solicitud de {{ s.nombre }}</span>
              <select
                :value="s.estado"
                :disabled="ocupadoId === s.id"
                @change="cambiarEstado(s, $event.target.value)"
              >
                <option v-for="e in ESTADOS" :key="e.valor" :value="e.valor">{{ e.texto }}</option>
              </select>
            </label>
          </div>

          <dl class="solicitud__datos">
            <div><dt>Servicio</dt><dd>{{ s.servicio || '—' }}</dd></div>
            <div><dt>Ubicación</dt><dd>{{ s.ubicacion || '—' }}</dd></div>
            <div>
              <dt>Teléfono</dt>
              <dd><a :href="`tel:+591${s.telefono}`">{{ s.telefono }}</a></dd>
            </div>
            <div>
              <dt>Correo</dt>
              <dd>
                <a v-if="s.correo" :href="`mailto:${s.correo}`">{{ s.correo }}</a>
                <span v-else>—</span>
              </dd>
            </div>
            <div class="solicitud__ancho"><dt>Descripción del trabajo</dt><dd>{{ s.descripcion || '—' }}</dd></div>
            <div v-if="s.mensaje" class="solicitud__ancho"><dt>Mensaje adicional</dt><dd>{{ s.mensaje }}</dd></div>
          </dl>

          <div class="solicitud__acciones">
            <a
              :href="enlaceWhatsApp(s.telefono, mensajeWhatsApp(s))"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--oscuro btn--chico"
            >
              Responder por WhatsApp <span class="sr-only">a {{ s.nombre }} (se abre en una pestaña nueva)</span>
            </a>
            <button
              type="button"
              class="btn btn--peligro btn--chico"
              :disabled="ocupadoId === s.id"
              @click="eliminar(s)"
            >
              Eliminar <span class="sr-only">solicitud de {{ s.nombre }}</span>
            </button>
          </div>
        </li>
      </ul>
    </EstadoPeticion>
  </div>
</template>

<style scoped>
.cabecera {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--esp-2);
}

.cabecera__titulo {
  margin: 0;
  font-size: clamp(2rem, 4vw, 2.5rem);
}

.cabecera__texto {
  margin: var(--esp-1) 0 0;
  color: var(--c-acero);
}

.filtro {
  display: flex;
  align-items: center;
  gap: var(--esp-1);
}

.filtro__etiqueta {
  font-family: var(--f-titulos);
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

select {
  min-height: 44px;
  padding: 0.4rem 0.75rem;
  border: 2px solid var(--c-acero);
  border-radius: var(--radio);
  background: var(--c-blanco);
}

.aviso {
  margin: var(--esp-3) 0 0;
}

.aviso--visible {
  padding: var(--esp-2);
  border-left: 6px solid #067647;
  background: #ECFDF3;
  color: #054F31;
  font-weight: 600;
}

.error {
  margin: var(--esp-2) 0 0;
  padding: var(--esp-2);
  border-left: 6px solid #B42318;
  background: #FEF3F2;
  color: #B42318;
  font-weight: 600;
}

.lista {
  display: grid;
  gap: var(--esp-3);
  margin-top: var(--esp-3);
}

/* El color del borde izquierdo indica el estado */
.solicitud {
  padding: var(--esp-3);
  background: var(--c-blanco);
  border: 1px solid var(--c-borde);
  border-left: 8px solid var(--c-amarillo);
}

.solicitud--en-proceso {
  border-left-color: #1D4ED8;
}

.solicitud--atendida {
  border-left-color: #067647;
}

.solicitud__cabecera {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--esp-2);
}

.solicitud__nombre {
  margin: 0;
  font-size: 1.5rem;
}

.solicitud__fecha {
  margin: 0.25rem 0 0;
  font-size: 0.9375rem;
  color: var(--c-acero);
}

.solicitud__datos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--esp-2);
  margin: var(--esp-3) 0 0;
}

.solicitud__ancho {
  grid-column: 1 / -1;
}

.solicitud__datos dt {
  font-family: var(--f-titulos);
  font-size: 0.9375rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--c-acero);
}

.solicitud__datos dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.solicitud__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--esp-1);
  margin-top: var(--esp-3);
}
</style>
