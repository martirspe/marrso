# Despliegue

El procedimiento vigente, incluidos `bash ops prod check`, `first`, `update`, nginx, TLS, verificación y reversión manual, está en [DEPLOY.md](DEPLOY.md). El adaptador conserva el flujo previo mediante `scripts/deploy.sh`.

El Compose actual fija `APP_ENV=production`, valida la configuración antes de escuchar y conserva el servicio `app` y `/healthz`. Aún se construye en el VPS; la promoción de imágenes por digest requiere definir registro, staging y aprobación antes de implementarse.
