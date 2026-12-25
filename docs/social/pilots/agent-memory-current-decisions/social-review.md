---
draft: true
status: review-only
publish: false
---

# Recursos sociales: memoria y decisiones vigentes

## Alcance

Solicitud del 10 de octubre de 2026: preparar los recursos de X y LinkedIn después de publicar el par ES/EN. La primera etapa fue un paquete editorial local. Después, el usuario eligió explícitamente «Sí, crear borradores en Postiz»: se subieron únicamente las dos portadas y se guardaron dos borradores. No hay publicación en redes, programación ni cambios al manifiesto operativo. No altera el lote del 8–10, calendarios posteriores o fuentes del blog.

## Brief

- **Audiencia:** builders y founders de IA aplicada; contexto accesible antes de la ingeniería.
- **Quién y tarea:** un equipo que prepara un entorno con un agente necesita saber si debe instalar un conector.
- **Tensión:** una nota correcta del lunes puede ser una mala base para actuar el viernes. Ejemplo explícitamente hipotético, no un incidente propio.
- **Riesgo:** proponer una instalación innecesaria o tratar una observación recuperada como permiso. No se afirman pérdidas, ahorro o fallos medidos.
- **Investigación:** contrastar la postura de Liao.gg con la guía de contexto de Anthropic, sin presentar ninguna como benchmark universal.
- **Aporte propio:** separar historia, reglas y evidencia; proponer referencia/responsable, procedencia/alcance, revalidación, resolución de contradicciones y actualización trazable.
- **Prueba:** tres casos que se propone ejecutar en el futuro. No se han evaluado agentes para esta pieza.
- **Conversación:** dónde se conserva una decisión y cómo se comprueba su vigencia; pregunta manual, no engagement automatizado.

## Archivos para revisión

| Canal | Contenido | Portada | Destino |
| --- | --- | --- | --- |
| X, ES | `x-article-es.md`, exportación nativa `x-article-es.html` | `cover-es.png`, 1200 × 630 | https://mauriciosuarez.dev/es/articulos/memoria-agentes-decisiones-vigentes/ |
| LinkedIn, EN | `linkedin-post-en.md`, texto del cuerpo sin frontmatter | `cover-en.png`, 1200 × 630 | https://mauriciosuarez.dev/en/writing/agent-memory-current-decisions/ |

Título y alt por canal están en el frontmatter de cada borrador. Ambas portadas son copias byte a byte de los PNG versionados ya aprobados: ES `cover-es-0a9ab9e8f4ca.png`; EN `cover-en-ee5547e7c84c.png`. Se conserva la familia gris azulada clara/tinta oscura/crimson del sitio. No hay diseños nuevos que revisar ni modificaciones de los originales.

### X

Se conserva todo el cuerpo ES, párrafo por párrafo, incluidos YAML, dos diagramas con alt/captions, cinco pasos, tres casos propuestos, pregunta y fuentes. Sólo se añade atribución al sitio. El título es idéntico al del artículo. **No es un hilo, teaser ni resumen.**

El renderer existente produce 13.317 caracteres HTML, bajo el límite instalado de 100.000. YAML se conserva como texto, numeración explícita en párrafos y los dos diagramas como enlaces descriptivos a sus SVG públicos. No prometer gráficos incrustados dentro de X: esa es la adaptación actual del proveedor. La portada es un recurso separado; no se duplica en el cuerpo.

### LinkedIn

Post de 1.832/3.000 caracteres, comprensible sin abrir el enlace: contexto de desarrollo, tensión lunes/viernes, caso hipotético, tres responsabilidades, procedimiento propuesto y límites. Se condensa el detalle técnico; el artículo EN aporta YAML, los cinco pasos desarrollados, gráficos y fuentes. La frase «I propose» se refiere a la propuesta del artículo, no a una implementación ni una prueba ejecutada.

No incluye hashtags: son opcionales y no se ha medido su efecto para esta pieza. No se promete alcance ni se presenta el tema como tendencia demostrada en X/LinkedIn.

## Mapa de afirmaciones y límites

| Afirmación | Fuente | Límite conservado |
| --- | --- | --- |
| La nota del lunes puede no probar el estado del viernes | Ejemplo de ambos artículos publicados | Hipotético, no experiencia medida de Mauricio |
| Memoria, reglas y evidencia tienen responsabilidades distintas | Propuesta editorial propia | No arquitectura instalada ni garantía de fiabilidad |
| Una acción pasada no autoriza repetirla; fallo de consulta no prueba ausencia | Criterios de diseño del artículo | No prueba que cualquier consulta garantice verdad o permiso |
| Documentación frente a recuperación por similitud | https://liao.gg/blog/agents-dont-need-memory | Postura del autor y su proyecto, no comparación universal |
| Selección de contexto, recuperación y notas persistentes | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | Guía complementaria, no evaluación de nuestra propuesta |
| Nota obsoleta, reglas contradictorias y servicio sin respuesta | Plan de prueba del artículo | Casos futuros, no resultados ejecutados |

## Revisión editorial aplicada

1. El equipo, tarea y conector se explican antes de tecnicismos; no dependen de abrir el artículo.
2. La tensión es la diferencia entre recordar un estado y verificarlo antes de actuar, no una emoción inventada.
3. Se separan fuentes ajenas y propuesta propia; no se atribuye un incidente personal.
4. Se mantienen explícitos hipotético/propuesto/no benchmark/estado desconocido y alcance por entorno.
5. X conserva exactamente la profundidad original; LinkedIn remite al detalle completo EN sin fingir que lo contiene.
6. Portadas autorizadas, título y alt localizados; imágenes conceptuales sin cifras o capturas privadas.

## Comprobaciones

```bash
node scripts/check-social-storytelling.mjs
node scripts/render-x-article.mjs --self-test
python3 scripts/postiz-drafts.py --self-test
```

PASS: guards review-only, paridad exacta del cuerpo X/YAML/captions/fuentes, HTML igual al renderer instalado, diagramas enlazados, enlaces localizados, portadas aprobadas byte idénticas 1200 × 630, alt no vacío y ≤500 caracteres, límites de ambos canales y exclusión del manifiesto operativo. Renderer y uploader se prueban sólo mediante self-test sin red. Tree-sitter del checker: sin errores sintácticos; no implica comprobación de tipos. Markdown no dispone de LSP.

Estas pruebas no certifican calidad narrativa independiente, render real dentro de X/LinkedIn, alt efectivo en redes, entrega social ni recepción de audiencia. La autorización inicial sólo cubría creación en Postiz; la autorización posterior de programación del 12 de octubre se documenta al final.

## Creación operativa autorizada en Postiz (10 de octubre de 2026)

- LinkedIn EN, ID `cmv2f4t010000mf71ncogv15f`: https://postiz.mauriciosuarez.dev/p/cmv2f4t010000mf71ncogv15f?share=true
- X ES, ID `cmv2f4wt30001mf711fqrfj9l`: https://postiz.mauriciosuarez.dev/p/cmv2f4wt30001mf711fqrfj9l?share=true
- Ambos registros en estado **DRAFT**, sin release ID/URL ni temporizadores de publicación. X guarda `post_type: article`, título, portada, alt y los 13.317 caracteres completos; LinkedIn guarda los 1.832 caracteres y su imagen/alt EN. No se crearon artículos ni posts nativos directamente en las plataformas: son recursos guardados en Postiz para una futura ejecución autorizada. La capacidad del proveedor nativo se comprobó con DTO, saneador y endpoints de X MOCKED; no fueron llamadas reales a X.
- Exactamente cuatro mutaciones API locales: dos `POST /upload` y dos `POST /posts`, siempre `type: draft`, sin IDs anteriores en el payload. Snapshot y journal pending previos; bloqueo e idempotencia del uploader existente. Los dieciséis registros originales —seis raíces y diez respuestas retiradas—, recibos históricos y ejecuciones Temporal permanecieron idénticos. El uploader añade sólo dos claves nuevas a su ledger privado; el manifiesto del repo no cambia.
- Ambas imágenes servidas localmente en HTTP 200 y comparadas byte a byte con las portadas aprobadas. El alt está guardado en Postiz, no verificado todavía dentro de las redes.
- Perfil `postiz-api-key`, variable `POSTIZ_API_KEY_TOKEN` inyectada por Agent Secrets, sin leer `.env`, imprimir credenciales o enviar claves fuera de la API local. Script puntual `/tmp/postiz-memory-drafts-2026-10-10.py`: default sólo lectura y no vuelve a mutar cuando existe un journal; no repetir `--apply`.
- Recibos, snapshots y controles: `~/.local/state/mauriciosuarez-dev/memory-social-drafts-2026-10-10/`. Journal Postiz `created-and-verified`.

### Acceso público: diagnóstico separado

La URL pública y los medios devolvieron HTTP 530, código Cloudflare 1033. Postiz local y las dos subidas funcionaron; no se reenviaron borradores. El humano autorizó restablecer el túnel compartido sin tocar credenciales, firewall, Mantto o publicaciones. Se reinició `cloudflared-opencode.service`. La región global continuó dando fallos de registro del edge y acceso intermitente. Una prueba acotada del parámetro oficial `region: us` tampoco restauró el acceso de forma consistente; se revirtió y la configuración original quedó byte idéntica, con HTTP/2, IPv4 y todos los ingress intactos.

Las métricas de conexiones por sí solas y alguna preview HTTP 200 no prueban acceso completo al origen. Los tokens de despliegue disponibles respondieron 401/403 para consultas de túneles/DNS; el usuario autorizó sólo lecturas con el perfil global existente mediante la confirmación nativa del gestor. Se confirmó el CNAME correcto y el túnel caído en Cloudflare, sin cambiar DNS o credenciales.

**Causa encontrada y recuperación:** la unidad del túnel tenía `Requires=opencode-web.service`. Ese backend ya fallaba y se reiniciaba cada cinco segundos; systemd detenía también el túnel, incluyendo el ingress independiente de Postiz. Se eliminó sólo esa línea de la unidad compartida, con backup previo, validación de systemd, daemon-reload y reinicio. Se mantienen el orden `After`, usuario, comando, política de reinicio y configuración YAML original. No se modificó, detuvo o reparó OpenCode, ni se tocaron otros backends, firewall o Mantto.

`check-tunnel-stability.py` ejecutado: dos muestras separadas por veinte segundos con portal 307 hacia `/auth`, autenticación HTTP 200, ambas portadas HTTP 200/bytes exactos y ambas previews HTTP 200. El túnel mantiene su PID y contador de reinicios mientras OpenCode sigue fallando y suma al menos dos reinicios; se reciben nuevas peticiones reales por el túnel. El primer assert del comprobador exigía contador absoluto cero, aunque había un retry de arranque anterior a la muestra: se corrigió para exigir **ningún incremento** durante la ventana y mismo PID. La prueba corregida pasó y las observaciones quedaron guardadas. No se afirma estabilidad permanente ni se declara arreglado el backend OpenCode.

Journal y pruebas: `tunnel-recovery-journal.json`, `tunnel-stability-check.json`, `tunnel-stability-observations.json`, backup de la unidad y checker runnable en el directorio privado anterior. La recuperación del acceso está verificada y separada de las cuatro mutaciones iniciales de creación de los dos DRAFT.

## Corrección de la portada en la preview de X

El usuario reportó que el artículo de X aparecía sin imagen. La portada sí estaba guardada en `settings.article_cover` y su URL respondía HTTP 200 con los bytes aprobados; la vista compartida de Postiz sólo leía el array `image`, vacío correctamente para este artículo nativo. La comprobación anterior de metadata/HTTP no había verificado que la preview la renderizara.

Con aprobación explícita «Corregir vista previa (recomendado)» se corrigió únicamente el render SSR: mostrar la portada existente **antes del cuerpo** cuando el proveedor es X y el tipo es artículo. No se añadió al array `image`: el proveedor nativo trataría esa referencia como una imagen incrustada adicional, duplicando la portada. Se mantienen tema, componentes, cuerpo, título, portada/alt y estado DRAFT; ningún dato Postiz se modificó.

Parche reproducible para la imagen actual de Postiz: `/home/dev/apps/postiz/overrides/frontend-preview-ssr.js`, mount read-only en Compose; test `check-x-article-preview.cjs` original FAIL / parche PASS. Al retirar la única inserción el bundle vuelve al original byte a byte. Se comprueban metadata ausente/malformada, URL HTTP(S), alt, posts X normales y LinkedIn. Al actualizar la imagen de Postiz se debe regenerar el parche contra el bundle nuevo.

El primer reinicio de PM2 afectó sólo al wrapper `pnpm`; el viejo Next seguía escuchando y los nuevos wrappers fallaban con `EADDRINUSE`. Se detuvo sólo frontend gestionado, se verificó el listener Next huérfano (PID/puerto/nombre/cwd), se terminó mediante SIGTERM y se inició frontend. Backend/orchestrator, túnel, credenciales, otros servicios y las dieciocho filas originales permanecen intactos. Sin escrituras API/BD, nuevos uploads, publicación ni programación.

Verificación pública: una portada cargada (1200×630, alt original) antes del primer párrafo; escritorio 1280×900 y móvil 390×844 sin overflow horizontal. Capturas `/tmp/memory-x-cover-visible-desktop.png` y `/tmp/memory-x-cover-visible-mobile.png`, ambas inspeccionadas una vez. Preview LinkedIn con el mismo texto e imágenes que antes. Evidencia, backups y journal: `~/.local/state/mauriciosuarez-dev/memory-x-cover-fix-2026-10-10/`. Esto verifica la **preview Postiz**, no una nueva publicación ni una inspección del artículo en X.

## Programación autorizada (12 de octubre de 2026)

Los dos IDs anteriores quedaron en **QUEUE para el 13 de octubre de 2026 a las 09:00 Europe/Madrid (07:00 UTC)**. Se conservaron los 13.317/1.832 caracteres, títulos, portadas, alt almacenados y enlaces de revisión; no hubo nuevos uploads ni recreación de estas piezas.

La API pública de Postiz regenera el UUID interno del grupo al editar la fecha. El humano autorizó expresamente esa excepción para estas dos raíces sin hijos. Se guardó el mapa grupo anterior→nuevo; no se afirma que ese UUID pueda restaurarse mediante la API disponible. Primero se actualizaron ambos como DRAFT con fecha futura y se comprobaron todos sus demás campos; sólo después se cambiaron a QUEUE mediante `PUT /posts/:id/status`, evitando usar la fecha antigua del 10-oct y publicar inmediatamente.

Dos workflows `postWorkflowV112` están RUNNING, uno por ID. Las otras dieciséis filas se conservaron idénticas y ambos registros siguen sin release ID/URL. **Programado no significa entregado**: la publicación y el alt efectivo en cada red quedan por comprobar después de la ejecución. No se consultó saldo de X ni se autorizó recarga o retry automático.

Snapshots, journal histórico `queued-and-verified`, grupos y verificación: `~/.local/state/mauriciosuarez-dev/social-week-2026-10-13-17/memory-*`.

**Actualización 12-oct a las 20:14 Madrid:** ambas piezas están **DRAFT y sin programación**, por pausa explícitamente autorizada. Las URLs ES/EN de memoria ahora devuelven HTTP 200 con un documento de 397 bytes que redirige a `/en/`, no los artículos; causa no establecida. Dos PUT `status: draft` terminaron ambos workflows, sin cambiar grupos, fechas, IDs, texto, portada o alt ni las otras veinte filas. Estado global: seis publicaciones previas, seis DRAFT y cero QUEUE. Evidencia posterior: `~/.local/state/mauriciosuarez-dev/memory-link-pause-2026-10-12/verification.json` y journal `paused-and-verified`. No se restauró el sitio ni se autorizó reactivación. El uploader permanente sigue siendo exclusivamente draft-only; la programación se hizo con un script separado y acotado. No repetir escrituras de journals completados.
