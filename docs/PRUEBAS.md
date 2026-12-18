# Pruebas del proyecto PRESIV S.R.L.

Registro de las pruebas realizadas a la SPA y a la API REST, con su resultado.
Fecha de las pruebas: 17/12/2026.

- App publicada: https://presiv-web.netlify.app
- API publicada: https://presiv-web.onrender.com
- Repositorio: https://github.com/juniorcoratto-sudo/presiv-web

---

## 1. Auditoría Lighthouse

### Cómo se midió

- Herramienta: Lighthouse 13.9.0 (línea de comandos), con Microsoft Edge en modo *headless*.
- Configuración por defecto de Lighthouse: **emulación de celular** y red/CPU limitadas.
- Comando usado (en cmd, Windows):

```
set CHROME_PATH=C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe
npx lighthouse https://presiv-web.netlify.app/maquinaria --output=html --output-path=maquinaria.html
```

- Antes de medir se hizo una petición a la API para "despertarla" (el plan gratuito de Render
  la suspende tras 15 minutos sin uso; si no, la primera carga tarda más y altera el resultado).
- Los informes completos de producción están en [`docs/lighthouse/`](lighthouse/) (se abren con el navegador).

### Resultado final en producción

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | CLS | LCP |
|---|---|---|---|---|---|---|
| Inicio `/` | 88 | **100** | 100 | 100 | 0 | 3,6 s |
| Nosotros `/nosotros` | 89 | **100** | 100 | 100 | 0 | 3,2 s |
| Servicios `/servicios` | 91 | **100** | 100 | 100 | 0 | 3,1 s |
| Maquinaria `/maquinaria` | 90 | **100** | 100 | 100 | 0 | 3,4 s |
| Proyectos `/proyectos` | 90 | **100** | 100 | 100 | 0 | 3,3 s |
| Cotizar `/cotizar` | 97 | **100** | 100 | 100 | 0,033 | 2,0 s |
| Contacto `/contacto` | 96 | **100** | 100 | 100 | 0 | 2,0 s |
| Panel `/admin` | 97 | **100** | 100 | 63 (*) | 0,03 | 2,1 s |
| Panel `/admin/maquinaria` | 98 | **100** | 100 | 63 (*) | 0,005 | 1,7 s |
| Panel `/admin/solicitudes` | 96 | **100** | 100 | 63 (*) | 0,018 | 2,0 s |

(*) Intencional: `robots.txt` indica a los buscadores que no indexen `/admin`, y Lighthouse lo
informa como "página bloqueada para la indexación". El panel no debe aparecer en Google.

Los valores de rendimiento varían algunos puntos entre una medición y otra (red, carga del servidor).

### Problemas detectados y corregidos

Primera medición en producción (antes de corregir):

| Página | Rendimiento | Accesibilidad | SEO | CLS |
|---|---|---|---|---|
| Inicio | 81 | 100 | 92 | — |
| Servicios | 70 | 100 | 92 | 0,367 |
| Proyectos | 65 | 100 | 92 | 0,334 |
| Cotizar | 83 | 100 | 91 | 0,237 |

| Problema que informó Lighthouse | Causa | Corrección |
|---|---|---|
| SEO: `robots.txt` con 26 errores | No existía `robots.txt`; la regla de redirección de la SPA devolvía `index.html` en su lugar. | Se creó `public/robots.txt`. |
| CLS alto (0,23–0,37): el contenido "saltaba" al cargar | El indicador "Cargando…" tenía `margin-top`, que por **colapso de márgenes** desplazaba todo el contenedor 32 px; al llegar los datos de la API desaparecía y el bloque subía. Además, el pie de página aparecía en pantalla y luego era empujado. | `display: flow-root` en `.seccion > .contenedor` (contiene los márgenes) y espacio reservado debajo del indicador de carga (`EstadoPeticion.vue`). |
| LCP alto (hasta 4,8 s): imagen principal lenta | Fotos JPG sin optimizar (hasta 341 KB). | Recompresión con mozjpeg calidad 72 y lado mayor ≤ 1400 px: de 1,7 MB a 1,0 MB en total, mismos nombres de archivo. |

---

## 2. Pruebas de la API REST

### Operaciones CRUD (JSON Server, copia de la base de datos)

Se ejecutaron con `curl` contra una copia de `db.json`, para no alterar los datos reales.

| # | Petición | Resultado esperado | Resultado |
|---|---|---|---|
| 1 | `POST /maquinarias` con nombre, tipo y descripción | 201 y el registro con `id` asignado por la API | ✅ Devolvió el registro con `"id": 6` |
| 2 | `PUT /maquinarias/6` con datos modificados | Registro reemplazado, mismo `id` | ✅ |
| 3 | `PATCH /cotizaciones/1` con `{ "estado": "atendida" }` | Solo cambia `estado`, el resto se conserva | ✅ |
| 4 | `DELETE /maquinarias/6` | 200 | ✅ 200 |
| 5 | `GET /cotizaciones?_sort=fecha&_order=desc` | Lista ordenada por fecha descendente | ✅ |

### API publicada en Render

| # | Prueba | Resultado |
|---|---|---|
| 6 | `GET /servicios`, `/maquinarias`, `/proyectos`, `/cotizaciones` | ✅ 200 en los cuatro; `cotizaciones` vacía (`[]`) |
| 7 | CORS: petición `OPTIONS` desde el origen `https://presiv-web.netlify.app` | ✅ Responde `Access-Control-Allow-Origin` con ese origen |

---

## 3. Pruebas funcionales en el navegador

Realizadas manualmente por el autor del proyecto.

| # | Prueba | Pasos | Resultado esperado | Resultado |
|---|---|---|---|---|
| 8 | Validación del formulario de cotización | Enviar el formulario vacío y con datos inválidos | Mensajes de error junto a cada campo; no se envía | ✅ |
| 9 | Crear cotización (POST) | Completar y enviar el formulario en `/cotizar` | Mensaje de éxito; la solicitud aparece en el panel | ✅ |
| 10 | Validación en el panel | En `/admin/maquinaria` → «Agregar equipo» → «Guardar» vacío | Errores en Nombre, Tipo y Descripción; foco en el primer campo con error | ✅ |
| 11 | Agregar equipo (POST) | Completar el formulario y guardar | Mensaje «Se agregó…»; el equipo aparece en la tabla | ✅ |
| 12 | Editar equipo (PUT) | «Editar» → cambiar Disponibilidad a «En obra» → guardar | La tabla muestra el nuevo valor | ✅ |
| 13 | Eliminar equipo (DELETE) | «Eliminar» → confirmar | Mensaje «Se eliminó…»; desaparece de la tabla | ✅ |
| 14 | Cambiar estado de solicitud (PATCH) | En `/admin/solicitudes` cambiar a «Atendida» | Mensaje de confirmación; el borde pasa a verde | ✅ |
| 15 | Resumen del panel | Abrir `/admin` | Cuatro tarjetas con la cantidad de registros de cada recurso | ✅ |
| 16 | Sitio publicado | Abrir la app en ventana de incógnito | Se ve sin iniciar sesión y muestra los datos de la API | ✅ |
| 17 | Rutas de la SPA en producción | Abrir directamente `/maquinaria` y `/admin/solicitudes` | Carga la vista (sin error 404 del servidor) | ✅ 200 |
| 18 | Diseño adaptable (responsive) | Recorrer las páginas en un celular | Sin contenido cortado ni superpuesto | ✅ |

---

## 4. Limitaciones conocidas

- **API en plan gratuito de Render:** se suspende tras 15 minutos sin uso; la primera petición
  después puede tardar entre 30 y 50 segundos.
- **Datos no permanentes:** JSON Server guarda los cambios en `db.json` dentro del servidor de
  Render. Si el servicio se reinicia o se vuelve a publicar, los datos vuelven a los del repositorio.
- **Panel sin inicio de sesión:** JSON Server no gestiona usuarios; el panel es de demostración.
  Una versión comercial necesitaría una API con autenticación y base de datos persistente.
