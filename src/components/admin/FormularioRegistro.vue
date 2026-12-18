<script setup>
// Formulario genérico del panel: se arma a partir de una lista de "campos",
// así el mismo componente sirve para maquinaria, servicios y proyectos.
//
// Cada campo se describe con un objeto:
//   { clave: 'nombre', etiqueta: 'Nombre', tipo: 'texto', obligatorio: true, minimo: 3 }
// Tipos: texto | textarea | numero | select | checkbox | lista
//   - select:  necesita "opciones" (lista de textos)
//   - lista:   un valor por línea; se guarda como arreglo (ej.: las fotos de un proyecto)
import { reactive, ref, nextTick, useId } from 'vue'
import CampoFormulario from '../CampoFormulario.vue'
import { requerido, longitudMinima, enteroNoNegativo, primerError } from '../../utils/validaciones'

const props = defineProps({
  campos: { type: Array, required: true },
  // Registro a editar; null significa "nuevo registro"
  registro: { type: Object, default: null },
  guardando: { type: Boolean, default: false },
  errorGuardar: { type: String, default: '' },
})

const emit = defineEmits(['guardar', 'cancelar'])

const uid = useId()
const formEl = ref(null)

// Valor inicial de cada campo: el del registro (si se edita) o vacío
function valorInicial(campo) {
  const valor = props.registro?.[campo.clave]
  if (campo.tipo === 'checkbox') return Boolean(valor)
  if (campo.tipo === 'lista') return (valor || []).join('\n')
  return valor ?? ''
}

const form = reactive(Object.fromEntries(props.campos.map((c) => [c.clave, valorInicial(c)])))
const errores = reactive({})
const tocados = reactive({})

function validarCampo(campo) {
  const valor = form[campo.clave]
  let error = ''

  if (campo.tipo !== 'checkbox') {
    error = primerError(
      campo.obligatorio
        ? campo.tipo === 'select'
          ? (valor ? '' : `Seleccione «${campo.etiqueta}».`)
          : requerido(valor, `«${campo.etiqueta}»`)
        : '',
      campo.minimo ? longitudMinima(valor, campo.minimo, campo.etiqueta) : '',
      campo.tipo === 'numero' ? enteroNoNegativo(valor, campo.etiqueta) : '',
    )
  }

  errores[campo.clave] = error
  return error
}

// Igual que en la cotización: se valida al salir del campo,
// y si ya tenía error, también mientras se escribe.
function alSalir(campo) {
  tocados[campo.clave] = true
  validarCampo(campo)
}

function alEscribir(campo) {
  if (tocados[campo.clave]) validarCampo(campo)
}

// Convierte lo escrito al formato que guarda la API
function datosLimpios() {
  const datos = {}
  for (const campo of props.campos) {
    let valor = form[campo.clave]
    if (campo.tipo === 'lista') {
      valor = valor.split('\n').map((linea) => linea.trim()).filter(Boolean)
    } else if (campo.tipo === 'numero') {
      valor = valor === '' ? null : Number(valor)
    } else if (typeof valor === 'string') {
      valor = valor.trim()
    }
    datos[campo.clave] = valor
  }
  return datos
}

async function enviar() {
  props.campos.forEach((c) => {
    tocados[c.clave] = true
    validarCampo(c)
  })

  if (props.campos.some((c) => errores[c.clave])) {
    // Llevar el foco al primer campo con error
    await nextTick()
    formEl.value?.querySelector('[aria-invalid="true"]')?.focus()
    return
  }

  emit('guardar', datosLimpios())
}
</script>

<template>
  <form ref="formEl" class="registro" novalidate @submit.prevent="enviar">
    <div class="registro__campos">
      <template v-for="campo in campos" :key="campo.clave">
        <!-- Casilla de verificación: la etiqueta va al lado, no arriba -->
        <div v-if="campo.tipo === 'checkbox'" class="registro__check registro__ancho">
          <input
            :id="`${uid}-${campo.clave}`"
            v-model="form[campo.clave]"
            type="checkbox"
            :aria-describedby="campo.ayuda ? `${uid}-${campo.clave}-ayuda` : undefined"
          />
          <label :for="`${uid}-${campo.clave}`">{{ campo.etiqueta }}</label>
          <p v-if="campo.ayuda" :id="`${uid}-${campo.clave}-ayuda`" class="registro__ayuda">{{ campo.ayuda }}</p>
        </div>

        <CampoFormulario
          v-else
          v-slot="{ id, describedby, invalido }"
          :etiqueta="campo.etiqueta"
          :obligatorio="campo.obligatorio"
          :ayuda="campo.ayuda"
          :error="errores[campo.clave]"
          :class="{ registro__ancho: campo.ancho }"
        >
          <textarea
            v-if="campo.tipo === 'textarea' || campo.tipo === 'lista'"
            :id="id"
            v-model="form[campo.clave]"
            :rows="campo.tipo === 'lista' ? 3 : 4"
            :aria-describedby="describedby"
            :aria-invalid="invalido"
            @blur="alSalir(campo)"
            @input="alEscribir(campo)"
          ></textarea>

          <select
            v-else-if="campo.tipo === 'select'"
            :id="id"
            v-model="form[campo.clave]"
            :aria-describedby="describedby"
            :aria-invalid="invalido"
            @blur="alSalir(campo)"
            @change="alSalir(campo)"
          >
            <option value="" :disabled="campo.obligatorio">
              {{ campo.obligatorio ? 'Seleccione una opción…' : 'Sin indicar' }}
            </option>
            <option v-for="opcion in campo.opciones" :key="opcion" :value="opcion">{{ opcion }}</option>
          </select>

          <input
            v-else
            :id="id"
            v-model="form[campo.clave]"
            :type="campo.tipo === 'numero' ? 'number' : 'text'"
            :min="campo.tipo === 'numero' ? 0 : undefined"
            :step="campo.tipo === 'numero' ? 1 : undefined"
            :aria-describedby="describedby"
            :aria-invalid="invalido"
            @blur="alSalir(campo)"
            @input="alEscribir(campo)"
          />
        </CampoFormulario>
      </template>
    </div>

    <!-- Error al guardar (por ejemplo, la API no responde) -->
    <p v-if="errorGuardar" class="registro__error" role="alert">
      {{ errorGuardar }} Los datos del formulario no se perdieron.
    </p>

    <div class="registro__acciones">
      <button type="button" class="btn btn--secundario btn--chico" @click="emit('cancelar')">Cancelar</button>
      <button type="submit" class="btn btn--primario btn--chico" :disabled="guardando" :aria-busy="guardando">
        {{ guardando ? 'Guardando…' : 'Guardar' }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.registro__campos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--esp-3) var(--esp-2);
}

/* Campos que ocupan las dos columnas (descripciones, listas, casillas) */
.registro__ancho {
  grid-column: 1 / -1;
}

.registro__check {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 0 var(--esp-1);
  font-weight: 600;
}

.registro__check input {
  width: 22px;
  height: 22px;
  accent-color: var(--c-tinta);
}

.registro__ayuda {
  grid-column: 2;
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 400;
  color: var(--c-acero);
}

.registro__error {
  margin: var(--esp-3) 0 0;
  padding: var(--esp-2);
  border-left: 6px solid #B42318;
  background: #FEF3F2;
  color: #B42318;
  font-weight: 600;
}

/* Botones "pegados" al pie de la ventana: siempre visibles aunque el formulario
   sea más alto que la pantalla. --relleno-dialogo lo define la ventana (TablaCrud). */
.registro__acciones {
  position: sticky;
  bottom: calc(-1 * var(--relleno-dialogo, 0px));
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: var(--esp-1);
  margin: var(--esp-4) calc(-1 * var(--relleno-dialogo, 0px)) calc(-1 * var(--relleno-dialogo, 0px));
  padding: var(--esp-2) var(--relleno-dialogo, 0px);
  background: var(--c-blanco);
  border-top: 1px solid var(--c-borde);
}

@media (max-width: 640px) {
  .registro__campos {
    grid-template-columns: 1fr;
  }
}
</style>
