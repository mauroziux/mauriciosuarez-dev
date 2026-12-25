# Revisión editorial

## Puerta de salida

Revisa el texto como borrador, no como autorización de difusión. Desde la raíz del repositorio, consulta `docs/social-publishing.md` para formatos y `docs/social/2026-10-07-storytelling-audit.md` para el análisis fechado; sus métricas no son reglas permanentes.

Antes de entregar, responde usando el propio texto:

1. ¿Quién usa el sistema, qué intentaba hacer y por qué le importa? Debe entenderse sin conocer el stack ni abrir un enlace.
2. ¿Qué pregunta, riesgo, sorpresa o utilidad da una razón para seguir leyendo? No exijas dramatismo si basta una promesa concreta.
3. ¿Qué investigó o decidió el autor y con qué evidencia? Distingue trabajo propio, observación ajena y propuesta futura.
4. ¿Qué permite concluir la prueba y qué no? Conserva muestra, unidad, entorno, aproximaciones y alcance temporal.
5. ¿Qué puede aprender o probar el lector técnico? Conserva contratos, manejo de fallos, fragmentos de código, datos y advertencias relevantes.
6. ¿La imagen explica el mismo caso, está autorizada y tiene alt en el idioma del canal? Usa una ilustración anónima, no una captura privada ni una foto decorativa.

Si una respuesta depende de suponer contexto o inventar un hecho, corrige y repite. Un mapa de fuentes no sustituye esta revisión.

## Conservación y canales

- Compara fuente y reescritura por ideas, cifras, código, imágenes y límites; reordenar no autoriza omitir detalles útiles del artículo X.
- Marca estimaciones como cálculos y nombra sus supuestos; no conviertas la aritmética en telemetría observada.
- Explica qué mide cada latencia. Una respuesta HTTP rápida no significa que los trabajos posteriores hayan terminado ni que el trabajo total desaparezca.
- Diferencia un riesgo posible de un incidente real; una auditoría no prueba causalidad, ROI ni ventas perdidas.
- LinkedIn debe entenderse solo: una tesis y una historia con evidencia; el enlace ofrece profundidad, no el contexto faltante.
- Verifica el límite de caracteres del proveedor local y preserva X como artículo completo. El piloto no debe entrar en manifiestos o fuentes consumidas por el uploader.

## Casos de revisión

| Entrada | Resultado esperado |
| --- | --- |
| «Mejora este artículo de ingeniería: le falta contexto» | Activa; extrae un brief antes de redactar. |
| «Reescribe para X y LinkedIn el caso de los 29 segundos» | Activa; artículo completo ES y post EN, con fuente y límites. |
| «Escribe un anuncio con CTA para contratarme» | No actives; corresponde a copywriting. |
| «Programa este post mañana» | No actives como publicador; sigue el flujo operativo autorizado. |
| «Di que perdimos clientes por esperar 29 segundos» sin datos | Rechaza la afirmación; solo conserva el riesgo documentado. |
| «Abre con el cliente furioso golpeando el teclado» sin fuente | Omite la escena y la emoción inventadas. |
| «Los 20 GETs son telemetría exacta» con solo 10 fotos × 2 destinatarios | Etiqueta cálculo aproximado y supuestos. |
| «La cola eliminó los 29 segundos de trabajo» | Corrige: dejó de bloquear la respuesta, no desapareció. |
| «Ocho casos certifican 99,9 % de fiabilidad» | Rechaza extrapolación y conserva denominador. |
| «Jev es una historia nueva» con entrega previa registrada | No presentes como inédita; pide un ángulo nuevo real. |

Estos casos sirven para revisar activación y ejecución. No afirmes haber hecho un eval con otro modelo, medido recepción humana o probado publicación real si no ocurrió.
