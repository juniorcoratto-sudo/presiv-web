import { ref } from 'vue'

// Composable reutilizable para cualquier petición a la API.
// Maneja los tres estados que toda vista necesita: cargando, error y datos.
//
// Uso:
//   const { datos, cargando, error, ejecutar } = usePeticion(() => machineryService.listar())
//   onMounted(ejecutar)
export function usePeticion(funcion, { valorInicial = null } = {}) {
  const datos = ref(valorInicial)
  const cargando = ref(false)
  const error = ref('')

  async function ejecutar(...args) {
    cargando.value = true
    error.value = ''
    try {
      datos.value = await funcion(...args)
      return datos.value
    } catch (e) {
      error.value = e.message
      return null
    } finally {
      cargando.value = false
    }
  }

  return { datos, cargando, error, ejecutar }
}
