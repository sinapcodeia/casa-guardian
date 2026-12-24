# Casa Guardian

Plataforma web de custodia técnica, inspección preventiva y supervisión inmobiliaria para propietarios ausentes en Pasto y Nariño, Colombia.

- **Versión actual:** `1.2.0` (`v1.2.0-golden`)
- **Repositorio:** `https://github.com/sinapcodeia/casa-guardian`
- **Despliegue:** Vercel (automático al hacer `git push` a `main`)

## Estructura del proyecto

```text
├── index.html                  # Landing pública, Portal Cliente, Terminal Operador y Centro Admin
├── css/styles.css              # Sistema visual Liquid Glass, responsive y accesibilidad
├── js/
│   ├── app.js                  # Controlador principal, calculadora, estacionalidad y scroll
│   ├── admin.js                # Centro de mando, calendario mensual y PDF oficial con QR
│   ├── dashboard.js            # Portal privado del propietario y órdenes de trabajo
│   ├── operator.js             # Terminal de inspección en campo y reagendamiento
│   ├── document-manager.js     # Bóveda documental y trazabilidad SHA-256
│   ├── cloud-sync.js           # Sincronización en segundo plano
│   └── data.js                 # Catálogo base y preguntas frecuentes
├── api/                        # Funciones serverless para autenticación y estado en Vercel
├── img/                        # Imágenes optimizadas (WebP + respaldo JPG)
├── media/                      # Videos de fondo optimizados (2.32 MB total)
├── documentacion-legal/        # Dossier legal completo (9 documentos Markdown)
├── scripts/backup.ps1          # Script de respaldo sellado .zip + manifiesto SHA-256
├── AGENTS.md                   # Reglas de desarrollo para agentes
├── SECURITY_DEPLOYMENT.md      # Guía de variables privadas y despliegue seguro en Vercel
└── CHANGELOG.md                # Historial de versiones
```

## Verificación rápida

```powershell
node -c js/app.js
node -c js/admin.js
node -c js/dashboard.js
```

## Respaldo y despliegue

1. Generar respaldo empresarial con hash SHA-256:
   ```powershell
   powershell -ExecutionPolicy Bypass -File scripts\backup.ps1 -Note "descripcion-corta"
   ```
2. Publicar cambios y etiqueta de versión:
   ```powershell
   git push origin main
   git push origin --tags
   ```

Para la configuración de secretos y variables de entorno en producción, consulta [SECURITY_DEPLOYMENT.md](SECURITY_DEPLOYMENT.md).
