# Entorno

Adopción local de las prácticas de MARRSO Engineering. Contrato ejecutable: `src/server-env.mts`. El repositorio central aún no tiene una versión publicada para registrar.

- `APP_ENV`: `development`, `test`, `staging` o `production`. En staging, `NODE_ENV=production`. El Compose actual fija ambos a `production`.
- Durante la transición, si falta `APP_ENV`, se infiere de `NODE_ENV`.
- Staging y producción requieren `AWS_REGION` o `SES_REGION`, `CONTACT_FROM_EMAIL` y `CONTACT_TO_EMAIL`. Si ambas regiones difieren, el arranque falla sin mostrar valores.
- `PORT` es interno (4000 por defecto); `WEB_PORT` publica el puerto loopback del VPS. `CERTBOT_EMAIL` pertenece al script de TLS.
- Las claves privadas AWS y `META_CAPI_ACCESS_TOKEN` son solo de servidor. Los identificadores GA4/Meta/TikTok son públicos; el servidor los valida antes de emitirlos.

`npm run env:check` valida el entorno actual. En Node 26, `npm run env:check -- --env-file=.env --mode=production` valida ese archivo para producción sin modificarlo ni imprimirlo. La ubicación local de `.env` no determina el entorno: Compose fija los modos productivos; desarrollo usa el modo por defecto o `.env.example`. Las plantillas son [`.env.example`](../.env.example) (local) y [`.env.production.example`](../.env.production.example) (VPS). Ningún archivo `.env` real se versiona.
