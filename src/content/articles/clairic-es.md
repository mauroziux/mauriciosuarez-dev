---
title: "Clairic y la extracción estructurada: qué cambia frente a LLM + Zod"
description: "Probé Clairic en Workers AI y comparé su enfoque con OCR y extracción estructurada con LLM + Zod: qué aporta, dónde falla y por qué los tipos no garantizan respuestas correctas."
lang: "es"
routeSlug: "clairic-extraccion-tipada"
tags: ["ia", "cloudflare", "llm", "integracion-ia"]
ogImage: "/articles/clairic/hero-es.png"
publishedDate: 2026-12-25
draft: false
---

El 19 de octubre Cloudflare presentó Clairic en preview. La pregunta que me dejó fue concreta: ¿reemplaza un OCR o es un LLM obligado a devolver un objeto validado con Zod?

Después de leer el [anuncio completo](https://blog.cloudflare.com/clairic-extraction-model/), la [documentación del modelo](https://developers.cloudflare.com/workers-ai/models/clairic/) y el [explainer de modelos de extracción](https://developers.cloudflare.com/workers-ai/concepts/extraction-models/), mi respuesta es: **no exactamente**. Puede absorber parte de la extracción visual, pero no es un OCR general; devuelve valores tipados sin generar texto, pero Zod sigue teniendo trabajo.

> **Qué cambió desde el preview.** Escribí la primera versión en octubre. El 18 de noviembre [Cloudflare sacó Clairic de preview](https://blog.cloudflare.com/open-clairic/): `@cf/cloudflare/clairic` pasó a ser un modelo de 27B, y el de 9B que probé se movió a `@cf/cloudflare/clairic-flash`. Los dos tienen [pesos abiertos en Hugging Face](https://huggingface.co/Cloudflare/clairic) con licencia Apache-2.0. Cloudflare dice que el esquema de la API no cambió. El 9 de diciembre [subió el límite a 32 imágenes o páginas de PDF por petición y redujo la latencia](https://developers.cloudflare.com/changelog/post/2026-12-09-clairic-faster-more-images/). Actualicé las cifras de abajo; mis pruebas siguen siendo las de octubre.

## Qué es Clairic

Clairic es un «modelo de extracción» System One de Workers AI. Hay dos variantes: `@cf/cloudflare/clairic` (27B) y `@cf/cloudflare/clairic-flash` (9B), que es más rápida y más barata. La genealogía importa para entenderlo: hace un mes [TypeSafe presentó Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev), el primer modelo System One de decisión — yo lo probé con el WhatsApp real de una empresa de limpieza y [escribí sobre eso](/es/articulos/typesafe-jev/). El 1 de octubre Cloudflare presentó sus modelos de decisión Clef y Clef-flash. Con Clairic extendió la idea un paso más: si un modelo puede *decidir* entre opciones sin generar texto, también puede *extraer valores* sin generar texto.

La diferencia entre decidir y extraer es simple pero clave. Un modelo de decisión responde preguntas cuyas respuestas puedes listar de antemano («¿es urgente: sí, no, quizá?»). Pero muchísimas preguntas de datos reales no tienen lista posible: «¿cuál es el total de la factura?», «¿cuántos días de mora lleva?», «¿cuánto costará la reparación?». Esas hoy terminan en un LLM con prompt de salida estructurada. Para eso es Clairic.

- **System One: extracción** (`Clairic`) devuelve valores tipados —números, fechas, listas y distribuciones— o `null`, en una pasada paralela.
- **System One: decisión** (`Jev`, `Clef`) elige entre opciones que tú defines y devuelve probabilidades, también en una pasada.
- **System Two: generación** (`GPT`, `Claude`, `Gemini`, `GLM`) produce texto token a token; el formato y el contenido deben validarse después.

*(Clasificación según el anuncio de Cloudflare.)*

## Cómo funciona una petición

No hay prompt que redactar ni texto de respuesta que parsear. Mandas un `state` (el texto a leer, más hasta 32 imágenes o páginas de PDF opcionales) y un mapa de `fields`: cada campo tiene nombre, tipo e instrucciones en lenguaje natural. Los tipos disponibles son `text`, `number`, `date`, `time`, `datetime`, `duration`, `list`, `estimate` y `forecast`.

El ejemplo de la propia documentación —una factura en texto plano— pide número de factura, fecha de vencimiento, total, contactos, un número de orden de compra que no existe y una estimación de días hasta el pago. La respuesta viene así:

```json
{
  "invoice_number": {"type": "text", "p_null": 3.8e-10, "span": [8, 16], "guess": "INV-2291", "confidence": 1, "value": "INV-2291"},
  "due_date":  {"type": "date", "p_null": 1.9e-08, "guess": "2026-10-02", "confidence": 0.9999, "value": "2026-10-02"},
  "total":     {"type": "number", "p_null": 2.3e-08, "guess": 1080, "confidence": 0.9999, "value": 1080},
  "po_number": {"type": "text", "p_null": 1, "guess": "INV-2291", "confidence": 0.9995, "value": null},
  "days_to_pay": {"type": "estimate", "value": 30, "median": 30, "p10": 21, "p90": 38}
}
```

Hay tres detalles de diseño aquí que un LLM con JSON schema no te da:

1. **`span` con offsets de caracteres.** En campos de texto extraídos, la respuesta puede indicar la posición exacta en el origen. Puedes subrayar en la factura de dónde salió ese fragmento. Un LLM + Zod no aporta esa procedencia por sí solo: tendrías que diseñarla y comprobarla aparte.
2. **`null` cuando estima que falta un dato.** La factura no tiene número de orden de compra. Clairic devuelve `value: null` con `p_null: 1`, y expone por separado `guess: "INV-2291"`, un candidato equivocado. La aplicación puede conservar `null` como valor operativo en vez de aceptar ese candidato plausible solo porque pasa la validación.
3. **Señales de incertidumbre según el campo.** Los valores extraídos o calculados incluyen `confidence` y `p_null`; estimates y forecasts devuelven distribuciones. La documentación recomienda usar esas señales para decidir qué automatizar y qué mandar a revisión humana.

También computa: en su ejemplo del email de un cliente, el total pagado (`$649 + $52.10 = $701.10`) no aparece escrito en ninguna parte — Clairic lo suma en la misma pasada, igual que los días transcurridos desde la entrega (11, restado de dos fechas del texto). Y porque no genera tokens, la facturación es solo por entrada: **$0.24 por millón de tokens de entrada con Clairic y $0.10 con Clairic-flash, cero por salida**, con contexto de 65.536 tokens (cada imagen o página consume parte de ese contexto). En el preview las respuestas solían tardar menos de un segundo; el 9 de diciembre Cloudflare informó otra reducción de la latencia mediana. Pedir treinta campos puede costar aproximadamente lo mismo que pedir tres mientras el conjunto quepa en una pasada; si no, el servicio lo divide en varias pasadas paralelas.

## Qué pasó en mis primeras pruebas

En octubre hice tres llamadas reales a `@cf/cloudflare/clairic` en Workers AI con entradas inventadas en inglés. Entonces ese endpoint servía el modelo de 9B, que hoy es `clairic-flash`: no he repetido las pruebas con el de 27B. No usé conversaciones de clientes; no usé conversaciones de clientes. Es una prueba de humo pequeña, no un benchmark.

- **Factura:** «Invoice INV-2044. Issued 2026-10-17. Subtotal EUR 120.00; VAT EUR 24.00; total EUR 144.00. Purchase order number not present.» Clairic devolvió bien número, fecha e importe. Para la orden de compra ausente dio `value: null` y `p_null` ≈ 1, pero también `guess: "INV-2044"` con confianza 0,76: un candidato incorrecto separado del valor operativo.
- **Solicitud explícita:** «Could you book a deep clean on Friday 30 October 2026 at 10:30? It is a 2-bedroom, 1-bathroom apartment.» Devolvió fecha, hora, servicio y habitaciones correctos; la API reportó dos pasadas y cero tokens de salida.
- **Datos insuficientes:** «I might need some cleaning next month. I will confirm details later.» Los tres valores fueron `null`, pero los guesses incluyeron una fecha arbitraria, `04:50` como hora y “next month” como dirección.

La conclusión de esta muestra diminuta es concreta, no estadística: **no uses `guess` como fallback, aunque la respuesta sea tipada**. Solo probé texto; no evalué imágenes ni una tasa de acierto general. Para eso hace falta un conjunto representativo, etiquetas revisadas y comparación con el sistema actual.

## ¿Reemplaza un OCR?

**Parcialmente, y por absorción de la cadena completa, no por ser un OCR mejor.**

Un OCR transcribe: imagen → texto completo. Clairic admite hasta 32 imágenes o páginas de PDF, pero no devuelve una transcripción completa — devuelve solo los campos tipados que pediste. En su ejemplo con una foto real de un recibo torcido y poco legible, extrajo número de orden, fecha, cantidades, precios y propina; las confianzas del número de orden y la fecha fueron 0.776 y 0.831, y el descuento inexistente volvió `null`. Cloudflare publicó una sola imagen de demo, así que esto es ilustrativo, no un benchmark de OCR.

La distinción práctica:

- Si necesitas **campos** («total, fecha, impuesto de esta foto de factura») → Clairic puede cubrir lectura visual y extracción estructurada en una llamada. Aún necesitas validar reglas de negocio como moneda, sumas y autorizaciones.
- Si necesitas **el texto completo** (archivar, buscar, renderizar el documento) → sigues necesitando OCR o un modelo de transcripción. Clairic no es tu herramienta.

## ¿Es un LLM obligado a devolver un objeto validado por Zod?

Esta es la comparación que me interesaba de verdad, porque el patrón «LLM + schema + validación» es exactamente lo que uso hoy en producción. Y la respuesta es no, por una razón arquitectónica que cambia los modos de fallo:

Con un LLM + Zod, el modelo **genera una respuesta que después parseas y validas**. Zod comprueba forma y tipos; no demuestra que el valor esté en la fuente. Si el proveedor ofrece generación restringida por schema, baja la posibilidad de JSON mal formado; Zod por sí solo no obliga al modelo a generar JSON válido. En ambos casos, un dígito mal leído o un número de tracking inventado puede pasar la validación si respeta el tipo: Zod valida forma, no procedencia.

Con Clairic, el modelo no genera una cadena JSON mediante tokens: devuelve valores del tipo solicitado o `null`. Eso evita errores de formato generativo, aunque tu integración aún debe manejar fallos, truncamientos y validar el contrato de la API. Si considera que no puede responder, el valor operativo es `null`; aun así, puede adjuntar un `guess` equivocado, que no conviene confundir con el resultado. Lo que extrae como texto puede traer offsets de origen. Y los campos `estimate` devuelven una distribución (mediana, p10, p90) dentro de los límites que declaras — algo que un LLM con Zod no te da por sí solo, porque normalmente devuelve un número puntual.

Pero el LLM + Zod conserva ventajas reales:

- **Schemas arbitrarios y anidados.** Los campos de Clairic son valores tipados, no una estructura de objetos anidados arbitraria. Zod sigue siendo útil después de extraer: puede validar relaciones entre campos, requisitos propios del dominio y objetos más ricos.
- **Razonamiento ante ambigüedad.** Un LLM puede explicar su interpretación, pedir matiz en las instrucciones y manejar dominios raros. Clairic lee y predice; no discute.
- **Cualquier dominio vs. tipos fijos.** Fechas, números, listas, duraciones y estimaciones cubren muchísimo del trabajo de extracción real — pero no todo.

Zod sigue teniendo trabajo incluso en una cascada con Clairic: validar que la respuesta de la API cumple tu contrato, aplicar reglas de negocio, revisar relaciones entre campos y decidir qué casos requieren aprobación. La advertencia de Cloudflare es explícita: **que la respuesta esté bien formada no significa que sea correcta**. Un modelo puede satisfacer el tipo, los límites y las instrucciones y aun así responder mal. `confidence`, `p_null` y los intervalos son señales para enrutar revisión, no garantías.

## La cascada: extraer, decidir, escribir

El planteamiento de fondo de Cloudflare es componer las tres familias: Clairic convierte el input crudo en valores tipados; un modelo de decisión (Clef) decide qué hacer con esos valores; el LLM solo escribe la respuesta final, alimentado con hechos ya verificados — y nunca ve el email original, lo que además reduce la superficie de prompt injection.

Su benchmark propio en un pipeline de reclamos: Clairic extrajo en 0,46 s y Clef decidió en 0,22 s, donde el LLM tardó 38 s en esos dos pasos. El pipeline completo bajó de 61,7 s a 19,3 s (3,2× más rápido) y de $11.740 a $6.032 por millón de reclamos (49% más barato). Detalle interesante: la estimación de costo de reparación de Clairic fue idéntica en cada corrida, mientras la del LLM cambió en las tres ($250, $250, $220).

Advertencias honestas: es un benchmark de **un solo pipeline, corrido por Cloudflare, sin replicación independiente**. En su versión all-LLM, Gemma 4 y Qwen fallaron la tarea completa — lo cual dice tanto de esos modelos en esa tarea como de la comparación misma. Traten los números como una demostración de concepto, no como una promesa de ahorro.

## Dónde lo vería yo

En [Mantto](/es/proyectos/mantto/) los proveedores mandan cotizaciones como PDF o foto y hoy un job las parsea con LLM para extraer mano de obra, materiales, totales y plazos. Es un caso candidato para evaluar Clairic: campos monetarios tipados con señales de incertidumbre, texto extraído con spans cuando corresponde y `null` si considera que falta un dato. Las sumas, la moneda y cualquier decisión de pago seguirían bajo validación de la aplicación. En cambio, un asistente que clasifica un mensaje entre categorías fijas hace una tarea de decisión (Jev/Clef), no de extracción.

Honestidad de método: estas llamadas fueron texto sintético y no prueban cómo se comportará Clairic con datos reales. Usé un token temporal limitado a Workers AI y confirmé su revocación al terminar. Las afirmaciones sobre imágenes y las cifras de benchmark de Cloudflare siguen basadas en sus materiales oficiales, no en pruebas mías. Antes de mover un parseo de producción haría una evaluación ciega con datos autorizados, etiquetas independientes y comparación contra el pipeline actual.

## Los límites que siguen importando

- **La aritmética multi-paso, con cautela.** En el preview, Cloudflare avisaba de que las cadenas largas y las sumas de muchas filas no eran fiables, y recomendaba que el código hiciera la matemática. El anuncio de noviembre menciona cabezales entrenados para «aritmética explícita», pero no publica una evaluación de cadenas largas. Yo seguiría haciendo las sumas en código.
- **Las estimaciones necesitan evidencia.** Sin comparables ni historia en el input, la estimación pierde especificidad.
- **La calibración se midió, no se garantiza.** Los intervalos pueden quedar estrechos en datos no familiares.
- **El forecasting es básico.** En su prueba de 21 días con datos de la TSA acertó con 3,3% de error medio y 17/21 días dentro del intervalo del 80% — pero falló el fin de semana de Columbus Day, porque los eventos que la serie no muestra no existen para el modelo.
- **Los pesos abiertos no traen el mismo servicio.** Las fichas de Hugging Face describen un helper local limitado a cuatro imágenes o páginas; el límite de 32 es del endpoint de Workers AI. Si lo ejecutas tú, hay que medir de nuevo latencia, coste y precisión.

## La pregunta correcta

La pregunta útil no es «¿reemplaza al OCR o al LLM con Zod?» sino: **¿qué parte de mi pipeline está pidiendo valores tipados y pagando reasoning y tokens de salida por ellos?** Cada llamada donde le pasas un documento a un LLM para que te devuelva cinco números es una llamada que Clairic quiere ser — y cada una de esas llamadas donde además necesitas que el modelo razone, explique o escriba, no lo es.

Kahneman al fondo, como siempre en esta historia: Sistema 1 para lo rápido y tipado, Sistema 2 para lo demás. Lo novedoso no es solo velocidad o precio: existe un modelo cuya salida operativa puede ser `null` cuando estima que no encuentra un valor. Puede equivocarse —y hasta adjuntar un `guess` engañoso—, pero separa ese guess de la respuesta tipada. Eso es distinto de un LLM con JSON schema.

---

*Fuentes: [anuncio en el blog de Cloudflare](https://blog.cloudflare.com/clairic-extraction-model/) (19-oct-2026, Alex Reneau, Michelle Chen y Kevin Flansburg), [documentación del modelo](https://developers.cloudflare.com/workers-ai/models/clairic/), [explainer de modelos de extracción](https://developers.cloudflare.com/workers-ai/concepts/extraction-models/) [changelog de Workers AI](https://developers.cloudflare.com/changelog/post/2026-10-19-clairic-workers-ai/), [anuncio de la versión con pesos abiertos](https://blog.cloudflare.com/open-clairic/) (18-nov-2026), [changelog del 9 de diciembre](https://developers.cloudflare.com/changelog/post/2026-12-09-clairic-faster-more-images/) y fichas de [Clairic](https://huggingface.co/Cloudflare/clairic) y [Clairic-flash](https://huggingface.co/Cloudflare/clairic-flash) en Hugging Face. Incluye tres pruebas exploratorias con texto sintético, hechas en octubre con el modelo de 9B; no es un benchmark ni prueba la precisión con datos reales o imágenes. Mi experiencia previa con Jev: [«El modelo de IA que no sabe escribir»](/es/articulos/typesafe-jev/).*
