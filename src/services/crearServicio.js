import api from './api'

// Fábrica de servicios CRUD: los cuatro recursos de la API (maquinarias, servicios,
// proyectos y cotizaciones) usan las mismas operaciones, así que las escribimos
// una sola vez y las reutilizamos. Cada función devuelve directamente los datos.
export function crearServicio(recurso) {
  const ruta = `/${recurso}`

  return {
    // GET /recurso            -> lista (params permite filtrar u ordenar)
    async listar(params = {}) {
      const { data } = await api.get(ruta, { params })
      return data
    },

    // GET /recurso/:id        -> un registro
    async obtener(id) {
      const { data } = await api.get(`${ruta}/${id}`)
      return data
    },

    // POST /recurso           -> crea un registro
    async crear(registro) {
      const { data } = await api.post(ruta, registro)
      return data
    },

    // PUT /recurso/:id        -> reemplaza el registro completo
    async actualizar(id, registro) {
      const { data } = await api.put(`${ruta}/${id}`, registro)
      return data
    },

    // PATCH /recurso/:id      -> modifica solo algunos campos
    async modificar(id, cambios) {
      const { data } = await api.patch(`${ruta}/${id}`, cambios)
      return data
    },

    // DELETE /recurso/:id     -> elimina el registro
    async eliminar(id) {
      await api.delete(`${ruta}/${id}`)
    },
  }
}
