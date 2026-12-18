# API REST de PRESIV S.R.L.

API simulada con **JSON Server 0.17.4**. Los datos se guardan en `api/db.json`.

- URL en desarrollo: `http://localhost:3000`
- URL en producción: la que se configure en la variable `VITE_API_URL` (etapa 9)
- Formato: JSON (`Content-Type: application/json`)

## Cómo iniciarla

```
npm run api
```

## Recursos

| Recurso | Descripción |
|---|---|
| `/servicios` | Servicios que ofrece la empresa |
| `/maquinarias` | Inventario de equipos |
| `/proyectos` | Trabajos realizados |
| `/cotizaciones` | Solicitudes de cotización enviadas por clientes |

Cada recurso admite las mismas operaciones:

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/{recurso}` | Lista todos los registros |
| GET | `/{recurso}/{id}` | Obtiene un registro |
| POST | `/{recurso}` | Crea un registro (el `id` lo asigna la API) |
| PUT | `/{recurso}/{id}` | Reemplaza un registro completo |
| PATCH | `/{recurso}/{id}` | Modifica solo los campos enviados |
| DELETE | `/{recurso}/{id}` | Elimina un registro |

### Parámetros de consulta útiles

| Ejemplo | Qué hace |
|---|---|
| `/servicios?_sort=orden&_order=asc` | Ordena por un campo |
| `/maquinarias?tipo=Oruga` | Filtra por el valor exacto de un campo |
| `/maquinarias?q=volvo` | Búsqueda de texto en todos los campos |
| `/cotizaciones?_page=1&_limit=10` | Paginación |

## Campos de cada recurso

**servicios**: `id`, `nombre`, `descripcion`, `imagen`, `imagenReferencial` (true si la foto es ilustrativa), `imagenCredito` (autor y licencia de la imagen referencial), `orden`

**maquinarias**: `id`, `nombre`, `tipo` (Oruga, Tractor, Implemento), `marca`, `modelo`, `descripcion`, `foto`, `disponibilidad`
Los campos vacíos (`""`) indican un dato todavía no confirmado; la interfaz no los muestra.

**proyectos**: `id`, `nombre`, `ubicacion`, `servicio`, `descripcion`, `fotos` (lista de rutas)

**cotizaciones**: `id`, `nombre`, `telefono`, `correo`, `servicio`, `ubicacion`, `descripcion`, `mensaje`, `estado`, `fecha`
`estado` puede ser `pendiente` (al crearse), `en-proceso` o `atendida`; el panel lo cambia con `PATCH /cotizaciones/{id}`.

## Ejemplos

### GET /maquinarias?tipo=Oruga

Respuesta `200 OK`:

```json
[
  { "id": 1, "nombre": "Oruga D14", "tipo": "Oruga", "marca": "", "modelo": "D14", "descripcion": "Tractor de orugas para desmontes, nivelación y movimiento de tierras.", "foto": "", "disponibilidad": "" },
  { "id": 2, "nombre": "Oruga D14", "tipo": "Oruga", "marca": "", "modelo": "D14", "descripcion": "Tractor de orugas para desmontes, nivelación y movimiento de tierras.", "foto": "", "disponibilidad": "" },
  { "id": 3, "nombre": "Oruga D50", "tipo": "Oruga", "marca": "", "modelo": "D50", "descripcion": "Tractor de orugas para desmontes, nivelación y movimiento de tierras.", "foto": "", "disponibilidad": "" }
]
```

### POST /cotizaciones

Solicitud:

```json
{
  "nombre": "Juan Pérez",
  "telefono": "70000000",
  "servicio": "Desmontes",
  "estado": "pendiente"
}
```

Respuesta `201 Created`:

```json
{
  "nombre": "Juan Pérez",
  "telefono": "70000000",
  "servicio": "Desmontes",
  "estado": "pendiente",
  "id": 1
}
```

### PATCH /cotizaciones/1

Solicitud:

```json
{ "estado": "atendida" }
```

Respuesta `200 OK`: el registro completo con `"estado": "atendida"`.

### DELETE /cotizaciones/1

Respuesta `200 OK` con cuerpo `{}`. Un GET posterior a `/cotizaciones/1` responde `404 Not Found`.

> Los ejemplos anteriores se comprobaron el 16/12/2026 contra JSON Server local, sobre una copia de `db.json`.

## Uso desde el frontend

Las peticiones están centralizadas en `src/services/`:

| Archivo | Recurso |
|---|---|
| `api.js` | Cliente Axios (URL base, tiempo límite, mensajes de error en español) |
| `crearServicio.js` | Fábrica con `listar`, `obtener`, `crear`, `actualizar`, `modificar`, `eliminar` |
| `serviceService.js` | `/servicios` (ordenados por `orden`) |
| `machineryService.js` | `/maquinarias` |
| `projectService.js` | `/proyectos` |
| `quoteService.js` | `/cotizaciones` |
