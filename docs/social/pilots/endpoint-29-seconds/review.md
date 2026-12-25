# Piloto: el botón que hacía esperar medio minuto

**Estado: borradores para revisión.** Preparados tras la aprobación de Mauricio al piloto editorial. No sustituyen el artículo del sitio ni las publicaciones del 10 de octubre; no se subieron ni programaron. X es un artículo nativo completo ES; LinkedIn es un post EN.

## Revisar primero

- [Artículo completo para X, español](x-article-es.md).
- [Post para LinkedIn, inglés](linkedin-post-en.md).
- [Portada ES](cover-es.png) / [portada EN](cover-en.png).
- [Skill editorial local](../../../../.agents/skills/social-storytelling/SKILL.md).

## Brief aplicado

| Pregunta | Respuesta |
| --- | --- |
| ¿Quién usa el producto? | Un administrador que registra el cierre de un mantenimiento inmobiliario en Mantto. |
| ¿Qué necesita? | Confirmación de que el estado del trabajo quedó guardado. |
| ¿Qué ocurría? | La petición también hacía reportes, documentos y comunicaciones antes de responder. |
| ¿Qué está en juego? | Una espera puede provocar un segundo clic o dudas sobre el registro. Es riesgo documentado, no pérdida de clientes ni duplicado observado. |
| ¿Qué investigó el autor? | Midió una espera no reportada y revisó el código; encontró descargas de adjuntos dentro de los correos. |
| ¿Qué decidió? | Mantener protegida la transición de estado y separar reporte/notificaciones en trabajos independientes. |
| ¿Qué evidencia tiene? | Cifras internas del artículo, cálculo aproximado de descargas y fragmento de código; no nueva prueba de producción. |
| ¿Qué aprende el lector? | Distinguir lo que el usuario necesita confirmado de las consecuencias que pueden continuar después. |

## Cambios respecto al original

- La entrada presenta persona, acción y producto antes del endpoint. No agrega una escena específica ni una emoción inventada.
- La profundidad aparece después del problema: se conservan tabla, dos diagramas, código, cuatro decisiones, tres trampas de Laravel, cinco lecciones y epílogo.
- Se explica TTFB, mailable, almacenamiento, cola y bloqueo al introducirlos.
- Las cifras se presentan como registros internos o cálculos, no benchmarks ni incidentes medidos.
- Se matiza la cadena de jobs: espera al éxito del trabajo anterior; un fallo definitivo observado por Laravel impide continuar. No se afirma que cualquier reintento cancele definitivamente la cadena ni que capturar y registrar una excepción la marque como fallida.
- Se explicita que registrar un fallo de dispatch no garantiza entrega: necesita reconciliación.
- LinkedIn cuenta una historia autosuficiente; no necesita que el lector abra el enlace para entender el caso.

## Mapa de afirmaciones y límites

Fuentes primarias de esta adaptación: [artículo ES](../../../../src/content/articles/endpoint-29-seconds-es.md) y [artículo EN](../../../../src/content/articles/endpoint-29-seconds-en.md), ambos del autor. Se contrastó la reescritura con sus textos; no se accedió a Mantto ni se reprodujo su incidente.

| Afirmación | Fuente / sección original | Tratamiento |
| --- | --- | --- |
| Mantto registra mantenimientos e inspecciones; el botón completa un trabajo | Introducción ES/EN | Contexto funcional, no anécdota nueva. |
| Nadie había presentado una queja; el autor lo midió | Introducción y síntoma | Sin inventar ticket, diálogo ni instrumento de medición. |
| ~29 s de TTFB | Síntoma | Tiempo hasta la respuesta; aproximación de registro interno. |
| Respuesta posterior <500 ms | Fix y cierre | Respuesta HTTP reportada, no finalización de todos los jobs; sin afirmar instrumentación comparable publicada. |
| ~5–15 s IA, ~1–3 s PDF, ~5–15 s correos | Tabla de autopsia | Rangos aproximados del relato; no percentiles ni suma experimental. |
| ~20 GETs a R2 | Criminal escondido | Cálculo ~10 fotos × 2 destinatarios, no telemetría exacta. |
| WhatsApp ya era asíncrono | Párrafo tras explicación de emails | No atribuirle el bloqueo de la petición. |
| Transacción y `lockForUpdate`; `ShouldQueue` y dos jobs | Cuatro puntos del fix | Contratos conservados; código PHP idéntico al original ES. |
| Reporte idempotente, `tries=3`, PDF omitido si no está listo | Tercer punto del fix | Sin prometer entrega infalible. |
| Fallo de dispatch tras guardar el estado | Cuarto punto y código | Reconciliación y respaldo manual, no recuperación automática. |
| `assertQueued`, `<env>` / `$_SERVER`, R2 real y ~22 s en un test | Gotchas | Experiencia de ese entorno, no ley universal de PHPUnit. |
| Reinicios de Octane / workers | Gotchas | Notas documentadas; no comandos ejecutados. |
| Un operador y bajo volumen | Cierre original | Sin generalización a tráfico alto, SLA, ahorro o ROI. |

Para el matiz de las cadenas se consultó [Job Chaining, documentación de Laravel 12.x](https://laravel.com/docs/12.x/queues#job-chaining) y [CallQueuedHandler de Laravel 12.x](https://raw.githubusercontent.com/laravel/framework/12.x/src/Illuminate/Queue/CallQueuedHandler.php). El handler avanza si el job no se marcó como fallido ni se liberó para reintento. Capturar una excepción sin comunicar el fallo puede permitir que continúe. Son referencias de comportamiento, no identificación de la versión desplegada en Mantto.

## Visuales del piloto

Las portadas derivan de los SVG propios ya aprobados, conservando diseño y dimensiones; **los archivos originales de `public/` no se modificaron**. Los nuevos SVG/PNG se quedan en esta carpeta, sin subirlos.

- El subtítulo presenta la acción humana: confirmar un mantenimiento.
- La fila síncrona dice «email de encuesta» / «survey email». Se retiró «encuesta + WhatsApp», que podía contradecir la explicación del artículo.
- El pie identifica respuesta HTTP y registro interno. No promete que todo el trabajo termine en <500 ms.
- PNG ES/EN de 2400 × 1260, revisados visualmente: texto completo, sin recortes y en el idioma correspondiente.
- Las dos ilustraciones técnicas del cuerpo se conservan como enlaces a los assets originales; el texto explica sus supuestos y no convierte la independencia de jobs en garantía de entrega.

## Revisión editorial realizada

| Criterio | Resultado |
| --- | --- |
| Comprensión sin stack | La entrada explica persona, cierre del trabajo, confirmación y espera. |
| Tensión real | Se contrasta una tarea sencilla con sus consecuencias; no se inventa una crisis. |
| Primera persona | Medición, revisión y decisión presentes en la fuente; sin atribuir acciones nuevas. |
| Conservación técnica | Código intacto y detalles de fallos/pruebas presentes; reordenados, no resumidos a un hilo. |
| Límites de evidencia | Medición interna, baja carga, cálculo de adjuntos y riesgo de segundo clic explícitos. |
| Adaptación EN | Historia equivalente y autosuficiente, con menos profundidad técnica que el artículo X. |
| Difusión previa | Preparado en catchup antiguo sin prueba exhaustiva de entrega; además existe una pieza programada para el 10. Este piloto es una revisión de esa historia, no una historia nueva confirmada. |
| Casos negativos | Se descartaron pérdidas de clientes, usuario furioso, telemetría exacta de 20 GETs y desaparición del trabajo al encolarlo; no se escribió una escena o cifra ficticia. |

Es revisión del agente ejecutor, no una prueba con lectores humanos ni una evaluación ciega con otro modelo. No hay evidencia nueva de tráfico o entrega.

## Comprobaciones reproducibles

Desde la raíz del repositorio:

```bash
node scripts/check-social-storytelling.mjs
node scripts/render-x-article.mjs --self-test
python3 scripts/postiz-drafts.py --self-test
```

- Checker local: frontmatter completo, metadatos review-only, fuentes/assets existentes, PHP idéntico, conservación de detalles técnicos, formato HTML reducido de X y longitud EN.
- Resultado final: X HTML **12.100 caracteres**, LinkedIn **1.606/3.000** sin frontmatter.
- El renderer ahora exporta su función para validación local; el CLI sigue aceptando solo fuentes ES publicadas. Los tres resultados anteriores se compararon byte a byte: idénticos. Rechaza rutas de pilotos y fuentes EN.
- Pi: loader nativo sin diagnósticos y PackageManager nuevo con configuración en memoria reconoce exactamente una skill local automática y habilitada. No se cambiaron preferencias globales ni decisiones de confianza. Tras `/reload` o en una nueva sesión confiable se descubre como `/skill:social-storytelling`; en esta sesión se leyó explícitamente antes de redactar.
- El cuerpo completo del piloto pasó el DTO y saneador instalados de Postiz y la conversión nativa con endpoints de X **simulados**. La prueba reutiliza una referencia de medio simulada para el transporte; no sube ni certifica la entrega real de las portadas nuevas.

- `npm run check`: 0 errores, 0 warnings, 42 hints. Comprobaciones de rutas y portfolio: PASS.
- Siete hashes SHA-256 capturados antes de editar en esta tarea siguen idénticos: fuentes ES/EN, manifiesto, guía operativa, uploader y PNG originales. La captura está en el historial de herramientas; no se presenta como prueba de entrega o auditoría de toda la rama.
- La rama ya tenía cambios de conversión a artículos y dos documentos de investigación sin commit al empezar. No se atribuyen a este piloto; las comprobaciones preservan ese trabajo previo.

Estas pruebas verifican estructura y conservación, no calidad narrativa, alcance ni publicación real.

## Pendiente de aprobación

Valorar el texto completo y ambas portadas. Solo después decidir si se reemplaza la pieza programada del 10, si se actualiza el artículo del sitio o si se usa este estilo en las otras historias. Nada de ello se ejecutó en este piloto; tampoco hubo commit, push ni despliegue.
