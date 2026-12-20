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
  - Fútbol: camisetas y cuadros de 12 clubes chilenos. Puedes colgar hasta 4 cuadros. Si tocas un cuadro de club, suena la barra y se grita gol.
  - Retratos: un cuadro con la cara de cada uno de tus gatos. Si lo tocas, maúlla.
- **Juegos:** pluma, pelota, puntero láser, ratón de juguete, hierba gatera y snack en la mano.
- **Arena de superpoderes:** batallas por turnos contra criaturas originales (rata robot, pato pirata, aspiradora gruñona, perro del vecino y gato fantasma). Los poderes son zarpazo, bola de pelos, rayo láser de ojos, ronroneo sanador, maullido sónico y súper salto meteoro. Tu gato gana experiencia, sube de nivel (hasta el 10) y aprende poderes nuevos. Hay premio en monedas hasta 5 veces al día.
- **Velocidad del tiempo:** toca el reloj para pasar de x1 a x10 y a x60. En Ajustes puedes volver a la hora real.
- **Amigos:**
  - Cada gato tiene un código o enlace para compartir.
  - Tu amigo lo agrega, lo invita a su casa, le da galletas y juegan juntos con la pelota. Así sube la amistad.
  - También puedes enviarle un código de regalo con una galleta.
- **Sonidos:** generados en el navegador. Hay maullidos con formantes, ronroneo con respiración, cascabel, croquetas, agua, estornudos y más.

Las insignias de los clubes son diseños originales con sus colores e iniciales. No se usan los escudos oficiales, que son marcas registradas.

## Jugar

Abre el sitio en el celular. Para tenerlo como app: menú del navegador → **Agregar a pantalla de inicio**.

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | Estructura y dibujo (SVG) de la habitación y los gatos |
| `styles.css` | Estilos y animaciones |
| `app.js` | Lógica del juego |
| `manifest.webmanifest`, `icon.svg` | Instalar en la pantalla de inicio |
| `_headers` | Cabeceras de seguridad para Netlify |

No hay dependencias, build ni servidor: son archivos estáticos.

## Privacidad

- El progreso se guarda **solo en el navegador de cada persona** (`localStorage`).
- Los códigos de amigo solo contienen el nombre, el pelaje y la ropa del gato, más un identificador aleatorio. Viajan por donde tú los compartas (WhatsApp, etc.), no por un servidor.
- No hay cuentas, cookies, analítica ni anuncios. No se carga nada de terceros.

## Seguridad

Ver [SECURITY.md](SECURITY.md).

## Licencia

MIT. Ver [LICENSE](LICENSE).
