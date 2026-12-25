# Artículos → borradores de LinkedIn y X

Postiz: https://postiz.mauriciosuarez.dev

## Preferencias acordadas

- **X en español**: un **artículo nativo completo**, no un hilo de tuits. Además, cuando el artículo deba difundirse en el timeline, preparar un **post promocional separado** con una invitación breve y enlace canónico. El post no reemplaza ni resume el artículo. Su creación como borrador no lo programa ni publica.
- **LinkedIn en inglés**: un post por día, con enlace a la versión EN y slug inglés.
- Traducciones comparten la clave de archivo, no el `routeSlug`. `{article_url}` deriva el canónico actualizado automáticamente para nuevos borradores. Los seis programados usan ahora enlaces canónicos: el 7 de octubre, Mauricio autorizó cambiar solo las URLs antiguas de LinkedIn del 8/9 y X del 10, después de verificar los 301 en producción. El uploader omite publicaciones existentes: un commit/push no modifica su texto ni autoriza editarlas/reprogramarlas automáticamente.
- Hora diaria: **09:00 Europe/Madrid**, elegida por Mauricio. Usar la zona IANA para respetar cambios de horario; no fijar UTC+2 para futuros lotes.
- **Cada pieza lleva una imagen relevante**: adjunta al post de LinkedIn y como **portada del artículo de X**, sin duplicarla en el cuerpo. Imagen y descripción respetan EN/ES. Los demás diagramas del artículo se conservan como enlaces descriptivos.

## Flujo

1. El agente lee los artículos completos de `src/content/articles/` y adapta su historia a cada red en `docs/social-drafts.json`.
2. `article` señala la fuente ES para X; `linkedin_article`, la fuente EN para LinkedIn. `x_article: true` convierte **todo** el Markdown publicado mediante `scripts/render-x-article.mjs`, reutilizando el renderer de Astro ya instalado. LinkedIn conserva su texto adaptado; X recibe un único cuerpo HTML, título y portada. `{article_url}` deriva la ruta canónica. X/Postiz no admite tablas ni bloques de código enriquecidos: se preservan todas las celdas como lista y el código como texto. La API instalada elimina `<ol>`; los números se conservan explícitamente en párrafos. No se resume ni omite el contenido.
3. Seleccionar una ilustración que represente la historia, preservando los límites de las cifras. Reutilizar assets propios de `public/articles/` cuando sirven. Rasterizar SVG a PNG con `sharp` ya instalado, sin recortar textos, y revisar visualmente el resultado. Subir PNG/JPG al endpoint local Postiz `POST /api/public/v1/upload` (multipart campo `file`), sin mandar la clave a un host externo. Guardar en `images.linkedin` / `images.x` del manifiesto el `id`, `path` devueltos, `alt` en el idioma correspondiente y `source` original. El uploader exige estas referencias: `image` en LinkedIn, `settings.article_cover` en X. No genera ni sube imágenes por sí solo.
4. Validar y subir **solo borradores**:

```bash
node scripts/render-x-article.mjs --self-test
python3 scripts/postiz-drafts.py --self-test
python3 scripts/postiz-drafts.py                     # vista previa, sin red ni claves
python3 scripts/postiz-drafts.py --apply --env-file /home/dev/apps/postiz/.env
```

También admite `POSTIZ_API_KEY` inyectada por el gestor de secretos, sin `--env-file`. El uploader llama a la instancia local en `127.0.0.1:5000`; no almacena claves en este repositorio.

5. Revisar texto, título, portada y formato en Postiz. Programar requiere una instrucción explícita del usuario; el uploader permanente no puede hacerlo. `type: draft` guarda **en Postiz**; `settings.article_status: published` solo determina qué hará X cuando se ejecute una programación aprobada, no publica al guardar ese borrador. El primer lote ya está autorizado y programado. Una conversión de hilo a artículo conserva el ID raíz y retira las respuestas mediante la API: guardar snapshot y comprobar ediciones humanas antes de modificar.
6. Para copy promocional de X, redactar un `x-share-post-es.md` separado dentro del piloto, con `status: review-only`, `draft: true` y `publish: false`. `scripts/postiz-x-share-drafts.py` valida enlaces canónicos y el límite de 280 caracteres; por defecto solo muestra el plan. `--apply` crea únicamente posts normales en estado DRAFT, sin portada duplicada, programación o publicación. Usa `agent-secrets run postiz-api-key`; conserva journal/recibos privados y no reintenta operaciones inciertas.

## Seguridad y repetición

- Rechaza artículos con `draft: true`, referencias ausentes y textos que excedan límites. Las fuentes usan el formato de frontmatter de este repo.
- Recibos en `~/.local/state/mauriciosuarez-dev/postiz-drafts.json`, fuera del repo. Repetir la ejecución omite pares artículo/red ya creados; editar el JSON no sobrescribe un borrador revisado en Postiz.
- Una respuesta incierta queda `pending`: revisar Postiz antes de cualquier reintento. No borrar recibos a ciegas.
- Un bloqueo local evita dos uploaders simultáneos. Para ejecutar desde varias máquinas haría falta idempotencia compartida.
- Artículos nativos de X: hasta 100.000 caracteres según el proveedor instalado; publicar exige una suscripción elegible. El modo de post ordinario sigue limitado conservadoramente a 280 caracteres con emoji compuestos. No se cambia a ese modo silenciosamente si un artículo falla.
- `scripts/check-postiz-x-articles.cjs`, ejecutado dentro del contenedor con los tres planes JSON por stdin, verifica el DTO, **el saneador real de la API**, todo el texto, título, portada y endpoints nativos `/2/articles/…` simulados. No llama a X. No confundir ese saneador con `stripHtmlValidation`, utilizado en otros flujos.

## Calendario del lote actual

Programación verificada el 7 de octubre de 2026 después de la conversión autorizada: **tres artículos nativos de X y tres posts de LinkedIn**, seis raíces en `QUEUE`, seis workflows Temporal activos y timers que coinciden con los horarios. Las seis raíces conservan sus IDs. Las diez respuestas de los antiguos hilos quedaron retiradas por soft-delete de la API; no se publicarán. LinkedIn permanece exactamente igual. Ninguna pieza estaba publicada en la verificación.

| Fecha (2026) | Tema | X | LinkedIn |
| --- | --- | --- | --- |
| 8 de octubre | Interpretación vs. autorización | Artículo ES completo + portada, 09:00 | Post EN + imagen, 09:00 |
| 9 de octubre | Modelos más baratos: no migrar | Artículo ES completo + portada, 09:00 | Post EN + imagen, 09:00 |
| 10 de octubre | Endpoint de 29 segundos | Artículo ES completo + portada, 09:00 | Post EN + imagen, 09:00 |

Todas las horas son de Madrid; en este lote equivalen a 07:00 UTC. El lote termina el día 10: no hay generación ni programación indefinida. La publicación futura corre en Postiz/Temporal, sin depender de que Pi esté abierto.

La conversión guarda `postiz-pre-x-articles-2026-10-07.json` privado y `xArticleStatus: pending → queued`, `postType: article`, `imagePlacement: article_cover`. Se recargó la programación con `POST /posts`, `type: schedule`, mismo ID raíz y fecha; se comprobaron los workflows nuevos y timers. Cuerpos HTML de 7.657, 7.883 y 8.935 caracteres; repetición `updates: 0`. Las verificaciones históricas que exigen 16 mensajes **activos** o fotos adjuntas en X ya no describen este formato.

Los recibos privados también incluyen `scheduleStatus`, `publishDate` y el grupo vigente. Antes de una actualización se guardó `~/.local/state/mauriciosuarez-dev/postiz-pre-schedule-2026-10-07.json` (sin credenciales). Un resultado incierto queda `scheduleStatus: pending`: inspeccionar el calendario antes de reintentar.

Imágenes del lote: solicitud de servicio → etiqueta errónea → rechazo; gráfico del benchmark de ocho casos; portada 29 s → <500 ms. Todas tienen variantes ES/EN, fueron vistas y sus PNG públicos coinciden byte a byte con los revisados. La biblioteca de Postiz conserva los archivos; sus IDs/rutas son propios de esta instancia y hay que re-subirlos si se migra.

La actualización puntual de enlaces guardó `postiz-pre-links-2026-10-07.json` y recibos `linksStatus: pending → updated`. Solo cambiaron tres URLs; el resto del texto, los 16 IDs, imágenes, delays, settings y fechas se conservaron exactamente. Se resguardó la misma programación vía API para recargar workflows; comprobar también sus timers. Los enlaces antiguos permanecen compatibles con 301.

Antes de la conversión, los adjuntos originales guardaron `postiz-pre-images-2026-10-07.json`, `imagesStatus: pending` y recargaron los workflows mediante API. Actualmente verificar **tres portadas X y tres adjuntos LinkedIn**, además de los timers; no repetir el antiguo updater de imágenes pensado para hilos. El override local de X corrige la conversión GIF con MIME PNG/JPEG inconsistente; prueba sin red en `~/apps/postiz/check-x-media.cjs`.

El recordatorio de rotación de claves llega el 8 de octubre a las 07:31 de Madrid, antes del primer post. Tras rotar, actualizar/reconectar los canales y comprobar los seis programados antes de las 09:00. También conviene rotar `PGPASS` (compartida por PostgreSQL/Redis) por su exposición durante una inspección; no se rotó automáticamente.

No se usan llamadas adicionales a una API de IA: el agente prepara el contenido y el script realiza la parte repetitiva.
