# Programación de posts promocionales X — 19-oct-2026

Los tres posts promocionales independientes de sus artículos nativos quedaron en **QUEUE** para los primeros días sin publicaciones personales programadas. Hora: **09:00 Europe/Madrid** (07:00 UTC). No se publicaron inmediatamente.

| Tema | Estado | Fecha Madrid (UTC) | Postiz | Copy SHA-256 | Texto piloto |
|---|---|---|---|---|---|
| Gusanos de IA | QUEUE, sin release | 20-oct, 09:00 (07:00) | [`cmvfotzvz0000mf7a1yl8j2gj`](https://postiz.mauriciosuarez.dev/p/cmvfotzvz0000mf7a1yl8j2gj?share=true) | `1d070b6f823631073c3c93b9d630004bbbbf95c55b516012e050442d9ddde7ef` | [Piloto X](pilots/2026-10-14-ai-worms/x-share-post-es.md) |
| MCP para operaciones | QUEUE, sin release | 21-oct, 09:00 (07:00) | [`cmvfou0b90001mf7ajgz2ean5`](https://postiz.mauriciosuarez.dev/p/cmvfou0b90001mf7ajgz2ean5?share=true) | `b15df61af2fbb03e72ceb17a4b41018acc5e9a9821ee0c402d1222cdc303c27d` | [Piloto X](pilots/mcp-operadores-admin/x-share-post-es.md) |
| Jev en producción, parte 2 | QUEUE, sin release | 22-oct, 09:00 (07:00) | [`cmvfou0ex0002mf7a22tnw375`](https://postiz.mauriciosuarez.dev/p/cmvfou0ex0002mf7a22tnw375?share=true) | `2daa8a6ec354c689447d013cf414cd956c5cc7d73ab9275870c228fe199764f5` | [Piloto X](pilots/typesafe-jev-part-2/x-share-post-es.md) |

Antes de programar, el calendario leído el 19-oct-2026 20:18:40 UTC tenía cero publicaciones personales X/LinkedIn en QUEUE. La API reutilizó cada ID: `POST /posts` actualizó primero la fecha manteniéndola como DRAFT; `PUT /posts/:id/status` con `{"status":"schedule"}` la puso en cola. Se preservaron cuerpo, settings y medios de cada objetivo; los otros 24 registros no cambiaron. Postiz confirmó tres workflows `RUNNING`, con timers a menos de 0,2 s de la hora prevista; `releaseId` y `releaseURL` seguían vacíos.

Recibo privado de solo lectura/verificación y snapshot anterior: `~/.local/state/mauriciosuarez-dev/postiz-x-share-schedule-2026-10-20-22/` (`before.json`, `journal.json`). No se programó nada en LinkedIn ni se modificó el artículo nativo ya publicado.
