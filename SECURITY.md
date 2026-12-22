# Seguridad

## Modelo

Es un sitio 100 % estático: no hay backend, base de datos ni cuentas propias. Guarda el estado del gato en el `localStorage` del navegador de cada persona. El ingreso con Google es opcional y está desactivado mientras `GOOGLE_ID` esté vacío. Las noticias son un archivo estático (`news.json`) que un robot de GitHub Actions regenera cada mañana.

## Medidas aplicadas

| Riesgo | Medida |
|---|---|
| Inyección de scripts (XSS) | Content-Security-Policy estricta: solo scripts y estilos del propio sitio (y la biblioteca oficial de ingreso de Google), sin `unsafe-inline` ni `eval`. Todo texto variable (nombre, diario) se muestra con `textContent`, nunca como HTML. |
| Datos guardados alterados | `app.js` reconstruye el estado campo por campo: tipos, rangos, largo máximo y caracteres de control. Lo que no es válido se descarta. |
| Códigos de amigo o regalo maliciosos | Se tratan como datos no confiables: largo máximo, base64url estricto, JSON validado campo por campo (nombre, pelaje y ropa contra listas permitidas). Se muestran con `textContent`. |
| Regalos repetidos | Cada regalo tiene un id aleatorio, es válido solo para el destinatario y se registra al abrirlo, así no se puede usar dos veces. Un regalo solo da ánimo y amistad, nunca monedas. |
| Clickjacking | `frame-ancestors 'none'` y `X-Frame-Options: DENY` (en Netlify, vía `_headers`). |
| Fugas a terceros | Sin fuentes, CDN ni analítica. `connect-src` solo permite el propio sitio (sonidos), `https://jisbej28.github.io` (para leer `news.json` desde Netlify) y Google (`www.googleapis.com` y `accounts.google.com/gsi/`), que solo se usa si la persona entra con su cuenta. `Referrer-Policy: no-referrer`. |
| Imágenes de noticias | `img-src` solo permite los servidores de imágenes de los medios (El País, France 24, El Mundo, Xataka/Blogs.es, BBC). Se cargan con `referrerpolicy="no-referrer"` y, si fallan, se reemplazan por una portada dibujada. Una imagen no puede ejecutar código. |
| Contenido de noticias | `news.json` se trata como dato no confiable: largo máximo, texto sin caracteres de control y enlaces solo `https` de los dominios de cada medio. Se muestran con `textContent`. Los enlaces se abren con `rel="noopener noreferrer"`. |
| Robot de noticias (GitHub Actions) | Solo corre por horario o a mano (nunca por pull requests de terceros). Permisos mínimos (`contents` y `pages`). La acción `checkout` está fijada a un commit exacto. El script usa solo la biblioteca estándar de Python y lee una lista fija de feeds, con tiempo máximo, tamaño máximo (3 MB) y rechazo de XML con entidades. Si algo falla, conserva la edición anterior. |
| Copia de seguridad | El código `GATOSAVE1.` se valida igual que los datos guardados (`fixGame`) y pide confirmación antes de reemplazar la partida. |
| Permisos del navegador | `Permissions-Policy` bloquea cámara, micrófono, ubicación, pagos, etc. |
| Ingreso con Google (opcional) | La biblioteca oficial se carga solo al abrir Ajustes o la adopción, y solo si hay un ID de cliente. Pide un único permiso, `drive.appdata`: no da acceso al correo ni a otros archivos. El token vive en memoria, nunca se guarda, y se revoca al salir. La partida descargada se valida con `fixGame` y no se reemplaza ninguna partida sin preguntar. `Cross-Origin-Opener-Policy` es `same-origin-allow-popups` porque la ventana de Google lo necesita. |
| Cadena de suministro | Sin dependencias npm. La única librería externa es la de ingreso de Google. |
| Secretos en el repo | No hay ninguno; `.gitignore` excluye `.env`, llaves y configuración local. |
| Códigos de monedas | El repo solo guarda la huella SHA-256 de cada código (aleatorio, ~60 bits), nunca el código. Cada uno se canjea una vez por partida y tras un intento fallido el botón espera 2,5 s. Como todo es local, no protegen dinero real: solo evitan que el código se lea en el código fuente. |

## Recomendaciones para el repositorio en GitHub

- Activa la verificación en dos pasos (2FA) en tu cuenta.
- En **Settings → Code security** activa *Secret scanning* y *Push protection*.
- En **Settings → Branches** protege la rama `main` (sin force-push ni borrado).
- En GitHub Pages, deja marcado **Enforce HTTPS**.

## Límites del modo amigos

Como no hay servidor, la amistad y los regalos viajan en códigos que cada persona comparte. Alguien podría fabricar un código a mano. Por diseño, eso solo afecta su propio juego: no da monedas ni toca la partida de otros.

## Limitación conocida

GitHub Pages no permite cabeceras HTTP propias. Ahí la CSP se aplica con la etiqueta `<meta>` de `index.html`, que cubre todo menos `frame-ancestors`. Netlify sí aplica todas las cabeceras de `_headers`.

## Reportar un problema

Abre un *issue* en el repositorio. No incluyas datos personales.
