# Cría tu gato

Mascota virtual para el celular. Adoptas un gato, le pones nombre, eliges su pelaje y lo cuidas:

- **Comida y agua:** tú llenas los platos y el gato come y bebe solo cuando lo necesita. Si se vacían, sus barras bajan.
- **Barras:** comida, agua, ánimo, energía, higiene (arenero) y salud.
- **Noche:** usa la hora real del teléfono. Entre las 22:00 y las 7:00 (configurable) duerme en su cama.
- **Comportamiento:** parpadea, mueve la cola, se acicala, ronronea si lo acaricias y se enoja si lo acaricias demasiado.
- **Tiempo continuo:** si cierras la app, el tiempo sigue corriendo y el gato come de los platos mientras quede comida.

## Jugar

Abre el sitio en el celular. Para tenerlo como app: menú del navegador → **Agregar a pantalla de inicio**.

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | Estructura y dibujo (SVG) de la habitación y el gato |
| `styles.css` | Estilos y animaciones |
| `app.js` | Lógica del juego |
| `manifest.webmanifest`, `icon.svg` | Instalar en la pantalla de inicio |
| `_headers` | Cabeceras de seguridad para Netlify |

No hay dependencias, build ni servidor: son archivos estáticos.

## Privacidad

- El progreso se guarda **solo en el navegador de cada persona** (`localStorage`). No se envía a ningún lado.
- No hay cuentas, cookies, analítica ni anuncios.
- No se carga nada de terceros: ni fuentes, ni scripts, ni imágenes externas.

## Seguridad

Ver [SECURITY.md](SECURITY.md).

## Licencia

MIT. Ver [LICENSE](LICENSE).
