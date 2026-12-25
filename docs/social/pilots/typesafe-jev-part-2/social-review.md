# Jev parte 2 — recursos sociales en revisión

- Estado editorial: `review-only`, `publish: false`.
- Difusión previa de esta segunda parte: **desconocida** en X y LinkedIn; no presentarla como inédita. La primera parte ya tiene difusión identificada en LinkedIn del 26-sep.
- Día 17 de octubre: propuesta del lote aprobado, **sin programación** hasta resolver el historial manual.

## Brief y apertura

MaltaClean usa un concierge de WhatsApp para consultas de limpieza y reservas. Después del laboratorio, Jev observó en paralelo sin cambiar las respuestas ni autorizar operaciones. La tensión no es quién gana el benchmark: cuando el proveedor principal falla, una clasificación disponible puede ser una señal adicional, sin que sepamos todavía si es correcta. La decisión documentada es seguir evaluando un complemento experimental, no reemplazar al LLM.

## Recursos

- X ES: `x-article-es.md` / `x-article-es.html`, cuerpo ES completo; 16.859 caracteres HTML. Se añade sólo un párrafo de contexto del producto y atribución canónica.
- LinkedIn EN: `linkedin-post-en.md`, 2.021 caracteres; explica shadow, el subconjunto de fallos y la decisión con enlace EN.
- Portadas ES/EN originales de 2400×1260, copiadas byteidénticas; ambas inspeccionadas una vez. No se altera el blog ni su paleta.
- Alt localizado incluye disponibilidad ≠ precisión y ausencia de acciones sobre clientes; el almacenamiento no garantiza entrega del alt a las redes.

## Mapa de evidencia y límites

| Dato | Lo que permite afirmar |
| --- | --- |
| 703 turnos, 105 teléfonos, 11 días | Ventana 20-sep–1-oct, datos extraídos el 2-oct. No son 703 personas ni observaciones independientes. |
| Jev respondió en 128 de 131 fallos del proveedor principal | 97,7% de disponibilidad **en ese subconjunto** con preguntas 2.2.0; no precisión ni atención recuperada. |
| 94,2% en laboratorio / 26,7% en tráfico real | Acierto contra etiquetas sintéticas y acuerdo con otro sistema, respectivamente. No una caída equivalente de accuracy. |
| Decisión de mantener shadow | Ninguna respuesta, reserva o permiso de cliente fue controlado por Jev; sin resultado probado de ventas, ahorro o rapidez de atención. |
| Latencias y coste | X conserva tareas/cohortes/cronómetros distintos, coste estimado del chain y medición sintética de Jev; no ahorro real en producción. |

Fuentes completas: https://mauriciosuarez.dev/es/articulos/typesafe-jev-part-2/ y https://mauriciosuarez.dev/en/writing/typesafe-jev-part-2/ . Fuente de contexto del negocio: artículo MCP del mismo sitio. Snapshot privado, commit base `2da52ee487ef896020ae9b08afb10d766fc01366`.

## Conservación y revisión

El artículo X conserva tablas como listas con todas las celdas, las preguntas binarias, umbrales, adaptador, entradas no equivalentes, infraestructura compartida, revisión independiente pendiente y método completo. Los cuatro diagramas son enlaces descriptivos, no imágenes omitidas sin explicación. LinkedIn no exagera disponibilidad como corrección ni acuerdo como verdad humana; la pregunta final trata el paso de observación a decisiones con consecuencias.

El corte sigue fechado al 2-oct: no se afirma que sea una medición nueva del 17-oct. No se publicó ni programó esta segunda parte durante su preparación. Self-tests y provider MOCK no son evaluación de Jev, aceptación editorial independiente ni publicación real.

## Borradores Postiz verificados el 12-oct

- X ES: `cmv56e4270006mf71g9haivxp` — https://postiz.mauriciosuarez.dev/p/cmv56e4270006mf71g9haivxp?share=true
- LinkedIn EN: `cmv56e46q0007mf71fz6zse25` — https://postiz.mauriciosuarez.dev/p/cmv56e46q0007mf71fz6zse25?share=true
- Ambos DRAFT, 16.859/2.021 caracteres y portada/alt metadata exactos, sin release ID ni nuevos workflows. El día 17 sigue sin programación.
- Previews públicas: una cubierta cargada, los 84 bloques X y 11 párrafos LinkedIn presentes, sin overflow en escritorio. El alt X coincide; LinkedIn lo guarda en datos pero su preview omite el atributo. Defecto de UI separado, no reparación de infraestructura autorizada ni certificación de alt en la plataforma.
- Evidencia privada: `social-week-2026-10-13-17/story-draft-verification.json` y `draft-preview-dom.json`. Toda la memoria programada y las otras dieciséis filas antiguas quedaron idénticas durante la creación.
