# Estado social — semana del 12 al 18 de octubre de 2026

Actualizado el **12-oct-2026 a las 20:14 de Madrid**: memoria pausada por autorización expresa; **cero publicaciones en QUEUE**. Lote finito aprobado de tres historias; no autorización semanal indefinida. Site-first: X artículo nativo completo ES; LinkedIn post EN con enlace EN.

## Calendario real, no propuesta

| Historia | Día previsto, 09:00 Europe/Madrid | X | LinkedIn |
| --- | --- | --- | --- |
| Memoria y decisiones vigentes | 13-oct previsto originalmente, **pausado** | **DRAFT**, ID conservado | **DRAFT**, ID conservado |
| MCP para operadores/admin | 15-oct, aún sin programación | **DRAFT** | **DRAFT** |
| Jev en producción, parte 2 | 17-oct, aún sin programación | **DRAFT** | **DRAFT** |

MCP/Jev2 quedan retenidos porque la difusión manual sigue **desconocida**. Postiz no registra publicaciones manuales fuera de su pipeline; ausencia en buscadores no demuestra ausencia en redes. LinkedIn exige sesión, X bloquea el acceso anónimo desde este servidor y esta sesión trabaja en Linux servidor, sin un navegador autenticado disponible para estas herramientas. Se descartó el montaje de GUI/túnel de Chrome; no se compraron APIs ni se extrajeron credenciales/cookies para sortearlo. Hacen falta recibos/historial verificable o una decisión explícita de republicación con esa incertidumbre; no presentar las piezas como inéditas.

La primera parte de Jev ya tiene difusión identificada en LinkedIn del 26-sep. No se sustituye por esa primera parte el recurso de 703 turnos.

## Recursos y revisión pública

### Memoria — pausada, no programada

- X ES: `cmv2f4wt30001mf711fqrfj9l`, 13.317 caracteres HTML.
  https://postiz.mauriciosuarez.dev/p/cmv2f4wt30001mf711fqrfj9l?share=true
- LinkedIn EN: `cmv2f4t010000mf71ncogv15f`, 1.832 caracteres.
  https://postiz.mauriciosuarez.dev/p/cmv2f4t010000mf71ncogv15f?share=true
- Fecha almacenada: `2026-10-13T07:00:00.000Z`, equivalente a 09:00 Madrid, **pero DRAFT no es agenda**. No reactivar con fecha pasada si se resuelve después.
- IDs, texto, título, portada y metadata conservados. Sólo se autorizó regenerar los dos UUID de grupo al actualizar fecha; mapa anterior→nuevo registrado. Dos POST en DRAFT con fecha futura y dos PUT de estado, sin nuevos medios.
- Programación inicial de dos workflows RUNNING sin release ID: verificada antes de la pausa. Tras detectar que ambos enlaces devolvían HTML de redirección a `/en/` en vez de los artículos, el humano autorizó «Sí, pausar ambas (recomendado)».
- A las 20:14, dos PUT `status: draft` dejaron ambas piezas DRAFT y sus workflows **TERMINATED**. IDs, grupos, fecha, textos, medios y recibos conservados; otras veinte filas idénticas. No se restauró/desplegó el sitio ni se autorizó reactivación. La causa de la pérdida de rutas sigue desconocida.

### MCP — dos borradores, no programados

- X ES: `cmv56e31a0004mf71ctej24ch`, artículo completo, 14.566 caracteres HTML.
  https://postiz.mauriciosuarez.dev/p/cmv56e31a0004mf71ctej24ch?share=true
- LinkedIn EN: `cmv56e37v0005mf71xeyvf0nj`, 1.929 caracteres.
  https://postiz.mauriciosuarez.dev/p/cmv56e37v0005mf71xeyvf0nj?share=true
- Paquete local: `docs/social/pilots/mcp-operadores-admin/`.
- Estado descrito al 7-oct: beneficios de productividad no medidos; catálogo SDK/discovery no cierran la aceptación autenticada en clientes.

### Jev parte 2 — dos borradores, no programados

- X ES: `cmv56e4270006mf71g9haivxp`, artículo completo, 16.859 caracteres HTML.
  https://postiz.mauriciosuarez.dev/p/cmv56e4270006mf71g9haivxp?share=true
- LinkedIn EN: `cmv56e46q0007mf71fz6zse25`, 2.021 caracteres.
  https://postiz.mauriciosuarez.dev/p/cmv56e46q0007mf71fz6zse25?share=true
- Paquete local: `docs/social/pilots/typesafe-jev-part-2/`.
- Datos del 2-oct, ventana 20-sep–1-oct: 703 turnos/105 teléfonos; 128/131 es disponibilidad en un subconjunto, no accuracy; 94,2% laboratorio y 26,7% acuerdo no son métricas equivalentes. Shadow no demuestra ROI ni ahorro real.

## Evidencia y límites

- Cuatro portadas copiadas de los originales publicados, **2400×1260**, sin recolor ni cambios al sitio. SHA/HTTP 200 exactos. Alt ES/EN localizado en los datos de cada borrador.
- Cuatro previews públicas: una portada cargada por pieza, sin overflow en escritorio, texto completo comprobado por bloques: 81/10 MCP, 84/11 Jev, cero faltantes. Las dos X muestran su alt correcto; la preview ordinaria de LinkedIn omite el alt en el DOM aunque esté almacenado. Ese defecto de UI queda separado, sin reiniciar/modificar frontend ni certificar alt efectivo en la red.
- DTO/saneador/proveedor X reales con endpoints MOCK: PASS. Uploader y renderer self-tests: PASS. No pruebas reales de publicación de MCP/Jev2.
- Cuatro uploads y cuatro POST de nuevos DRAFT, nada más. Una descarga pública con User-Agent de urllib falló 403 después del primer upload aceptado: se reconciliaron ID y bytes, se guardó el recibo antes del GET y se hicieron **sólo los tres uploads faltantes**, sin duplicarlo.
- Las dieciocho filas anteriores y recibos históricos quedaron exactos durante la creación; cuatro nuevas filas DRAFT, cero workflows nuevos para ellas. Tras la pausa de memoria: **6 PUBLISHED previos, 0 QUEUE, 6 DRAFT**; diez respuestas retiradas permanecen preservadas.
- Escrituras sólo API, snapshots/journals/bloqueo previos, secretos inyectados por Agent Secrets. Sin writes BD, Git, despliegue web, cambios de tema, credenciales, firewall, túneles o backends.

Evidencia privada: `~/.local/state/mauriciosuarez-dev/social-week-2026-10-13-17/`. Journals `memory-schedule-journal.json` y `story-draft-journal.json` conservan evidencia histórica completada: **no repetir escrituras**. La pausa posterior está en `~/.local/state/mauriciosuarez-dev/memory-link-pause-2026-10-12/`, journal `paused-and-verified`. Los guards editoriales locales continúan `draft: true`, `status: review-only`, `publish: false`; no se añadió este lote al manifiesto permanente.
