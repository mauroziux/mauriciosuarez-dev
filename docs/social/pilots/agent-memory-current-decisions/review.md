---
draft: true
status: review-only
publish: false
---

# Revisión: memoria, reglas vigentes y evidencia

## Entrega y alcance

- Blog ES: `src/content/articles/agent-memory-current-decisions-es.md`.
- Blog EN: `src/content/articles/agent-memory-current-decisions-en.md`.
- Clave de traducción compartida: `agent-memory-current-decisions`.
- Slugs localizados: ES `memoria-agentes-decisiones-vigentes`, EN `agent-memory-current-decisions`.
- Portadas originales ES/EN: `public/articles/agent-memory-current-decisions/cover-{es,en}.{svg,png}`; PNG 1200 × 630.
- ES se publicó con autorización expresa el 9 de octubre de 2026: `draft: false`. La publicación EN fue autorizada el 10 de octubre; su fuente pasa a `draft: false`. El filtro existente no se modifica.
- Fechas reales de primera publicación: ES `publishedDate: 2026-10-09`; EN `publishedDate: 2026-10-10`. Las fuentes se consultaron el 9, como ya indica el texto.
- La primera entrega incluyó sólo ES; la siguiente publicación EN tiene autorización propia. No hay nuevos posts X/LinkedIn, entradas en el manifiesto, subidas a Postiz, programación, commit o push. La distribución social requiere su propia autorización.

## Brief editorial

**Audiencia:** builders y founders de IA aplicada, con entrada comprensible sin conocer el stack.

**Pregunta:** ¿cómo distingue un agente una observación pasada de una regla vigente o un estado comprobado ahora?

**Aporte:** clasificación de responsabilidades —memoria de sesiones, reglas y evidencia— y un procedimiento propuesto: identificar referencia/responsable, conservar procedencia/alcance, revalidar estados cambiantes, resolver contradicciones y actualizar sin borrar auditoría.

**Estructura:** contraste inicial → equipo preparando un entorno → observación que podría quedar obsoleta → crítica y límites de las fuentes → responsabilidades → cinco pasos → tres casos de comprobación propuestos → decisión de producto y pregunta abierta.

**Pregunta comunitaria:** dónde se guarda una decisión que el agente debe respetar dentro de un mes y cómo se comprueba que sigue vigente. No incluye engagement automatizado ni promesas de alcance.

## Caso personal: no verificado, no atribuido

Se leyó completo el borrador `harness-agentes-contratos-verificables-es.md` y se buscó `no instalado`, `not installed` y `sincronización selectiva` en `src`, `docs` y `odd`. Se consultaron memorias relacionadas. La referencia encontrada describe un resumen obsoleto, pero esta investigación no encontró una traza primaria del estado antes/después que permita reproducir el incidente.

Por eso el nuevo artículo **no cuenta el caso como experiencia comprobada de Mauricio**. La escena de lunes/miércoles/viernes es explícitamente hipotética; el YAML es ilustrativo; los tres casos son un plan de prueba, no ejecuciones realizadas. El lunes hipotético del YAML es 5 de octubre de 2026, coherente con el calendario. No se importaron métricas del piloto del harness ni se modificó su borrador.

Una experiencia propia posterior necesita registros/confirmación y revisión de autoría antes de sustituir el ejemplo. No se introducen errores de memoria, pérdidas, ROI, ahorro o resultados inventados.

## Mapa de afirmaciones

| Afirmación | Fuente o naturaleza | Límite |
| --- | --- | --- |
| El ensayo de Liao.gg critica la recuperación por similitud y propone documentos mantenidos | https://liao.gg/blog/agents-dont-need-memory, leído completo el 9 oct | Opinión y propuesta; el autor presenta Operator Memory, no una comparación universal controlada |
| El autor reconoce intervención manual sobre documentos | Último apartado del mismo ensayo | No extrapolar a todos los agentes ni probar que los documentos se mantienen solos |
| Anthropic describe selección de contexto, recuperación durante ejecución y notas persistentes | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents, leído completo el 9 oct | Guía de diseño, no evaluación de nuestro método |
| Una observación antigua no prueba el estado actual de un entorno | Razonamiento ilustrado por escenario hipotético | No medición de una tasa de error ni incidente propio |
| Separar responsabilidades y aplicar cinco pasos | Propuesta original de este artículo | No arquitectura instalada o superioridad demostrada |
| Fecha, similitud o presencia de un archivo no bastan para decidir autorización/funcionalidad | Criterio de diseño propuesto y distinción de preguntas | No afirmar que una consulta o formato garantiza corrección |
| Tres casos para probar la propuesta | Plan futuro explícito | No se ejecutó una evaluación de agentes, comparativa de memoria o benchmark |

## Paridad ES/EN y visual

Se conservaron en ambos idiomas: contraste, escena hipotética, definición de conector, postura crítica no binaria, tres responsabilidades con sus límites, cinco pasos, YAML equivalente, tres casos futuros, límites, pregunta y fuentes.

Las portadas distinguen historia, autoridad y observación; indican que es un marco propuesto, sin evaluación de agentes. No copian ilustraciones de las fuentes ni presentan cifras. SVG incluye descripción accesible localizada; el componente actual del blog usa el título como alt de la portada y el cuerpo explica las tres responsabilidades en texto.

Para la primera publicación ES se afinó su portada con el oro de la paleta existente y tipografía principal más grande. Se añadieron dos diagramas originales: `nota-obsoleta-es.svg` (escena hipotética) y `contrastar-antes-de-actuar-es.svg` (procedimiento no evaluado), con alt descriptivos y captions. Entonces EN permaneció intacto; los apartados posteriores documentan el ajuste de paleta y la adaptación EN. No se cambiaron CSS ni componentes.

Las tablas largas se sustituyeron por listas equivalentes: los estilos existentes aplican `white-space: nowrap` a columnas posteriores a la primera y provocaban desbordamiento. Se preservó el contenido y no se cambiaron estilos globales ni componentes.

## Verificación

### Borradores, antes de la publicación

- `npm run check`: comprobación Astro, build, rutas y smoke del portfolio. Las fuentes reales mantienen borradores ocultos; 11 artículos publicados existentes, 54 páginas verificadas. Diagnósticos: 0 errores, 0 warnings y 42 hints preexistentes.
- Copia temporal de preview: sólo allí se habilitó este par para comprobar el render. Build/checks: 13 artículos y 56 páginas verificadas; canonical, hreflang recíproco, cambio de idioma, imágenes, rutas, RSS y sitemap coherentes para una futura publicación.
- Navegador local: ES y EN en 1280 × 960 y 390 × 844; idiomas/H1 correctos, portada cargada, ejemplo hipotético visible, YAML presente y sin desbordamiento horizontal después de pasar a listas.
- Las comprobaciones mecánicas no prueban la tesis, calidad editorial independiente, alcance social o rendimiento de agentes.
- La preview es una copia en `/tmp`, no una publicación o despliegue del sitio. Las capturas son evidencia local, no la apariencia de una página pública ya entregada.

### Publicación ES autorizada, 9 de octubre de 2026

- Página pública: https://mauriciosuarez.dev/es/articulos/memoria-agentes-decisiones-vigentes/
- Deployment final: https://d07c9b56.mauriciosuarez-dev.pages.dev (Pages `mauriciosuarez-dev`, producción `main`).
- Se detectó una producción más reciente que la rama local: commit `2da52ee487ef896020ae9b08afb10d766fc01366`, con MCP ES/EN y Jev parte 2 ES/EN. El artefacto se construyó en una copia temporal de ese commit, añadiendo sólo ES y sus cuatro medios; no se cambiaron ramas ni se sobrescribieron esos artículos/rutas.
- Diferencial contra el build de esa producción sin cambios: cinco archivos nuevos (una página y cuatro medios), sólo tres derivados cambiados (listado ES, RSS ES y sitemap), cero archivos eliminados; los demás archivos idénticos byte a byte. EN y sus portadas nuevas no se incluyeron en el artefacto.
- `npm run check` de la rama de trabajo: PASS, 0 errores, 0 warnings, 42 hints; 12 artículos y 55 páginas verificadas. Este resultado no se presenta como validación limpia del código diferente de `main`.
- Build aislado desde producción: PASS, 55 páginas HTML, 16 páginas de artículos. Comprobación diferencial de la nueva publicación: PASS. El check amplio de ese `main` ya falla sin el nuevo artículo: cinco diagnósticos TS y enlace antiguo `/en/projects/mantto/`. Son idénticos a la copia sin cambios y quedaron en tarea separada; no se arreglaron fuera de alcance.
- Verificación HTTP en el dominio público: 26 archivos HTTP 200 con bytes iguales al artefacto, incluidos todos los artículos previos, nuevo HTML, portada, diagramas, listado ES, RSS de ambos idiomas y sitemap. Sitemap: 55 URLs, exactamente una nueva ES; ninguna nueva EN.
- Navegador público en 1280 × 960 y 390 × 844: H1, idioma, canonical y las tres imágenes correctos, sin desbordamiento. Capturas públicas: `/tmp/memory-es-public-desktop.png`, `/tmp/memory-es-public-timeline-mobile.png`. Diagramas y hero también inspeccionados en render local. Para capturar el destino exacto se usó scroll instantáneo, no el scroll suave del sitio.
- Primer deployment `https://ca4715dd.mauriciosuarez-dev.pages.dev`: contenido correcto, SHA completo de procedencia incorrecto en el comando. Se corrigió con el SHA leído del archivo verificado, desplegando el mismo artefacto (0 archivos nuevos subidos); el deployment final anterior es el vigente. Ambos recibos se conservan, sin borrar historial.
- Journal, manifiesto y prueba HTTP: `~/.local/state/mauriciosuarez-dev/memory-es-publication-2026-10-09/`. No se ejecutó ninguna evaluación de agentes: estas comprobaciones verifican publicación/render, no la eficacia del método.

## Ajuste visual ES autorizado, 9 de octubre de 2026

El usuario aclaró que el fondo oscuro del sitio le parece adecuado y aprobó armonizar las ilustraciones, no rediseñar la web. Se mantiene `src/styles/global.css` y todo el inglés intactos. Los tres SVG ES usan superficie gris azulada `#E8EDF3`, panel `#F7F9FC`, tinta `#17202B`, secundaria `#4C596A` y crimson del sitio `#C41E3A`; el flujo distingue evidencia sin conflicto (`#006B64`), contradicción (crimson) y desconocido (`#805500`), siempre con etiquetas explícitas. No se cambian texto, geometría, alt, hechos o estado editorial.

Se regeneró el PNG ES 1200 × 630. Como `/articles/*` se cachea durante un día, la página usa versiones por hash: `cover-es-0a9ab9e8f4ca.png`, `nota-obsoleta-es-9f976b3b9b9e.svg` y `contrastar-antes-de-actuar-es-826afb0222af.svg`. Los SVG sin hash son las fuentes editables locales; las URLs publicadas originales se preservan y no se borran recursos usados por versiones anteriores.

- `python3 scripts/check-memory-visuals.py`: PASS; tres SVG, PNG, contraste de texto mínimo **4,96:1** sobre ambas superficies y versiones runtime iguales a las fuentes correspondientes. Esta medida no certifica toda la accesibilidad ni evalúa agentes.
- `npm run check` de la rama local: PASS, 0 errores, 0 warnings, 42 hints, 12 artículos y 55 páginas verificadas. No es un nuevo check limpio del código diferente de producción.
- Preview del artefacto vigente actualizado: sólo tres medios versionados nuevos y cambio de sus URLs en la página ES; **157 archivos originales idénticos**, cero eliminados. Al revertir esas URLs, el HTML original se recupera byte a byte. Tema, inglés, sitemap, feeds y otros artículos intactos.
- Navegador local 1280 × 960 / 390 × 844: tres imágenes cargadas, sin overflow, fondo `rgb(10, 10, 10)`, H1/canonical/idioma correctos. Hero escritorio y ambos diagramas móviles inspeccionados una vez: `/tmp/memory-visuals-desktop-hero.png`, `/tmp/memory-visuals-mobile-timeline.png`, `/tmp/memory-visuals-mobile-flow.png`.
- Revisión entregada: https://a5f7e91f.mauriciosuarez-dev.pages.dev, producción `main`, mismo commit base real `2da52ee487ef896020ae9b08afb10d766fc01366` marcado dirty. Antes del upload se reconciliaron deployment y manifiesto; se subieron cuatro archivos (tres medios + HTML), con 155 ya existentes. No se reconstruyó ni desplegó el checkout local atrasado.
- HTTP público: **26 recursos HTTP 200 con bytes iguales** al artefacto, incluidos los 16 artículos existentes, tres medios nuevos, CSS, listados, ambos feeds y sitemap. Navegador público escritorio/móvil: tres imágenes nuevas cargadas, canonical/H1/idioma correctos, fondo oscuro intacto y sin overflow. Captura móvil de la portada inspeccionada: `/tmp/memory-visuals-public-mobile-hero.png`. Diagramas públicos inspeccionados también en escritorio: `/tmp/memory-visuals-public-desktop-timeline.png` y `/tmp/memory-visuals-public-desktop-flow-complete.png`. Para encuadrar el flujo completo, más alto que el espacio disponible bajo la cabecera fija en 1280 × 960, se capturó en 1280 × 1200; no se cambió el layout. Las vistas móviles de ambos diagramas corresponden al mismo artefacto, cuyas imágenes y CSS públicos se comprobaron byte a byte.
- Estado/manifest/recibos: `~/.local/state/mauriciosuarez-dev/memory-visuals-harmonized-2026-10-09/`; journal `published`. Sin redes, Postiz, commit o push.

## Publicación EN autorizada, 10 de octubre de 2026

El usuario pidió la versión inglesa después de ver el ajuste visual ES. Se conserva el artículo inglés completo ya redactado; sólo cambian su estado/fecha real/portada y se añaden los dos diagramas con alt y captions traducidos. No se reescriben hechos, fuentes, YAML o límites. El caso sigue siendo hipotético y el método no evaluado. Las fuentes y medios ES locales quedan byte a byte intactos.

- Hero EN 1200 × 630 y mismas dimensiones/colores de los diagramas ES; etiquetas, title/desc SVG y captions en inglés. Runtime versionado: `cover-en-ee5547e7c84c.png`, `nota-obsoleta-en-641df732ac4f.svg`, `contrastar-antes-de-actuar-en-76f16da6fbf7.svg`.
- `python3 scripts/check-memory-visuals.py`: PASS para seis SVG y ambos PNG, versiones coherentes y contraste mínimo calculado 4,96:1. Browser `getBBox` comprueba que ningún texto EN sale del lienzo; no es un certificado de accesibilidad completa.
- `npm run check` local: PASS, 0 errores, 0 warnings, 42 hints; 13 artículos y 56 páginas verificadas. Producción no tiene script npm `check`; Astro CLI directo antes/después presenta exactamente los mismos cinco diagnósticos TS preexistentes. Build aislado PASS.
- Antes de adaptar EN, la reconstrucción de la fuente real `2da52ee...` con el contenido/medios ES vigente reprodujo los 161 archivos de producción byte a byte. Después: ocho nuevos archivos (página EN + siete medios), cuatro derivados cambiados (lista EN, RSS EN, sitemap y enlace bilingüe del artículo ES), 157 originales idénticos, cero eliminados. Sitemap sólo añade la URL EN, total 56.
- Se detectó que producción busca traducciones por slug, que difiere entre idiomas. Se reutiliza el renderer local ya corregido sólo para este par, comprobando que ArticleDetail/BaseLayout/global.css son idénticos y el markup del cuerpo y clases están preservados. Las dos páginas mantienen el CSS de producción, sin nuevos estilos o scripts. Se añaden hreflang y cambio de idioma hacia la página equivalente, retirando el aviso de traducción pendiente; otros artículos no se modifican.
- Preview 1280 × 1200 y 390 × 844: las tres imágenes cargan, sin overflow, fondo oscuro intacto, canonical/hreflang/cambio a ES correctos. Hero y ambos diagramas inspeccionados una vez en ambos tamaños. Capturas `/tmp/memory-en-{desktop,mobile}-{hero,timeline,flow}.png`; la primera cabecera de escritorio se capturó durante su animación existente, luego se verificó opacity 1, sin agregar motion.
- Página EN entregada: https://mauriciosuarez.dev/en/writing/agent-memory-current-decisions/ ; deployment https://43d874a7.mauriciosuarez-dev.pages.dev, producción `main`, base real `2da52ee487ef896020ae9b08afb10d766fc01366`, dirty true. Se subieron 12 archivos con 155 ya existentes; journal pending antes de mutar y published después de verificar.
- HTTP público: 31 recursos HTTP 200 idénticos al artefacto, incluidos los 17 artículos, siete medios EN, CSS, listados, feeds y sitemap. Navegador público escritorio/móvil: idioma/H1/canonical/date correctos, tres imágenes cargadas, sin overflow, hreflang recíprocos; se hizo click EN → ES → EN y volvió a la página equivalente, sin avisos falsos de traducción pendiente. `/tmp/memory-en-public-mobile-hero.png` inspeccionada una vez; los diagramas públicos son los mismos bytes y CSS del artefacto ya revisado en ambos tamaños.
- Manifiestos, baseline, controles y recibo: `~/.local/state/mauriciosuarez-dev/memory-en-publication-2026-10-10/`. Sin redes, Postiz, commit ni push.

## Pendiente de aprobación

El usuario puede revisar ambas versiones. Eventual confirmación de un caso personal y distribución social requieren decisiones propias. Después se podrá preparar el artículo nativo completo ES para X y el post EN para LinkedIn con enlace al sitio. No convertir X en un hilo o solo un teaser.
