# CASA GUARDIAN — Puesta en producción segura

Esta versión separa la interfaz pública de los secretos y de la autenticación. Las claves ya no viven en `js/*.js` ni en `sessionStorage`; Vercel emite una cookie `HttpOnly`, `SameSite=Strict` y firmada con HMAC.

## 1. Rotar credenciales anteriores

La versión histórica del proyecto contenía credenciales dentro del frontend y copias de respaldo. Considere esas credenciales comprometidas y **no las reutilice**. Cree una contraseña administrativa y un PIN de operador completamente nuevos.

## 2. Configurar Google Apps Script

1. Cree o abra el proyecto de Apps Script que usará Casa Guardian.
2. Reemplace su código por `GOOGLE_APPS_SCRIPT_BACKEND.gs`.
3. En **Configuración del proyecto → Propiedades del script**, cree:
   - `BACKEND_SHARED_SECRET`: secreto aleatorio de al menos 32 caracteres.
   - `ADMIN_NOTIFICATION_EMAIL`: correo que recibirá avisos de altas (opcional).
4. Despliegue como **Aplicación web** con permisos para ejecutar como propietario del script.
5. Copie la URL `/exec` del despliegue.

El script creará automáticamente una hoja privada `CASA_GUARDIAN_USUARIOS_SEGUROS` y guardará en Drive el estado administrativo y los archivos documentales cargados.

## 3. Configurar variables privadas en Vercel

Copie las claves descritas en `.env.example` a **Vercel → Project → Settings → Environment Variables**:

- `SESSION_SECRET`: secreto aleatorio de 32+ caracteres.
- `ADMIN_EMAIL`: correo de acceso al Centro de Mando.
- `ADMIN_PASSWORD`: contraseña administrativa nueva y única.
- `OPERATOR_PIN`: PIN/clave del operador nueva y no predecible.
- `GOOGLE_APPS_SCRIPT_URL`: URL `/exec` de Apps Script.
- `BACKEND_SHARED_SECRET`: exactamente el mismo secreto configurado en Apps Script.

Para generar secretos localmente:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

No suba archivos `.env` al repositorio.

## 4. Qué cambió

- Autenticación de administrador, propietario y operador pasó al servidor.
- Eliminadas credenciales y PIN incrustados en JavaScript/HTML.
- Cookies de sesión `HttpOnly` firmadas; ya no se confía en banderas de `sessionStorage`.
- Contraseñas de propietarios derivadas con PBKDF2-SHA256 y sal aleatoria; no se guardan en texto plano.
- Propietarios almacenados en una hoja privada accesible solo por Apps Script.
- Agenda y bóveda administrativa migradas de `localStorage` a estado privado en Drive.
- Archivos documentales reales pueden subirse a Drive; SHA-256 se calcula sobre los bytes del archivo.
- Límite inicial de carga documental: 2,5 MB por archivo.
- Recuperación de contraseña simulada deshabilitada hasta conectar un proveedor transaccional real.
- Se retiraron afirmaciones que equiparaban un hash SHA-256 con firma digital/notarial automática.
- Dominio estructurado unificado a `https://casaguardian.co/`.
- Eliminado `aggregateRating` de demostración del JSON-LD.
- Videos de fondo optimizados para web sin cambiar el diseño.
- Encabezados de seguridad adicionales en `vercel.json`.

## 5. Validaciones realizadas

- Sintaxis de todos los JavaScript del frontend y funciones API: OK.
- Prueba local de login administrativo, sesión firmada, rechazo de clave incorrecta, login de operador y bloqueo por contraseña débil: OK.
- Verificación de IDs HTML duplicados: ninguno.
- Verificación de recursos locales referenciados por `index.html`: sin faltantes.
- JSON-LD: válido.
- Escaneo del código de producción: no contiene las credenciales antiguas ni PIN hardcodeados.

## 6. Pendientes antes de manejar información sensible en escala

- Revisar los documentos de la carpeta legal original con abogado colombiano antes de publicarlos como instrumentos contractuales definitivos.
- Conectar un flujo real de recuperación de contraseña (correo/WhatsApp con token de un solo uso y expiración).
- Configurar protección de abuso/rate limiting administrado en Vercel o un WAF; el limitador incluido en las funciones es una defensa básica por instancia.
- Definir políticas de retención, eliminación y acceso a evidencias según Ley 1581 de 2012 y la operación real del negocio.
- Sustituir datos de demostración del dashboard por registros operativos reales antes de mostrar el portal a clientes.

