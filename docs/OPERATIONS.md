# Comandos operativos

| Acción | Comando |
|---|---|
| Validar entorno | `npm run env:check` |
| Validar archivo para producción | `npm run env:check -- --env-file=.env --mode=production` |
| Compilar / probar | `npm run build` / `npm run test:unit` |
| Comprobar tipos | `npm run typecheck` |
| Preparar desarrollo | `bash ops dev setup` |
| Iniciar desarrollo | `bash ops dev up` |
| Verificar desarrollo | `bash ops dev check` |
| Preflight del VPS, sin desplegar | `bash ops prod check` |
| Primer despliegue / actualización en el VPS | `bash ops prod first` / `bash ops prod update` |
| Estado / logs en el VPS | `bash ops prod status` / `bash ops prod logs` |

Para despliegue, health, TLS y reversión, seguir [DEPLOY.md](DEPLOY.md). Revisar los logs antes de compartirlos; pueden contener datos operativos.
