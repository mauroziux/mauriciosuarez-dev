---
title: "El botón de completar que hacía esperar medio minuto"
lang: es
format: x-article
status: review-only
draft: true
publish: false
source: src/content/articles/endpoint-29-seconds-es.md
cover: docs/social/pilots/endpoint-29-seconds/cover-es.png
coverAlt: "De una respuesta de unos 29 segundos a menos de 500 ms: guardar el estado por separado de reportes y notificaciones."
---

Un administrador termina un mantenimiento, pulsa «completar» y espera que el sistema confirme que el trabajo quedó registrado.

En [Mantto](/es/proyectos/mantto/), mi plataforma de mantenimiento e inspecciones inmobiliarias, registré **unos 29 segundos antes de que el servidor empezara a responder**. Medio minuto con el indicador de carga girando para cerrar un trabajo.

La revisión no empezó por un ticket de soporte. Generar el reporte parecía explicar la espera. Lo detecté en una medición interna.

La pregunta que me llevó a revisar el código fue sencilla: ¿por qué confirmar que un mantenimiento terminó obliga a esperar también por el reporte, las fotos y los correos?

## Cuando la espera se vuelve parte del proceso

El botón marca un mantenimiento como completado. Para el administrador, esa confirmación permite saber que el sistema registró el cierre del trabajo.

Pero el indicador de carga seguía girando. Esperar medio minuto puede llevar a pulsar otra vez y preguntarse si el primer intento se guardó. Es un riesgo de duplicación y desconfianza, no un incidente de duplicados que haya medido en este caso.

La petición era `POST /api/v1/maintenance-requests/{id}/complete`. En el registro interno de producción tardaba **~29 segundos de TTFB**: el tiempo hasta que empezaba a llegar la respuesta del servidor.

No hubo una queja que disparara la revisión. Había una espera normalizada y una medición que hacía difícil justificarla: cambiar un estado no debería exigir medio minuto de trabajo dentro de la misma petición.

## Todo lo que ocurría detrás de un clic

Al abrir `completeExecution()` encontré que guardar el estado era solo el principio. Antes de responder al usuario, la petición también generaba un reporte ejecutivo con IA, preparaba un PDF y enviaba notificaciones y una encuesta.

Los trabajos eran necesarios. El problema era que se ejecutaban de forma síncrona: uno después de otro, sin dejar que la petición HTTP terminara.

| # | Trabajo | Costo | Detalle |
| --- | --- | --- | --- |
| 1 | Reporte ejecutivo con IA | ~5–15 s | Llamada a OpenAI/Gemini mediante el gateway de IA de la app. |
| 2 | Render PDF + subida a R2 | ~1–3 s | DomPDF genera el documento y lo sube a Cloudflare R2. |
| 3 | Dos emails de confirmación | ~5–15 s | Preparación de adjuntos y envío: el trabajo menos evidente. |
| 4 | Encuesta de satisfacción | segundos | Otro email síncrono. La notificación por WhatsApp ya era asíncrona. |

*Rangos aproximados descritos en el registro interno, no mediciones independientes que permitan sumar percentiles o construir un benchmark. La espera de respuesta observada era de unos 29 segundos.*

Yo veía un botón para confirmar un trabajo. El servidor veía una lista de consecuencias que tenía que completar antes de contestar.

## El trabajo escondido dentro de los correos

El reporte con IA y el PDF eran los sospechosos visibles. La sorpresa estaba en los emails de confirmación.

Cada correo adjuntaba fotos de antes y después del mantenimiento. Para preparar esos archivos, el método `build()` del mailable —la clase de Laravel que construye el email— descargaba cada foto desde R2, el almacenamiento de archivos.

La cuenta era **~10 imágenes × 2 destinatarios = ~20 descargas secuenciales**. Es un cálculo aproximado con esas cantidades, no un contador exacto de telemetría. A ese trabajo se añadía el envío síncrono mediante Resend.

Todo ocurría dentro de la petición original. El mailable no implementaba `ShouldQueue`, la interfaz que permite enviar ese trabajo a la cola.

![Dos correos preparan adjuntos a partir de unas diez fotos cada uno; las descargas secuenciales desde R2 y el envío bloquean la respuesta HTTP](/articles/endpoint-29-seconds/criminal-email.svg)

*Con unas diez fotos para cada uno de dos destinatarios, preparar los adjuntos suponía unas veinte descargas. Este diagrama explica el cálculo; no reproduce archivos ni datos privados de un cliente.*

WhatsApp ya funcionaba de forma asíncrona. No había que convertir todas las notificaciones ni reemplazar el sistema de reportes: había que dejar de hacer esperar al usuario por tareas que podían continuar después.

## Confirmar primero, hacer las consecuencias después

La solución fue separar dos responsabilidades: guardar el cierre del mantenimiento y producir lo que ese cierre dispara.

**Dentro de la petición quedó la transición de estado protegida.** El reporte y las notificaciones pasaron a trabajos en la cola de Redis, que un worker ejecuta fuera de la petición del usuario.

![Antes, el estado, la IA, el PDF, los correos y la encuesta bloqueaban la respuesta; después, guardar el estado responde primero y dos trabajos independientes continúan en la cola](/articles/endpoint-29-seconds/autopsia-endpoint.svg)

*El registro interno describe una respuesta de ~29 s antes y <500 ms después. El diagrama cambia el lugar donde se hace el trabajo; no afirma que el reporte y los correos terminen en menos de 500 ms.*

El patrón no era nuevo. Los detalles de seguridad y de fallos eran los que importaban.

### 1. Guardar el estado con sus protecciones

La transición conservó la transacción y `lockForUpdate`, el bloqueo que protege el registro durante el cambio, además del trabajo rápido de base de datos que ya estaba custodiado.

Sacar tareas de la petición no era una razón para retirar controles de concurrencia o dar por completado algo que todavía no se había guardado.

### 2. Encolar los correos, incluidos sus adjuntos

Los mailables pasaron a implementar `ShouldQueue`. Con esa interfaz, `Mail::to()->send()` los encola automáticamente.

Las descargas desde R2 y el envío seguían siendo necesarios, pero ahora los hacía el worker. No bloqueaban la confirmación del botón.

### 3. No hacer depender el correo esencial del PDF opcional

Consideré `Bus::chain([reportJob, notifyJob])`: encadenar el reporte y las notificaciones.

Lo rechacé porque, si el trabajo del reporte lanza una excepción y reintenta, la cadena no continúa con las notificaciones mientras el reporte no tenga éxito. Si finalmente falla, el correo esencial puede quedarse sin enviar por culpa de un PDF opcional.

Ese comportamiento requiere que Laravel observe el fallo. Si un job captura la excepción sin marcarse como fallido, el framework puede considerarlo terminado y continuar la cadena.

Por eso usé **dos jobs independientes**. El reporte reintenta por su cuenta (`tries=3`) y es idempotente: si ya existe, no vuelve a generarlo. Las notificaciones pueden enviarse aunque el PDF aún no esté listo, omitiéndolo de forma controlada.

### 4. Proteger lo que ya se guardó si la cola falla

Quedaba un borde importante: el estado ya estaba comprometido cuando se intentaba despachar los jobs. Redis podía estar caído en ese momento.

Devolver un error 500 después de guardar el cierre habría hecho creer al usuario que el mantenimiento seguía pendiente. Ese fallo necesitaba reconciliación operativa, no ocultar un cambio que sí ocurrió.

El fragmento que documenté fue este:

```php
try {
    GenerateMaintenanceExecutiveReportJob::dispatch($mr->id, $user->id);
    SendMaintenanceCompletionNotificationsJob::dispatch($mr->id, $user->id);
} catch (\Throwable $e) {
    report($e); // para reconciliación de ops; el backstop manual es
                // el endpoint admin de "regenerar reporte"
}
return $maintenanceRequest->refresh();
```

Registrar el fallo no equivale a garantizar la entrega. El caso necesita seguimiento operativo; el respaldo manual documentado era el endpoint administrativo para regenerar el reporte.

## Qué cambió y qué no

En el registro interno, **la petición pasó de responder en unos 29 segundos a hacerlo en menos de 500 ms**.

La cifra inicial se documentó como TTFB y la posterior como tiempo de respuesta HTTP. Es un registro interno, **no un benchmark reproducible**: no se publicó un protocolo de comparación con instrumentación y condiciones repetibles. Había un solo operador y poco volumen en ese momento; no son percentiles ni una garantía para cualquier instalación.

Lo que sí describe el cambio es qué estaba esperando el usuario. El trabajo del reporte, el PDF y las notificaciones no desapareció ni tenía que terminar en menos de 500 ms. Continuaba en la cola, separado de la confirmación de que el estado se había guardado.

## Las tres trampas de Laravel que aparecieron después

Mover el trabajo a la cola también cambió cómo había que probarlo y desplegarlo.

- **Las pruebas de correo:** al implementar `ShouldQueue`, `Mail::fake()` registra el mailable como encolado. `Mail::assertSent` deja de ser la comprobación adecuada; corresponde usar `Mail::assertQueued(...)`.
- **La cola real dentro de los tests:** en este entorno, `phpunit.xml` fijaba `QUEUE_CONNECTION=sync` mediante `<env>`, pero eso no poblaba `$_SERVER`. Terminaba ganando el `redis` del contenedor. Los fakes no se aplicaban dentro de `handle()` y un test subió archivos a R2 real, tardando unos 22 segundos. El patrón robusto era `Queue::fake()` con `assertPushed()` sin ejecutar el job, o instanciarlo y llamar `handle()` directamente en una prueba controlada.
- **Los procesos persistentes de Octane y los workers:** el despliegue documentado requería `docker compose restart api worker` y `php artisan queue:restart` para que los procesos recogieran el código y la configuración. Sin ello se podían despachar jobs que ningún worker conocía todavía. Son notas del caso, no comandos ejecutados para preparar este artículo.

## La lección que me llevé

La mejora empezó por medir una espera que nadie había reclamado. Que el usuario siga esperando no demuestra que esa espera sea necesaria.

De este caso me quedo con cinco decisiones transferibles:

1. **Medir también lo normalizado.** «Siempre tardó así» explica por qué nadie abre un ticket; no explica por qué el proceso debe ser lento.
2. **Separar el cambio de estado de sus consecuencias.** El usuario pide confirmar un trabajo; reportes, documentos y comunicaciones pueden continuar después, si sus dependencias lo permiten.
3. **Encadenar solo lo que realmente depende de lo anterior.** Una tarea opcional no debería impedir una notificación esencial.
4. **Revisar el código de los correos como cualquier otro código.** Preparar un adjunto puede implicar una descarga de red; no es gratis por ocurrir dentro de un email.
5. **Proteger lo comprometido y hacerse cargo de los fallos posteriores.** Si se guardó el estado, un fallo al despachar las consecuencias requiere reconciliación, no fingir que todo falló ni prometer que todo se entregará.

No hubo un framework nuevo ni una reescritura del producto. Hubo una separación que Laravel ya permitía y disciplina en los bordes.

La pregunta que ahora me sirve al revisar un botón lento es esta: **¿qué necesita saber el usuario para seguir, y qué trabajo lo estamos obligando a esperar sin necesidad?**

---

Semanas después, otro llamado a IA —este sí con timeout— mostró un límite distinto: hay errores que ningún `try/catch` alcanza a capturar porque el proceso ya está muerto. Lo conté en [la siguiente entrada de esta serie](/es/articulos/barrera-de-los-30-segundos/).

Publicado originalmente en [mauriciosuarez.dev](https://mauriciosuarez.dev/es/articulos/endpoint-29-segundos/).
