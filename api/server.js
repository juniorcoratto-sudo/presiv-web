// Servidor de la API para producción (Render).
// En desarrollo se sigue usando "npm run api" (JSON Server con --watch).
//
// Diferencia clave: Render asigna el puerto en la variable de entorno PORT,
// por eso no se puede fijar 3000 como en desarrollo.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import jsonServer from 'json-server'

const carpeta = path.dirname(fileURLToPath(import.meta.url))

const server = jsonServer.create()
const router = jsonServer.router(path.join(carpeta, 'db.json'))

// defaults(): registro de peticiones, CORS (permite que la página en Netlify,
// que está en otro dominio, consulte la API) y respuesta a preflight OPTIONS.
server.use(jsonServer.defaults())
server.use(router)

const PORT = process.env.PORT || 3000
server.listen(PORT, () => {
  console.log(`API de PRESIV escuchando en el puerto ${PORT}`)
})
