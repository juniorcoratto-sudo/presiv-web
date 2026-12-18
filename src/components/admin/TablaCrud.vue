<script setup>
// Tabla CRUD reutilizable del panel administrativo.
// Recibe un servicio de la API (machineryService, serviceService, ...) y la
// descripción de columnas y campos; con eso resuelve las cuatro operaciones:
//   Leer     -> GET    /recurso       (al abrir la página)
//   Crear    -> POST   /recurso       (botón "Agregar")
//   Editar   -> PUT    /recurso/:id   (botón "Editar")
//   Eliminar -> DELETE /recurso/:id   (botón "Eliminar", pide confirmación)
import { ref, onMounted, nextTick, useId } from 'vue'
import { usePeticion } from '../../composables/usePeticion'
import EstadoPeticion from '../EstadoPeticion.vue'
import FormularioRegistro from './FormularioRegistro.vue'

const props = defineProps({
  titulo: { type: String, required: true },
  descripcion: { type: String, default: '' },
  servicio: { type: Object, required: true },
  // [{ clave: 'nombre', etiqueta: 'Nombre', formato?: (valor, registro) => texto }]
  columnas: { type: Array, required: true },
  // Campos del formulario (ver FormularioRegistro.vue)
  campos: { type: Array, required: true },
  // Para los textos: "equipo", "servicio", "proyecto"
  nombreSingular: { type: String, required: true },
})

const idTitulo = useId()

// ---------- Leer (GET) ----------
const { datos: registros, cargando, error, ejecutar: cargar } = usePeticion(
  () => props.servicio.listar(),
  { valorInicial: [] },
)
onMounted(cargar)

// Mensajes de resultado: "status" se anuncia en lectores de pantalla sin mover el foco
const aviso = ref('')
const errorAccion = ref('')

function mostrarValor(columna, registro) {
  const valor = registro[columna.clave]
  if (columna.formato) return columna.formato(valor, registro)
  if (typeof valor === 'boolean') return valor ? 'Sí' : 'No'
  if (Array.isArray(valor)) return valor.length ? `${valor.length}` : '—'
  return valor === '' || valor === null || valor === undefined ? '—' : valor
}

// ---------- Crear y editar (POST / PUT) en una ventana modal ----------
// Se usa <dialog> nativo: atrapa el foco, se cierra con Esc y al cerrarse
// devuelve el foco al botón que lo abrió (buena accesibilidad sin librerías).
const dialogo = ref(null)
const editando = ref(null) // registro que se edita, o null si es nuevo
const formularioAbierto = ref(false)
const claveFormulario = ref(0) // al cambiarla, el formulario se crea de cero
const guardando = ref(false)
const errorGuardar = ref('')

async function abrirFormulario(registro = null) {
  editando.value = registro
  errorGuardar.value = ''
  claveFormulario.value++
  formularioAbierto.value = true
  await nextTick()
  dialogo.value.showModal()
}

function cerrarFormulario() {
  dialogo.value.close()
}

function alCerrarDialogo() {
  formularioAbierto.value = false
  editando.value = null
}

async function guardar(datos) {
  guardando.value = true
  errorGuardar.value = ''
  aviso.value = ''
  errorAccion.value = ''

  try {
    if (editando.value) {
      const id = editando.value.id
      // PUT reemplaza el registro completo: se conservan los campos que el formulario no muestra
      const actualizado = await props.servicio.actualizar(id, { ...editando.value, ...datos })
      registros.value = registros.value.map((r) => (r.id === id ? { ...actualizado, id } : r))
      aviso.value = `Se guardaron los cambios de «${actualizado.nombre}».`
    } else {
      const nuevo = await props.servicio.crear(datos)
      registros.value = [...registros.value, nuevo]
      aviso.value = `Se agregó «${nuevo.nombre}».`
    }
    cerrarFormulario()
  } catch (e) {
    errorGuardar.value = e.message
  } finally {
    guardando.value = false
  }
}

// ---------- Eliminar (DELETE) ----------
const eliminandoId = ref(null)

async function eliminar(registro) {
  const confirmado = window.confirm(
    `¿Eliminar «${registro.nombre}»? Esta acción no se puede deshacer.`,
  )
  if (!confirmado) return

  eliminandoId.value = registro.id
  aviso.value = ''
  errorAccion.value = ''
  try {
    await props.servicio.eliminar(registro.id)
    registros.value = registros.value.filter((r) => r.id !== registro.id)
    aviso.value = `Se eliminó «${registro.nombre}».`
  } catch (e) {
    errorAccion.value = `No se pudo eliminar «${registro.nombre}». ${e.message}`
  } finally {
    eliminandoId.value = null
  }
}
</script>

<template>
  <section class="crud" :aria-labelledby="idTitulo">
    <div class="crud__cabecera">
      <div>
        <h1 :id="idTitulo" class="crud__titulo">{{ titulo }}</h1>
        <p v-if="descripcion" class="crud__descripcion">{{ descripcion }}</p>
      </div>
      <button type="button" class="btn btn--primario" @click="abrirFormulario()">
        <span aria-hidden="true">+</span> Agregar {{ nombreSingular }}
      </button>
    </div>

    <!-- Resultado de la última acción -->
    <p class="crud__aviso" role="status" aria-live="polite" :class="{ 'crud__aviso--visible': aviso }">
      {{ aviso }}
    </p>
    <p v-if="errorAccion" class="crud__error" role="alert">{{ errorAccion }}</p>

    <EstadoPeticion
      :cargando="cargando"
      :error="error"
      :vacio="!registros.length"
      :texto-vacio="`Todavía no hay registros. Use «Agregar ${nombreSingular}» para crear el primero.`"
      @reintentar="cargar"
    >
      <div class="crud__tabla-contenedor">
        <table class="crud__tabla">
          <caption class="sr-only">{{ titulo }}: {{ registros.length }} registros</caption>
          <thead>
            <tr>
              <th scope="col">N.º</th>
              <th v-for="columna in columnas" :key="columna.clave" scope="col">{{ columna.etiqueta }}</th>
              <th scope="col"><span class="sr-only">Acciones</span></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="registro in registros" :key="registro.id">
              <td data-etiqueta="N.º">{{ registro.id }}</td>
              <td v-for="columna in columnas" :key="columna.clave" :data-etiqueta="columna.etiqueta">
                {{ mostrarValor(columna, registro) }}
              </td>
              <td class="crud__acciones">
                <button
                  type="button"
                  class="btn btn--secundario btn--chico"
                  :aria-label="`Editar ${registro.nombre}`"
                  @click="abrirFormulario(registro)"
                >
                  Editar
                </button>
                <button
                  type="button"
                  class="btn btn--peligro btn--chico"
                  :aria-label="`Eliminar ${registro.nombre}`"
                  :disabled="eliminandoId === registro.id"
                  @click="eliminar(registro)"
                >
                  {{ eliminandoId === registro.id ? 'Eliminando…' : 'Eliminar' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </EstadoPeticion>

    <dialog ref="dialogo" class="crud__dialogo" :aria-labelledby="`${idTitulo}-dialogo`" @close="alCerrarDialogo">
      <template v-if="formularioAbierto">
        <div class="crud__dialogo-cabecera">
          <h2 :id="`${idTitulo}-dialogo`">
            {{ editando ? `Editar ${nombreSingular}` : `Agregar ${nombreSingular}` }}
          </h2>
          <button type="button" class="crud__cerrar" aria-label="Cerrar" @click="cerrarFormulario">✕</button>
        </div>
        <FormularioRegistro
          :key="claveFormulario"
          :campos="campos"
          :registro="editando"
          :guardando="guardando"
          :error-guardar="errorGuardar"
          @guardar="guardar"
          @cancelar="cerrarFormulario"
        />
      </template>
    </dialog>
  </section>
</template>

<style scoped>
.crud__cabecera {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--esp-2);
}

.crud__titulo {
  margin: 0;
  font-size: clamp(2rem, 4vw, 2.5rem);
}

.crud__descripcion {
  margin: var(--esp-1) 0 0;
  max-width: 60ch;
  color: var(--c-acero);
}

.crud__aviso {
  margin: var(--esp-3) 0 0;
}

.crud__aviso--visible {
  padding: var(--esp-2);
  border-left: 6px solid #067647;
  background: #ECFDF3;
  color: #054F31;
  font-weight: 600;
}

.crud__error {
  margin: var(--esp-2) 0 0;
  padding: var(--esp-2);
  border-left: 6px solid #B42318;
  background: #FEF3F2;
  color: #B42318;
  font-weight: 600;
}

/* ---------- Tabla ---------- */
.crud__tabla-contenedor {
  margin-top: var(--esp-3);
  overflow-x: auto;
  background: var(--c-blanco);
  border: 1px solid var(--c-borde);
  border-top: 4px solid var(--c-tinta);
}

.crud__tabla {
  width: 100%;
  border-collapse: collapse;
}

.crud__tabla th,
.crud__tabla td {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--c-borde);
  text-align: left;
  vertical-align: middle;
}

.crud__tabla th {
  font-family: var(--f-titulos);
  font-size: 1rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: var(--c-gris);
}

.crud__tabla tbody tr:hover {
  background: #FFFBEB;
}

.crud__acciones {
  display: flex;
  justify-content: flex-end;
  gap: var(--esp-1);
  white-space: nowrap;
}

/* ---------- Ventana modal ---------- */
.crud__dialogo {
  --relleno-dialogo: var(--esp-4);
  width: min(720px, calc(100% - 2rem));
  max-height: calc(100vh - 2rem);
  padding: var(--relleno-dialogo);
  border: none;
  border-top: 6px solid var(--c-amarillo);
  border-radius: var(--radio);
  box-shadow: 0 20px 50px rgb(0 0 0 / 0.3);
}

.crud__dialogo::backdrop {
  background: rgb(18 24 31 / 0.6);
}

.crud__dialogo-cabecera {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--esp-2);
  margin-bottom: var(--esp-3);
}

.crud__dialogo-cabecera h2 {
  margin: 0;
  font-size: 1.75rem;
}

.crud__cerrar {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border: none;
  background: var(--c-gris);
  font-size: 1.25rem;
  cursor: pointer;
}

.crud__cerrar:hover {
  background: var(--c-borde);
}

/* ---------- Móvil: cada fila se muestra como una tarjeta ---------- */
@media (max-width: 760px) {
  .crud__tabla thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }

  .crud__tabla tr {
    display: block;
    padding: var(--esp-2);
    border-bottom: 4px solid var(--c-gris);
  }

  .crud__tabla td {
    display: grid;
    grid-template-columns: 9rem 1fr;
    gap: var(--esp-1);
    padding: 0.35rem 0;
    border: none;
  }

  .crud__tabla td[data-etiqueta]::before {
    content: attr(data-etiqueta);
    font-family: var(--f-titulos);
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--c-acero);
  }

  .crud__acciones {
    display: flex !important;
    justify-content: flex-start;
    margin-top: var(--esp-1);
  }

  .crud__dialogo {
    --relleno-dialogo: var(--esp-3);
  }
}
</style>
