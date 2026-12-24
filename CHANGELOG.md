# Changelog

Todos los cambios notables de **Casa Guardian** se documentan en este archivo siguiendo [Versionado Semántico](https://semver.org/lang/es/).

## [1.2.0] — 2026-12-23

### Añadido
- **Calendario mensual y reagendamiento automático** en `js/admin.js` (semanal +7, quincenal +14, mensual +30 días) y conexión con `js/operator.js`.
- **Generador unificado de PDF oficial con QR** (`buildOfficialPdfHtml()`) para expedientes periciales, actas de bodega, órdenes de trabajo y documentos legales.
- **Dossier legal completo** en `documentacion-legal/` (9 documentos Markdown con marco normativo colombiano: Ley 527/1999, Ley 1581/2012, Ley 820/2003, Decreto Ley 356/1994, Art. 34 CST y anexo de asistencia a mascotas).
- **Endpoints serverless en `api/`** y guía técnica en `SECURITY_DEPLOYMENT.md`.
- **Barra de progreso de lectura** (`#scroll-progress-bar`) y **temática estacional automática** (`initSeasonalTheme()`) para los 12 meses del año en `js/app.js`.
- **Accesibilidad:** soporte `@media (prefers-reduced-motion: reduce)` y `scroll-margin-top: 96px` en secciones con ancla.

### Corregido
- **Bug móvil crítico en `.bento-grid`:** la regla `grid-template-columns: repeat(12, 1fr)` en `css/styles.css` ahora está acotada a `@media (min-width: 768px)` para que en móvil se muestre en 1 columna completa.
- **Error de sintaxis en `js/dashboard.js`:** eliminado bloque `} else { ... };` duplicado al cierre de `downloadWorkOrderDoc`.
- **Conflicto de estilos en `.bento-card-light`:** eliminada la definición blanca duplicada que chocaba con el sistema oscuro Liquid Glass.
- **Espaciado vertical** entre la calculadora y el bloque *Cobertura en Pasto y Nariño* (`mt-14`).
- **Tipografía:** alineación real de fuentes (`Inter`, `Plus Jakarta Sans`, `Playfair Display`, `JetBrains Mono`) y `font-variant-numeric: tabular-nums` en precios.
- **Consistencia de idioma (100% español):** `PLAN ESSENTIAL` → `PLAN ESENCIAL`, `PLAN CARE` → `PLAN CUIDADO`, `PLAN PREMIUM` → `PLAN TOTAL`, y textos de la página principal en lenguaje cercano y humano.

### Optimizado y Limpiado
- **Videos de fondo (-15.86 MB):** `media/casa.mp4` reducido de 12.88 MB a 1.92 MB y `media/hero-architecture-loop.mp4` de 5.30 MB a 0.40 MB.
- **CSS depurado (-18.3%):** eliminados 61 selectores/bloques legacy sin uso.
- **Cabeceras de seguridad y caché Edge** actualizadas en `vercel.json` (HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cache-Control`).
- **Limpieza de consola:** retirados `console.log` que exponían payloads en `js/cloud-sync.js`.

## [1.1.0-golden]
- Línea base anterior en producción (`d8c5660`).
