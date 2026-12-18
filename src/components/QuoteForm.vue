<script setup>
import { reactive, ref, computed, nextTick } from 'vue'
import CampoFormulario from './CampoFormulario.vue'
import BotonWhatsApp from './BotonWhatsApp.vue'
import { quoteService } from '../services/quoteService'
import { empresa } from '../data/empresa'
import {
  requerido,
  longitudMinima,
  telefonoBoliviano,
  correoOpcional,
  normalizarTelefono,
  primerError,
} from '../utils/validaciones'

const props = defineProps({
  // Nombres de los servicios disponibles (vienen de la API)
  servicios: { type: Array, required: true },
  // Servicio preseleccionado, p. ej. desde /cotizar?servicio=Desmontes
  servicioInicial: { type: String, default: '' },
})

const vacio = () => ({
  nombre: '',
  telefono: '',
  correo: '',
  servicio: props.servicios.includes(props.servicioInicial) ? props.servicioInicial : '',
  ubicacion: '',
  descripcion: '',
  mensaje: '',
  sitioWeb: '', // campo trampa (honeypot): las personas no lo ven; los bots suelen llenarlo
})

const form = reactive(vacio())
const errores = reactive({})
const tocados = reactive({}) // campos que el usuario ya visitó
const enviando = ref(false)
const errorEnvio = ref('')
const enviada = ref(null) // la solicitud guardada, para el mensaje de éxito
const resumenError = ref(null)
const mensajeExito = ref(null)
const intentoEnviar = ref(false) // true después del primer clic en "Enviar"

// Reglas de cada campo
const reglas = {
  nombre: (v) => primerError(requerido(v, 'su nombre'), longitudMinima(v, 3, 'El nombre')),
  telefono: (v) => primerError(requerido(v, 'un número de teléfono'), telefonoBoliviano(v)),
  correo: (v) => correoOpcional(v),
  servicio: (v) => (v ? '' : 'Seleccione el servicio que necesita.'),
  ubicacion: (v) => primerError(requerido(v, 'la ubicación del trabajo'), longitudMinima(v, 3, 'La ubicación')),
  descripcion: (v) => primerError(requerido(v, 'una descripción del trabajo'), longitudMinima(v, 15, 'La descripción')),
  mensaje: () => '',
}

function validarCampo(campo) {
  errores[campo] = reglas[campo](form[campo])
}

// Valida al salir del campo (blur), no mientras escribe: es menos molesto
function alSalir(campo) {
  tocados[campo] = true
  validarCampo(campo)
}

// Si el campo ya mostró un error, se revalida al escribir para que desaparezca al corregirlo
function alEscribir(campo) {
  if (tocados[campo]) validarCampo(campo)
}

const camposConError = computed(() => Object.keys(reglas).filter((c) => errores[c]))

async function enviar() {
  intentoEnviar.value = true
  errorEnvio.value = ''
  Object.keys(reglas).forEach((c) => {
    tocados[c] = true
    validarCampo(c)
  })

  if (camposConError.value.length) {
    // Llevar el foco al resumen de errores para que el usuario sepa qué corregir
    await nextTick()
    resumenError.value?.focus()
    return
  }

  // Si el campo trampa tiene texto, fingimos éxito sin guardar nada
  if (form.sitioWeb) {
    enviada.value = { nombre: form.nombre }
    return
  }

  enviando.value = true
  try {
    const { sitioWeb, ...datos } = form
    enviada.value = await quoteService.crear({
      ...datos,
      nombre: datos.nombre.trim(),
      telefono: normalizarTelefono(datos.telefono),
      correo: datos.correo.trim(),
      ubicacion: datos.ubicacion.trim(),
      descripcion: datos.descripcion.trim(),
      mensaje: datos.mensaje.trim(),
      estado: 'pendiente',
      fecha: new Date().toISOString(),
    })
  } catch (e) {
    errorEnvio.value = `${e.message} Sus datos no se perdieron: puede intentar de nuevo.`
    return
  } finally {
    enviando.value = false
  }

  // Éxito: llevar el foco al mensaje de confirmación
  await nextTick()
  mensajeExito.value?.focus()
}

function nuevaSolicitud() {
  intentoEnviar.value = false
  Object.assign(form, vacio())
  Object.keys(errores).forEach((k) => delete errores[k])
  Object.keys(tocados).forEach((k) => delete tocados[k])
  enviada.value = null
}

const etiquetas = {
  nombre: 'Nombre',
  telefono: 'Teléfono',
  correo: 'Correo',
  servicio: 'Servicio',
  ubicacion: 'Ubicación',
  descripcion: 'Descripción',
}

// Texto para continuar la conversación por WhatsApp después de enviar
const mensajeWhatsApp = computed(() =>
  enviada.value
    ? `Hola PRESIV, soy ${enviada.value.nombre}. Acabo de enviar una solicitud de cotización por la web` +
      (enviada.value.servicio ? ` para ${enviada.value.servicio.toLowerCase()}` : '') +
      (enviada.value.id ? ` (n.º ${enviada.value.id})` : '') + '.'
    : '',
)
</script>

<template>
  <!-- Estado de éxito -->
  <div v-if="enviada" ref="mensajeExito" class="exito" role="status" tabindex="-1">
    <span class="exito__icono" aria-hidden="true">✓</span>
    <h2>¡Solicitud enviada!</h2>
    <p>
      Gracias, {{ enviada.nombre }}. Recibimos su solicitud
      <strong v-if="enviada.id">n.º {{ enviada.id }}</strong>
      y nos comunicaremos con usted al número que indicó.
    </p>
    <div class="exito__acciones">
      <BotonWhatsApp
        :numero="empresa.whatsapp[0]"
        :mensaje="mensajeWhatsApp"
        texto="Avisar por WhatsApp"
      />
      <button type="button" class="btn btn--contorno-oscuro" @click="nuevaSolicitud">
        Enviar otra solicitud
      </button>
    </div>
  </div>

  <!-- Formulario -->
  <form v-else class="formulario" novalidate @submit.prevent="enviar">
    <p class="formulario__nota">Los campos con <span aria-hidden="true">*</span><span class="sr-only">asterisco</span> son obligatorios.</p>

    <!-- Resumen de errores: aparece al intentar enviar con campos incompletos -->
    <div
      v-if="intentoEnviar && camposConError.length"
      ref="resumenError"
      class="aviso aviso--error"
      role="alert"
      tabindex="-1"
    >
      <p><strong>Revise {{ camposConError.length === 1 ? 'el siguiente campo' : `los ${camposConError.length} campos marcados` }}:</strong></p>
      <ul>
        <li v-for="c in camposConError" :key="c">{{ etiquetas[c] }}: {{ errores[c] }}</li>
      </ul>
    </div>

    <div class="formulario__grilla">
      <CampoFormulario v-slot="{ id, describedby, invalido }" etiqueta="Nombre completo" obligatorio :error="errores.nombre">
        <input
          :id="id"
          v-model="form.nombre"
          type="text"
          name="nombre"
          autocomplete="name"
          maxlength="80"
          required
          :aria-invalid="invalido"
          :aria-describedby="describedby"
          @blur="alSalir('nombre')"
          @input="alEscribir('nombre')"
        />
      </CampoFormulario>

      <CampoFormulario
        v-slot="{ id, describedby, invalido }"
        etiqueta="Teléfono / celular"
        obligatorio
        ayuda="Le llamaremos o escribiremos por WhatsApp a este número."
        :error="errores.telefono"
      >
        <input
          :id="id"
          v-model="form.telefono"
          type="tel"
          name="telefono"
          inputmode="tel"
          autocomplete="tel"
          maxlength="20"
          placeholder="Ej.: 71234567"
          required
          :aria-invalid="invalido"
          :aria-describedby="describedby"
          @blur="alSalir('telefono')"
          @input="alEscribir('telefono')"
        />
      </CampoFormulario>

      <CampoFormulario v-slot="{ id, describedby, invalido }" etiqueta="Correo electrónico" :error="errores.correo">
        <input
          :id="id"
          v-model="form.correo"
          type="email"
          name="correo"
          autocomplete="email"
          maxlength="100"
          :aria-invalid="invalido"
          :aria-describedby="describedby"
          @blur="alSalir('correo')"
          @input="alEscribir('correo')"
        />
      </CampoFormulario>

      <CampoFormulario v-slot="{ id, describedby, invalido }" etiqueta="Servicio solicitado" obligatorio :error="errores.servicio">
        <select
          :id="id"
          v-model="form.servicio"
          name="servicio"
          required
          :aria-invalid="invalido"
          :aria-describedby="describedby"
          @blur="alSalir('servicio')"
          @change="alSalir('servicio')"
        >
          <option value="" disabled>Seleccione un servicio…</option>
          <option v-for="s in servicios" :key="s" :value="s">{{ s }}</option>
        </select>
      </CampoFormulario>

      <CampoFormulario
        v-slot="{ id, describedby, invalido }"
        class="formulario__ancho"
        etiqueta="Ubicación del trabajo"
        obligatorio
        ayuda="Comunidad, propiedad o zona. Ej.: San Ignacio de Velasco, propiedad a 20 km por el camino a…"
        :error="errores.ubicacion"
      >
        <input
          :id="id"
          v-model="form.ubicacion"
          type="text"
          name="ubicacion"
          maxlength="150"
          required
          :aria-invalid="invalido"
          :aria-describedby="describedby"
          @blur="alSalir('ubicacion')"
          @input="alEscribir('ubicacion')"
        />
      </CampoFormulario>

      <CampoFormulario
        v-slot="{ id, describedby, invalido }"
        class="formulario__ancho"
        etiqueta="Descripción del trabajo"
        obligatorio
        ayuda="Tamaño aproximado del terreno (hectáreas o metros), tipo de vegetación, qué espera lograr."
        :error="errores.descripcion"
      >
        <textarea
          :id="id"
          v-model="form.descripcion"
          name="descripcion"
          maxlength="1000"
          rows="4"
          required
          :aria-invalid="invalido"
          :aria-describedby="describedby"
          @blur="alSalir('descripcion')"
          @input="alEscribir('descripcion')"
        ></textarea>
      </CampoFormulario>

      <CampoFormulario v-slot="{ id, describedby }" class="formulario__ancho" etiqueta="Mensaje adicional">
        <textarea
          :id="id"
          v-model="form.mensaje"
          name="mensaje"
          maxlength="1000"
          rows="3"
          :aria-describedby="describedby"
        ></textarea>
      </CampoFormulario>
    </div>

    <!-- Campo trampa: oculto para las personas y para los lectores de pantalla -->
    <div class="trampa" aria-hidden="true">
      <label for="sitio-web">No llenar este campo</label>
      <input id="sitio-web" v-model="form.sitioWeb" type="text" name="sitio_web" tabindex="-1" autocomplete="off" />
    </div>

    <!-- Error al enviar (por ejemplo, la API no responde) -->
    <div v-if="errorEnvio" class="aviso aviso--error" role="alert">
      <p>{{ errorEnvio }}</p>
    </div>

    <button type="submit" class="btn btn--primario formulario__enviar" :disabled="enviando" :aria-busy="enviando">
      <span v-if="enviando" class="giro" aria-hidden="true"></span>
      {{ enviando ? 'Enviando…' : 'Enviar solicitud' }}
    </button>
  </form>
</template>

<style scoped>
.formulario {
  display: flex;
  flex-direction: column;
  gap: var(--esp-3);
}

.formulario__nota {
  margin: 0;
  color: var(--c-acero);
}

.formulario__grilla {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--esp-3);
}

@media (min-width: 720px) {
  .formulario__grilla {
    grid-template-columns: 1fr 1fr;
  }

  .formulario__ancho {
    grid-column: 1 / -1;
  }
}

.formulario__enviar {
  align-self: flex-start;
  min-width: 240px;
}

.formulario__enviar:disabled {
  opacity: 0.7;
  cursor: progress;
}

.aviso {
  padding: var(--esp-2) var(--esp-3);
  border-left: 6px solid;
  outline: none;
}

.aviso p {
  margin: 0;
}

.aviso ul {
  margin-top: var(--esp-1);
  padding-left: 1.2rem;
  list-style: disc;
}

.aviso--error {
  border-color: #B42318;
  background: #FEF3F2;
  color: #7A271A;
}

.trampa {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.giro {
  width: 18px;
  height: 18px;
  border: 3px solid rgba(18, 24, 31, 0.3);
  border-top-color: var(--c-tinta);
  border-radius: 50%;
  animation: girar 0.8s linear infinite;
}

@keyframes girar {
  to { transform: rotate(360deg); }
}

/* ---------- Éxito ---------- */
.exito {
  padding: var(--esp-2) 0;
  outline: none;
}

.exito__icono {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  margin-bottom: var(--esp-2);
  border-radius: 50%;
  background: #25D366;
  color: var(--c-tinta);
  font-size: 1.75rem;
  font-weight: 700;
}

.exito p {
  max-width: 52ch;
  font-size: 1.125rem;
}

.exito__acciones {
  display: flex;
  flex-wrap: wrap;
  gap: var(--esp-2);
  margin-top: var(--esp-3);
}

.btn--contorno-oscuro {
  border-color: var(--c-tinta);
  background: transparent;
  color: var(--c-tinta);
}

.btn--contorno-oscuro:hover {
  background: var(--c-tinta);
  color: var(--c-blanco);
}
</style>
