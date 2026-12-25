---
name: social-storytelling
description: "Trigger: publicaciones técnicas, falta de contexto, historias para X o LinkedIn. Redactar ingeniería accesible con evidencia, no copy comercial."
license: Apache-2.0
metadata:
  author: mauriciosuarez-dev
  version: "1.0"
---

## Activation Contract

Activa al redactar o revisar historias de ingeniería para las redes de este proyecto. No actives para anuncios, titulares aislados ni publicación operativa.

## Hard Rules

- Mantén X como artículo nativo completo ES y LinkedIn como post EN; no conviertas el artículo en hilo ni resumen.
- Conserva evidencia, ejemplos técnicos y límites. No inventes escenas, citas, emociones, pérdidas, ROI ni autoría.
- Distingue medición, estimación, riesgo e hipótesis. No prometas tráfico ni viralidad.
- Escribe borradores en `docs/social/pilots/`, desde la raíz del repo, con `draft: true`, `status: review-only` y `publish: false`. No ejecutes APIs, uploaders, scheduler ni despliegues. No edites fuentes publicadas o posts programados sin autorización específica.

## Decision Gates

| Estado | Acción |
| --- | --- |
| Falta un hecho esencial | Pregunta u omítelo; no lo completes con ficción. |
| Historia ya difundida | No la presentes como inédita; propone un ángulo nuevo verificable. |
| Difusión desconocida | Marca desconocida; no infieras que es inédita. |
| Solicitud solo editorial | Devuelve borradores; aprobación editorial no autoriza publicar. |

## Execution Steps

1. Lee la fuente completa y el estado conocido de difusión; identifica hechos, atribuciones y límites.
2. Prepara un brief: quién usa el producto, qué intenta hacer, qué ocurre, consecuencia o riesgo, investigación, decisión y prueba.
3. Elige una apertura adecuada al caso: escena documentada, contraste o promesa práctica. Explica el producto antes del stack; no repitas una plantilla en todas las historias.
4. Desarrolla contexto → tensión → investigación → decisión → evidencia → aprendizaje. Conserva profundidad posterior; explica la jerga indispensable y atribuye la primera persona a acciones documentadas.
5. Adapta cada canal y selecciona un visual propio que cuente la misma historia. No cambies imágenes aprobadas automáticamente.
6. Aplica `references/editorial-review.md`; corrige cualquier fallo y vuelve a revisar antes de entregar. Las comprobaciones mecánicas no certifican la calidad narrativa.

## Output Contract

Devuelve brief, artículo X ES completo, post LinkedIn EN, imagen/alt por idioma, mapa breve de afirmaciones/fuentes, límites y cambios respecto al original. Identifica qué queda pendiente de aprobación.

## References

- `references/editorial-review.md`: comprensión, trazabilidad, conservación técnica y casos negativos.
