# Cría tu gato (Gatoworld)

Mascota virtual para el celular. Adopta hasta 4 gatos, ponles nombre, elige su pelaje y cuídalos.

## Cómo se juega

- **Comida y agua:** llenas los platos y cada gato come y bebe solo. Si se vacían, sus barras bajan.
- **Barras:** comida, agua, ánimo, energía, higiene (arenero) y salud.
- **Noche:** usa la hora real del teléfono. Entre las 22:00 y las 7:00 (configurable) duermen.
- **Se escapan:** si un gato pasa unas 18 horas mal cuidado, se escapa por la ventana. Puedes buscarlo (40 monedas) o despedirte.
- **Se enferman:** resfrío, dolor de estómago o pulgas, más probable si está sucio, con hambre o triste. El veterinario lo cura (30 monedas; control: 15).
- **Monedas:** +100 cada día y +30 por gato cada 12 horas de buen cuidado.
- **Tienda:**
  - Cosas: snacks, galletas, juguetes, cama, rascador, fuente, comedero.
  - Ropa: collar con cascabel, pañuelo, corbatín, gorro, corona, lentes.
  - Fútbol: camisetas y cuadros de 14 clubes chilenos (incluye Universidad de Concepción y Colchagua CD). En Ropa eliges el número de la camiseta (0 a 99). Puedes colgar hasta 4 cuadros. Si tocas un cuadro de club, suena la barra y se grita gol.
  - Retratos: un cuadro con la cara de cada uno de tus gatos. Si lo tocas, maúlla.
- **Gatos y perros:** al adoptar eliges especie. Perros: Golden, Manchester terrier toy, Cocker spaniel, Beagle, Quiltro café, Blanco peludito y Labrador negro. Ladran (grabaciones reales), mueven la cola y en vez de arenero tienen patio. Puedes tener hasta 4 mascotas, mezcladas.
- **Juegos de gato:** pluma, pelota, puntero láser, ratón de juguete, hierba gatera y snack en la mano.
- **Juegos de perro:** traer el palo, busca el hueso (3 rondas, con premio hasta 3 veces al día), salir de paseo (cada 3 horas), pelota y snack.
- **Dedicatoria:** la primera vez aparece un mensaje para todos los peludos que nos enseñaron lo bueno de la vida. Se vuelve a abrir con el corazón de la escena.
- **Arena de superpoderes:** batallas por turnos contra 10 criaturas originales: ovillo gigante, pepino sorpresa, rata robot, pato pirata, cuervo ladrón, aspiradora gruñona, secador furioso, mapache bandido, perro del vecino y gato fantasma.
  - Cada rival sale con un nivel al azar cerca del tuyo, y a veces aparece un **jefe** más fuerte.
  - Premios: experiencia, monedas (hasta 5 veces al día), y a veces snacks, galletas, ropa o juguetes. Los jefes siempre sueltan algo.
  - Álbum: el primer triunfo contra cada rival da +20 monedas.
  - Poderes: zarpazo, bola de pelos, rayo láser de ojos, ronroneo sanador, maullido sónico y súper salto meteoro. Se aprenden al subir de nivel (hasta el 10).
- **Tanda de penales:** 5 tiros contra un arquero rival. Una mira se mueve por el arco y tú eliges cuándo patear. Con 3 goles o más ganas la tanda. Hay premio en monedas hasta 3 veces al día y se guarda tu récord.
- **Noticias del día:** el gato lee el diario. Cada día hay 10 noticias de economía y tecnología del mundo, con su imagen. Se actualizan a las 8:00 (hora de Chile). Al tocar una se abre el sitio del medio. La primera lectura del día da +10 de experiencia.
- **Velocidad del tiempo:** toca el reloj para pasar de x1 a x10 y a x60. En Ajustes puedes volver a la hora real.
- **Amigos:**
  - Cada gato tiene un código o enlace para compartir.
  - Si abres el enlace de un amigo, queda guardado solo. Si aún no tienes gato, se agrega cuando adoptes.
  - Puedes invitarlo a tu casa, darle galletas y jugar juntos. Así sube la amistad. También puedes copiar de nuevo su enlace o enviarle una galleta de regalo.
- **Códigos de monedas:** en la tienda puedes canjear un código de monedas. Cada código sirve una vez por partida.
- **Copia de seguridad:** en Ajustes puedes copiar tu partida como un código y restaurarla en otro teléfono o navegador.
- **Sonidos:** maullidos, ladridos, ronroneo, gruñido, hinchada, aplausos, bocina y patadas a la pelota son grabaciones reales con licencia CC0 (ver [sounds/CREDITOS.md](sounds/CREDITOS.md)). El resto se genera en el navegador. Si una grabación no carga, se usa el sonido generado.

Las insignias de los clubes son diseños originales con sus colores e iniciales. No se usan los escudos oficiales, que son marcas registradas.

## Jugar

Abre el sitio en el celular. Para tenerlo como app: menú del navegador → **Agregar a pantalla de inicio**.

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | Estructura y dibujo (SVG) de la habitación, los gatos y los rivales |
| `styles.css` | Estilos y animaciones |
| `app.js` | Lógica del juego |
| `sounds/` | Grabaciones CC0 (MP3) |
| `news.json` | Noticias del día (lo actualiza GitHub Actions) |
| `tools/news.py` | Arma `news.json` desde feeds RSS públicos (solo biblioteca estándar de Python) |
| `.github/workflows/noticias.yml` | Ejecuta `tools/news.py` cada mañana |
| `manifest.webmanifest`, `icon.svg` | Instalar en la pantalla de inicio |
| `_headers` | Cabeceras de seguridad para Netlify |

No hay dependencias, build ni servidor: son archivos estáticos.

## Noticias: cómo funcionan

1. Todos los días, GitHub Actions ejecuta `tools/news.py` a las 8:00 de Chile.
2. El script lee feeds RSS públicos de France 24, DW, BBC Mundo, El País, El Mundo y Xataka. Elige 5 noticias de economía y 5 de tecnología, con máximo 2 por medio.
3. Guarda solo título, enlace, medio, fecha, un extracto corto y la imagen que el medio publica en su feed. Si falla, conserva la edición anterior.
4. La app lee `news.json`: en GitHub Pages desde el mismo sitio y en Netlify desde GitHub Pages. Guarda una copia para leerla sin conexión.

Para actualizar a mano: pestaña **Actions → Noticias del día → Run workflow**.

## Privacidad

- El progreso se guarda **solo en el navegador de cada persona** (`localStorage`).
- Los códigos de amigo solo contienen el nombre, el pelaje y la ropa del gato, más un identificador aleatorio. Viajan por donde tú los compartas (WhatsApp, etc.), no por un servidor.
- El código de copia de seguridad contiene tu partida completa. Guárdalo como algo personal.
- No hay cuentas, cookies, analítica ni anuncios.
- Las imágenes de las noticias se cargan desde los servidores de cada medio, sin enviar la página de origen (`no-referrer`). Esos servidores ven la dirección IP de quien abre las noticias, como al visitar su sitio.

## Seguridad

Ver [SECURITY.md](SECURITY.md).

## Licencia

Código: MIT. Ver [LICENSE](LICENSE). Sonidos: CC0. Las noticias, títulos e imágenes pertenecen a sus medios; la app solo enlaza a ellos.
