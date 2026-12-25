# Primero la historia; después, la ingeniería

**Recomendación:** conservar la profundidad técnica, pero abrir con una situación que permita entender quién tiene el problema, qué está en juego y por qué importa la decisión. Mauricio eligió una audiencia mixta: negocio e ingeniería, con entrada accesible.

**Estado:** investigación y propuestas, no cambios aplicados a publicaciones ni skills. No se enviaron actualizaciones a los seis programados del 8–10 de octubre durante este análisis. X sigue siendo un artículo nativo completo en español; LinkedIn, un post en inglés.

## Lectura rápida

1. En esta muestra, algunos posts con abundante detalle técnico registran cifras altas de interacción. No existe aquí evidencia de que contar más historias, por sí solo, aumente el tráfico.
2. Nuestras piezas ya contienen casos y límites. La brecha es hacer visible antes el contexto del negocio y la consecuencia para una persona; después se entra demasiado rápido en arquitectura.
3. Proponer una disciplina editorial pequeña, probarla sobre tres casos reales y revisar una pieza piloto antes de cambiar el lote. No instalar ni modificar skills globales sin aprobación.

## Qué se investigó y qué no sabemos

Muestra de conveniencia de **ocho publicaciones** consultadas el 7 de octubre de 2026: cinco de LinkedIn y tres de X. Se leyeron cuerpos y secuencias, no solo titulares. El [corpus](2026-10-07-storytelling-corpus.json) conserva URLs exactas, fechas, procedencia y contadores raíz. Las capturas de X corresponden a 21:08:46–21:08:54 UTC; LinkedIn se reconfirmó a 21:21:19–21:21:34 UTC. Cada observación tiene su timestamp; son snapshots, no contadores permanentes.

- **LinkedIn:** reacciones y comentarios del JSON-LD del post original. No son impresiones, visitas al sitio ni clientes. Se excluyeron reacciones a comentarios.
- **X:** contadores del post raíz en un espejo público Nitter; no se reconfirmaron directamente en X. Su frescura no está garantizada. No se sumaron respuestas del hilo.
- Fama, antigüedad, tema, formato, seguidores y promoción pagada **no están controlados**. No conocemos distribución inicial, clics, guardados de LinkedIn ni calidad de los contactos generados.
- Hay dos comparadores del mismo autor en LinkedIn y dos de Boris en X; reducen alguna diferencia entre autores, pero **no son controles causales**. Edad, formato, tema y exposición no están igualados.
- La muestra privilegia autores conocidos y piezas fáciles de encontrar: sesgo de selección y supervivencia. No permite predecir viralidad ni comparar plataformas mediante cifras crudas.

### Corpus y mecanismo narrativo observado

| ID | Pieza | Señal pública capturada | Cómo invita a leer |
| --- | --- | --- | --- |
| LI1 | [Addy: agentes en producción](https://www.linkedin.com/posts/addyosmani_ai-programming-softwareengineering-activity-7453141046546538496-zmQD), 23 abr 2026 | 246 reacciones / 28 comentarios | Analogía con la madurez del software → consecuencias concretas: enviar emails, mover dinero, escribir en producción → disciplina. |
| LI2 | [Addy: skills y 25K estrellas](https://www.linkedin.com/posts/addyosmani_ai-programming-softwareenineering-activity-7455141322228928513-3axd), 29 abr 2026 | 2.217 / 100 | Hito y recurso gratuito → problema reconocible: agentes omiten pruebas y seguridad → explicación técnica abundante. |
| LI3 | [Gergely: crear buen software sigue siendo difícil](https://www.linkedin.com/posts/gergelyorosz_the-positive-thing-about-ai-tooling-going-activity-7363993451392049155--Dc6), 20 ago 2025 | 1.212 / 76 | Promesa popular confrontada con realidad → lenguaje de usuarios, clientes y negocio → distinción entre código y producto. |
| LI4 | [Gergely: el uso práctico son las migraciones](https://www.linkedin.com/posts/gergelyorosz_so-much-talk-about-using-ai-coding-to-generate-activity-7371822241673662466-Qk9f), 11 sep 2025 | 830 / 73 | Expectativa de construir desde cero → observación de conversaciones con profesionales → giro práctico y acotado. |
| LI5 | [Midudev: web de La Velada IV](https://es.linkedin.com/posts/midudev_hoy-se-celebra-la-velada-iv-estoy-muy-feliz-activity-7217873651151360000-1ETn), 13 jul 2024 | 1.471 / 28 | Evento y logro compartido → resultado → stack después → crédito al equipo y comunidad → siguiente proyecto. |
| X1 | [Karpathy: sentirse atrás como programador](https://nitter.jaydenha.uk/karpathy/status/2004607146781278521), 26 dic 2025 | Espejo: 17.083.556 vistas / 55.301 likes | Vulnerabilidad de alguien reconocido → explicación de su incertidumbre → detalle técnico → metáfora y cierre. |
| X2 | [Boris: su configuración de Claude Code](https://nitter.jaydenha.uk/bcherny/status/2007179832300581177), 2 ene 2026 | Espejo: 8.230.467 / 54.223 | Autoridad pertinente → pregunta que ya le hacen → sorpresa: configuración sencilla → prácticas concretas con ejemplos. |
| X3 | [Boris: prácticas de su equipo](https://nitter.jaydenha.uk/bcherny/status/2017742741636321619), 31 ene 2026 UTC | Espejo: 9.243.456 / 50.373 | Experiencia directa → promesa útil → admite variación entre personas → pasos que el lector puede probar. |

**Dos cautelas importantes:** las 25K estrellas de LI2 son del repositorio, no del post; el millón de visitas citado por LI5 es de la web del evento, no de LinkedIn. Ambas son afirmaciones de sus autores sobre sus proyectos, no métricas verificadas por esta investigación.

## Hallazgos que sí podemos trasladar

### 1. El contexto no exige una novela

Boris explica quién es, qué pregunta responde y qué recibirá el lector antes de dar instrucciones. Gergely ofrece un marco compartido antes de discutir ingeniería. No todas las publicaciones de la muestra son relatos con protagonista y desenlace.

**Para Mauricio:** situar el producto en lenguaje cotidiano. «Una empresa de limpieza que recibe consultas» antes de «el clasificador de MaltaClean». «Cerrar un mantenimiento» antes de «el endpoint».

### 2. Una tensión concreta hace visible la decisión

Las piezas usan contrastes comprensibles: promesa frente a experiencia, herramienta potente frente a incertidumbre, demo frente a responsabilidad. El interés viene de la pregunta que abre el contraste, no de inventar una crisis.

**Para Mauricio:** nuestros contrastes ya existen: pedir limpieza y recibir un rechazo de empleo; ahorrar por llamada y equivocarse de ruta; cambiar un estado y esperar medio minuto. Usarlos sin afirmar ventas perdidas ni daño que no se midió.

### 3. La utilidad y la evidencia importan tanto como la emoción

LI2 es largo y técnico, y tiene más reacciones que LI1 del mismo autor. No demuestra causalidad, pero contradice la receta de que la técnica impide interacción. X2/X3 prometen prácticas reutilizables; X1 abre emocionalmente y luego enumera tecnología.

**Para Mauricio:** no esconder lo que sabe. Ordenarlo: primero la necesidad; luego la investigación, la elección, la prueba y los límites.

### 4. El autor no desaparece detrás de una lista

Los referentes explican qué observaron, probaron o cambiaron. Eso da perspectiva, no solo información. También hay diferencias: celebrar un recurso útil no funciona igual que contar un incidente.

**Para Mauricio:** mostrar «yo esperaba esto; observé aquello; elegí esta opción por este motivo», únicamente cuando las fuentes lo respaldan. Evitar atribuirse descubrimientos, acciones o resultados ajenos.

### 5. No hay un único gancho que copiar

La muestra contiene confesión, autoridad, celebración, contraste y promesa práctica. Una plantilla repetida en todos los posts convertiría nuestras historias en contenido mecánico.

**Para Mauricio:** variar la apertura según el caso. No convertir todo en «No era X. Era Y», exagerar emociones ni cerrar siempre con una pregunta genérica.

## Brechas de nuestras tres piezas

Se revisaron `docs/social-drafts.json` y los cuerpos ES completos de las tres fuentes. **Todavía no hay rendimiento de este lote: está programado, no entregado.** Las cifras 4/8, 3/4 y 29 s → <500 ms proceden de pruebas o mediciones internas descritas por Mauricio en sus artículos; aquí se contrastaron contra esos textos, no se reejecutaron experimentos ni se inspeccionó producción.

| Historia | Lo que ya funciona | Lo que conviene cambiar | Lo que debe conservarse |
| --- | --- | --- | --- |
| Interpretación / autorización | El rechazo incorrecto es un caso claro; LinkedIn abre con él. | En X la apertura es una tesis abstracta. Presentar antes empresa, solicitud y respuesta. Explicar para qué existe el sistema antes de repartir responsabilidades. | Clasificación ≠ permiso; auditoría ≠ tasa de error; no afirmar pérdida de ventas. |
| Modelos baratos | Decisión contraintuitiva y resultados concretos. | El lector necesita saber qué significa «clasificador»: ayuda a interpretar consultas y elegir rutas de atención. Mostrar qué decisión estaba en juego antes de JSON, modelos y métricas. | Ocho casos, sin tráfico real; sin ahorro neto demostrado; sin causalidad ni benchmark poblacional. |
| Endpoint de 29 segundos | Es la mejor base narrativa: espera normalizada, investigación y hallazgo inesperado. | Titular desde la acción del usuario; separar relato de la autopsia técnica. Traducir `fan-out`, mailables y reconciliación antes de profundizar. | Registro interno, no benchmark general; trabajo desplazado, no desaparecido; riesgo de segundo clic, no incidente demostrado. |

## Tres aperturas propuestas — no aplicadas

Son **muestras de apertura**, no artículos recortados ni sustitutos de los cuerpos completos. X conservaría la investigación y los detalles después de esta entrada. LinkedIn tendría una adaptación propia en inglés, no una traducción mecánica.

### A. Una consulta de limpieza recibió «no hay vacantes»

**Antes, X:** «Un agente de IA puede entender que alguien quiere cancelar una reserva. Eso no le da permiso para cancelarla.»

**Propuesta, X ES:**

> Una empresa de limpieza recibió una consulta de un administrador de propiedades: buscaba limpieza recurrente para sus apartamentos.
>
> El bot respondió: «No hay vacantes».
>
> Al revisar el caso encontré algo más extraño: la explicación del modelo reconocía que buscaba un servicio, pero una etiqueta de empleo activó el rechazo automático.
>
> Una interpretación equivocada había terminado decidiendo qué respuesta recibía un posible cliente. Esa diferencia —entender una solicitud frente a tener permiso para actuar— cambió cómo planteé los límites del sistema.

**Propuesta de entrada, LinkedIn EN:**

> A property manager contacted a cleaning company about recurring service for their apartments. The bot replied: “No vacancies.”
>
> When I reviewed the case, the model's explanation recognized a service enquiry. An employment label still triggered the rejection. This was not just a classification problem: it was a decision about whether someone received help.

**Continuación:** mostrar la revisión y los cuatro límites; no fingir que se midió una venta perdida.

### B. El ahorro no había ganado el derecho a decidir la atención

**Antes, LinkedIn:** «We tested cheaper models and decided not to migrate.»

**Propuesta, X ES:**

> Cambiar a modelos más baratos parecía una buena decisión: menos proveedores y un costo estimado menor por llamada.
>
> Pero en MaltaClean no estábamos evaluando texto para una demo. El sistema ayuda a interpretar las consultas de una empresa de limpieza: qué necesita respuesta, qué requiere más información y qué debe revisar una persona.
>
> Probamos ocho casos. El mejor candidato acertó formato, decisión y categoría juntos en cuatro. En un caso que debía llegar a un operador, tres de cuatro candidatos eligieron responder automáticamente.
>
> Ningún cliente recibió esas respuestas. Precisamente por eso hicimos la prueba antes de migrar.

**Propuesta de entrada, LinkedIn EN:**

> Cheaper AI calls looked attractive. But these calls help route enquiries for a cleaning business: which need a reply, more information or a person.
>
> Before changing providers, we tested eight cases. In one that required an operator, three of four candidates chose an automatic reply. No customer received it. That test changed the decision.

**Continuación:** explicar por qué JSON válido no basta, los límites de ocho casos y qué haría falta para volver a evaluar. No extrapolar ROI.

### C. El botón de completar hacía esperar medio minuto

**Antes, LinkedIn:** «A Mantto endpoint took about 29 seconds to respond.»

**Propuesta, X ES:**

> Un administrador terminaba un mantenimiento y pulsaba «completar». El sistema tardaba unos 29 segundos en confirmar.
>
> Nadie se había quejado. «Está generando el reporte» parecía una explicación razonable.
>
> En Mantto, mi plataforma de mantenimiento inmobiliario, esa espera se había normalizado. Pero esperar medio minuto puede llevar a pulsar otra vez y preguntarse si el trabajo quedó registrado.
>
> La petición no solo guardaba el estado: también generaba el reporte, el PDF y los correos. Y esos correos descargaban las fotos del trabajo una por una antes de dejar responder al sistema.

**Propuesta de entrada, LinkedIn EN:**

> A property administrator finished a maintenance job, clicked “complete” and waited about 29 seconds for confirmation.
>
> Nobody had complained. “It's generating the report” sounded reasonable. I measured it anyway. The button was doing far more than confirming that the job was finished.

**Continuación:** revelar la investigación, la separación de responsabilidades y 29 s → <500 ms, identificándolo como registro interno; después incluir código y trampas de Laravel.

## Auditoría de skills y propuesta mínima

### Qué hay hoy

- `copywriting` está orientada a anuncios, CTAs y copy comercial corto. Sus marcos pueden ayudar, pero no resuelven por sí solos un artículo técnico con evidencia.
- Remite a `article-content`, que no aparece entre las skills instaladas consultadas ni en `.atl/skill-registry.md`.
- `docs/social-publishing.md` regula formatos, idiomas, imágenes y seguridad. Es operación, no un criterio editorial suficiente.
- X deriva directamente todo el Markdown del blog con `scripts/render-x-article.mjs`. Eso preserva hechos, pero también hereda una apertura y estructura que quizá no sean apropiadas para el lector social.

### Qué mejoraría

**Seguimiento opcional, pendiente de aprobación: una skill local de proceso, `social-storytelling`, no una “skill para ser viral”.** No es un requisito para aceptar el análisis. No modificaría la skill global `copywriting` ni la infraestructura de publicación durante esta fase. Su combinación de entrada accesible y profundidad es una hipótesis editorial adaptada a la audiencia que Mauricio eligió, no una preferencia del público demostrada por estas métricas.

| Parte del contrato propuesto | Requisito |
| --- | --- |
| Activación | Redactar o revisar historias de ingeniería para X / LinkedIn; corregir piezas que «suenan demasiado técnicas» o «carecen de contexto». |
| Entradas | Fuente completa, audiencia, formato, hechos y límites comprobados, voz del autor, estado conocido de difusión previa. |
| Brief antes del texto | Quién usa el producto; qué intentaba hacer; qué falló o se esperaba; consecuencia real o riesgo etiquetado; decisión; prueba; aprendizaje útil. Si falta un hecho, preguntar u omitir, no rellenarlo. |
| Escritura | Entrada accesible → tensión concreta → investigación / decisión → evidencia → aprendizaje. Elegir entre escena, contraste o promesa práctica; no imponer una misma plantilla. |
| Profundidad | X ES: artículo nativo completo con entrada accesible y secciones técnicas posteriores. LinkedIn EN: una tesis y una historia autosuficiente, con enlace para profundizar. |
| Revisión | Comprobar comprensión por un lector no técnico, utilidad para ingeniería y trazabilidad factual antes de revisar longitud o preparar payloads. |
| Salidas | Brief; borradores separados ES/EN; propuesta de imagen pertinente; tabla corta de afirmaciones y fuentes; dudas y cambios respecto al original. |
| No incluye | Credenciales, APIs, métricas privadas, publicar, programar, repetir historias ya difundidas, prometer viralidad o instalar globalmente. |

El cuerpo de la skill sería breve; ejemplos y este análisis irían en referencias. Las métricas de referentes son evidencia fechada, no reglas permanentes dentro del `SKILL.md`.

### Criterios observables de revisión

- [ ] Sin consultar otra página, el lector identifica para quién sirve el sistema y qué estaba intentando hacer esa persona o equipo.
- [ ] La apertura da una razón concreta para seguir: pregunta, riesgo, sorpresa o utilidad; no una lista de componentes.
- [ ] La consecuencia se distingue de un riesgo posible. No se inventan pérdida de clientes, ventas, horas, emociones, diálogos ni resultados.
- [ ] Cada término técnico indispensable se explica al aparecer; el detalle técnico se conserva donde ayuda a entender la decisión.
- [ ] Hay una decisión con motivo, no solo una lista de funciones o herramientas.
- [ ] Cada cifra y afirmación material tiene fuente y límites. Una muestra de ocho casos no se convierte en una tasa de producción.
- [ ] El texto tiene utilidad propia; no depende de pulsar el enlace para entender de qué trata.
- [ ] Imagen, título y cuerpo cuentan la misma historia; no añadir una foto genérica para “humanizar”.
- [ ] El lector técnico encuentra la evidencia y los detalles relevantes, no solo una moraleja.
- [ ] Se revisaron anonimización, idioma, formato y posible repetición. Editar una pieza programada sigue necesitando aprobación.

### Cómo probar la mejora sin inventar un score de viralidad

1. Aplicar el brief y la revisión a estas tres historias; comparar con sus versiones anteriores.
2. Pedir a Mauricio que resuma: «para quién era el problema, qué cambió y por qué me importa». Si el texto exige conocer el stack para responder, revisar.
3. Pruebas negativas: rechazar aperturas puramente arquitectónicas, escenas inventadas, ROI no demostrado, una muestra presentada como estadística poblacional y un artículo X convertido en hilo.
4. Mantener las métricas de red como validación posterior, no como certificación del texto. Registrar formato y antigüedad; comparar medianas de piezas propias del mismo formato tras varias publicaciones.
5. Si están disponibles por vías autorizadas, observar a 24 h y 7 días: alcance, lecturas/clics, guardados y conversaciones pertinentes. No habilitar APIs pagadas ni cambiar analítica automáticamente. Si falta una métrica, dejarla desconocida.

## Siguiente paso recomendado

Aprobar **una pieza piloto** y la disciplina editorial local. Preparar la reescritura completa ES/EN, revisar los cambios y solo entonces decidir si sustituye una publicación programada. El análisis no autoriza modificar posts, instalar skills globales, hacer commit/push ni desplegar.

### Referencias de lectura complementaria — sin métrica de alcance verificada

- [Texto del hilo inicial de Boris](https://threadreaderapp.com/thread/2007179832300581177.html): pasos con ejemplos, utilidad concreta y límites de su propia configuración.
- [Goncy: notas para no olvidar lo aprendido](https://es.linkedin.com/posts/gonzalopozzo_decid%C3%AD-crear-un-repo-por-ahora-privado-activity-7382400117686833152-tLX2): enlaza un repositorio técnico con una necesidad cotidiana y admite que es un experimento.
- [Peter Steinberger: Shipping at Inference-Speed](https://steipete.me/posts/2025/shipping-at-inference-speed): referencia de formato largo; alterna cambio personal, casos y profundidad técnica. No se clasificó como pieza de alto tráfico ni se adoptan sus prácticas operativas.
