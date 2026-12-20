# Seguridad

## Modelo

Es un sitio 100 % estático: no hay backend, base de datos, cuentas ni datos personales. Lo único que guarda es el estado del gato en el `localStorage` del navegador de cada persona.

## Medidas aplicadas

| Riesgo | Medida |
|---|---|
| Inyección de scripts (XSS) | Content-Security-Policy estricta: solo scripts y estilos del propio sitio, sin `unsafe-inline` ni `eval`. Todo texto variable (nombre, diario) se muestra con `textContent`, nunca como HTML. |
| Datos guardados alterados | `app.js` reconstruye el estado campo por campo: tipos, rangos, largo máximo y caracteres de control. Lo que no es válido se descarta. |
| Códigos de amigo o regalo maliciosos | Se tratan como datos no confiables: largo máximo, base64url estricto, JSON validado campo por campo (nombre, pelaje y ropa contra listas permitidas). Se muestran con `textContent`. |
| Regalos repetidos | Cada regalo tiene un id aleatorio, es válido solo para el destinatario y se registra al abrirlo, así no se puede usar dos veces. Un regalo solo da ánimo y amistad, nunca monedas. |
| Clickjacking | `frame-ancestors 'none'` y `X-Frame-Options: DENY` (en Netlify, vía `_headers`). |
| Fugas a terceros | Sin fuentes, CDN, analítica ni peticiones de red (`connect-src 'none'`). `Referrer-Policy: no-referrer`. |
| Permisos del navegador | `Permissions-Policy` bloquea cámara, micrófono, ubicación, pagos, etc. |
| Cadena de suministro | Sin dependencias npm ni librerías externas. |
| Secretos en el repo | No hay ninguno; `.gitignore` excluye `.env`, llaves y configuración local. |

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
