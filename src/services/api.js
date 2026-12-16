import axios from 'axios'

// Cliente HTTP centralizado: todas las peticiones del proyecto pasan por aquí.
// La URL base sale de la variable de entorno VITE_API_URL:
//   - desarrollo: .env.development  -> http://localhost:3000
//   - producción: variable configurada en Netlify/Vercel (etapa 9)
const baseURL = import.meta.env.VITE_API_URL

if (!baseURL) {
  console.error('Falta la variable VITE_API_URL. Revise el archivo .env correspondiente.')
}

const api = axios.create({
  baseURL,
  timeout: 10000, // 10 s: si la API no responde, mostramos un error en vez de esperar sin fin
  headers: { 'Content-Type': 'application/json' },
})

// Interceptor de respuestas: convierte cualquier error en un mensaje claro en español,
// para que las vistas solo tengan que mostrar error.message.
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    let mensaje = 'Ocurrió un error inesperado. Intente nuevamente.'

    if (error.code === 'ECONNABORTED') {
      mensaje = 'El servidor tardó demasiado en responder. Intente nuevamente.'
    } else if (!error.response) {
      mensaje = 'No se pudo conectar con el servidor. Verifique su conexión a internet.'
    } else if (error.response.status === 404) {
      mensaje = 'El registro solicitado no existe.'
    } else if (error.response.status >= 500) {
      mensaje = 'El servidor tuvo un problema. Intente más tarde.'
    }

    return Promise.reject(new Error(mensaje, { cause: error }))
  },
)

export default api
