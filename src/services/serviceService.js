import { crearServicio } from './crearServicio'

const base = crearServicio('servicios')

// Endpoints: /servicios
// listar() se sobrescribe para devolverlos siempre en el orden definido por la empresa.
export const serviceService = {
  ...base,
  listar: (params = {}) => base.listar({ _sort: 'orden', _order: 'asc', ...params }),
}
