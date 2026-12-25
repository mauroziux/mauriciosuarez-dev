---
draft: true
status: review-only
publish: false
source: https://mauriciosuarez.dev/es/articulos/harness-learning-mejorar-agentes-ia/
---

# Tres ángulos sociales de harness learning

Revisión editorial del 12-oct-2026. Fuente completa leída: **Tu agente falla. ¿Es culpa del modelo?**, publicada el 12-oct. Comentario del autor sobre un estudio ajeno; no implementación o benchmark propio de MaltaClean. Difusión social previa desconocida. No creación/upload/programación en Postiz, sustitución de calendario ni despliegue.

## Brief común y formato

- Audiencia: builders y founders de IA aplicada. Problema: una mala respuesta invita a cambiar el modelo antes de mirar qué recibió y qué podía hacer.
- Investigación descrita: un editor previamente entrenado revisa programas de orquestación y se evalúan esas revisiones con un ejecutor fijo. Durante adaptación quedan fijos los pesos de ambos; no significa ausencia de entrenamiento previo, evaluación o coste.
- La apertura de evidencia es la entrada más accesible; el control con Python da una segunda historia distinta para discutir complejidad. La frontera editable/permisos es un tercer ángulo de ingeniería, no un incidente comprobado.
- LinkedIn: tres borradores EN autocontenidos abajo, pendientes de revisión y enlace EN **verificado**. No se inventa URL: no hay alternate EN en el HTML actual ni coincidencia de harness en el RSS EN consultado. Eso no prueba ausencia de una página no listada.
- X: los textos ES siguientes son **aperturas alternativas**, no posts cortos ni hilo. Para producir el recurso X se conservará el artículo nativo ES completo — definición, entrenamiento/adaptación, ejemplos, ambas muestras y control, transferencia, comprobaciones, permisos y fuentes. Esa adaptación completa no se ha creado en esta extracción de ángulos.

## 1. Antes de cambiar el modelo, mira qué le llegó — recomendado primero

**Apertura ES:** Tu agente tiene acceso al documento. Eso no significa que la respuesta final use el documento. Si entre ambos colocaste un resumen, revisa qué se quedó fuera antes de probar otro modelo.

**Núcleo:** separar resúmenes para orientar búsquedas de pasajes originales para responder. Una síntesis útil para una decisión no necesariamente sirve para otra. Abrir la traza proporciona una comprobación concreta, no una promesa de mejora.

**LinkedIn EN, borrador:**

Before swapping models, inspect what reached the final call.

An agent can have access to the source documents and still generate its answer from a summary. Those are not the same thing.

In the document-question experiments discussed in Harness Learning Enables Generalizable Test-Time Adaptation, one recurring revision keeps summaries for planning further searches, but passes original passages to the model that produces the answer.

The summary still has a job. It stops replacing the evidence.

That distinction matters if a summary leaves out a condition needed to answer the question. A more capable model is not guaranteed to recover something its input no longer contains.

The paper does not isolate the effect of this change. This is a debugging starting point, not a measured improvement we have implemented at MaltaClean.

Trace one failed answer: what reached the final call, which source passages were available, and what disappeared along the way.

A model upgrade may still be the right decision. Understanding the failure should come first.

**Visual candidato:** ciclo existente de revisión, si se decide adaptar el recurso; diagrama de originales→resumen→llamada final sería nuevo y necesitaría preparación/revisión propia. No se ha diseñado ni subido.

**Trazabilidad:** introducción, definición de harness, primera comprobación y conclusión del artículo. No escribir «este cambio duplicó el resultado»: el efecto aislado no se midió.

## 2. Antes de automatizar mejoras, prueba el flujo fijo más sencillo

**Apertura ES:** El dato más útil del paper quizá no sea la mejora del editor. Es el control: un flujo fijo con Python obtuvo 0,69, frente al 0,62 medio de las revisiones del editor entrenado.

**Núcleo:** la complejidad debe competir con una alternativa convencional, no sólo con el sistema inicial. Es una decisión de ingeniería sustentada en un control concreto, no una conclusión de que todos los agentes simples superan a los complejos.

**LinkedIn EN, borrador:**

Before adding an agent that rewrites your agent's workflow, test a fixed workflow with the right tool.

One control in the harness-learning paper is worth more attention than the headline.

The paper reports that across 21 selected, previously unseen Reasoning Gym families, a fixed workflow with up to five turns of Python execution scores 0.69. The trained editor's individual revisions average 0.62; the base editor's average is 0.32, with the executor held fixed.

That does not mean the fixed workflow is universally better. These are synthetic reasoning scores, not production success rates, and the comparison does not equalize all compute budgets.

The evaluation scope matters too: the main 21-family set excludes five designated difficult families. Across all 26 unseen families, the base and trained editors average 0.282 and 0.528.

The paper shows that an editor can learn to propose better revisions. It does not show that learning to rewrite the workflow is always the simplest way to build a good agent.

My practical takeaway: compare against a straightforward fixed workflow before adding automated revision. Then measure the outcome, latency, cost and unwanted effects on cases kept separate from adaptation.

Complexity should earn its place.

**Visual candidato:** gráfico existente `resultados-es.svg`; sólo tiene versión ES verificada en el artículo leído. La eventual pieza EN requiere visual/alt EN, no afirmar que ya existen o modificar el original.

**Trazabilidad:** sección «El resultado mejora. El control también importa», pie de figura, cuatro comprobaciones. Las cifras se atribuyen al estudio según el artículo, no a un experimento nuestro; no auditoría independiente del PDF. No convertirlas en porcentajes de accuracy, ahorro ni comparación de costes igualados. Media de revisiones individuales ≠ mejor revisión seleccionada; editor base vs entrenado ≠ agente inicial vs final.

## 3. Un agente que mejora el flujo no debería ampliar sus propios permisos

**Apertura ES:** Que una revisión responda mejor no le da permiso para eliminar una confirmación de pago. Mejorar el procedimiento y ampliar la autoridad del agente son decisiones distintas.

**Núcleo:** delimitar qué programa puede editarse y qué contratos permanecen fuera. Aprender a reorganizar llamadas no debe convertirse en autorización para ampliar acceso o efectos.

**LinkedIn EN, borrador:**

An editor that rewrites an agent's workflow should not be able to rewrite that agent's permissions.

Harness learning lets an editor propose changes to an agent's executable workflow: which calls happen, what information reaches them, and which checks get added.

That is not permission to remove a payment confirmation or expand access to conversations.

The main experiments concern reasoning and document questions. They do not certify safe handling of bookings, money or operational permissions.

If I applied this idea to a system with real consequences, I would keep authorization checks and effect contracts outside the editable surface. Proposed changes would run in isolation, with limited access and no operational credentials. Promotion to production would require separate tests and review.

Those are engineering recommendations from the reading, not controls we have implemented or security guarantees demonstrated by the benchmark.

A higher score answers one question: did the tested workflow perform better on the evaluated tasks?

It does not answer another: is this agent allowed to change the rules protecting an operation?

**Visual candidato:** ciclo existente de revisión acompañado de una explicación de la frontera editable, no diagrama de seguridad ya probado. No nuevas imágenes preparadas.

**Trazabilidad:** «Cambiar el procedimiento no concede permisos». Este ángulo profundiza en el editor del flujo; no presentar como nueva la historia sobre intención/autorización ya difundida el 8-oct.

## Puerta de salida y alcance

Los tres borradores tienen contexto sin enlace, tensión concreta, fuente atribuida y una comprobación práctica. No inventan escenas personales, benchmarks propios, efectos económicos o seguridad demostrada. Mantienen distinta la propuesta del autor, el resultado ajeno y su límite. Sin hashtags o calendario por rellenar.

Orden recomendado: **1 → 2 → 3**, con separación temporal y aperturas diferentes; no tres campañas aprobadas ni tres artículos X que repitan el cuerpo. Imágenes, alt EN, link EN, historial y decisión editorial/publicación siguen pendientes de cada recurso.

No se tocaron los seis recursos existentes ni el artículo publicado. Esta extracción no cambia el lote 13/15/17.
