<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import PageHeader from '../components/PageHeader.vue'
import QuoteForm from '../components/QuoteForm.vue'
import EstadoPeticion from '../components/EstadoPeticion.vue'
import BotonWhatsApp from '../components/BotonWhatsApp.vue'
import { usePeticion } from '../composables/usePeticion'
import { serviceService } from '../services/serviceService'
import { empresa, enlaceTelefono } from '../data/empresa'

const route = useRoute()

// Las opciones del campo "Servicio" salen de la API: si se agrega un servicio
// desde el panel administrativo, aparece aquí sin tocar el código.
const { datos: servicios, cargando, error, ejecutar } = usePeticion(
  () => serviceService.listar(),
  { valorInicial: [] },
)
onMounted(ejecutar)

const nombresServicios = computed(() => servicios.value.map((s) => s.nombre))

// /cotizar?servicio=Desmontes -> el formulario abre con "Desmontes" elegido
const servicioInicial = computed(() => String(route.query.servicio || ''))

const pasos = [
  'Complete el formulario con los datos del trabajo.',
  'Revisamos su solicitud y, si hace falta, le llamamos para aclarar detalles.',
  'Le enviamos la cotización por teléfono o WhatsApp.',
]
</script>

<template>
  <PageHeader
    antetitulo="Sin compromiso"
    titulo="Solicitar cotización"
    texto="Cuéntenos qué trabajo necesita y le responderemos con una cotización."
  />

  <section class="seccion seccion--gris">
    <div class="contenedor diseno">
      <div class="diseno__formulario">
        <EstadoPeticion
          :cargando="cargando"
          :error="error"
          :vacio="false"
          texto-cargando="Preparando el formulario…"
          @reintentar="ejecutar"
        >
          <div class="caja">
            <QuoteForm
              :servicios="nombresServicios"
              :servicio-inicial="servicioInicial"
            />
          </div>
        </EstadoPeticion>
      </div>

      <aside class="diseno__lateral" aria-labelledby="pasos-titulo">
        <div class="lateral-bloque">
          <h2 id="pasos-titulo">¿Cómo funciona?</h2>
          <ol class="pasos">
            <li v-for="(p, i) in pasos" :key="i">
              <span class="pasos__numero" aria-hidden="true">{{ i + 1 }}</span>
              <span>{{ p }}</span>
            </li>
          </ol>
        </div>

        <div class="lateral-bloque lateral-bloque--oscuro">
          <h2>¿Prefiere hablar directamente?</h2>
          <p>Llámenos o escríbanos:</p>
          <ul class="telefonos">
            <li v-for="t in empresa.telefonos" :key="t">
              <a :href="enlaceTelefono(t)">{{ t }}</a>
            </li>
          </ul>
          <BotonWhatsApp :numero="empresa.whatsapp[0]" texto="WhatsApp" />
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.diseno {
  display: grid;
  gap: var(--esp-4);
  align-items: start;
}

.caja {
  padding: var(--esp-4) var(--esp-3);
  background: var(--c-blanco);
  border-top: 6px solid var(--c-amarillo);
}

.diseno__lateral {
  display: grid;
  gap: var(--esp-3);
}

.lateral-bloque {
  padding: var(--esp-3);
  background: var(--c-blanco);
}

.lateral-bloque h2 {
  font-size: 1.5rem;
}

.lateral-bloque--oscuro {
  background: var(--c-tinta);
  color: var(--c-blanco);
}

.lateral-bloque--oscuro p {
  color: #C9CED4;
}

.pasos {
  display: grid;
  gap: var(--esp-2);
}

.pasos li {
  display: flex;
  gap: var(--esp-2);
  align-items: flex-start;
}

.pasos__numero {
  flex: 0 0 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--c-amarillo);
  color: var(--c-tinta);
  font-family: var(--f-titulos);
  font-weight: 800;
}

.telefonos {
  display: grid;
  gap: 0.25rem;
  margin-bottom: var(--esp-2);
}

.telefonos a {
  font-family: var(--f-titulos);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--c-blanco);
  text-decoration: none;
  border-bottom: 3px solid var(--c-amarillo);
}

@media (min-width: 1000px) {
  .diseno {
    grid-template-columns: 2fr 1fr;
  }

  .diseno__lateral {
    position: sticky;
    top: 100px;
  }

  .caja {
    padding: var(--esp-5);
  }
}
</style>
