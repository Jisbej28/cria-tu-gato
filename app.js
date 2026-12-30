{
'use strict';
const $=i=>document.getElementById(i);
const NS='http://www.w3.org/2000/svg';
const KEY='criaGato.v1';
const SITX=190,CATY=262,FOODX=62,WATERX=112,BEDX=284,SCRATCHX=166,VISITX=262;
const MAXCATS=4,DAILY=100,CARE=30,RESCUE=40,ESCAPE_H=18,WARN_H=8,VET_SICK=30,VET_CHECK=15,MAXFRAMES=4,MAXFRIENDS=12;
const COATS={
 naranja:{n:'Naranja atigrado',fur:'#d98330',st:'#a3531a',stO:1,bel:'#f7e6cf',eye:'#d4a72c',nose:'#e7958f',pt:'#d98330',paw:'#f7e6cf',muz:'#f7e6cf',tail:'#d98330',wh:'#ffffff'},
 gris:{n:'Gris atigrado',fur:'#8e8d8a',st:'#4f5154',stO:1,bel:'#e6e2da',eye:'#86b04e',nose:'#c98c8c',pt:'#8e8d8a',paw:'#e6e2da',muz:'#e6e2da',tail:'#8e8d8a',wh:'#ffffff'},
 negro:{n:'Negro',fur:'#2a2422',st:'#2a2422',stO:0,bel:'#342c29',eye:'#e0b52c',nose:'#4a3a3a',pt:'#2a2422',paw:'#2a2422',muz:'#383029',tail:'#2a2422',wh:'#e6e1dc'},
 tuxedo:{n:'Blanco y negro',fur:'#232020',st:'#232020',stO:0,bel:'#f5f2ec',eye:'#8fc25c',nose:'#e5a3a9',pt:'#232020',paw:'#f5f2ec',muz:'#f5f2ec',tail:'#232020',wh:'#ffffff'},
 siames:{n:'Siamés',fur:'#eee0c8',st:'#5b4134',stO:0,bel:'#f7efe2',eye:'#58a8e6',nose:'#6b4a40',pt:'#5b4134',paw:'#5b4134',muz:'#5b4134',tail:'#5b4134',wh:'#f3efe8'},
 /* perros: dog=1; ear = orejas caídas (flop) o paradas (up); big = ladrido grave */
 golden:{n:'Golden',dog:1,ear:'flop',big:1,fur:'#e2b46e',st:'#c08a45',stO:0,bel:'#f3dcae',eye:'#4a2c18',nose:'#231a16',pt:'#cf9550',paw:'#efcf98',muz:'#f2d8a8',tail:'#dcaa62',wh:'#fff',brow:'#e2b46e'},
 negrofuego:{n:'Manchester terrier toy',dog:1,ear:'up',fur:'#27211e',st:'#27211e',stO:0,bel:'#d29858',eye:'#2e1a0e',nose:'#120e0c',pt:'#27211e',paw:'#d29858',muz:'#d6a066',tail:'#27211e',wh:'#eee',brow:'#d29858'},
 cocker:{n:'Cocker spaniel',dog:1,ear:'long',fur:'#c47a38',st:'#c47a38',stO:0,bel:'#dca06a',eye:'#3a2010',nose:'#2a1712',pt:'#a8612a',paw:'#d89a60',muz:'#dfa772',tail:'#c47a38',wh:'#fff',brow:'#c47a38'},
 beagle:{n:'Beagle',dog:1,ear:'flop',big:1,fur:'#b8733a',st:'#b8733a',stO:0,bel:'#fbf6ee',eye:'#3a2414',nose:'#1b1513',pt:'#7e4a22',paw:'#fbf6ee',muz:'#fbf6ee',tail:'#b8733a',wh:'#fff',brow:'#b8733a'},
 quiltro:{n:'Quiltro café',dog:1,ear:'flop',big:1,fur:'#8a5a34',st:'#8a5a34',stO:0,bel:'#c79d70',eye:'#2e1a0e',nose:'#1b1513',pt:'#6a4224',paw:'#c79d70',muz:'#c79d70',tail:'#8a5a34',wh:'#fff',brow:'#8a5a34'},
 blanco:{n:'Blanco peludito',dog:1,ear:'flop',fur:'#f1ece4',st:'#f1ece4',stO:0,bel:'#ffffff',eye:'#2a1a10',nose:'#1b1513',pt:'#e3d8c8',paw:'#ffffff',muz:'#ffffff',tail:'#f1ece4',wh:'#fff',brow:'#f1ece4'},
 labnegro:{n:'Labrador negro',dog:1,ear:'flop',big:1,fur:'#221e1d',st:'#221e1d',stO:0,bel:'#2c2725',eye:'#5a3a1e',nose:'#0e0b0a',pt:'#1a1716',paw:'#221e1d',muz:'#2e2826',tail:'#221e1d',wh:'#eee',brow:'#221e1d'}
};
const isDogCoat=k=>!!(COATS[k]&&COATS[k].dog);
const isDog=c=>!!(c&&isDogCoat(c.coat));
const speciesOf=k=>isDogCoat(k)?'perro':'gato';
const STATS=[['food','Comida'],['water','Agua'],['mood','Ánimo'],['energy','Energía'],['clean','Higiene'],['health','Salud']];
const DEF={food:75,water:75,mood:80,energy:70,health:100,litter:5,bowlF:60,bowlW:80};
/* Equipos: colores e iniciales en insignias originales (no se copian los escudos oficiales). */
const TEAMS=[
 {id:'colo',n:'Colo-Colo',i:'CC',a:'#ffffff',b:'#111111',s:'solid'},
 {id:'udechile',n:'Universidad de Chile',i:'U',a:'#0b3d91',b:'#d52b1e',s:'solid'},
 {id:'uc',n:'Universidad Católica',i:'UC',a:'#ffffff',b:'#1f5fbf',s:'band'},
 {id:'cobreloa',n:'Cobreloa',i:'CL',a:'#f47920',b:'#ffffff',s:'solid'},
 {id:'everton',n:'Everton',i:'EV',a:'#0a2a66',b:'#f5c400',s:'solid'},
 {id:'palestino',n:'Palestino',i:'P',a:'#ffffff',b:'#d0102b',c:'#007a3d',s:'tri'},
 {id:'wanderers',n:'Santiago Wanderers',i:'SW',a:'#0a7d3e',b:'#ffffff',s:'solid'},
 {id:'coquimbo',n:'Coquimbo Unido',i:'CU',a:'#ffd100',b:'#111111',s:'solid'},
 {id:'ohiggins',n:"O'Higgins",i:'OH',a:'#5fb3e6',b:'#ffffff',s:'solid'},
 {id:'huachipato',n:'Huachipato',i:'H',a:'#1a1a1a',b:'#1d5fbf',s:'stripes'},
 {id:'uespanola',n:'Unión Española',i:'UE',a:'#c8102e',b:'#ffd100',s:'solid'},
 {id:'audax',n:'Audax Italiano',i:'AI',a:'#00843d',b:'#ffffff',c:'#c8102e',s:'band'},
 {id:'udeconce',n:'Universidad de Concepción',i:'UdeC',a:'#f5c400',b:'#123f8c',s:'solid'},
 {id:'colchagua',n:'Colchagua CD',i:'CCD',a:'#ffffff',b:'#14275e',s:'solid',logo:'herradura'}
];
const TEAM={};TEAMS.forEach(t=>TEAM[t.id]=t);
const SHOP=[
 {id:'snack',t:'Snack de atún',p:15,k:'use',d:'Se lo das en la mano: +15 comida y +10 ánimo.'},
 {id:'galleta',t:'Galleta para amigos',p:10,k:'cookie',d:'Para regalarle al gato de un amigo.'},
 {id:'pelota',t:'Pelota con cascabel',p:40,k:'toy',d:'Juego: toca el suelo para lanzarla.'},
 {id:'raton',t:'Ratón de juguete',p:50,k:'toy',d:'Juego: tu gato lo acecha y salta sobre él.'},
 {id:'catnip',t:'Hierba gatera',p:60,k:'toy',d:'Una vez al día por gato: se revuelca feliz.'},
 {id:'laser',t:'Puntero láser',p:70,k:'toy',d:'Juego: mueve el punto rojo y mira cómo lo caza.'},
 {id:'camaP',t:'Cama acolchada',p:80,k:'room',d:'Duermen mejor y recuperan energía más rápido.'},
 {id:'rascador',t:'Rascador',p:90,k:'room',d:'Se rascan solos y el ánimo baja más lento.'},
 {id:'fuente',t:'Fuente de agua',p:100,k:'room',d:'El agua no se evapora y rinde el doble.'},
 {id:'comedero',t:'Comedero automático',p:150,k:'room',d:'Rellena el plato solo cada 12 horas.'},
 {id:'panuelo',t:'Pañuelo',p:40,k:'neck',d:'Azul con lunares.'},
 {id:'collar',t:'Collar con cascabel',p:45,k:'neck',d:'Suena cuando camina.'},
 {id:'mono',t:'Corbatín',p:50,k:'neck',d:'Para ocasiones elegantes.'},
 {id:'gorro',t:'Gorro de lana',p:60,k:'head',d:'Abrigado para el invierno.'},
 {id:'lentes',t:'Lentes de sol',p:70,k:'eyes',d:'Muy a la moda.'},
 {id:'coronasol',t:'Corona del Sol de Lana',p:0,k:'head',adv:1,d:'Premio por salvar al mundo en la aventura.'},
 {id:'corona',t:'Corona',p:120,k:'head',d:'Para el rey o la reina de la casa.'},
 {id:'bufanda',t:'Bufanda',p:50,k:'neck',d:'Abriga: con lluvia o nieve no le baja tanto el ánimo.'},
 {id:'jockey',t:'Jockey',p:55,k:'head',d:'Gorra con visera para las salidas.'}
];
TEAMS.forEach(t=>{
  SHOP.push({id:'cam-'+t.id,t:'Camiseta '+t.n,p:55,k:'body',d:'Con el número que elijas en Ropa.',team:t.id});
  SHOP.push({id:'cua-'+t.id,t:'Cuadro '+t.n,p:35,k:'frame',d:'Para la pared. Puedes colgar hasta '+MAXFRAMES+'.',team:t.id});
});
/* Disfraces de temporada: se compran solo en su temporada (sea) y después se pueden usar siempre. Dibujos originales. */
const COSTUMES=[
 {id:'flotador',t:'Flotador de patito',p:60,sea:'verano',d:'Para el calor del verano.'},
 {id:'reno',t:'Disfraz de reno',p:70,sea:'navidad',d:'Astas, nariz roja y cascabeles.'},
 {id:'hongo',t:'Disfraz de hongo',p:60,sea:'otono',d:'Sombrero rojo con pintas, como los hongos del bosque.'},
 {id:'oso',t:'Disfraz de oso polar',p:70,sea:'invierno',d:'Capucha con orejitas y traje blanco: abrigadito.'},
 {id:'abeja',t:'Disfraz de abeja',p:60,sea:'primavera',d:'Rayas, alitas y antenas: ¡bzzz!'},
 {id:'huaso',t:'Chupalla y manta',p:70,sea:'patrias',d:'Para celebrar el 18.'},
 {id:'calabaza',t:'Disfraz de calabaza',p:70,sea:'halloween',d:'Con cara de calabaza y tallito en la cabeza.'}
];
COSTUMES.forEach(x=>SHOP.push({id:x.id,t:x.t,p:x.p,k:'cost',sea:x.sea,d:x.d}));
const SEA_N={verano:'verano',otono:'otoño',invierno:'invierno',primavera:'primavera',navidad:'diciembre',patrias:'Fiestas Patrias (10 al 20 de septiembre)',halloween:'Halloween (20 de octubre al 2 de noviembre)'};
const ITEM={};SHOP.forEach(x=>ITEM[x.id]=x);
const SLOTS=[['neck','Cuello'],['head','Cabeza'],['eyes','Ojos'],['body','Camiseta'],['cost','Disfraz']];
const FRAME_SLOTS=[[268,50],[314,50],[246,124],[298,124]];
const ILL={
  resfrio:{n:'Resfrío',hp:1.5,md:1.5,s:'Estornuda y tiene los ojos llorosos.'},
  estomago:{n:'Dolor de estómago',hp:2,md:2,s:'Come poco y está decaído.'},
  pulgas:{n:'Pulgas',hp:.6,md:3,s:'Se rasca sin parar.'},
  herido:{n:'Herido en la arena',hp:1.2,md:2,s:'Tiene un rasguño y cojea un poco.'}
};
/* Versiones publicadas (cada una es un release en GitHub). La primera es la más nueva. */
const RELEASES=[
 {v:'18.0',d:'2026-12-30',t:'La Liga y las copas',n:['La Liga 2027: crea a tu futbolista, elige entre dos clubes y juega 15 fechas, hasta 5 por día. Decides formación, estilo y qué hacer cuando te llega la pelota.','Seis formaciones con ventajas entre sí y una pizarra donde arrastras a tus jugadores.','Si terminas entre los ocho primeros juegas la Copa Continental o la Copa del Sur, 12 horas después. La cuenta regresiva se ve en tu living.','Si sales campeón, la copa queda en tu living: tócala y tu mascota reacciona. Todas se guardan en la vitrina.','Puedes cerrar el juego a mitad de un partido y seguirlo después.']},
 {v:'17.0',d:'2026-12-30',t:'Gol de Michi, vista previa y mejor ingreso',n:['Juego nuevo: Gol de Michi. 60 segundos de fútbol contra un rival y su arquero, con cabezazos, palomitas, chilenas y desafíos a tus amigos.','Nuevo botón «Continuar con Google»: se ve siempre, también en el celular y con bloqueadores.','Tu sesión dura 30 días, ya no 1 hora.','Si abres el juego dentro de Instagram, Facebook o TikTok, te avisa cómo abrirlo en tu navegador.','El juego abre sin conexión y avisa cuando hay una versión nueva.','Al adoptar ves a tu mascota completa: sentada, caminando o durmiendo, de día o de noche. Cada pelaje muestra su cara.','En la tienda puedes probar la ropa y los disfraces antes de comprar.']},
 {v:'16.0',d:'2026-12-22',t:'Modo aventura: El Sol de Lana',n:['100 niveles de pelea en 10 mundos, con una historia: Grisón, el Emperador Gris, deshizo el Sol de Lana y el mundo pierde el color. Tu mascota tiene que recuperar sus diez hilos.','Cada 10 niveles hay un jefe final con su propio dibujo y un ataque especial que avisa un turno antes.','Cada hilo que recuperas te hace más fuerte en la aventura. Gana hasta 3 estrellas por nivel y repítelos cuando quieras.','Si pierdes en la aventura, tu mascota no queda herida.']},
 {v:'15.1',d:'2026-12-22',t:'Entrar con Google, más fácil',n:['Al abrir el juego aparece un menú para iniciar sesión con Google. También puedes jugar sin cuenta.','Si aún no has entrado, un aviso en la pantalla principal te lleva directo al botón de Google. Puedes ocultarlo.','Si el botón de Google no carga, el juego te avisa y te deja reintentar.']},
 {v:'15.0',d:'2026-12-22',t:'Tu partida en tu cuenta',n:['Entra con Google desde Ajustes para guardar tu partida y seguirla en otro teléfono o computador. Es opcional y funciona en gatoworld.netlify.app.','Si tienes dos partidas distintas, el juego te pregunta cuál seguir. Nunca reemplaza una sin avisar.','No guardamos tu correo ni tu nombre, y puedes borrar la partida de tu cuenta cuando quieras.']},
 {v:'14.0',d:'2026-12-22',t:'Huerto, disfraces, retos y pantalla completa',n:['Se adapta a tu pantalla: celular vertical y horizontal (iPhone y Android), tablet y computador, donde la escena ocupa toda la altura. Hay un botón de pantalla completa donde el navegador lo permite.','Huerto en el jardín: planta hierba gatera, zanahorias, frutillas y girasoles, riégalos (la lluvia también riega) y cosecha. La cosecha se la das a tu mascota.','Disfraces de temporada: flotador en verano, reno en diciembre, hongo en otoño, oso polar en invierno, abeja en primavera, chupalla y manta para el 18 y calabaza para Halloween. Se compran solo en su temporada y después los usa cuando quieras.','Retos entre amigos: crea un código de reto con el nivel y los ataques de tu mascota. Tu amigo lo pega en Amigos y pelea contra ella en su teléfono. Es amistoso: nadie queda herido.','Tres misiones nuevas: regar, cosechar y pelear un reto.']},
 {v:'13.0',d:'2026-12-21',t:'Baño, pájaros y golosinas',n:['Baño: enjabona a tu mascota pasando el dedo, enjuágala con la ducha y mira cómo se sacude. Sube la salud y quita las pulgas.','Comedero de pájaros en el jardín: llénalo de semillas y llegan aves chilenas (chincol, zorzal, diuca, chercán, loica, tordo y picaflor). Cada ave nueva da 5 monedas y queda en el álbum.','Atrapa golosinas: caen premios y mueves a tu mascota para atraparlos. Esquiva lo tóxico: chocolate para los perros y cebolla para los gatos.','Tres misiones nuevas: baño, pájaros y golosinas.']},
 {v:'12.0',d:'2026-12-21',t:'Ruletas, juegos de mesa y casa interactiva',n:['Ruleta de la suerte: un giro gratis cada día (y otro si completas las 3 misiones). Premios: monedas, snacks, galletas, experiencia u otra vuelta.','Ruleta de juegos: si no sabes a qué jugar, gira y elige por ti.','Juegos de mesa: Memorice (encuentra los pares) y Vasos (sigue el premio mientras se mezclan).','Cepillar: pasa el dedo por el pelaje de tu mascota; sube el ánimo y la salud.','Casa interactiva: una radio en el living (tu mascota baila), un paquete sorpresa que llega cada día y, de noche, puedes apagar o prender la lámpara.','Tres misiones nuevas: cepillar, juegos de mesa y ruleta.']},
 {v:'11.0',d:'2026-12-21',t:'Estaciones, tormentas y secretos',n:['La casa se adorna según la estación: sandías en verano, hojas en otoño, copos y escarcha en invierno, y flores en primavera. En diciembre hay luces de Navidad y arbolito, y en septiembre, banderines.','Afuera también se nota: el árbol cambia de color, caen hojas en otoño y pétalos en primavera.','Tormentas con rayos y truenos: tu mascota se asusta y se calma si la acaricias. Con tormenta no se sale.','Toca cualquier porcentaje (comida, agua, ánimo…) y te explica qué lo sube, qué lo baja y qué le hace falta ahora.','Hay 6 secretos escondidos en el juego. Cada uno da 10 monedas. En Ajustes ves cuántos llevas y una pista.']},
 {v:'10.0',d:'2026-12-21',t:'Clima, cumpleaños, álbum y salidas',n:['Clima que cambia durante el día según la estación: sol, nubes, lluvia y nieve en invierno. Se ve por la ventana y en el jardín, y cambia el ánimo de tu mascota.','Cumpleaños: cada mes contigo hay fiesta con torta, gorro y 50 monedas (al año, 150).','Álbum de fotos: saca fotos con la cámara de la escena y guárdalas (hasta 18).','Salidas a la playa, el cerro y la feria, con mapa y un recuerdo la primera vez.','Juegos nuevos: Cajas sorpresa (gatos y perros) y Polilla (gatos).','Ropa nueva: bufanda y jockey. Y dos misiones nuevas: fotos y salidas.']},
 {v:'9.0',d:'2026-12-20',t:'Más rivales y juegos de perro',n:['8 rivales nuevos: calcetín perdido, lombriz bailarina, despertador furioso, pingüino patinador, cactus pinchudo, paraguas travieso, búho trasnochado y el yeti peludo (26 en total).','Juegos nuevos para perros: Burbujas, Tira y afloja, y Trucos (repite la secuencia).','Ideas de qué hacer: el menú de juegos te propone actividades según cómo está tu mascota.']},
 {v:'8.0',d:'2026-12-20',t:'Siestas, ataques nuevos y paseos con mapa',n:['Botón Dormir / Despertar: manda a tu mascota a dormir cuando quieras, o despiértala de noche (se enoja un poco).','Ataques que se compran en la tienda: los gatos y los perros aprenden ataques distintos.','Cada rival entra con una presentación y una frase propia.','Paseo con minimapa del parque: ves si está en el árbol, la laguna, la banca o los juegos.','Ahora hace popó (con animación) y, si es gato, la tapa en el arenero.','Toca la ventana, la lámpara, la alfombra, la cama, el árbol, el refri y más: tu mascota va y juega con eso.','Extras: misiones del día con premio, y sueños mientras duerme.','Colchagua CD: la herradura de la insignia ahora mira hacia abajo.']},
 {v:'7.0',d:'2026-12-20',t:'Casas, arquero y más rivales',n:['Cada mascota tiene su propia casa: amplíala con monedas (jardín, dormitorio, cocina, sala de juegos y terraza) y elige la pintura.','Tu mascota recorre los ambientes sola y hace cosas distintas en cada uno.','Barra de experiencia: ves cuánto falta para el siguiente nivel.','8 rivales nuevos y rasgos al azar (con furia, con armadura, turbo, gigante o mini).','Si pierdes en la arena, tu mascota queda herida y hay que llevarla al veterinario.','Penales: elige patear o atajar, con carrera, redoble y animaciones.']},
 {v:'6.2',d:'2026-12-20',t:'Dorsales a elección',n:['Elige el número de la camiseta de cada mascota (0 a 99) en Ropa.','Colchagua CD: camiseta blanca con números azules e insignia con herradura.']},
 {v:'6.1',d:'2026-12-20',t:'Códigos de monedas',n:['En la tienda puedes canjear códigos de monedas. Cada código sirve una vez por partida.']},
 {v:'6.0',d:'2026-12-20',t:'Llegaron los perros',n:['Adopta perros: Golden, Manchester terrier toy, Cocker spaniel, Beagle, Quiltro café, Blanco peludito y Labrador negro.','Ladridos grabados de verdad (CC0) y cola que se mueve.','Juegos de perro: traer el palo, busca el hueso y salir de paseo.','Nuevos clubes: Universidad de Concepción y Colchagua CD (cuadros y camisetas).','Una dedicatoria para todos los peludos que nos enseñaron lo bueno de la vida.']},
 {v:'5.0',d:'2026-12-20',t:'Novedades a la vista',n:['Banner de novedades con el historial de versiones.','Las noticias del día se renuevan solas a las 8:00 (hora de Chile).']},
 {v:'4.0',d:'2026-12-20',t:'Sonidos reales, penales y noticias',n:['Maullidos, ronroneo, hinchada y patadas grabados de verdad (CC0).','10 rivales con niveles al azar, jefes, premios y álbum.','Tanda de penales contra un arquero rival.','Los links de amigos se guardan solos.','Copia de seguridad de tu partida.','Tu gato lee 10 noticias de economía y tecnología cada día.']},
 {v:'3.0',d:'2026-12-20',t:'Superpoderes y goles',n:['Arena de superpoderes por turnos.','Los cuadros de clubes gritan gol.','Retratos de tus gatos en la pared.','Velocidad del tiempo x1, x10 y x60.']},
 {v:'2.0',d:'2026-12-20',t:'Más gatos y más vida',n:['Hasta 4 gatos.','Se escapan si no los cuidas, se enferman y van al veterinario.','Monedas, tienda, ropa y fútbol chileno.','Más juegos, amigos por código y mejores sonidos.']},
 {v:'1.0',d:'2026-12-20',t:'Cría tu gato',n:['Adopta, nombra y cuida a tu gato: comida, agua, cariño y sueño de noche.']}
];
const APP_VERSION=RELEASES[0].v;
/* Códigos de monedas: aquí solo está la huella SHA-256 de cada código, nunca el código.
   Cada código se puede canjear una vez por partida. */
const COIN_CODES={
 'f06b35a874e79b9bd4e58979462f38d96008e50610d74fbaa3dd974c4b464a4d':100,
 '7ba36db5309aba34b9235b23dd7e0dfd944e4ce2455672b150bcd782f7a04b65':500,
 '7b95933409ee24b70297a80f2cbe6a12807a5861d75d99a1a921ad1e0f8c04c1':1000
};
const SPEEDS=[1,10,60];
const MAXBATTLE=5,BATTLE_COINS=15;
/* Arena: combate por turnos con criaturas originales. */
const POWERS=[
 {id:'zarpazo',t:'Zarpazo',lv:1,cd:0,d:'Golpe rápido: 8–12'},
 {id:'bola',t:'Bola de pelos',lv:1,cd:2,d:'6–10 y lo confunde'},
 {id:'laser',t:'Rayo láser de ojos',lv:2,cd:2,d:'Fuerte: 14–20'},
 {id:'ronroneo',t:'Ronroneo sanador',lv:3,cd:3,d:'Recupera 15–22'},
 {id:'sonico',t:'Maullido sónico',lv:4,cd:2,d:'10–14 y lo debilita'},
 {id:'meteoro',t:'Súper salto meteoro',lv:5,cd:3,d:'Enorme: 22–30'}
];
// 10 rivales originales. "lv" = nivel mínimo en que pueden aparecer; el nivel de cada pelea es al azar.
const ENEMIES=[
 {id:'ovillo',n:'Ovillo gigante',lv:1,hp:40,atk:[4,8],m:['Enredo','Rebote de lana']},
 {id:'pepino',n:'Pepino sorpresa',lv:1,hp:42,atk:[5,8],m:['¡Susto verde!','Rodada']},
 {id:'rata',n:'Rata robot',lv:1,hp:45,atk:[5,9],m:['Mordisco metálico','Chispazo']},
 {id:'pato',n:'Pato pirata',lv:1,hp:50,atk:[5,9],m:['Picotazo','Cañonazo de migas']},
 {id:'cuervo',n:'Cuervo ladrón',lv:2,hp:48,atk:[6,10],m:['Picada','Graznido']},
 {id:'aspiradora',n:'Aspiradora gruñona',lv:2,hp:58,atk:[6,10],m:['Succión','Ruido infernal']},
 {id:'secador',n:'Secador furioso',lv:3,hp:56,atk:[7,11],m:['Ráfaga caliente','Zumbido']},
 {id:'mapache',n:'Mapache bandido',lv:3,hp:66,atk:[7,11],m:['Robo de croquetas','Coletazo']},
 {id:'perro',n:'Perro del vecino',lv:3,hp:70,atk:[7,12],m:['Ladrido','Embestida']},
 {id:'fantasma',n:'Gato fantasma',lv:4,hp:80,atk:[8,12],m:['Susto helado','Zarpa espectral']},
 {id:'abeja',n:'Abeja zumbona',lv:1,hp:38,atk:[5,9],m:['Aguijón','Zumbido']},
 {id:'sapo',n:'Sapo saltarín',lv:1,hp:46,atk:[4,9],m:['Lengüetazo','Salto aplastante']},
 {id:'cangrejo',n:'Cangrejo tenaza',lv:2,hp:52,atk:[6,10],m:['Pinzazo','Burbujas']},
 {id:'tostadora',n:'Tostadora loca',lv:2,hp:54,atk:[6,11],m:['Tostada voladora','Chispas']},
 {id:'nube',n:'Nube tormentosa',lv:3,hp:58,atk:[7,11],m:['Rayo','Chaparrón']},
 {id:'pulpo',n:'Pulpo de tinta',lv:3,hp:64,atk:[7,11],m:['Chorro de tinta','Abrazo de ocho brazos']},
 {id:'escoba',n:'Escoba voladora',lv:4,hp:70,atk:[8,12],m:['Barrida','Polvareda']},
 {id:'dragon',n:'Dragoncito de peluche',lv:5,hp:88,atk:[9,13],m:['Llamarada','Coletazo']},
 {id:'calcetin',n:'Calcetín perdido',lv:1,hp:40,atk:[4,8],m:['Olor a pie','Latigazo de lana']},
 {id:'lombriz',n:'Lombriz bailarina',lv:1,hp:42,atk:[4,9],m:['Baile hipnótico','Coletazo']},
 {id:'despertador',n:'Despertador furioso',lv:2,hp:50,atk:[6,10],m:['¡RIIIING!','Campanazo']},
 {id:'pinguino',n:'Pingüino patinador',lv:2,hp:54,atk:[6,10],m:['Deslizada','Bola de nieve']},
 {id:'cactus',n:'Cactus pinchudo',lv:3,hp:62,atk:[7,11],m:['Espinas','Abrazo pinchudo']},
 {id:'paraguas',n:'Paraguas travieso',lv:3,hp:56,atk:[7,11],m:['Chapuzón','Giro de varillas']},
 {id:'buho',n:'Búho trasnochado',lv:4,hp:72,atk:[8,12],m:['Mirada fija','Ululato']},
 {id:'yeti',n:'Yeti peludo',lv:6,hp:96,atk:[10,14],m:['Avalancha','Abrazo helado']}
];
const ENEMY=Object.fromEntries(ENEMIES.map(e=>[e.id,e]));
// frase de presentación de cada rival (la intro antes de pelear)
const ENEMY_Q={
 ovillo:'¡Te voy a enredar hasta las orejas!',pepino:'¿Me tienes miedo? ¡Soy verde y sorpresivo!',rata:'Bip bop. Objetivo: tus croquetas.',
 pato:'¡Cuac! ¡Este patio ahora es mío, marinero!',cuervo:'Lo brillante es mío… y tu plato también.',aspiradora:'¡RRRRRRR! ¡Me trago todo!',
 secador:'¡Te dejo los pelos de punta!',mapache:'Nadie me ha visto… hasta ahora.',perro:'¡Guau! Esta reja es mi territorio.',
 fantasma:'Uuuuh… ¿quién se comió mi atún?',abeja:'¡Bzzz! ¡Pica, pica, pica!',sapo:'¡Croac! Salto más alto que tú.',
 cangrejo:'Clic clac… ven si te atreves.',tostadora:'¡Pan caliente! ¡Cuidado que salto!',nube:'Se viene un chaparrón… sobre ti.',
 pulpo:'Ocho brazos, cero paciencia.',escoba:'¡Vengo a barrer contigo!',dragon:'Soy suavecito… ¡pero escupo fuego!',
 calcetin:'Me perdí en la lavadora… ¡y volví por venganza!',lombriz:'¡Uno, dos, cha-cha-chá!',despertador:'¡Son las 6 de la mañana! ¡ARRIBA!',
 pinguino:'Patino, giro… ¡y te congelo!',cactus:'No me abraces. En serio.',paraguas:'¿Viene lluvia? No… ¡vengo yo!',
 buho:'No he dormido en tres noches. Estoy de mal humor.',yeti:'Vengo de la cordillera. Hace frío… ¡para ti!'
};
/* Ataques que se compran en la tienda (además de los superpoderes por nivel). sp: 'c' gatos, 'd' perros. */
const MOVES=[
 {id:'triple',sp:'c',t:'Arañazo triple',p:90,lv:2,cd:2,d:'3 golpes de 4–7'},
 {id:'bigotes',sp:'c',t:'Bigotes eléctricos',p:120,lv:3,cd:3,d:'12–16 y lo paraliza un turno'},
 {id:'siesta',sp:'c',t:'Siesta exprés',p:110,lv:3,cd:4,d:'Recupera 26–34'},
 {id:'ovillazo',sp:'c',t:'Ovillo bumerán',p:150,lv:5,cd:3,d:'18–24 y lo debilita'},
 {id:'mordisco',sp:'d',t:'Mordisco fuerte',p:90,lv:2,cd:2,d:'Fuerte: 15–20'},
 {id:'aullido',sp:'d',t:'Aullido a la luna',p:120,lv:3,cd:4,d:'Recupera 18–24 y se protege'},
 {id:'excavar',sp:'d',t:'Excavación sorpresa',p:130,lv:4,cd:3,d:'20–26 y se protege del siguiente golpe'},
 {id:'cola',sp:'d',t:'Remolino de cola',p:150,lv:5,cd:3,d:'2 golpes de 8–12 y lo confunde'}
];
const MOVE=Object.fromEntries(MOVES.map(m=>[m.id,m]));
const moveFits=(m,c)=>(m.sp==='d')===isDog(c);
/* Misiones del día: 3 al azar, se renuevan cada día. */
const MISSIONS=[
 {k:'pet',n:5,t:'Acaricia a tu mascota 5 veces'},
 {k:'feed',n:2,t:'Sirve comida 2 veces'},
 {k:'play',n:2,t:'Juega 2 juegos'},
 {k:'win',n:1,t:'Gana una pelea en la arena'},
 {k:'clean',n:1,t:'Limpia el arenero o el patio'},
 {k:'touch',n:3,t:'Toca 3 cosas de la casa para que juegue con ellas'},
 {k:'news',n:1,t:'Lee las noticias del día'},
 {k:'pen',n:1,t:'Juega una tanda de penales'},
 {k:'foto',n:2,t:'Saca 2 fotos para el álbum'},
 {k:'salida',n:1,t:'Sal de paseo o a una salida'},
 {k:'brush',n:1,t:'Cepilla a tu mascota'},
 {k:'mesa',n:2,t:'Juega 2 juegos de mesa (memorice o vasos)'},
 {k:'ruleta',n:1,t:'Gira la ruleta de la suerte'},
 {k:'bano',n:1,t:'Báñalo'},
 {k:'aves',n:2,t:'Mira 2 pájaros en el comedero del jardín'},
 {k:'golos',n:1,t:'Juega Atrapa golosinas'},
 {k:'riego',n:1,t:'Riega el huerto del jardín'},
 {k:'cosecha',n:1,t:'Cosecha algo del huerto'},
 {k:'reto',n:1,t:'Pelea un reto contra un amigo'}
];
const MIS=Object.fromEntries(MISSIONS.map(m=>[m.k,m]));
const MIS_COINS=15,MIS_BONUS=25;
// rasgos al azar: el mismo rival puede salir distinto cada vez
const TRAITS=[
 {id:'furia',s:'con furia',d:'pega más fuerte',hp:1,atk:1.2,bon:4},
 {id:'armadura',s:'con armadura',d:'aguanta más golpes',hp:1.3,atk:1,bon:5},
 {id:'turbo',s:'turbo',d:'a veces esquiva tus poderes',hp:1,atk:1,bon:5,dodge:.2},
 {id:'gigante',s:'gigante',d:'grande y duro',hp:1.2,atk:1.1,bon:6,sc:1.18},
 {id:'mini',s:'mini',d:'chiquito pero molesto',hp:.8,atk:.9,bon:2,sc:.8}
];
/* Casa: cada mascota tiene la suya. El living viene incluido; el resto se compra. */
const ROOMS=[
 {id:'living',n:'Living',p:0,col:'#e9b6a0',d:'Platos, cama, arenero y tus cuadros.'},
 {id:'jardin',n:'Jardín',p:150,col:'#6fbf5a',d:'Pasto, flores y mariposas. Sube el ánimo.'},
 {id:'cocina',n:'Cocina',p:180,col:'#f2c230',d:'Siempre cae algo rico del mesón: no le baja tanto el hambre.'},
 {id:'dormitorio',n:'Dormitorio',p:200,col:'#7d8fd6',d:'Una cama grande: de noche duerme ahí y recupera más energía.'},
 {id:'juegos',n:'Sala de juegos',p:250,col:'#e84f6a',d:'Torre para trepar y piscina de pelotas. Sube el ánimo.'},
 {id:'terraza',n:'Terraza',p:300,col:'#3d7dca',d:'Sol, plantas y vista a la ciudad. Mejora la salud.'}
];
const ROOM=Object.fromEntries(ROOMS.map(r=>[r.id,r]));
const HSTYLES=[
 {n:'Durazno',w:['#e9b6a0','#dfa48d'],f:['#a86f47','#8c5634']},
 {n:'Menta',w:['#bfe3cf','#a6d3bb'],f:['#9a7a55','#7f6140']},
 {n:'Cielo',w:['#bcd8ef','#a3c5e3'],f:['#b08a63','#93704c']},
 {n:'Lavanda',w:['#d8c8ec','#c5b1e0'],f:['#8f6a55','#755444']},
 {n:'Limón',w:['#f3e2a0','#e8d184'],f:['#a5764e','#8a5e3a']},
 {n:'Gris perla',w:['#dcdcdc','#c9c9cc'],f:['#7d6a5c','#64544a']}
];
const MAXFUT=3,FUT_SHOTS=5,MAXHUESO=3,HUESO_ROUNDS=3,WALK_H=3;
const DOG_POWERS={bola:'Sacudida de pelos',ronroneo:'Lengüetazo sanador',sonico:'Ladrido sónico',laser:'Mirada de cachorro'};
const pwName=p=>isDog(C)&&DOG_POWERS[p.id]||p.t;
const levelOf=c=>Math.min(10,1+Math.floor((c.xp||0)/60));
const GLYPH={
 arena:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 futbol:'<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/><path d="M12 7V3M16 10l4-1M14.5 14.5l2.5 3.5M9.5 14.5L7 18M8 10L4 9"/>',
 snack:'<path d="M3 12c4-5 10-5 14 0-4 5-10 5-14 0z"/><path d="M17 12l4-3v6z"/><circle cx="7" cy="11" r=".8"/>',
 galleta:'<circle cx="12" cy="12" r="8"/><circle cx="9" cy="10" r="1"/><circle cx="14" cy="9" r="1"/><circle cx="13" cy="14" r="1"/><circle cx="9" cy="15" r=".8"/>',
 pelota:'<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4v16"/>',
 ruleta:'<circle cx="12" cy="13" r="8.5"/><path d="M12 4.5v17M3.5 13h17M6 7l12 12M18 7 6 19"/><path d="M10 1.5h4L12 4.5z"/>',
 sorpresa:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="8.5" cy="15.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/>',
 memo:'<rect x="3" y="3" width="8.5" height="11" rx="1.6"/><rect x="12.5" y="10" width="8.5" height="11" rx="1.6"/><path d="M7.2 7v3M16.8 14v3"/>',
 vasos:'<path d="M5.5 6h5l2 12h-9zM15.5 6h3l2.5 12h-6"/><circle cx="12.5" cy="20" r="1.4"/>',
 cepillo:'<rect x="3" y="8" width="13" height="5" rx="2"/><path d="M16 10.5h5M5 13v5M8 13v5M11 13v5M14 13v4"/>',
 golos:'<path d="M9 4c-2 0-3 1.5-3 3s1 3 3 3 3-1.5 3-3"/><path d="M6 7H3M12 7h3"/><path d="M15 13l1.5 3 3.3.4-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3L10.2 16.4l3.3-.4z"/>',
 bano:'<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 19l-1 2M17 19l1 2"/><circle cx="15" cy="8" r="1.4"/><circle cx="18" cy="5" r="1"/>',
 huerto:'<path d="M3 20h18"/><path d="M7 20v-6M7 14c-3 0-4-2-4-4 3 0 4 2 4 4zM7 14c3 0 4-2 4-4-3 0-4 2-4 4z"/><path d="M16 20v-9M16 11c0-3 2-5 5-5 0 3-2 5-5 5zM16 13c0-2-2-4-4-4 0 2 2 4 4 4z"/>',
 reto:'<path d="M4 20L15 9M15 9l2-6 4 4-6 2M20 20L9 9M9 9L7 3 3 7l6 2"/><path d="M6 16l2 2M18 16l-2 2"/>',
 gatera:'<path d="M12 21V9"/><path d="M12 13c-4 0-6-3-6-6 4 0 6 3 6 6zM12 11c4 0 6-3 6-6-4 0-6 3-6 6z"/>',
 zanahoria:'<path d="M5 19L15 9l2 2L7 21z"/><path d="M15 9c0-3 1-5 3-6M17 11c3 0 5-1 5-3M16 10l4-4"/>',
 frutilla:'<path d="M12 21c-5-3-7-7-6-10 1-2 3-3 6-3s5 1 6 3c1 3-1 7-6 10z"/><path d="M9 6l3 2 3-2M12 8V4"/><circle cx="10" cy="13" r=".6"/><circle cx="14" cy="13" r=".6"/><circle cx="12" cy="16" r=".6"/>',
 girasol:'<circle cx="12" cy="9" r="3"/><path d="M12 3v2M12 13v2M6 9h2M16 9h2M8 5l1.4 1.4M14.6 12.6 16 14M8 13l1.4-1.4M14.6 5.4 16 4"/><path d="M12 15v6M12 18c-2-1-3-1-4 0"/>',
 flotador:'<circle cx="12" cy="13" r="7"/><circle cx="12" cy="13" r="3"/><path d="M6 9l3 2M18 9l-3 2M12 6v3"/>',
 reno:'<path d="M8 10L5 3M5 6L3 5M16 10l3-7M19 6l2-1"/><circle cx="12" cy="15" r="6"/><circle cx="12" cy="17" r="1.6"/>',
 hongo:'<path d="M3 12a9 7 0 0 1 18 0z"/><path d="M9 12v8h6v-8"/><circle cx="9" cy="8" r="1"/><circle cx="15" cy="9" r="1"/>',
 oso:'<circle cx="12" cy="13" r="7"/><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="15" r="1.5"/>',
 abeja:'<ellipse cx="12" cy="14" rx="5" ry="7"/><path d="M7 12h10M7 16h10"/><path d="M10 7L8 3M14 7l2-4"/><ellipse cx="4.5" cy="10" rx="2.5" ry="2"/><ellipse cx="19.5" cy="10" rx="2.5" ry="2"/>',
 huaso:'<ellipse cx="12" cy="15" rx="10" ry="3"/><path d="M7 15c0-6 2-8 5-8s5 2 5 8"/><path d="M7 12h10"/>',
 calabaza:'<ellipse cx="12" cy="14" rx="9" ry="7"/><path d="M12 7V4l2-1"/><path d="M8 12l1.5 1.5L11 12M13 12l1.5 1.5L16 12M9 17h6"/>',
 raton:'<ellipse cx="11" cy="14" rx="7" ry="4.5"/><circle cx="6" cy="9" r="2.2"/><path d="M18 14c3 0 3-4 5-3"/>',
 catnip:'<path d="M12 21V9"/><path d="M12 13c-4 0-6-3-6-6 4 0 6 3 6 6zM12 11c4 0 6-3 6-6-4 0-6 3-6 6z"/>',
 laser:'<rect x="3" y="10" width="11" height="4" rx="2"/><path d="M14 12h3"/><circle cx="20" cy="12" r="1.6"/>',
 camaP:'<ellipse cx="12" cy="15" rx="9" ry="4"/><path d="M3 15c0-4 4-6 9-6s9 2 9 6"/>',
 rascador:'<path d="M10 4h4v15h-4zM6 19h12M7 4h10"/><path d="M10 8h4M10 11h4M10 14h4"/>',
 fuente:'<path d="M5 15h14l-2 5H7z"/><path d="M12 15V9c0-2 3-3 4-1"/>',
 comedero:'<rect x="8" y="3" width="8" height="12" rx="2"/><path d="M5 15h14l-2 5H7z"/>',
 panuelo:'<path d="M4 6c5 2 11 2 16 0l-8 14z"/>',
 collar:'<path d="M4 8c4 5 12 5 16 0"/><circle cx="12" cy="15" r="2.5"/>',
 mono:'<path d="M12 12L4 7v10zM12 12l8-5v10z"/><circle cx="12" cy="12" r="1.6"/>',
 gorro:'<path d="M5 16c0-6 3-9 7-9s7 3 7 9z"/><path d="M4 16h16v3H4z"/><circle cx="12" cy="5" r="2"/>',
 lentes:'<rect x="3" y="9" width="7" height="6" rx="2.5"/><rect x="14" y="9" width="7" height="6" rx="2.5"/><path d="M10 11h4"/>',
 coronasol:'<circle cx="12" cy="13" r="5"/><path d="M12 5V2M5 8L3 6M19 8l2-2M4 14H1M23 14h-3M8 13c2-2 6-2 8 0M9 16c2-2 4-2 6 0"/>',
 corona:'<path d="M4 18l-1-11 5 4 4-7 4 7 5-4-1 11z"/>',
 pluma:'<path d="M5 19c6-1 12-7 14-15-8 2-14 8-14 15z"/><path d="M5 19l8-8"/>',
 palo:'<path d="M3 18L20 6"/><path d="M11 12.5l-1-4M15 9.6l3 1"/>',
 hueso:'<path d="M7 9.5a2.2 2.2 0 1 1 1.6-3.6L16 13.4a2.2 2.2 0 1 1 1.2 3.5 2.2 2.2 0 1 1-3.6 1.6L6.2 11a2.2 2.2 0 0 1 .8-1.5z"/>',
 paseo:'<circle cx="7" cy="5" r="2"/><path d="M7 7v6l-2 7M7 13l3 7M7 9l4 2"/><path d="M11 11c3 0 5 2 6 5"/><ellipse cx="18.5" cy="17.5" rx="3" ry="2"/><path d="M20.5 15.8l.8-2"/>',
 burbujas:'<circle cx="9" cy="14" r="5"/><circle cx="17" cy="7" r="3.5"/><circle cx="17" cy="17" r="2"/><path d="M7 12a2 2 0 0 1 2-2"/>',
 tira:'<path d="M2 14c4-3 6 3 10 0s6 3 10 0"/><rect x="9.5" y="10" width="5" height="8" rx="1"/>',
 trucos:'<path d="M12 3l2.4 5 5.6.8-4 3.9.9 5.6L12 15.6 7.1 18.3l.9-5.6-4-3.9 5.6-.8z"/>',
 cajas:'<path d="M3 9l9-5 9 5v9l-9 4-9-4z"/><path d="M3 9l9 4 9-4M12 13v9"/>',
 polilla:'<path d="M12 7v12"/><path d="M12 10C8 4 3 6 4 11c1 3 5 3 8 1zM12 10c4-6 9-4 8 1-1 3-5 3-8 1zM12 14c-3 0-6 2-5 5 2 1 4-1 5-3zM12 14c3 0 6 2 5 5-2 1-4-1-5-3z"/><path d="M11 6L9 3M13 6l2-3"/>',
 bufanda:'<path d="M4 8c5 3 11 3 16 0v3c-5 3-11 3-16 0z"/><path d="M14 12l2 9h-4l-1-8"/>',
 jockey:'<path d="M4 15c0-6 3-9 8-9s8 3 8 9z"/><path d="M14 15h8"/><circle cx="12" cy="5" r="1"/>',
 parque:'<circle cx="12" cy="9" r="5"/><path d="M12 14v7M8 21h8"/>',
 playa:'<path d="M3 20c3-2 6-2 9 0s6 2 9 0"/><path d="M12 17V6"/><path d="M4 8c2-4 14-4 16 0z"/>',
 cerro:'<path d="M2 20l7-11 4 6 3-4 6 9z"/><path d="M9 9V4l4 1.5L9 7"/>',
 feria:'<path d="M4 10l2-5h12l2 5"/><path d="M4 10c0 1.5 1.3 2.5 2.7 2.5S9.3 11.5 9.3 10c0 1.5 1.3 2.5 2.7 2.5s2.7-1 2.7-2.5c0 1.5 1.3 2.5 2.7 2.5S20 11.5 20 10"/><path d="M6 12.5V20h12v-7.5"/>',
 concha:'<path d="M12 20L4 10a9 9 0 0 1 16 0z"/><path d="M12 20L8 9M12 20V8M12 20l4-11"/>',
 pina:'<ellipse cx="12" cy="13" rx="5" ry="7"/><path d="M8 10l4 3 4-3M8 15l4 3 4-3M12 6V3"/>',
 iman:'<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4z"/><path d="M6 8h4M14 8h4"/>',
 living:'<path d="M4 12v6h16v-6"/><path d="M6 12V8h12v4"/><path d="M4 18v2M20 18v2"/>',
 jardin:'<circle cx="12" cy="8" r="3"/><path d="M12 11v10M12 17c-3 0-5-2-5-4 3 0 5 2 5 4zM12 15c3 0 5-2 5-4-3 0-5 2-5 4z"/>',
 cocina:'<path d="M5 10h14v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/><path d="M3 10h18M9 7c0-1 1-2 3-2s3 1 3 2"/>',
 dormitorio:'<path d="M3 18V8M3 14h18v4M21 18v-4a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="11" r="1.6"/>',
 juegos:'<path d="M8 21V6M16 21V10M4 6h8M12 10h8M3 21h18"/><circle cx="16" cy="15" r="2"/>',
 terraza:'<circle cx="17" cy="6" r="2.5"/><path d="M3 21v-9h4v9M9 21V9h5v12M15 21v-6h5v6M2 21h20"/>'
};

/* Clima: cambia cada 6 horas según la estación (hemisferio sur). Probabilidades por mes: sol, nubes, lluvia, nieve. */
const WX={sol:'Despejado',nubes:'Nublado',lluvia:'Lluvia',nieve:'Nieve',tormenta:'Tormenta'};
const WXK=['sol','nubes','lluvia','nieve','tormenta'];
const WXP=[[.72,.2,.07,0,.01],[.72,.2,.07,0,.01],[.6,.25,.13,0,.02],[.45,.3,.21,0,.04],[.38,.3,.26,0,.06],[.3,.27,.26,.1,.07],[.3,.27,.26,.1,.07],[.33,.27,.27,.08,.05],[.45,.3,.22,0,.03],[.55,.3,.13,0,.02],[.62,.25,.12,0,.01],[.72,.2,.07,0,.01]];
const wetWx=w=>w==='lluvia'||w==='tormenta';
/* estaciones del hemisferio sur (Chile) y fiestas que adornan la casa */
const SEASONS={verano:'Verano',otono:'Otoño',invierno:'Invierno',primavera:'Primavera'};
const seasonOf=t=>{const m=new Date(t).getMonth();return m===11||m<2?'verano':m<5?'otono':m<8?'invierno':'primavera'};
const festOf=t=>{const d=new Date(t),m=d.getMonth(),n=d.getDate();return m===11?'navidad':(m===8&&n>=10&&n<=20)?'patrias':''};
/* ayuda de cada porcentaje: qué lo sube y qué lo baja */
const STAT_TIPS={
  food:{up:'Sube con el botón Comida (llena el plato y va a comer), los snacks y galletas de la tienda, la cocina y la feria. El comedero automático rellena el plato solo.',dn:'Baja con el tiempo (más lento mientras duerme) y más si tiene dolor de guatita.'},
  water:{up:'Sube con el botón Agua (llena el bebedero). La fuente de agua de la tienda hace que rinda el doble.',dn:'Baja con el tiempo, y más en paseos, salidas y juegos.'},
  mood:{up:'Sube al acariciarlo (sin exagerar), con los juegos, paseos y salidas, el jardín, la sala de juegos, el rascador, cepillarlo, la radio del living, los cumpleaños y al tocar cosas de la casa. Después de un trueno, acarícialo para calmarlo.',dn:'Baja si pasa solo mucho rato, con hambre o sed, con {caja} sucio, enfermo, con lluvia o tormenta afuera, o si lo despiertas de noche.'},
  energy:{up:'Sube durmiendo: de noche, con el botón Dormir (siesta) o en el dormitorio. La cama acolchada ayuda más.',dn:'Baja mientras está despierto, y más al jugar, pasear, salir y pelear en la arena.'},
  clean:{up:'Sube con el botón {Caja}: limpiarlo lo deja en 100% (y también le sube el ánimo).',dn:'Baja cada vez que come, bebe y hace popó.'},
  health:{up:'Sube con comida y agua sobre 35%, {caja} limpio, el veterinario, cepillarlo, un baño (también quita las pulgas), la terraza, los paseos y las salidas.',dn:'Baja si está enfermo o herido, o si la comida o el agua están casi en cero.'}
};
/* secretos escondidos: cada uno da 10 monedas la primera vez */
const EGGS={disco:'Fiesta disco',deseo:'Estrella fugaz',obra:'Obra de arte',miau:'Palabra mágica',once:'Las 11:11',aniv:'Aniversario de Gatoworld'};
const EGG_HINTS={disco:'Toca muchas veces el nombre de tu mascota, bien rápido.',deseo:'De noche, toca la ventana del living varias veces.',obra:'El cuadro del living esconde algo si lo tocas mucho.',miau:'Hay palabras que no son códigos… prueba con lo que dice tu mascota.',once:'Mira el reloj justo a las 11:11.',aniv:'Vuelve el 20 de diciembre, el cumpleaños de Gatoworld.'};
// palabras secretas: igual que los códigos, aquí solo va su huella SHA-256
const SECRET_WORDS={'def0d045bfea89d9d3c70e269d99bfbf1c39c095df2656b10c388f0ef149b143':1,'cebee7111fff0027397dc636a3060dbc49c232d32810b2b01f4d97740bfe9903':1,'27848da23ba76ab1378aeda21a4a8bb5a06ca808e2ef8eda286575f5c6298205':1,'a2dec9fb954680d1f34cce5a16229b2a67e3298c87d24008b5d1837d17deffa0':1};
/* Salidas: una vez al día por lugar. sv = recuerdo de la primera vez. Coordenadas del mapa de 200x130. */
const TRIPS=[
 {id:'playa',t:'Playa',n:'la playa',a:'a la playa',de:'de la playa',p:20,e:30,sv:'concha',d:'Arena, olas y gaviotas: sube mucho el ánimo.',g:{mood:26,health:3,xp:10},st:[
  {x:20,y:112,d:'llegó en micro a la playa'},
  {n:'el muelle',x:58,y:34,d:'mira los botes desde el muelle'},
  {n:'la orilla',x:118,y:70,d:'corre escapando de las olas'},
  {n:'el castillo de arena',x:60,y:94,d:'ayuda a hacer un castillo de arena'},
  {n:'el quitasol',x:96,y:104,d:'descansa bajo el quitasol'},
  {n:'las rocas',x:150,y:92,d:'busca cangrejitos en las rocas'},
  {n:'la heladería',x:172,y:118,d:'pide un poquito de helado'}]},
 {id:'cerro',t:'Cerro',n:'el cerro',a:'al cerro',de:'del cerro',p:15,e:40,sv:'pina',d:'Caminata con vista: cansa harto, pero da salud y experiencia.',g:{mood:18,health:8,xp:14},st:[
  {x:20,y:118,d:'empieza la caminata'},
  {n:'el sendero',x:52,y:98,d:'sube por el sendero'},
  {n:'el arroyo',x:30,y:74,d:'toma agua fresca en el arroyo'},
  {n:'el bosque',x:96,y:58,d:'huele los pinos del bosque'},
  {n:'el mirador',x:132,y:44,d:'mira la ciudad desde el mirador'},
  {n:'la cumbre',x:166,y:22,d:'¡llegó a la cumbre!'}]},
 {id:'feria',t:'Feria',n:'la feria',a:'a la feria',de:'de la feria',p:25,e:25,sv:'iman',d:'Olores ricos, gente amable y algo para picotear.',g:{mood:22,health:0,xp:8,food:12},st:[
  {x:12,y:67,d:'llega a la feria'},
  {n:'las frutas',x:40,y:56,d:'huele las frutas'},
  {n:'el pescado',x:100,y:56,d:'mira el puesto de pescado (¡mmm!)'},
  {n:'las empanadas',x:160,y:56,d:'le regalan un pedacito de empanada'},
  {n:'las flores',x:60,y:80,d:'pasea entre las flores'},
  {n:'los juguetes',x:140,y:80,d:'mira los juguetes'}]}
];
const TRIP=Object.fromEntries(TRIPS.map(t=>[t.id,t]));
const SOUV={concha:'Concha de mar',pina:'Piña del cerro',iman:'Imán de la feria'};
/* Álbum: cada foto guarda cómo se veía la escena (no una imagen), así ocupa muy poco. */
const MAXPHOTOS=18,MONTH=30*864e5;
const PHOTO_POSES=['sleep','happy','play','roll','tilt','pounce','stalk','eat','drink','groom','scratch','snack','read','bat','annoyed','sneeze'];

let G=null,C=null,pickCoat='naranja';
const cat=$('cat');

/* ================= guardar y validar ================= */
function save(){
  if(!G) return;
  G.saved=Date.now();
  try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}
}
function loadLocal(){
  try{const t=localStorage.getItem(KEY);return t&&t.length<400000?JSON.parse(t):null}catch(e){return null}
}
const has=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
const num=(v,d,lo,hi)=>(typeof v==='number'&&isFinite(v))?Math.min(hi,Math.max(lo,v)):d;
const cleanName=v=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,18):'';
const isId=v=>typeof v==='string'&&/^[a-z0-9]{8}$/.test(v);
function newId(){
  const a=new Uint8Array(8);crypto.getRandomValues(a);
  return Array.from(a,x=>'abcdefghijklmnopqrstuvwxyz0123456789'[x%36]).join('');
}
const emptyWear=()=>({neck:'',head:'',eyes:'',body:'',cost:''});
function cleanWear(w){
  const d=emptyWear();w=w&&typeof w==='object'?w:{};
  for(const[s] of SLOTS) d[s]=has(ITEM,w[s])&&ITEM[w[s]].k===s?w[s]:'';
  return d;
}
function newCat(name,coat,id){
  return {id,name,coat,born:Date.now(),food:75,water:75,mood:80,energy:70,health:100,litter:5,bowlF:60,bowlW:80,
    nap:false,neglect:0,gone:false,goneAt:0,careH:0,winH:0,autoAt:0,nip:'',sick:'',sickH:0,xp:0,walkAt:0,num:10,wear:emptyWear(),house:newHouse(id),moves:[],wake:0,napTo:0,bdayK:0,czD:''};
}
// cada mascota parte con un color de casa distinto
function newHouse(id){return {rooms:['living'],room:'living',style:(Math.max(1,id||1)-1)%HSTYLES.length}}
function fixHouse(h,id){
  const d=newHouse(id);
  if(!h||typeof h!=='object'||Array.isArray(h)) return d;
  if(Array.isArray(h.rooms)) for(const r of h.rooms.slice(0,ROOMS.length*2)) if(has(ROOM,r)&&!d.rooms.includes(r)) d.rooms.push(r);
  d.room=d.rooms.includes(h.room)?h.room:'living';
  d.style=Math.round(num(h.style,d.style,0,HSTYLES.length-1));
  return d;
}
function newGame(){
  return {v:2,pid:newId(),coins:DAILY,lastDaily:'',own:{},snacks:0,cookies:0,frames:[],portraits:[],friends:[],redeemed:[],
    cats:[],active:0,nextId:1,sleepFrom:22,sleepTo:7,sound:true,speed:1,offset:0,bDay:'',bWins:0,dex:{},fDay:'',fWins:0,fBest:0,gBest:0,hDay:'',hWins:0,mis:null,cc:[],photos:[],trips:null,souv:[],eggs:[],spin:null,mg:null,pkg:null,seedAt:0,aves:[],golB:0,huerto:hNew(),adv:'',gol:{b:0,w:{barrio:0,estadio:0,clasico:0}},pz:{d:'',c:{},k:[],p:[]},liga:null,rDay:'',rWins:0,nDay:'',nSeen:'',relSeen:APP_VERSION,log:[],saved:Date.now()};
}
function fixCat(c,id){
  if(!c||typeof c!=='object'||Array.isArray(c)) return null;
  const name=cleanName(c.name); if(!name) return null;
  const t=Date.now(),d=newCat(name,has(COATS,c.coat)?c.coat:'naranja',Math.round(num(c.id,id,1,1e6)));
  d.born=num(c.born,t,0,t);
  for(const k in DEF) d[k]=num(c[k],DEF[k],0,100);
  d.nap=c.nap===true; d.gone=c.gone===true;
  d.neglect=num(c.neglect,0,0,ESCAPE_H); d.goneAt=num(c.goneAt,0,0,t+864e6);
  d.careH=num(c.careH,0,0,12); d.winH=num(c.winH,0,0,12); d.autoAt=num(c.autoAt,0,0,t+864e8);
  d.nip=typeof c.nip==='string'&&/^\d{4}-\d\d-\d\d$/.test(c.nip)?c.nip:'';
  d.czD=typeof c.czD==='string'&&/^\d{4}-\d\d-\d\d$/.test(c.czD)?c.czD:'';
  d.sick=has(ILL,c.sick)?c.sick:''; d.sickH=d.sick?num(c.sickH,0,0,1e5):0;
  d.xp=Math.floor(num(c.xp,0,0,1e6));
  d.walkAt=num(c.walkAt,0,0,t+864e8);d.brushAt=num(c.brushAt,0,0,t+864e8);d.bathAt=num(c.bathAt,0,0,t+864e8);
  d.num=Math.round(num(c.num,10,0,99));
  d.wear=cleanWear(c.wear);
  d.house=fixHouse(c.house,d.id);
  // ataques comprados: solo los de su especie, sin repetir
  d.moves=(Array.isArray(c.moves)?c.moves:[]).slice(0,MOVES.length*2).filter((m,i,a)=>has(MOVE,m)&&moveFits(MOVE[m],d)&&a.indexOf(m)===i);
  d.wake=num(c.wake,0,0,t+864e8); d.napTo=num(c.napTo,0,0,t+864e8);
  // cumpleaños ya celebrados (en meses); una partida antigua parte desde hoy, sin cumpleaños atrasados
  const mo=Math.floor(Math.max(0,t-d.born)/MONTH);
  d.bdayK=has(c,'bdayK')?Math.floor(num(c.bdayK,mo,0,1e4)):mo;
  return d;
}
function fixLog(l,t){
  return (Array.isArray(l)?l:[]).slice(-40).filter(e=>e&&typeof e.m==='string').map(e=>({t:num(e.t,t,0,t+864e8),m:e.m.slice(0,140)}));
}
function fixFriend(o){
  if(!o||typeof o!=='object'||Array.isArray(o)) return null;
  const n=cleanName(o.n); if(!isId(o.p)||!n) return null;
  const f={p:o.p,n,c:has(COATS,o.c)?o.c:'naranja',w:cleanWear(o.w),u:Math.round(num(o.u,10,0,99)),fs:{},at:num(o.at,Date.now(),0,Date.now()+864e8)};
  if(o.fs&&typeof o.fs==='object'&&!Array.isArray(o.fs)) for(const k of Object.keys(o.fs).slice(0,MAXCATS*3)) if(/^\d{1,7}$/.test(k)) f.fs[k]=num(o.fs[k],0,0,100);
  // retos: nivel y ataques de su mascota (solo ataques de su especie), y cuántos le ganaste o perdiste
  f.l=Math.round(num(o.l,0,0,10));
  f.m=f.l?(Array.isArray(o.m)?o.m:[]).slice(0,MOVES.length*2).filter((m,i,a)=>has(MOVE,m)&&(MOVE[m].sp==='d')===isDogCoat(f.c)&&a.indexOf(m)===i):[];
  f.g=Math.floor(num(o.g,0,0,99999));f.gd=['barrio','estadio','clasico'].includes(o.gd)?o.gd:'barrio'; // su marca en Gol de Michi
  f.rw=Math.floor(num(o.rw,0,0,9999));f.rl=Math.floor(num(o.rl,0,0,9999));
  return f;
}
function fixGame(g){
  if(!g||typeof g!=='object'||Array.isArray(g)) return null;
  const t=Date.now(),n=newGame();
  for(const k of['sleepFrom','sleepTo']) n[k]=Math.round(num(g[k],n[k],0,23));
  n.sound=g.sound!==false; n.offset=num(g.offset,0,-864e8,864e8);
  n.speed=SPEEDS.includes(g.speed)?g.speed:(g.fast===true?60:1);
  n.saved=num(g.saved,t,0,t); n.log=fixLog(g.log,t);
  if(g.v!==2){                         // partida antigua de un solo gato
    const c=fixCat(g,1); if(!c) return null;
    c.wear=emptyWear();
    n.cats=[c];n.active=1;n.nextId=2;n.coins=0;n.lastDaily='';n.relSeen='';
    return n;
  }
  if(isId(g.pid)) n.pid=g.pid;
  n.coins=Math.floor(num(g.coins,0,0,1e7));
  n.lastDaily=typeof g.lastDaily==='string'&&/^\d{4}-\d\d-\d\d$/.test(g.lastDaily)?g.lastDaily:'';
  const own=g.own&&typeof g.own==='object'?g.own:{};
  for(const x of SHOP) if(x.k!=='use'&&x.k!=='cookie'&&own[x.id]===true) n.own[x.id]=true;
  n.snacks=Math.floor(num(g.snacks,0,0,999)); n.cookies=Math.floor(num(g.cookies,0,0,999));
  n.bDay=typeof g.bDay==='string'&&/^\d{4}-\d\d-\d\d$/.test(g.bDay)?g.bDay:'';
  n.bWins=Math.floor(num(g.bWins,0,0,MAXBATTLE));
  n.fDay=typeof g.fDay==='string'&&/^\d{4}-\d\d-\d\d$/.test(g.fDay)?g.fDay:'';
  n.relSeen=RELEASES.some(r=>r.v===g.relSeen)?g.relSeen:'';
  for(const k of['nDay','nSeen']) n[k]=typeof g[k]==='string'&&/^\d{4}-\d\d-\d\d$/.test(g[k])?g[k]:'';
  n.fWins=Math.floor(num(g.fWins,0,0,MAXFUT)); n.fBest=Math.floor(num(g.fBest,0,0,FUT_SHOTS)); n.gBest=Math.floor(num(g.gBest,0,0,FUT_SHOTS));
  n.hDay=typeof g.hDay==='string'&&/^\d{4}-\d\d-\d\d$/.test(g.hDay)?g.hDay:'';
  n.hWins=Math.floor(num(g.hWins,0,0,MAXHUESO));
  n.mis=fixMis(g.mis);
  n.photos=(Array.isArray(g.photos)?g.photos:[]).slice(-MAXPHOTOS).map(p=>fixPhoto(p,t)).filter(Boolean);
  n.souv=(Array.isArray(g.souv)?g.souv:[]).filter((s,i,a)=>has(SOUV,s)&&a.indexOf(s)===i);
  n.eggs=(Array.isArray(g.eggs)?g.eggs:[]).filter((s,i,a)=>has(EGGS,s)&&a.indexOf(s)===i);
  const okD=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x);
  if(g.spin&&okD(g.spin.d)) n.spin={d:g.spin.d,u:Math.floor(num(g.spin.u,0,0,20)),b:Math.floor(num(g.spin.b,0,0,10))};
  n.seedAt=num(g.seedAt,0,0,t+864e8);n.golB=Math.floor(num(g.golB,0,0,999));
  n.aves=(Array.isArray(g.aves)?g.aves:[]).filter((s,i,a)=>has(BIRD,s)&&a.indexOf(s)===i);
  n.huerto=fixHuerto(g.huerto,t);
  n.adv=typeof g.adv==='string'&&/^[1-3]{0,100}$/.test(g.adv)?g.adv:''; // una estrella (1 a 3) por nivel superado
  if(g.gol&&typeof g.gol==='object'){n.gol.b=Math.floor(num(g.gol.b,0,0,99999));const w=g.gol.w&&typeof g.gol.w==='object'?g.gol.w:{};for(const k in n.gol.w)n.gol.w[k]=Math.floor(num(w[k],0,0,9999))}
  n.pz=fixPz(g.pz);n.liga=fixLiga(g.liga);
  n.rDay=okD(g.rDay)?g.rDay:'';n.rWins=Math.floor(num(g.rWins,0,0,MAXRETO));
  if(g.mg&&okD(g.mg.d)) n.mg={d:g.mg.d,n:Math.floor(num(g.mg.n,0,0,99))};
  if(g.pkg&&okD(g.pkg.d)) n.pkg={d:g.pkg.d,at:num(g.pkg.at,0,0,t+864e8),o:g.pkg.o===true};
  if(g.trips&&typeof g.trips==='object'&&typeof g.trips.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(g.trips.d)&&Array.isArray(g.trips.l))
    n.trips={d:g.trips.d,l:g.trips.l.filter((x,i,a)=>has(TRIP,x)&&a.indexOf(x)===i)};
  n.cc=(Array.isArray(g.cc)?g.cc:[]).filter((h,i,a)=>typeof h==='string'&&has(COIN_CODES,h)&&a.indexOf(h)===i);
  if(g.dex&&typeof g.dex==='object'&&!Array.isArray(g.dex)) for(const e of ENEMIES) if(has(g.dex,e.id)){const v=Math.floor(num(g.dex[e.id],0,0,9999));if(v)n.dex[e.id]=v}
  const fseen=new Set();
  n.friends=(Array.isArray(g.friends)?g.friends:[]).slice(0,MAXFRIENDS).map(fixFriend).filter(f=>f&&!fseen.has(f.p+f.n)&&fseen.add(f.p+f.n));
  n.redeemed=(Array.isArray(g.redeemed)?g.redeemed:[]).filter(isId).slice(-300);
  const seen=new Set();
  n.cats=(Array.isArray(g.cats)?g.cats:[]).slice(0,MAXCATS).map((c,i)=>fixCat(c,i+1)).filter(c=>c&&!seen.has(c.id)&&seen.add(c.id));
  for(const c of n.cats) for(const[s] of SLOTS) if(c.wear[s]&&!n.own[c.wear[s]]) c.wear[s]='';
  const ids=new Set(n.cats.map(c=>c.id));
  n.portraits=(Array.isArray(g.portraits)?g.portraits:[]).filter((x,i,a)=>ids.has(x)&&a.indexOf(x)===i);
  n.frames=(Array.isArray(g.frames)?g.frames:[]).filter((f,i,a)=>frameOk(n,f)&&a.indexOf(f)===i).slice(0,MAXFRAMES);
  n.nextId=n.cats.reduce((m,c)=>Math.max(m,c.id),0)+1;
  n.active=n.cats.some(c=>c.id===g.active)?g.active:(n.cats[0]?n.cats[0].id:0);
  return n;
}

// premios de los minijuegos: día y cuántos van, claves ya cobradas y pendientes de confirmar con la cuenta
const PZK=/^[\w:-]{4,60}$/;
function fixPz(z){
  const n={d:'',c:{},k:[],p:[]};if(!z||typeof z!=='object'||Array.isArray(z)) return n;
  if(typeof z.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(z.d)) n.d=z.d;
  for(const t of['gol','liga','titulo']) if(z.c&&typeof z.c==='object') n.c[t]=Math.floor(num(z.c[t],0,0,99));
  n.k=(Array.isArray(z.k)?z.k:[]).filter(x=>typeof x==='string'&&PZK.test(x)).slice(-200);
  n.p=(Array.isArray(z.p)?z.p:[]).filter(x=>x&&['gol','liga','titulo'].includes(x.t)&&typeof x.k==='string'&&PZK.test(x.k)&&Number.isInteger(x.m)&&x.m>0&&x.m<=400).slice(-20).map(x=>({t:x.t,k:x.k,m:x.m}));
  return n;
}
// La Liga: valida la forma de lo guardado; los equipos se revisan contra equipos.json al abrir el juego
function fixLiga(l){
  const ob=x=>!!x&&typeof x==='object'&&!Array.isArray(x),FO=['4-4-2','4-3-3','4-2-3-1','3-5-2','5-3-2','3-4-3'],PL=['defensivo','equilibrado','ofensivo'],JU=['tiro','pase','regate'],
    eq=x=>typeof x==='string'&&/^[a-z]{2,16}$/.test(x),de=(x,a,d)=>a.includes(x)?x:d,ar=(x,n)=>(Array.isArray(x)?x:[]).slice(0,n),it=(x,d,a,b)=>Math.round(num(x,d,a,b)),TF=Date.now()+864e6;
  if(!ob(l)||l.v!==1||!isId(l.s)||!ob(l.j)||!ob(l.j.hab)) return null;
  const nm=cleanName(l.j.n),op=ar(l.op,2).filter(eq);if(!nm||op.length!==2) return null;
  const n={v:1,s:l.s,n:it(l.n,1,1,9999),fic:l.fic===true,op,eq:op.includes(l.eq)?l.eq:'',j:{n:nm,num:it(l.j.num,10,1,99),pos:de(l.j.pos,['arq','def','vol','del'],'del'),pie:de(l.j.pie,['derecho','zurdo'],'derecho'),hab:{}},
    f:de(l.f,FO,'4-4-2'),p:de(l.p,PL,'equilibrado'),x:{},cans:num(l.cans,0,0,1),res:[],dia:typeof l.dia==='string'&&/^\d{4}-\d\d-\d\d$/.test(l.dia)?l.dia:'',hoy:it(l.hoy,0,0,5),pick:it(l.pick,0,0,1),pm:null,fin:it(l.fin,0,0,16),copa:null,tro:[],deb:[]};
  for(const k of['tiro','pase','velocidad','defensa','resistencia']) n.j.hab[k]=it(l.j.hab[k],50,1,90);
  if(ob(l.x)) for(const f of FO) if(Array.isArray(l.x[f])&&l.x[f].length===11&&l.x[f].every(p=>Array.isArray(p)&&p.length===2)) n.x[f]=l.x[f].map(p=>[it(p[0],50,6,94),it(p[1],50,8,92)]);
  for(const r of ar(l.res,15)){if(typeof r!=='string'||!/^[0-9a-f]{16}$/.test(r)) break;n.res.push(r)}
  if(n.res.length<15) n.fin=0;
  n.deb=ar(l.deb,20).filter(x=>ob(x)&&['liga','titulo'].includes(x.t)&&typeof x.k==='string'&&PZK.test(x.k)&&Number.isInteger(x.m)&&x.m>0&&x.m<=400).map(x=>({t:x.t,k:x.k,m:x.m}));
  n.tro=ar(l.tro,200).filter(x=>ob(x)&&has(TROF,x.t)&&eq(x.e)&&typeof x.c==='string').map(x=>({t:x.t,n:it(x.n,1,1,9999),e:x.e,c:x.c.slice(0,90),f:num(x.f,0,0,TF)}));
  const c=l.copa,eq2=x=>eq(x);
  if(n.fin&&ob(c)&&['continental','sur'].includes(c.t)&&isId(c.s)&&ar(c.o,17).filter(eq2).length===16&&c.o.includes('yo')){
    const w=ar(c.w,4),r=it(c.r,0,0,3);
    if(w.every((v,i)=>Array.isArray(v)&&v.length===8>>i&&v.every(eq2))&&w.length>=r) n.copa={t:c.t,s:c.s,at:num(c.at,0,0,TF),o:c.o.slice(0,16),w:w.map(v=>v.slice()),r,fin:de(c.fin,['campeon','eliminado'],''),av:c.av===1?1:0};
  }
  const q=l.pm,v4=x=>Array.isArray(x)&&x.length===4&&x.every(y=>typeof y==='number'&&y>=0&&y<=130);
  if(n.eq&&ob(q)&&typeof q.k==='string'&&/^[a-z0-9]{8}[fr]\d{1,2}$/.test(q.k)&&eq(q.ri)&&v4(q.yo)&&v4(q.r)&&Array.isArray(q.h)&&q.h.length>=1&&q.h.length<=2&&q.h.every(x=>Array.isArray(x)&&FO.includes(x[0])&&PL.includes(x[1]))&&(q.c===1?!!n.copa&&!n.copa.fin:n.res.length<15))
    n.pm={k:q.k,c:q.c===1?1:0,ri:q.ri,loc:q.loc===true,yo:q.yo.slice(),r:q.r.slice(),ca:num(q.ca,0,0,1),fo:num(q.fo,0,-1,1),fr:num(q.fr,0,-1,1),rf:de(q.rf,FO,'4-4-2'),rp:de(q.rp,PL,'equilibrado'),h:q.h.map(x=>[x[0],x[1],num(x[2],0,-1,1)]),g:ar(q.g,3).filter(x=>JU.includes(x)),min:it(q.min,0,0,120),pen:ar(q.pen,40).filter(x=>x===0||x===1||x===2),...(q.pro===1?{pro:1}:{}),...(q.pt===1?{pt:1}:{})};
  return n;
}
// copas propias, dibujo original: liga (dorada), continental (azul y plata) y del sur (cobre)
const TROF={liga:['#f2c230','#c98f14','M-9 -30 H9 L7 -16 Q0 -8 -7 -16Z'],continental:['#cfdbe6','#3a6fb0','M-8 -34 Q0 -39 8 -34 Q11 -20 0 -12 Q-11 -20 -8 -34Z'],sur:['#e09a5f','#9a5426','M-10 -28 L0 -36 L10 -28 L5 -12 H-5Z']};
function trofeoG(t,p){const[a,b,d]=TROF[t],g=svgEl('g',{},p);
  svgEl('path',{d:'M-8 0 H8 V-5 H-8Z',fill:'#4a352a'},g);svgEl('path',{d:'M-2.5 -5 H2.5 L1.5 -14 H-1.5Z',fill:b},g);
  if(t==='liga') svgEl('path',{d:'M-8 -28 C-16 -28 -15 -17 -6 -17 M8 -28 C16 -28 15 -17 6 -17',fill:'none',stroke:b,'stroke-width':2.2},g);
  svgEl('path',{d,fill:a,stroke:b,'stroke-width':1.2,'stroke-linejoin':'round'},g);
  svgEl('path',{d:t==='continental'?'M-9 -25 Q0 -20 9 -25 M0 -36 V-13':t==='sur'?'M0 -33 l1.8 4 4.2 .4 -3.2 2.8 1 4.2 -3.8 -2.3 -3.8 2.3 1 -4.2 -3.2 -2.8 4.2 -.4Z':'M-4 -27 V-19',fill:t==='sur'?b:'none',stroke:t==='liga'?'#fff':b,'stroke-width':t==='sur'?0:1.6,'stroke-linecap':'round',opacity:t==='liga'?.7:1},g);return g}
function fixMis(m){
  if(!m||typeof m!=='object'||Array.isArray(m)||typeof m.d!=='string'||!/^\d{4}-\d\d-\d\d$/.test(m.d)||!Array.isArray(m.l)) return null;
  const l=m.l.slice(0,3).filter((x,i,a)=>x&&has(MIS,x.k)&&a.findIndex(y=>y&&y.k===x.k)===i).map(x=>({k:x.k,n:Math.floor(num(x.n,0,0,MIS[x.k].n))}));
  return l.length?{d:m.d,l,b:m.b===true}:null;
}
function fixPhoto(p,t){
  if(!p||typeof p!=='object'||Array.isArray(p)) return null;
  const n=cleanName(p.n);if(!n||!has(COATS,p.c)) return null;
  return {t:num(p.t,t,0,t+864e8),id:Math.round(num(p.id,0,0,1e6)),n,c:p.c,w:cleanWear(p.w),u:Math.round(num(p.u,10,0,99)),
    r:has(ROOM,p.r)?p.r:'living',s:Math.round(num(p.s,0,0,HSTYLES.length-1)),x:Math.round(num(p.x,SITX,20,380)),y:Math.round(num(p.y,CATY,100,CATY)),
    p:PHOTO_POSES.includes(p.p)?p.p:'',wx:WXK.includes(p.wx)?p.wx:'sol',ph:['day','dusk','night'].includes(p.ph)?p.ph:'day',b:p.b===true,
    sn:has(SEASONS,p.sn)?p.sn:seasonOf(num(p.t,t,0,t+864e8)),fe:['navidad','patrias'].includes(p.fe)?p.fe:''};
}
function frameOk(g,f){
  if(typeof f!=='string') return false;
  const m=f.match(/^ret-(\d{1,7})$/);
  if(m) return g.portraits.includes(+m[1]);
  return has(ITEM,f)&&ITEM[f].k==='frame'&&!!g.own[f];
}

/* ================= tiempo ================= */
const now=()=>Date.now()+(G?G.offset:0);
const hourOf=t=>{const d=new Date(t);return d.getHours()+d.getMinutes()/60};
function isNight(t){const h=hourOf(t),a=G.sleepFrom,b=G.sleepTo;return a>b?(h>=a||h<b):(h>=a&&h<b)}
function phase(t){
  if(isNight(t)) return 'night';
  const h=hourOf(t),before=((G.sleepFrom-h)+24)%24,after=((h-G.sleepTo)+24)%24;
  return (before<2.5||after<1)?'dusk':'day';
}
const fmt=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const hh=h=>String(h).padStart(2,'0')+':00';
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const clamp=v=>Math.max(0,Math.min(100,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
// el clima sale de un hash del día y del bloque de 6 horas: es el mismo para todos y no necesita internet
let wxMemo={k:'',v:'sol'};
function wxAt(t){
  const d=new Date(t),k=dayKey(t)+'/'+Math.floor(d.getHours()/6);
  if(wxMemo.k===k) return wxMemo.v;
  let h=2166136261;
  for(let i=0;i<k.length;i++){h^=k.charCodeAt(i);h=Math.imul(h,16777619)}
  h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;
  const r=((h>>>0)%10000)/10000,p=WXP[d.getMonth()];
  let a=0,v='sol';
  for(let i=0;i<WXK.length;i++){a+=p[i];if(r<a){v=WXK[i];break}}
  wxMemo={k,v};return v;
}
const wxNow=()=>wxAt(now());
const outdoor=r=>r==='jardin'||r==='terraza';
/* cumpleaños: cada 30 días contigo */
const monthsOf=c=>Math.floor(Math.max(0,now()-c.born)/MONTH);
const ageLabel=n=>n%12===0?(n/12)+(n===12?' año':' años'):n+(n===1?' mes':' meses');
let partyC=null;
function partyOn(c){
  if(!c||c.gone) return false;
  const n=monthsOf(c);
  return n>=1&&(now()-c.born-n*MONTH<864e5||!!(partyC&&partyC.id===c.id&&performance.now()<partyC.until));
}
function checkBdays(){
  for(const c of G.cats){
    if(c.gone) continue;
    const n=monthsOf(c);if(n<=c.bdayK) continue;
    c.bdayK=n;
    const coins=n%12===0?150:50;
    G.coins+=coins;c.xp+=20;c.mood=clamp(c.mood+15);pendingCoin=true;
    note('¡'+c.name+' cumplió '+ageLabel(n)+' contigo! +'+coins+' monedas');
    if(c===C) celebrate(c,n,coins);
  }
}
function celebrate(c,n,coins){
  partyC={id:c.id,until:performance.now()+15*6e4};render();
  setTimeout(()=>{
    if(C!==c) return;
    SND.party();floatText('¡Feliz cumple!',SITX,CATY-170,'#f2c230','#6d4a35',24);
    ['#e84f6a','#f2c230','#3d7dca','#3aa35b','#9b6dd6'].forEach((k,i)=>setTimeout(()=>sparks(60+i*70,rnd(60,140),k),i*160));
    if(!asleepNow()) hearts(5);
    msg('¡'+c.name+' cumple '+ageLabel(n)+' contigo! Hay torta en la ventana. Regalo: +'+coins+' monedas y +20 de experiencia.',8000);
  },700);
  save();
}

/* ================= simulación ================= */
function pickIll(c){
  if(c.litter>70) return Math.random()<.5?'pulgas':'estomago';
  if(c.food<20||c.water<20) return Math.random()<.6?'estomago':'resfrio';
  const r=Math.random();return r<.55?'resfrio':r<.8?'estomago':'pulgas';
}
function sim(c,h,t,live){
  if(c.gone) return;
  // si lo despertaste de noche (c.wake), se queda despierto hasta esa hora
  const night=isNight(t)&&!(c.wake>t),asleep=night||c.nap,k=asleep?.4:1;
  c.food-=7*k*h+(c.sick==='estomago'?2*h:0); c.water-=9*k*h;
  if(!G.own.fuente) c.bowlW-=1.2*h;
  c.energy+=asleep?(night?11:24)*(G.own.camaP?1.4:1)*h:-5*h;
  c.mood-=(3*k*(G.own.rascador?.65:1)+(c.litter>65?5:0)+((c.food<20||c.water<20)?5:0)-(asleep&&G.own.camaP?1:0))*h;
  if(c.food<8||c.water<8) c.health-=6*h;
  else if(!c.sick&&c.food>35&&c.water>35&&c.litter<85) c.health+=2*h;
  // enfermedades
  if(!c.sick){
    const p=.004+(c.litter>70?.02:0)+((c.mood<25||c.food<20||c.water<20)?.015:0)+(c.health<50?.01:0);
    if(Math.random()<p*h){
      c.sick=pickIll(c);c.sickH=0;
      note(c.name+' se enfermó: '+ILL[c.sick].n.toLowerCase()+'. Llévalo al veterinario');
      if(live){SND.meow('triste');msg(c.name+' se enfermó: '+ILL[c.sick].s)}
    }
  } else {
    c.sickH+=h;c.health-=ILL[c.sick].hp*h;c.mood-=ILL[c.sick].md*h;
  }
  if(!night&&!c.nap&&c.energy<18){c.nap=true;if(live)note(c.name+' se acurrucó para una siesta')}
  // una siesta que mandaste dura al menos hasta napTo
  if(c.nap&&((c.energy>=92&&!(c.napTo>t))||night)) c.nap=false;
  // cada ambiente de la casa ayuda en algo
  const rm=c.house?c.house.room:'living';
  if(rm==='jardin'&&!asleep) c.mood+=2*h;
  else if(rm==='juegos'&&!asleep) c.mood+=1.2*h;
  else if(rm==='dormitorio'&&asleep) c.energy+=4*h;
  else if(rm==='terraza'&&!c.sick) c.health+=h;
  else if(rm==='cocina'&&!asleep&&c.food<90) c.food+=h;
  // clima: la lluvia afuera desanima (la bufanda ayuda); a los perros les encanta la nieve
  const w=wxAt(t),warm=c.wear.neck==='bufanda';
  if(!asleep&&outdoor(rm)){
    if(wetWx(w)) c.mood-=(warm?.6:w==='tormenta'?3.5:2.5)*h;
    else if(w==='nieve') c.mood+=(isDog(c)?3:(warm?0:-1.5))*h;
    else if(w==='sol'&&rm==='terraza') c.health+=.5*h;
  }
  if(G.own.comedero&&c.bowlF<15&&t>=c.autoAt){c.bowlF=100;c.autoAt=t+12*36e5;if(live)note('El comedero automático rellenó el plato de '+c.name)}
  if(!asleep&&!live){
    const eatMax=c.sick==='estomago'?50:70;
    if(c.food<eatMax&&c.bowlF>0){const a=Math.min(c.bowlF,eatMax+30-c.food);if(a>0){c.bowlF-=a;c.food+=a;c.litter+=a*.25}}
    const wf=G.own.fuente?.5:1;
    if(c.water<70&&c.bowlW>0){const a=Math.min(c.bowlW/wf,100-c.water);c.bowlW-=a*wf;c.water+=a;c.litter+=a*.12}
  }
  for(const x of['food','water','mood','energy','health','litter','bowlF','bowlW']) c[x]=clamp(c[x]);
  const bad=c.food<15||c.water<15||c.mood<12||c.litter>90||c.health<25;
  c.neglect=bad?c.neglect+h:Math.max(0,c.neglect-2*h);
  if(c.neglect>=ESCAPE_H){
    c.gone=true;c.goneAt=t;c.neglect=0;
    note(c.name+' se escapó por la ventana. Nadie lo estaba cuidando.');
    if(live) escapedNow(c);
    return;
  }
  c.winH+=h;
  if(!bad&&!c.sick&&c.food>40&&c.water>40&&c.mood>40&&c.litter<70) c.careH+=h;
  if(c.winH>=12){
    if(c.careH/c.winH>=.7){G.coins+=CARE;note('+'+CARE+' monedas por cuidar bien a '+c.name);pendingCoin=true}
    c.winH=0;c.careH=0;
  }
}
function catchUp(){
  let hrs=(Date.now()-G.saved)/36e5;
  if(!(hrs>0.02)) return;
  const away=hrs; hrs=Math.min(hrs,24*14);
  let t=now()-hrs*36e5;const step=1/60;
  for(let h=0;h<hrs;h+=step){const s=Math.min(step,hrs-h);for(const c of G.cats) sim(c,s,t,false);t+=s*36e5}
  if(away>=1){
    const H=Math.floor(away);
    let m='Estuviste fuera '+(H>=48?Math.floor(H/24)+' días':H+' h')+'.';
    const hungry=G.cats.filter(c=>!c.gone&&c.food<25&&c.bowlF<5).map(c=>c.name);
    if(hungry.length) m+=' Sin comida: '+hungry.join(', ')+'.';
    note(m);
  }
}
function checkDaily(){
  const k=dayKey(now());
  if(G.lastDaily===k) return;
  G.lastDaily=k;G.coins+=DAILY;
  note('Bono del día: +'+DAILY+' monedas');
  msg('Recibiste '+DAILY+' monedas del día. Pásate por la tienda.');
  pendingCoin=true;
}

/* ================= sonido ================= */
let AC=null,OUT=null,NB=null;
function ac(){
  if(!G||!G.sound) return null;
  try{
    if(!AC){
      AC=new (window.AudioContext||window.webkitAudioContext)();
      const comp=AC.createDynamicsCompressor();OUT=AC.createGain();OUT.gain.value=.9;
      OUT.connect(comp);comp.connect(AC.destination);
      const n=AC.sampleRate*2;NB=AC.createBuffer(1,n,AC.sampleRate);const d=NB.getChannelData(0);
      for(let i=0;i<n;i++) d[i]=Math.random()*2-1;
      loadSamples(AC);
    }
    if(AC.state==='suspended') AC.resume();
  }catch(e){AC=null}
  return AC;
}
function env(a,g,t,atk,peak,rel,end){
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+atk);
  g.gain.setValueAtTime(peak,Math.max(t+atk,end-rel));g.gain.exponentialRampToValueAtTime(0.0001,end);
}
function noise(a,t,dur,type,freq,q,vol){
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();
  s.buffer=NB;s.loop=true;f.type=type;f.frequency.value=freq;f.Q.value=q||1;
  env(a,g,t,Math.min(.01,dur/3),vol,dur*.6,t+dur);
  s.connect(f);f.connect(g);g.connect(OUT);s.start(t,Math.random());s.stop(t+dur+.05);
  return f;
}
function tone(a,t,dur,type,f0,f1,vol){
  const o=a.createOscillator(),g=a.createGain();o.type=type;
  o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  env(a,g,t,.005,vol,dur*.8,t+dur);o.connect(g);g.connect(OUT);o.start(t);o.stop(t+dur+.05);
}
/* Grabaciones reales (BigSoundBank, CC0). Se sirven desde este mismo sitio y se
   decodifican con Web Audio; si alguna no carga, se usa el sonido sintetizado. */
const SFILES=['miau-corto','miau-1','miau-2','miau-3','miau-4','miau-pide','miau-largo','miau-5','ronroneo','grunido','patadas','hinchas','aplausos','bocina','ladrido-chico','ladrido-grande','ladrido-spitz'];
// ladridos: perros chicos y grandes [archivo, inicio, duración]
const BARKREC={
  chico:{hola:[['ladrido-chico',.14,.56],['ladrido-spitz',.7,.46]],corto:[['ladrido-chico',1.7,.36],['ladrido-chico',9.28,.3],['ladrido-spitz',.72,.26]],
    hambre:[['ladrido-chico',7.34,.5],['ladrido-chico',.14,.56]],queja:[['ladrido-chico',3.3,.5]]},
  grande:{hola:[['ladrido-grande',1.5,.42],['ladrido-grande',.28,.3]],corto:[['ladrido-grande',2.72,.32],['ladrido-grande',3.82,.3]],
    hambre:[['ladrido-grande',1.5,.42],['ladrido-grande',2.72,.32]],queja:[['ladrido-grande',3.82,.3]]}
};
const SB={};let sLoading=false;
function loadSamples(a){
  if(sLoading||!a||!window.fetch) return;sLoading=true;
  for(const n of SFILES){
    fetch('sounds/'+n+'.mp3',{credentials:'omit'}).then(r=>{
      if(!r.ok||!/^audio\//.test(r.headers.get('content-type')||'audio/mpeg')) throw 0;return r.arrayBuffer();
    }).then(b=>new Promise((ok,ko)=>a.decodeAudioData(b,ok,ko))).then(buf=>{SB[n]=buf}).catch(()=>{});
  }
}
// segmentos útiles de cada grabación [archivo, inicio, duración]
const MEOWREC={
  hola:[['miau-1',.03,1.5],['miau-4',.46,1.12],['miau-2',0,.56]],
  corto:[['miau-corto',.05,.42],['miau-5',0,.3],['miau-pide',.18,.4]],
  hambre:[['miau-pide',.18,.42],['miau-largo',.84,1.16],['miau-3',.62,.8]],
  triste:[['miau-largo',.84,1.16],['miau-4',.46,1.12]],
  queja:[['miau-3',.62,.8],['miau-2',0,.56],['grunido',.52,1]]
};
const KICKS=[.28,2.38,5.2,7.94,10.68];
function playRec(n,off,dur,o){
  const a=AC,b=SB[n];if(!a||!b) return false;
  o=o||{};
  try{
    const s=a.createBufferSource(),g=a.createGain(),t=a.currentTime+(o.at||0),r=o.rate||1,v=o.vol==null?1:o.vol;
    dur=Math.min(dur||b.duration,b.duration-off);
    s.buffer=b;s.playbackRate.value=r;
    const real=dur/r,fi=o.fade==null?.02:o.fade;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+fi);
    g.gain.setValueAtTime(v,t+Math.max(fi,real-(o.out||.06)));g.gain.exponentialRampToValueAtTime(.0001,t+real);
    s.connect(g);g.connect(OUT);s.start(t,off,dur);s.stop(t+real+.05);
    return true;
  }catch(e){return false}
}
const MEOWS={
  hola:[[0,560],[.16,820],[.5,500]],
  hambre:[[0,620],[.1,700],[.32,860],[.72,560],[.88,440]],
  triste:[[0,520],[.3,580],[.95,330]],
  corto:[[0,650],[.09,840],[.26,620]],
  queja:[[0,460],[.2,520],[.6,420]]
};
const SND={
  // ladrido de perro: grabación real; si no cargó, uno sintetizado. "triste" es un gemido.
  bark(kind,pitch,c){
    const a=ac();if(!a)return;c=c||C;
    const K=COATS[c?c.coat:'golden'],r0=(pitch||1)*(c?.94+((c.id*29)%14)/100:1);
    if(kind==='triste'){SND.whine();return}
    const set=BARKREC[K.big?'grande':'chico'],recs=(set[kind]||set.hola).filter(x=>SB[x[0]]);
    if(recs.length){
      const[n,off,dur]=recs[Math.floor(Math.random()*recs.length)];
      if(playRec(n,off,dur,{rate:r0*rnd(.97,1.03),vol:K.big?1.1:.9,fade:.008,out:.08})) return;
    }
    try{
      const t=a.currentTime+.02,n=kind==='hambre'?2:1;
      for(let i=0;i<n;i++){
        const t0=t+i*.3,f0=(K.big?260:520)*r0,o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();
        o.type='sawtooth';o.frequency.setValueAtTime(f0*.8,t0);o.frequency.linearRampToValueAtTime(f0*1.25,t0+.04);o.frequency.exponentialRampToValueAtTime(f0*.6,t0+.18);
        f.type='bandpass';f.frequency.value=K.big?700:1300;f.Q.value=1.4;env(a,g,t0,.008,.4,.1,t0+.2);
        o.connect(f);f.connect(g);g.connect(OUT);o.start(t0);o.stop(t0+.25);
        noise(a,t0,.12,'bandpass',K.big?900:1800,1,.18);
      }
    }catch(e){}
  },
  whine(){
    const a=ac();if(!a)return;
    try{const t=a.currentTime+.02,o=a.createOscillator(),l=a.createOscillator(),lg=a.createGain(),g=a.createGain();
      o.type='triangle';o.frequency.setValueAtTime(820,t);o.frequency.linearRampToValueAtTime(1250,t+.35);o.frequency.linearRampToValueAtTime(700,t+.9);
      l.frequency.value=7;lg.gain.value=25;l.connect(lg);lg.connect(o.frequency);env(a,g,t,.08,.09,.3,t+.95);
      o.connect(g);g.connect(OUT);o.start(t);l.start(t);o.stop(t+1);l.stop(t+1);
    }catch(e){}
  },
  pant(dur){
    const a=ac();if(!a)return;
    try{const t=a.currentTime;for(let i=0;i<Math.round((dur||2.4)*3.4);i++){const t0=t+i*.29;noise(a,t0,.13,'bandpass',i%2?1500:1100,1.2,.11)}}catch(e){}
  },
  growl(){
    const a=ac();if(!a)return;
    try{const t=a.currentTime,o=a.createOscillator(),am=a.createOscillator(),ag=a.createGain(),g=a.createGain(),f=a.createBiquadFilter(),e=a.createGain();
      o.type='sawtooth';o.frequency.setValueAtTime(95,t);o.frequency.linearRampToValueAtTime(80,t+1);
      am.frequency.value=22;ag.gain.value=.5;g.gain.value=.5;am.connect(ag);ag.connect(g.gain);
      f.type='lowpass';f.frequency.value=520;env(a,e,t,.12,.5,.3,t+1.1);
      o.connect(f);f.connect(g);g.connect(e);e.connect(OUT);o.start(t);am.start(t);o.stop(t+1.2);am.stop(t+1.2);
      noise(a,t,1,'bandpass',300,1.5,.08);
    }catch(e){}
  },
  meow(kind,pitch,who){
    const a=ac();if(!a)return;
    if(who?isDog(who):isDog(C)){SND.bark(kind,who?1:pitch&&pitch/1.05,who);return}
    const recs=(MEOWREC[kind]||MEOWREC.hola).filter(x=>SB[x[0]]);
    if(recs.length){
      const[n,off,dur]=recs[Math.floor(Math.random()*recs.length)];
      const r=(pitch||(C?.9+((C.id*37)%24)/100:1))*rnd(.97,1.03)*(kind==='triste'?.92:1);
      if(playRec(n,off,dur,{rate:r,vol:kind==='queja'?.8:.95})) return;
    }
    try{
      const t=a.currentTime+.02,P=MEOWS[kind]||MEOWS.hola,L=P[P.length-1][0]+.06;
      const r=(pitch||(C?.85+((C.id*37)%30)/100:1))*rnd(.96,1.04);
      const o=a.createOscillator();o.type='sawtooth';
      P.forEach(([dt,f],i)=>i?o.frequency.linearRampToValueAtTime(f*r,t+dt):o.frequency.setValueAtTime(f*r,t));
      const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=5.8;lg.gain.value=9;lfo.connect(lg);lg.connect(o.frequency);
      const mix=a.createGain();env(a,mix,t,.05,.32,.18,t+L);
      const f1=a.createBiquadFilter(),f2=a.createBiquadFilter(),f3=a.createBiquadFilter();
      [f1,f2,f3].forEach(f=>{f.type='bandpass'});
      f1.Q.value=6;f2.Q.value=8;f3.Q.value=10;
      f1.frequency.setValueAtTime(650,t);f1.frequency.linearRampToValueAtTime(1050,t+L*.35);f1.frequency.linearRampToValueAtTime(560,t+L);
      f2.frequency.setValueAtTime(2300,t);f2.frequency.linearRampToValueAtTime(1600,t+L*.4);f2.frequency.linearRampToValueAtTime(950,t+L);
      f3.frequency.value=3300;
      const g1=a.createGain(),g2=a.createGain(),g3=a.createGain();g1.gain.value=1;g2.gain.value=.55;g3.gain.value=.18;
      o.connect(f1);f1.connect(g1);g1.connect(mix);o.connect(f2);f2.connect(g2);g2.connect(mix);o.connect(f3);f3.connect(g3);g3.connect(mix);
      mix.connect(OUT);
      noise(a,t,L*.9,'bandpass',2600,1.2,.025);
      o.start(t);lfo.start(t);o.stop(t+L+.1);lfo.stop(t+L+.1);
    }catch(e){}
  },
  trill(){
    const a=ac();if(!a)return;
    if(isDog(C)){Math.random()<.5?SND.whine():SND.bark('corto',1.08);return}
    try{
      const t=a.currentTime+.02,L=.42,o=a.createOscillator(),am=a.createOscillator(),ag=a.createGain(),g=a.createGain(),f=a.createBiquadFilter();
      o.type='sawtooth';o.frequency.setValueAtTime(480,t);o.frequency.linearRampToValueAtTime(760,t+L);
      am.type='square';am.frequency.value=30;ag.gain.value=.5;g.gain.value=.5;
      am.connect(ag);ag.connect(g.gain);
      f.type='bandpass';f.frequency.value=1300;f.Q.value=3;
      const e=a.createGain();env(a,e,t,.04,.35,.12,t+L);
      o.connect(f);f.connect(g);g.connect(e);e.connect(OUT);o.start(t);am.start(t);o.stop(t+L+.05);am.stop(t+L+.05);
    }catch(e){}
  },
  purr(dur){
    const a=ac();if(!a)return;
    dur=dur||2.6;
    if(isDog(C)){SND.pant(dur);return}
    if(SB.ronroneo){
      const off=rnd(.4,Math.max(.5,9.6-dur));
      if(playRec('ronroneo',off,dur,{rate:C?.94+((C.id*13)%12)/100:1,vol:1.1,fade:.35,out:.6})) return;
    }
    try{
      dur=dur||2.6;const r=a.sampleRate,n=Math.floor(r*dur),b=a.createBuffer(1,n,r),d=b.getChannelData(0);
      let ph=0;
      for(let i=0;i<n;i++){
        const s=i/r,breath=(s%2.1)/2.1,inh=breath<.45,rate=inh?27:23;
        ph+=rate/r;const p=ph%1;
        const pulse=Math.exp(-p*9)*(Math.random()*2-1)*.8+Math.sin(2*Math.PI*ph)*Math.exp(-p*5)*.6;
        const amp=(inh?.7:1)*Math.sin(Math.PI*(inh?breath/.45:(breath-.45)/.55))**.6;
        d[i]=pulse*amp;
      }
      const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;
      src.buffer=b;f.type='lowpass';f.frequency.value=420;
      env(a,g,t,.3,1.1,.5,t+dur);src.connect(f);f.connect(g);g.connect(OUT);src.start(t);
    }catch(e){}
  },
  hiss(){
    const a=ac();if(!a)return;
    if(isDog(C)){SND.growl();return}
    try{const t=a.currentTime;noise(a,t,.55,'highpass',2800,.7,.16);noise(a,t,.4,'bandpass',5000,2,.07)}catch(e){}
    playRec('grunido',.52,1,{at:.35,vol:.75,rate:C?.95+((C.id*7)%10)/100:1});
  },
  kick(){
    const a=ac();if(!a)return;
    if(playRec('patadas',KICKS[Math.floor(Math.random()*KICKS.length)],.42,{vol:1.2,fade:.003,out:.15})) return;
    try{const t=a.currentTime;tone(a,t,.12,'sine',160,60,.6);noise(a,t,.05,'bandpass',1800,1,.3)}catch(e){}
  },
  whistle(n){
    const a=ac();if(!a)return;
    try{const t0=a.currentTime;n=n||1;
      for(let k=0;k<n;k++){
        const t=t0+k*.42,L=k===n-1?.55:.28,o=a.createOscillator(),o2=a.createOscillator(),am=a.createOscillator(),ag=a.createGain(),g=a.createGain(),e=a.createGain();
        o.type='sine';o.frequency.value=2950;o2.type='sine';o2.frequency.value=3240;
        am.type='sine';am.frequency.value=34;ag.gain.value=.45;g.gain.value=.55;am.connect(ag);ag.connect(g.gain);
        env(a,e,t,.015,.16,.05,t+L);o.connect(g);o2.connect(g);g.connect(e);e.connect(OUT);
        noise(a,t,L,'bandpass',3000,3,.03);
        [o,o2,am].forEach(x=>{x.start(t);x.stop(t+L+.05)});
      }
    }catch(e){}
  },
  ooh(){
    const a=ac();if(!a)return;
    try{const t=a.currentTime;
      for(const[f0,dl] of[[150,0],[175,.05],[205,.02],[128,.08]]){
        const o=a.createOscillator(),fl=a.createBiquadFilter(),g=a.createGain();
        o.type='sawtooth';o.frequency.setValueAtTime(f0*1.25,t+dl);o.frequency.linearRampToValueAtTime(f0*.8,t+1.3);
        fl.type='bandpass';fl.frequency.value=380;fl.Q.value=4;env(a,g,t+dl,.15,.12,.5,t+1.4);
        o.connect(fl);fl.connect(g);g.connect(OUT);o.start(t+dl);o.stop(t+1.5);
      }
      const f=noise(a,t,1.3,'lowpass',900,.7,.12);f.frequency.linearRampToValueAtTime(400,t+1.2);
    }catch(e){}
  },
  page(){const a=ac();if(!a)return;try{const t=a.currentTime;const f=noise(a,t,.32,'bandpass',2200,.9,.14);f.frequency.linearRampToValueAtTime(4200,t+.25);noise(a,t+.05,.2,'highpass',5000,.7,.05)}catch(e){}},
  clang(){const a=ac();if(!a)return;try{const t=a.currentTime;for(const[f,v] of[[1180,.12],[1870,.07],[2960,.04]])tone(a,t,1.1,'sine',f,0,v);noise(a,t,.05,'highpass',3000,1,.2)}catch(e){}},
  cheer(){
    const a=ac();if(!a)return;
    if(!playRec('hinchas',0,2.9,{vol:.9,out:.5})) try{noise(a,a.currentTime,1.4,'bandpass',900,.6,.2)}catch(e){}
  },
  sneeze(){const a=ac();if(!a)return;try{const t=a.currentTime;const f=noise(a,t,.35,'bandpass',900,2,.05);f.frequency.linearRampToValueAtTime(1800,t+.3);noise(a,t+.38,.16,'highpass',2400,.8,.35);tone(a,t+.38,.08,'sawtooth',700,300,.08)}catch(e){}},
  bell(n,vol){
    const a=ac();if(!a)return;
    try{const t=a.currentTime;n=n||3;vol=vol||.07;
      for(let i=0;i<n;i++){const t0=t+i*rnd(.05,.09);for(const p of[2400,3570,5100]) tone(a,t0,rnd(.25,.4),'sine',p*rnd(.98,1.02),0,vol*(p===2400?1:.5))}
    }catch(e){}
  },
  kibble(){
    const a=ac();if(!a)return;
    try{const t=a.currentTime;
      for(let i=0;i<26;i++) noise(a,t+rnd(0,.9)*(1-i/40),.018,'bandpass',rnd(2200,4200),4,rnd(.15,.32));
      tone(a,t+.95,.35,'sine',1750,0,.04);
    }catch(e){}
  },
  pour(){
    const a=ac();if(!a)return;
    try{const t=a.currentTime;
      const f=noise(a,t,1.3,'bandpass',600,1.5,.12);f.frequency.linearRampToValueAtTime(1700,t+1.2);
      for(let i=0;i<12;i++){const t0=t+rnd(.1,1.2);tone(a,t0,.07,'sine',rnd(350,600),rnd(800,1300),.05)}
    }catch(e){}
  },
  coin(){const a=ac();if(!a)return;try{const t=a.currentTime;tone(a,t,.09,'square',988,0,.05);tone(a,t+.09,.35,'square',1319,0,.05)}catch(e){}},
  buy(){const a=ac();if(!a)return;try{const t=a.currentTime;[784,988,1175,1568].forEach((f,i)=>tone(a,t+i*.07,.25,'triangle',f,0,.08))}catch(e){}},
  goal(){const a=ac();if(!a)return;try{const t=a.currentTime;const f=noise(a,t,1.6,'bandpass',700,.6,.22);f.frequency.linearRampToValueAtTime(1100,t+.8);[523,659,784,1047].forEach((x,i)=>tone(a,t+.1+i*.12,.3,'triangle',x,0,.06))}catch(e){}},
  chomp(){const a=ac();if(!a)return;try{const t=a.currentTime;for(let i=0;i<4;i++)noise(a,t+i*.2,.07,'lowpass',900,1,.35)}catch(e){}},
  thump(){const a=ac();if(!a)return;try{const t=a.currentTime;tone(a,t,.18,'sine',140,45,.5);noise(a,t,.06,'lowpass',500,1,.2)}catch(e){}},
  scratch(){const a=ac();if(!a)return;try{const t=a.currentTime;for(let i=0;i<7;i++)noise(a,t+i*.14,.09,'highpass',1800,.8,.12)}catch(e){}},
  squeak(){const a=ac();if(!a)return;try{const t=a.currentTime;const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(2600,t);o.frequency.linearRampToValueAtTime(3500,t+.06);o.frequency.linearRampToValueAtTime(2500,t+.13);env(a,g,t,.005,.06,.04,t+.14);o.connect(g);g.connect(OUT);o.start(t);o.stop(t+.2)}catch(e){}},
  pop(){const a=ac();if(!a)return;try{tone(a,a.currentTime,.06,'sine',700,300,.06)}catch(e){}},
  door(){const a=ac();if(!a)return;try{const t=a.currentTime;tone(a,t,.5,'triangle',660,0,.06);tone(a,t+.45,.7,'triangle',523,0,.06)}catch(e){}},
  gol(){
    const a=ac();if(!a)return;
    try{
      const t=a.currentTime;
      // hinchada: grabaciones reales (gritos + aplausos + bocina); si no cargaron, ruido filtrado
      const rec=playRec('hinchas',0,2.9,{vol:.85,out:.5});
      playRec('aplausos',3,3.6,{vol:.7,fade:.25,out:1.2,at:.15});
      playRec('bocina',.16,1.1,{vol:.32,at:.05});
      if(!rec){
        const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();
        s.buffer=NB;s.loop=true;f.type='bandpass';f.frequency.value=800;f.Q.value=.6;
        g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.32,t+.35);g.gain.setValueAtTime(.32,t+1.9);g.gain.exponentialRampToValueAtTime(.0001,t+3);
        f.frequency.linearRampToValueAtTime(1300,t+1);s.connect(f);f.connect(g);g.connect(OUT);s.start(t);s.stop(t+3.1);
      }
      // "¡GOOOOL!": voz sintética con formantes de O
      const o=a.createOscillator(),lfo=a.createOscillator(),lg=a.createGain(),v=a.createGain(),f1=a.createBiquadFilter(),f2=a.createBiquadFilter();
      o.type='sawtooth';o.frequency.setValueAtTime(170,t+.15);o.frequency.linearRampToValueAtTime(230,t+.5);o.frequency.linearRampToValueAtTime(210,t+2.1);
      lfo.frequency.value=6;lg.gain.value=7;lfo.connect(lg);lg.connect(o.frequency);
      f1.type='bandpass';f1.frequency.value=480;f1.Q.value=5;f2.type='bandpass';f2.frequency.value=850;f2.Q.value=6;
      env(a,v,t+.15,.08,.5,.4,t+2.3);
      o.connect(f1);o.connect(f2);f1.connect(v);f2.connect(v);v.connect(OUT);o.start(t+.15);lfo.start(t+.15);o.stop(t+2.4);lfo.stop(t+2.4);
      noise(a,t+.1,.07,'lowpass',600,1,.25);
      // bombo de la barra
      [0,.36,.72,.9,1.26,1.62].forEach(d=>tone(a,t+d,.22,'sine',110,45,.55));
      // trompeta
      [[0,523],[.18,659],[.36,784],[.6,1047]].forEach(([d,x])=>tone(a,t+1.9+d,.3,'square',x,0,.035));
    }catch(e){}
  },
  zap(){const a=ac();if(!a)return;try{const t=a.currentTime;tone(a,t,.45,'square',1800,300,.06);tone(a,t,.45,'sawtooth',2400,600,.03)}catch(e){}},
  whoosh(){const a=ac();if(!a)return;try{const t=a.currentTime;const f=noise(a,t,.45,'bandpass',400,2,.25);f.frequency.exponentialRampToValueAtTime(2500,t+.4)}catch(e){}},
  hit(){const a=ac();if(!a)return;try{const t=a.currentTime;tone(a,t,.16,'sine',180,50,.5);noise(a,t,.12,'bandpass',1200,1,.35)}catch(e){}},
  heal(){const a=ac();if(!a)return;try{const t=a.currentTime;[523,659,784,1047,1319].forEach((f,i)=>tone(a,t+i*.08,.4,'sine',f,0,.07))}catch(e){}},
  win(){const a=ac();if(!a)return;try{const t=a.currentTime;[[0,523],[.12,523],[.24,523],[.4,659],[.56,784],[.8,1047]].forEach(([d,f])=>tone(a,t+d,.3,'square',f,0,.05))}catch(e){}},
  // redoble de tambor para el suspenso de los penales
  drum(d){const a=ac();if(!a)return;try{const t=a.currentTime,n=Math.max(4,Math.floor(d/.055));for(let i=0;i<n;i++){const k=i/n;noise(a,t+i*.055,.05,'bandpass',1400+900*k,.9,.04+.13*k)}}catch(e){}},
  sad(){const a=ac();if(!a)return;try{const t=a.currentTime;[523,466,392,330].forEach((f,i)=>tone(a,t+i*.22,.35,'triangle',f,0,.07))}catch(e){}},
  shutter(){const a=ac();if(!a)return;try{const t=a.currentTime;noise(a,t,.035,'highpass',3200,.7,.35);tone(a,t,.025,'square',1500,0,.03);noise(a,t+.08,.05,'bandpass',1800,1,.25)}catch(e){}},
  chirp(){const a=ac();if(!a)return;try{const t=a.currentTime;[0,.11,.2].forEach((d,i)=>tone(a,t+d,.07,'sine',2900+i*300,4200+i*200,.035))}catch(e){}},
  tick(){const a=ac();if(!a)return;try{tone(a,a.currentTime,.02,'square',1500,0,.025)}catch(e){}},
  click(){const a=ac();if(!a)return;try{const t=a.currentTime;tone(a,t,.03,'square',900,0,.04);tone(a,t+.05,.03,'square',1300,0,.03)}catch(e){}},
  // melodía original para la radio
  tune(n){const a=ac();if(!a)return;try{let t=a.currentTime+.05;n.forEach(([f,d],i)=>{tone(a,t,d*.9,'triangle',f,0,.05);if(i%2===0)tone(a,t,d*1.6,'sine',f/4,0,.05);t+=d})}catch(e){}},
  chime(){const a=ac();if(!a)return;try{const t=a.currentTime;[[0,1319],[.12,1568],[.24,2093],[.36,2637]].forEach(([d,f])=>tone(a,t+d,.5,'sine',f,0,.06))}catch(e){}},
  // trueno: un golpe y un retumbo grave (ruido filtrado)
  thunder(){const a=ac();if(!a)return;try{const t=a.currentTime;noise(a,t,.35,'lowpass',900,.6,.32);noise(a,t+.05,2.4,'lowpass',160,.8,.5);noise(a,t+.6,1.6,'lowpass',90,1,.35)}catch(e){}},
  // fanfarria de cumpleaños (melodía original)
  party(){const a=ac();if(!a)return;try{const t=a.currentTime;[[0,523],[.14,659],[.28,784],[.42,1047],[.7,880],[.84,1047],[1.02,1319]].forEach(([d,f])=>tone(a,t+d,.32,'triangle',f,0,.07));noise(a,t+1.02,.5,'highpass',4000,.6,.06)}catch(e){}}
};

/* ================= gato: poses y movimiento ================= */
let B='idle',busyUntil=0,catX=SITX,catY=CATY,mt=0,nextIdle=0,nextMeow=0,pets=[],flash='',flashUntil=0,pendingCoin=false;
const POSES=['sleep','eat','drink','groom','play','happy','annoyed','tilt','twitch','pounce','stalk','roll','bat','scratch','snack','sneeze','read','kick','poop'];
// catY cambia solo cuando trepa (torre de la sala de juegos); de arquero se ve más chico
function place(){cat.style.transform='translate('+catX+'px,'+catY+'px)'+(cat.classList.contains('gk')?' scale(.58)':'')}
function pose(p){POSES.forEach(x=>cat.classList.remove(x));if(p)p.split(' ').forEach(x=>cat.classList.add(x))}
function busy(ms){B='busy';busyUntil=performance.now()+ms}
function moveTo(x,cb,st){
  clearTimeout(mt);
  if(Math.abs(x-catX)<2&&catY===CATY){cat.classList.remove('walk');cb&&cb();return}
  busy(1800);if(st)B=st;cat.classList.add('walk');catX=x;catY=CATY;place();
  if(C&&C.wear.neck==='collar') SND.bell(2,.035);
  mt=setTimeout(()=>{cat.classList.remove('walk');cb&&cb()},1600);
}
function say(t,ms){
  if(isDog(C)) t=t.replace(/miau/g,'guau').replace(/Miau/g,'Guau').replace('Mrrp','¡Wuf!').replace('¡Fff!','¡Grrr!');
  $('bubt').textContent=t;
  const w=Math.max(54,t.length*8.5+22);$('bubr').setAttribute('x',-w/2);$('bubr').setAttribute('width',w);
  $('bub').classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>$('bub').classList.remove('on'),ms||2200);
}
function msg(t,ms){flash=t;flashUntil=Date.now()+(ms||3800);renderStatus()}
function svgEl(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,String(attrs[k]));if(parent)parent.appendChild(e);return e}
function hearts(n,x){
  x=x==null?catX:x;
  for(let i=0;i<(n||3);i++){
    const g=svgEl('g',{transform:'translate('+(x-14+Math.random()*28)+','+(catY-120-Math.random()*12)+')'},$('fx'));
    const p=svgEl('path',{d:'M0 4 C-6 -2 -8 -7 -4 -9 C-2 -10 0 -8 0 -6 C0 -8 2 -10 4 -9 C8 -7 6 -2 0 4Z',fill:'#e84f6a',class:'heart'},g);
    p.style.setProperty('--dx',(Math.random()*24-12)+'px');p.style.animationDelay=(i*.18)+'s';
    setTimeout(()=>g.remove(),2200);
  }
}
function sparks(x,y,color){
  for(let i=0;i<5;i++){
    const g=svgEl('g',{transform:'translate('+(x+rnd(-14,14))+','+(y+rnd(-6,6))+')'},$('fx'));
    const c=svgEl('circle',{r:rnd(1.5,3),fill:color||'#f2c230',class:'spark'},g);c.style.animationDelay=(i*.05)+'s';
    setTimeout(()=>g.remove(),1200);
  }
}
function drawJersey(g,id,sleep,num){
  if(!g) return;
  g.textContent='';const T=TEAM[id];if(!T) return;
  if(sleep){
    svgEl('rect',{x:-16,y:-56,width:52,height:60,fill:T.a},g);
    if(T.s==='band') svgEl('rect',{x:-16,y:-36,width:52,height:9,fill:T.b},g);
    if(T.s==='stripes') for(let x=-14;x<36;x+=10) svgEl('rect',{x,y:-56,width:5,height:60,fill:T.b},g);
    if(T.s==='tri'){svgEl('rect',{x:-16,y:-56,width:52,height:8,fill:T.c},g);svgEl('rect',{x:-16,y:-48,width:52,height:8,fill:T.b},g)}
    svgEl('rect',{x:-16,y:-56,width:3,height:60,fill:T.b},g);svgEl('rect',{x:33,y:-56,width:3,height:60,fill:T.b},g);
    return;
  }
  svgEl('rect',{x:-50,y:-92,width:100,height:58,fill:T.a},g);
  if(T.s==='band') svgEl('rect',{x:-50,y:-68,width:100,height:11,fill:T.b},g);
  if(T.s==='stripes') for(let x=-48;x<50;x+=12) svgEl('rect',{x,y:-92,width:6,height:58,fill:T.b},g);
  if(T.s==='tri'){svgEl('rect',{x:-50,y:-92,width:100,height:9,fill:T.c},g);svgEl('rect',{x:-50,y:-83,width:100,height:8,fill:T.b},g)}
  if(T.c&&T.s==='band') svgEl('rect',{x:-50,y:-57,width:100,height:3,fill:T.c},g);
  svgEl('rect',{x:-50,y:-37,width:100,height:3,fill:T.b},g);
  svgEl('path',{d:'M-13 -90 Q0 -78 13 -90',fill:'none',stroke:T.b,'stroke-width':3.5},g);
  const tx=svgEl('text',{x:0,y:-44,'text-anchor':'middle','font-size':14,'font-weight':800,'font-family':'system-ui,sans-serif',fill:T.s==='stripes'?'#ffffff':T.b},g);
  tx.textContent=String(num==null?10:num);
  svgEl('path',{d:'M36 0 C46 -30 38 -66 18 -86 C30 -60 34 -30 22 0Z',fill:'#000',opacity:.13},g);
}
function dressUp(el,coat,wear,prefix,num){
  const c=COATS[coat];
  for(const k in c) if(k!=='n'&&k!=='dog'&&k!=='ear'&&k!=='big') el.style.setProperty('--'+k,String(c[k]));
  el.classList.toggle('dog',!!c.dog);el.classList.toggle('eup',c.ear==='up');el.classList.toggle('elong',c.ear==='long');
  for(const[s] of SLOTS) el.setAttribute('data-'+s,wear[s]||'');
  const team=wear.body?ITEM[wear.body].team:'';
  drawJersey(el.querySelector(prefix+'jersey'),team,false,num);
  drawJersey(el.querySelector(prefix+'jersey2'),team,true);
}
function applyCoat(){dressUp(cat,C?C.coat:pickCoat,C?C.wear:emptyWear(),'#',C?C.num:10)}
function blink(){
  if(!cat.classList.contains('sleep')){cat.classList.add('blink');setTimeout(()=>cat.classList.remove('blink'),140)}
  setTimeout(blink,2500+Math.random()*5000);
}
function earTwitch(){
  cat.classList.add('twitch');setTimeout(()=>cat.classList.remove('twitch'),260);
  setTimeout(earTwitch,6000+Math.random()*9000);
}
const asleepNow=c=>(c=c||C)&&!c.gone&&((isNight(now())&&!(c.wake>now()))||c.nap);
function needs(c){
  if(c.health<40||c.sick) return 'sad';
  if(c.food<30||c.water<30||c.litter>70||c.mood<30) return 'need';
  return '';
}

/* ================= acciones ================= */
function canAct(){
  if(!C){openAdopt();return false}
  if(C.gone){msg(C.name+' no está en casa.');return false}
  if(B==='vet'){msg(C.name+' está en el veterinario.');return false}
  if(battle){msg(C.name+' está en plena batalla.');return false}
  if(fut){msg(C.name+' está pateando penales.');return false}
  if(hueso){msg(C.name+' está buscando el hueso.');return false}
  if(tricks){msg(C.name+' está haciendo trucos.');return false}
  if(B==='walk'){msg(C.name+' salió '+(outing?outing.a:'de paseo')+'. Ya vuelve.');return false}
  return true;
}
function pet(){
  if(!canAct()) return;
  const t=performance.now();ac();
  if(game||visit||B==='roomgo') return;
  if(B==='sleep'||B==='going'){
    cat.classList.add('twitch');setTimeout(()=>cat.classList.remove('twitch'),300);
    C.mood=clamp(C.mood-1);msg('Shh… '+C.name+' está durmiendo. Mueve una oreja y sigue soñando.');return;
  }
  if(B==='eat'||B==='drink'){msg(C.name+' está ocupado '+(B==='eat'?'comiendo':'bebiendo')+'.');return}
  pets=pets.filter(x=>t-x<20000);pets.push(t);
  if(pets.length>6){
    pose('annoyed');busy(2600);SND.hiss();say('¡Fff!',1500);C.mood=clamp(C.mood-3);pets=[];
    note(C.name+' se cansó de los mimos');msg('Demasiados mimos: '+C.name+' necesita su espacio.');
    setTimeout(()=>{pose('');moveTo(SITX+(catX>SITX?-30:30),()=>{B='idle'})},1300);
    return;
  }
  pose('happy');busy(2400);SND.purr(2.6);hearts(3);mission('pet');
  if(Math.random()<.3) setTimeout(()=>SND.trill(),1900);
  C.mood=clamp(C.mood+Math.max(2,9-pets.length));
  if(scaredAt&&performance.now()-scaredAt<25000){scaredAt=0;C.mood=clamp(C.mood+4);setTimeout(()=>say(isDog(C)?'Ya pasó… ¡wuf!':'Ya pasó… prrr',1500),300);msg(C.name+' se calmó con tus cariños. Ánimo +4.',3000)}
  if(pets.length===1) note('Acariciaste a '+C.name+(isDog(C)?'. Movió la cola':'. Ronroneó'));
  setTimeout(()=>{if(cat.classList.contains('happy')&&!game){pose('');B='idle'}},2400);
  save();render();
}
function feed(){
  if(!canAct()) return;
  const was=C.bowlF;C.bowlF=100;SND.kibble();mission('feed');
  note(was>60?'Rellenaste el plato de '+C.name:'Serviste comida a '+C.name);
  if(!asleepNow()&&B==='idle'&&C.food<85) setTimeout(()=>{if(B==='idle'&&!asleepNow())goEat()},900);
  if(asleepNow()) msg('Plato lleno. '+C.name+' comerá cuando despierte.');
  else if(Math.random()<.5) setTimeout(()=>{SND.meow('corto');say('¡Miau!')},500);
  save();render();
}
function water(){
  if(!canAct()) return;
  C.bowlW=100;SND.pour();note('Agua fresca para '+C.name);
  if(asleepNow()) msg('Agua fresca lista para cuando despierte.');
  save();render();
}
function clean(){
  if(!canAct()) return;
  const dirty=C.litter;C.litter=0;C.mood=clamp(C.mood+(dirty>50?6:2));SND.scratch();mission('clean');
  document.querySelectorAll('#fx .poo').forEach(p=>p.remove());
  const lugar=isDog(C)?'el patio':'el arenero';
  note(dirty>8?'Limpiaste '+lugar+' de '+C.name:(isDog(C)?'El patio':'El arenero')+' de '+C.name+' estaba limpio');
  save();render();
}
function vetCost(){return C&&C.sick?VET_SICK:VET_CHECK}
function vet(){
  if(!canAct()) return;
  const cost=vetCost();
  if(!C.sick&&C.health>=95){msg(C.name+' está sano. No necesita ir al veterinario.');return}
  if(G.coins<cost){msg('La consulta cuesta '+cost+' monedas y tienes '+G.coins+'. Mañana recibes '+DAILY+'.');return}
  endGame(true);endVisit(true);clearTimeout(mt);clearTimeout(roomT);$('stage').classList.remove('fade');cat.classList.remove('run','walk');
  G.coins-=cost;bumpCoins();SND.door();
  const c=C,was=c.sick;
  B='vet';pose('');cat.classList.add('away');
  msg('Camino al veterinario con '+c.name+'…',3000);
  setTimeout(()=>{
    if(C!==c||c.gone){return}
    c.sick='';c.sickH=0;c.health=clamp(c.health+(was?40:25));c.mood=clamp(c.mood-10);c.neglect=Math.max(0,c.neglect-6);
    note(was?'El veterinario curó a '+c.name+' ('+ILL[was].n.toLowerCase()+'). Consulta: '+cost+' monedas':'Control con el veterinario: '+c.name+' está mejor. Consulta: '+cost+' monedas');
    cat.classList.remove('away');catX=SITX;catY=CATY;cat.classList.add('quick');place();setTimeout(()=>cat.classList.remove('quick'),60);
    B='idle';SND.meow('queja');say(was?'¡Ya estoy bien!':'Miau',1800);
    msg(was?c.name+' volvió curado. Algo enojado, pero mejor.':c.name+' volvió del control.');
    save();render();
  },2600);
  save();render();
}
/* Dormir / Despertar cuando quieras */
function sleepToggle(){
  if(!canAct()) return;
  ac();
  if(asleepNow()){
    const night=isNight(now());
    C.nap=false;C.napTo=0;
    if(night){C.wake=now()+2*36e5;C.mood=clamp(C.mood-8)}else C.mood=clamp(C.mood-2);
    if(B==='going'){clearTimeout(mt);cat.classList.remove('walk');pose('');B='idle'}
    note('Despertaste a '+C.name+(night?' en plena noche':' de su siesta'));
    setTimeout(()=>{if(C&&!C.gone&&!asleepNow()){SND.meow('queja');say(isDog(C)?'¡Grrr… qué sueño!':'Mrrr… ¿qué pasa?',1800)}},1700);
    msg(night?C.name+' se despertó medio enojado. Se quedará despierto unas 2 horas y luego volverá a dormir.':C.name+' se despertó de la siesta.',5000);
  } else {
    if(game||visit||B==='roomgo'||B==='eat'||B==='drink'){msg(C.name+' está ocupado. Espera un poquito.');return}
    if(B==='busy'){pose('');B='idle';if(catY!==CATY){catY=CATY;place()}}
    C.nap=true;C.napTo=now()+36e5;C.wake=0;
    note('Mandaste a '+C.name+' a dormir');
    msg(C.energy>85?C.name+' no tiene mucho sueño, pero igual se va a acostar.':'A dormir: '+C.name+' se va a su cama.',4000);
  }
  save();render();
}
// los platos están en el living: si anda en otra pieza, primero va para allá
function goEat(){if(B!=='idle')return;if(roomOf(C)!=='living'){goRoom('living',goEat);return}moveTo(FOODX,()=>{pose('eat');B='eat';SND.chomp()})}
function goDrink(){if(B!=='idle')return;if(roomOf(C)!=='living'){goRoom('living',goDrink);return}moveTo(WATERX,()=>{pose('drink');B='drink'})}
function symptom(){
  if(C.sick==='resfrio'){pose('sneeze');busy(700);SND.sneeze();setTimeout(()=>{if(cat.classList.contains('sneeze')){pose('');B='idle'}},700)}
  else if(C.sick==='pulgas'){pose('groom');busy(2500);SND.scratch();setTimeout(()=>{if(cat.classList.contains('groom')){pose('');B='idle'}},2500)}
  else{pose('tilt');busy(1800);SND.meow('queja');setTimeout(()=>{if(cat.classList.contains('tilt')){pose('');B='idle'}},1800)}
}
function idleAct(){
  const r=Math.random(),n=needs(C);
  if(C.sick&&r<.55){symptom();return}
  if(n&&performance.now()>nextMeow){
    const k=n==='sad'?'triste':(C.food<30?'hambre':'queja');
    SND.meow(k);say(n==='sad'?'miau…':'¡Miau!');nextMeow=performance.now()+rnd(30000,60000);return;
  }
  // se pasea sola por la casa (si llueve, no sale al jardín ni a la terraza)
  const rm=roomOf(C),own=C.house.rooms,w=wxNow(),wet=wetWx(w)||(w==='nieve'&&!isDog(C));
  if(wet&&outdoor(rm)){
    msg((w==='tormenta'?'¡Truenos! ':w==='lluvia'?'Empezó a mojarse: ':'Hace frío afuera: ')+C.name+' se entra a la casa.',3500);
    goRoom('living',()=>{SND.meow('queja');say(wetWx(w)?'¡Me mojé!':'¡Brrr!',1400)});return;
  }
  if(own.length>1&&r<.13){const o=own.filter(x=>x!==rm&&!(wet&&outdoor(x)));if(o.length){goRoom(o[Math.floor(Math.random()*o.length)]);return}}
  if(w==='nieve'&&isDog(C)&&rm==='living'&&own.includes('jardin')&&r<.3){msg('¡Está nevando! '+C.name+' corre a jugar a la nieve.',3500);goRoom('jardin',()=>{act('roll',2600,()=>{SND.bark('corto');hearts(2)})});return}
  if(rm!=='living'){if(r<.55){roomAct(rm);return}}
  else if(G.own.rascador&&r<.18&&!isDog(C)){
    moveTo(SCRATCHX,()=>{pose('scratch');busy(3000);SND.scratch();C.mood=clamp(C.mood+2);
      setTimeout(()=>{if(cat.classList.contains('scratch')){pose('');B='idle'}},3000)});
    return;
  }
  else if(r<.36){const ks=Object.keys(INTER).filter(k=>INTER[k].rm==='living');doInter(ks[Math.floor(Math.random()*ks.length)],false);return}
  if(r<.42){pose('groom');busy(4200);setTimeout(()=>{if(cat.classList.contains('groom')){pose('');B='idle'}},4200)}
  else if(r<.58){pose('tilt');busy(1600);setTimeout(()=>{if(cat.classList.contains('tilt')){pose('');B='idle'}},1600)}
  else if(r<.8){moveTo(rnd(160,240),()=>{B='idle'})}
  else if(r<.9&&C.mood>70){SND.trill();say('Mrrp')}
}
/* ================= casa: ambientes ================= */
let roomT=0,roomSig='';
const roomOf=c=>c&&c.house?c.house.room:'living';
function applyRoom(){
  const c=C&&!C.gone?C:null,r=c?c.house.room:'living',s=HSTYLES[c?c.house.style:0]||HSTYLES[0];
  const sc=$('scene');sc.setAttribute('data-room',r);
  sc.style.setProperty('--w1',s.w[0]);sc.style.setProperty('--w2',s.w[1]);sc.style.setProperty('--f1',s.f[0]);sc.style.setProperty('--f2',s.f[1]);
  $('stage').style.setProperty('--sbg',r==='jardin'||r==='terraza'?'#9fd3ee':s.w[1]);
  renderRoomChips();
}
function setRoom(r){if(C&&has(ROOM,r)&&C.house.rooms.includes(r)){C.house.room=r;applyRoom();save()}}
// cambio instantáneo (para la cancha de penales, que está en el living)
function toLiving(){if(C&&C.house.room!=='living')setRoom('living')}
// camina hasta la puerta, cambia de pieza y entra por el otro lado
function goRoom(r,cb){
  if(!C||C.gone||!has(ROOM,r)||!C.house.rooms.includes(r)) return false;
  const c=C;
  if(c.house.room===r){cb&&cb();return true}
  clearTimeout(mt);clearTimeout(roomT);pose('');B='roomgo';
  cat.classList.add('run','walk');catX=-60;catY=CATY;place();
  if(c.wear.neck==='collar') SND.bell(2,.035);
  const ok=()=>C===c&&B==='roomgo';
  roomT=setTimeout(()=>{
    if(!ok()) return;
    $('stage').classList.add('fade');
    roomT=setTimeout(()=>{
      if(!ok()) return;
      setRoom(r);cat.classList.add('quick');catX=440;place();
      roomT=setTimeout(()=>{
        if(!ok()) return;
        cat.classList.remove('quick');$('stage').classList.remove('fade');
        catX=SITX+rnd(-25,25);place();
        roomT=setTimeout(()=>{if(!ok())return;cat.classList.remove('run','walk');B='idle';nextIdle=performance.now()+rnd(2500,6000);cb&&cb()},650);
      },60);
    },260);
  },620);
  return true;
}
function act(p,ms,fn){pose(p);busy(ms);fn&&fn();setTimeout(()=>{if(cat.classList.contains(p)){pose('');B='idle'}},ms)}
// trepa (torre, árbol) y después se baja de un salto
function climb(x,top,tx,ms,land){
  moveTo(x,()=>{
    cat.classList.add('run');pose('pounce');busy(ms+800);catY=top;place();SND.thump();
    setTimeout(()=>{if(catY!==CATY&&B==='busy'){pose('');say(tx,1600)}},700);
    setTimeout(()=>{if(catY!==CATY&&B==='busy'){pose('pounce');catY=CATY;catX=land;place();SND.thump();setTimeout(()=>{cat.classList.remove('run');pose('');B='idle'},650)}},ms);
  });
}
// un pajarito cruza la ventana del living
function bird(){
  const clip=svgEl('g',{'clip-path':'url(#glass)'},$('fx')),g=svgEl('g',{class:'bird'},clip);
  svgEl('path',{d:'M-7 0 q3.5 -5 7 0 q3.5 -5 7 0',fill:'none',stroke:'#3b2c25','stroke-width':1.8,'stroke-linecap':'round'},g);
  g.style.transform='translate(30px,78px)';g.getBoundingClientRect();g.style.transform='translate(140px,58px)';
  setTimeout(()=>clip.remove(),2600);
}
// el objeto que tocas se mueve un poquito
function wob(el){if(!el)return;el.classList.remove('wob');void el.getBoundingClientRect();el.classList.add('wob');setTimeout(()=>el.classList.remove('wob'),700)}
const intEl=k=>document.querySelector('[data-int="'+k+'"]');
// cosas de la casa con las que juega (tócalas, o las usa sola). Las sin elemento solo las hace sola.
const INTER={
 ventana:{rm:'living',f:d=>moveTo(84,()=>act('tilt',2600,()=>{bird();if(d){SND.bark('corto');say('¡Guau! ¡Un pájaro!',1700)}else{SND.trill();say('¡Ek-ek-ek! ¡Un pajarito!',1700)}}))},
 lampara:{rm:'living',f:d=>moveTo(338,()=>act('bat',800,()=>{SND.thump();setTimeout(()=>wob(intEl('lampara')),250);say(d?'¡Wuf!':'¡Toc!',1000)}))},
 alfombra:{rm:'living',f:d=>moveTo(rnd(170,230),()=>act('roll',2800,()=>{hearts(2);C.mood=clamp(C.mood+1);say(d?'¡A rascarse la espalda!':'Mrrrp…',1400)}))},
 cuadro:{rm:'living',f:d=>moveTo(219,()=>act('tilt',2200,()=>say(d?'¿Eso se come?':'Qué arte…',1600)))},
 cama:{rm:'living',f:d=>moveTo(BEDX-12,()=>act('happy',2600,()=>{SND.purr(1.8);say(d?'Doy vueltas y vueltas':'Amasando la camita',1600)}))},
 arbol:{rm:'jardin',f:d=>d?moveTo(84,()=>act('tilt',2400,()=>{SND.sniff?SND.sniff():SND.pant(1);say('Snif snif… ¡aquí pasó otro perro!',1800)})):climb(48,150,'¡Veo todo el jardín!',4500,84)},
 flores:{rm:'jardin',f:d=>moveTo(300,()=>act('sneeze',900,()=>{SND.sneeze();say('¡Achís! Polen…',1300);sparks(330,230,'#f2c230')}))},
 mariposa:{rm:'jardin',f:d=>{cat.classList.add('run');moveTo(rnd(90,330),()=>{cat.classList.remove('run');act('pounce',600,()=>{SND.thump();sparks(catX+10,CATY-60,'#ff9a3c');say(d?'¡Wuf! ¡Una mariposa!':'¡Mrrp! ¡Mariposa!',1400)})})}},
 pasto:{rm:'jardin',f:d=>act('roll',3200,()=>{SND.trill();hearts(2)})},
 camagrande:{rm:'dormitorio',f:d=>moveTo(BEDX-20,()=>act('pounce',600,()=>{SND.thump();setTimeout(()=>{if(B==='idle'||B==='busy')act('happy',2000,()=>{SND.purr(1.6);say('Qué cama más blanda',1500)})},650)}))},
 afuera:{rm:'dormitorio',f:d=>moveTo(110,()=>act('tilt',2000,()=>say('¿Qué hay afuera?',1500)))},
 refri:{rm:'cocina',f:d=>moveTo(300,()=>act('tilt',2400,()=>{
   say(d?'¿Algo rico?':'¿Atún?',1500);SND.meow('hambre');
   if(Math.random()<.35)setTimeout(()=>{if(C&&!C.gone){C.food=clamp(C.food+3);SND.chomp();note('A '+C.name+' le cayó una miga en la cocina')}},1200);
 }))},
 torre:{rm:'juegos',f:d=>climb(307,161,d?'¡Mírame!':'Desde aquí veo todo',6000,272)},
 pelotas:{rm:'juegos',f:d=>moveTo(100,()=>act('roll',2800,()=>{SND.pop();for(let i=0;i<3;i++)setTimeout(()=>sparks(100,215,['#e84f6a','#f2c230','#3d7dca'][i]),i*350);C.mood=clamp(C.mood+1)}))},
 reposera:{rm:'terraza',f:d=>moveTo(96,()=>act('happy',3000,()=>{SND.purr(2.2);say('¡Qué sol más rico!',1600)}))},
 planta:{rm:'terraza',f:d=>moveTo(54,()=>act('bat',700,()=>{SND.whoosh();setTimeout(()=>wob(intEl('planta')),200);say(d?'Snif… ¿y esta hoja?':'¡Hoja mala!',1300)}))},
 radio:{rm:'living',self:false,f:()=>radioToggle()},
 aves:{rm:'jardin',self:false,f:()=>fillSeeds()},
 huerto:{rm:'jardin',self:false,f:()=>openHuerto()},
 vista:{rm:'terraza',f:d=>moveTo(250,()=>act('tilt',2200,()=>say('Qué vista…',1500)))}
};
function doInter(k,tapped){
  if(!has(INTER,k)) return;
  if(tapped){C.mood=clamp(C.mood+1);mission('touch')}
  nextIdle=performance.now()+rnd(8000,14000);
  INTER[k].f(isDog(C));
}
// tocaste algo del fondo: si está tranquilo, va para allá
function tapInter(el){
  const k=el.getAttribute('data-int');
  wob(el);
  if(k==='trofeo'){tapTrofeo();return}
  if(k==='marcador'){openLiga();return}
  if(k==='lampara'&&G&&C&&!C.gone&&roomOf(C)==='living'&&phase(now())==='night'){lampOff=!lampOff;SND.click();renderClock();msg(lampOff?'Apagaste la lámpara. Buenas noches…':'Prendiste la lámpara.',2500);return}
  if(!C||C.gone||!has(INTER,k)||INTER[k].rm!==roomOf(C)) return;
  if(k==='huerto'){openHuerto();return}
  if(B==='vet'||B==='walk'||battle||fut||hueso||game||visit) return;
  if(asleepNow()){msg(C.name+' está durmiendo. Puedes despertarlo con el botón Despertar.');return}
  if(B==='eat'||B==='drink'||B==='roomgo'||B==='going'){msg(C.name+' está ocupado. Espera un poquito.');return}
  if(B==='busy'){if(catY!==CATY)return;pose('');B='idle'}
  if(B!=='idle') return;
  doInter(k,true);
}
/* ================= misiones del día ================= */
function ensureMis(){
  if(!G) return null;
  const k=dayKey(now());
  if(!G.mis||G.mis.d!==k){
    const pool=MISSIONS.slice(),l=[];
    while(l.length<3&&pool.length){const m=pool.splice(Math.floor(Math.random()*pool.length),1)[0];l.push({k:m.k,n:0})}
    G.mis={d:k,l,b:false};misSig='';
  }
  return G.mis;
}
function mission(k){
  const M=ensureMis();if(!M) return;
  const it=M.l.find(x=>x.k===k);if(!it) return;
  const goal=MIS[k].n;if(it.n>=goal) return;
  it.n++;
  if(it.n>=goal){
    G.coins+=MIS_COINS;if(C&&!C.gone)C.xp+=5;bumpCoins();setTimeout(()=>SND.coin(),300);
    note('Misión cumplida: '+MIS[k].t.toLowerCase()+' (+'+MIS_COINS+' monedas)');
    let m='¡Misión cumplida! '+MIS[k].t+'. +'+MIS_COINS+' monedas y +5 de experiencia.';
    if(!M.b&&M.l.every(x=>x.n>=MIS[x.k].n)){M.b=true;G.coins+=MIS_BONUS;m+=' ¡Hiciste las 3 de hoy! +'+MIS_BONUS+' de premio extra.';note('Todas las misiones del día: +'+MIS_BONUS+' monedas')}
    setTimeout(()=>msg(m,6000),900);
  }
  save();renderMis();
}
let misSig='';
function renderMis(){
  const box=$('mis');if(!box) return;
  const show=!!(G&&C&&!C.gone);box.classList.toggle('on',show);
  if(!show) return;
  const M=ensureMis(),sig=JSON.stringify(M);if(sig===misSig) return;misSig=sig;
  const done=M.l.filter(x=>x.n>=MIS[x.k].n).length;
  $('misS').textContent=done+' de '+M.l.length+(M.b?' · ¡completas!':' · +'+MIS_COINS+' c/u, +'+MIS_BONUS+' si haces las 3');
  const ul=$('misL');ul.textContent='';
  for(const x of M.l){
    const m=MIS[x.k],ok=x.n>=m.n,li=document.createElement('li'),i=document.createElement('i'),s=document.createElement('span'),b=document.createElement('b');
    li.classList.toggle('ok',ok);i.textContent=ok?'✓':'';s.textContent=m.t;b.textContent=Math.min(x.n,m.n)+'/'+m.n;
    li.append(i,s,b);ul.appendChild(li);
  }
}
/* ================= popó ================= */
let pooAt=0;
function dropPoo(x,y,bury){
  const g=svgEl('g',{class:'poo',transform:'translate('+x+','+y+')'},$('fx'));
  const p=svgEl('g',{class:'pooB'},g);
  svgEl('ellipse',{cx:0,cy:-3,rx:9,ry:4,fill:'#6b4423'},p);
  svgEl('ellipse',{cx:0,cy:-8,rx:6.5,ry:3.6,fill:'#7a4e2c'},p);
  svgEl('path',{d:'M-3 -11 q3 -6 5 -1 q-2 1 -5 1z',fill:'#8a5a33'},p);
  svgEl('ellipse',{cx:-2,cy:-9,rx:2,ry:1,fill:'#fff',opacity:.25},p);
  const st=svgEl('g',{class:'stink',fill:'none',stroke:'#7d8a3a','stroke-width':1.4,'stroke-linecap':'round'},g);
  for(const dx of[-6,0,6]){const s=svgEl('path',{d:'M'+dx+' -16 q-3 -4 0 -8 q3 -4 0 -8'},st);s.style.animationDelay=((dx+6)*.06)+'s'}
  if(bury) setTimeout(()=>g.classList.add('bury'),2600);
  setTimeout(()=>g.remove(),bury?3600:9000);
}
function doPoop(){
  const dog=isDog(C),c=C,rm=roomOf(C);
  const run=()=>{
    if(C!==c||B!=='idle'||asleepNow()) return;
    const yard=dog&&roomOf(C)==='jardin',x=yard?rnd(140,300):330;
    moveTo(x,()=>{
      if(C!==c) return;
      pose('poop');busy(dog?3400:5200);
      setTimeout(()=>{if(C===c&&cat.classList.contains('poop')){
        dropPoo(catX+(yard?-48:46),yard?CATY+4:CATY-2,!dog);SND.pop();
        C.litter=clamp(C.litter+8);note(C.name+(dog?' hizo popó'+(yard?' en el jardín':' en el patio'):' hizo popó en el arenero y la tapó'));
      }},1500);
      setTimeout(()=>{if(C===c&&cat.classList.contains('poop')){
        if(dog){pose('happy');SND.pant(1);say('¡Listo!',1000);setTimeout(()=>{if(cat.classList.contains('happy')){pose('');B='idle'}},1200)}
        else{pose('scratch');SND.scratch();setTimeout(()=>SND.scratch(),700);setTimeout(()=>{if(cat.classList.contains('scratch')){pose('');B='idle';say('Tapadito',1000)}},1800)}
      }},2600);
    });
  };
  if(dog&&C.house.rooms.includes('jardin')&&rm!=='jardin') goRoom('jardin',run);
  else if(!dog&&rm!=='living') goRoom('living',run);
  else if(dog&&rm!=='jardin'&&rm!=='living') goRoom('living',run);
  else run();
}
/* ================= sueños ================= */
let nextDream=0;
function dream(){
  const dog=isDog(C),ic=dog?['hueso','palo','pelota','paseo']:['raton','snack','pelota','pluma'];
  const k=ic[Math.floor(Math.random()*ic.length)];
  const g=svgEl('g',{class:'dream',transform:'translate('+(catX-62)+','+(CATY-96)+')'},$('fx'));
  svgEl('circle',{cx:22,cy:34,r:3,fill:'#fff',opacity:.85},g);svgEl('circle',{cx:14,cy:26,r:4.5,fill:'#fff',opacity:.85},g);
  svgEl('ellipse',{cx:0,cy:0,rx:22,ry:17,fill:'#fff',opacity:.92},g);
  const i=svgEl('g',{transform:'translate(-12,-12)',fill:'none',stroke:'#6d4a35','stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  i.innerHTML=GLYPH[k]; // íconos fijos del juego, nunca texto del usuario
  setTimeout(()=>g.remove(),3400);
}
// lo que hace en cada ambiente cuando está tranquilo
function roomAct(rm){
  const ks=Object.keys(INTER).filter(k=>INTER[k].rm===rm&&INTER[k].self!==false);
  if(ks.length) doInter(ks[Math.floor(Math.random()*ks.length)],false);
}
function visitRoom(r){
  if(!canAct()) return;
  if(!C.house.rooms.includes(r)||C.house.room===r) return;
  if(asleepNow()){msg(C.name+' está durmiendo. Mañana recorre la casa.');return}
  if(game||visit||B==='eat'||B==='drink'||B==='roomgo'||B==='going'){msg(C.name+' está ocupado. Espera un poquito.');return}
  if(B==='busy'){pose('');B='idle'}
  SND.pop();goRoom(r,()=>{if(Math.random()<.5){SND.meow('corto');say('¡Miau!',1000)}});
}
function renderRoomChips(){
  const box=$('roomChips'),show=!!(C&&!C.gone);
  const sig=show?C.id+':'+C.house.rooms.join(',')+':'+C.house.room:'';
  if(sig===roomSig) return;roomSig=sig;
  box.textContent='';box.classList.toggle('on',show);
  if(!show) return;
  const lb=document.createElement('span');lb.className='rlb';lb.textContent='Casa:';box.appendChild(lb);
  for(const r of ROOMS){
    if(!C.house.rooms.includes(r.id)) continue;
    const b=document.createElement('button'),i=document.createElement('i'),s=document.createElement('span');
    b.type='button';b.setAttribute('aria-current',String(C.house.room===r.id));i.style.background=r.col;s.textContent=r.n;
    b.append(i,s);b.onclick=()=>visitRoom(r.id);box.appendChild(b);
  }
  const a=document.createElement('button');a.type='button';a.className='add';
  a.textContent=C.house.rooms.length<ROOMS.length?'+ Ampliar casa':'Pintura';a.onclick=openHouse;box.appendChild(a);
}
function openHouse(){
  if(!G||!C){openAdopt();return}
  if(C.gone){msg(C.name+' no está en casa.');return}
  renderHouse();openSheet('mHouse');
}
function renderHouse(){
  $('hoH').textContent='Casa de '+C.name;$('hoCoins').textContent=G.coins+' monedas';
  const ul=$('roomList');ul.textContent='';
  for(const r of ROOMS){
    const li=document.createElement('li'),gl=document.createElement('span'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bt=document.createElement('button');
    gl.className='gl';gl.innerHTML=glyph(r.id);tx.className='tx';b.textContent=r.n;s.textContent=r.d;tx.append(b,s);
    bt.type='button';bt.className='bt';
    if(C.house.rooms.includes(r.id)){
      if(C.house.room===r.id){bt.textContent='Está aquí';bt.classList.add('own');bt.disabled=true}
      else{bt.textContent='Ir';bt.onclick=()=>{closeAll();visitRoom(r.id)}}
    } else {bt.textContent=r.p+' monedas';bt.disabled=G.coins<r.p;bt.onclick=()=>buyRoom(r)}
    li.append(gl,tx,bt);ul.appendChild(li);
  }
  const box=$('paints');box.textContent='';
  HSTYLES.forEach((s,i)=>{
    const b=document.createElement('button'),sw=document.createElement('i');
    b.type='button';b.setAttribute('aria-pressed',String(C.house.style===i));
    sw.style.background='linear-gradient(180deg,'+s.w[0]+' 58%,'+s.f[0]+' 58%)';
    b.append(sw,document.createTextNode(s.n));
    b.onclick=()=>{C.house.style=i;applyRoom();save();renderHouse();SND.pop()};
    box.appendChild(b);
  });
}
function buyRoom(r){
  if(!C||C.house.rooms.includes(r.id)) return;
  if(G.coins<r.p){msg('Te faltan monedas. Mañana recibes '+DAILY+' más.');return}
  G.coins-=r.p;C.house.rooms.push(r.id);bumpCoins();SND.buy();
  note('La casa de '+C.name+' ahora tiene '+r.n.toLowerCase());
  roomSig='';save();render();renderHouse();
  msg('¡Nuevo ambiente: '+r.n+'! '+r.d+' Tócalo arriba de la pantalla para llevar a '+C.name+'.',6000);
}
function escapedNow(c){
  if(c!==C) {msg(c.name+' se escapó. Revisa su pestaña.');return}
  endGame(true);endVisit(true);clearTimeout(mt);
  pose('');B='idle';SND.sad();showActive();
}
function rescue(){
  if(!C||!C.gone) return;
  if(G.coins<RESCUE){msg('Te faltan monedas. Mañana recibes '+DAILY+' más.');return}
  G.coins-=RESCUE;C.gone=false;C.neglect=0;C.nap=false;
  C.food=Math.max(C.food,45);C.water=Math.max(C.water,45);C.mood=45;C.health=Math.max(C.health,50);C.litter=0;
  note('Encontraste a '+C.name+' en el tejado del vecino. Volvió a casa');
  showActive();setTimeout(()=>{SND.meow('hola');say('¡Miau!');hearts(4)},600);save();render(true);
}
function removeActive(){
  if(!C) return;
  const name=C.name;
  const gid=C.id;
  G.cats=G.cats.filter(c=>c!==C);note(name+' se fue a otro hogar');
  G.portraits=G.portraits.filter(x=>x!==gid);G.frames=G.frames.filter(f=>f!=='ret-'+gid);
  G.active=G.cats[0]?G.cats[0].id:0;
  showActive();save();render(true);
  if(!C) openAdopt();
}

/* ================= juegos ================= */
let game=null,hueso=null;
// sp: 'c' solo gatos, 'd' solo perros, sin sp = ambos
const GAMES=[
  {id:'gol',t:'Gol de Michi',d:'Fútbol de 60 segundos: corre, salta y remata contra un rival y su arquero. Chilenas y palomitas valen más.',need:null},
  {id:'ruleta',t:'Ruleta de la suerte',d:'Un giro gratis al día (y otro si completas las 3 misiones): monedas, snacks, experiencia…',need:null},
  {id:'sorpresa',t:'Ruleta de juegos',d:'¿No sabes a qué jugar? Gira y la ruleta elige un juego.',need:null},
  {id:'memo',t:'Memorice',d:'Encuentra los 6 pares de cartas con la menor cantidad de jugadas.',need:null},
  {id:'vasos',t:'Vasos',d:'Sigue con la vista el vaso que esconde el premio mientras se mezclan. 5 rondas.',need:null},
  {id:'golos',t:'Atrapa golosinas',d:'Caen premios: toca o arrastra para que tu mascota los atrape. Esquiva lo que le hace mal. 25 segundos.',need:null},
  {id:'huerto',t:'Huerto',d:'En el jardín: planta, riega y cosecha hierba gatera, zanahorias, frutillas y girasoles.',need:null},
  {id:'reto',t:'Reto entre amigos',d:'Crea un código de reto o pelea contra la mascota de un amigo. Es amistoso: nadie queda herido.',need:null},
  {id:'bano',t:'Baño',d:'Enjabona, enjuaga con la ducha y a sacudirse. Sube la salud y quita las pulgas. Cada 12 horas.',need:null},
  {id:'cepillo',t:'Cepillar',d:'Pasa el dedo por su pelaje: sube el ánimo y la salud. Cada '+4+' horas.',need:null},
  {id:'palo',t:'Traer el palo',d:'Toca el suelo para lanzar el palo y mira cómo te lo trae. 20 segundos.',need:null,sp:'d'},
  {id:'hueso',t:'Busca el hueso',d:'3 rondas: toca el montículo donde crees que está enterrado. Su nariz a veces te da una pista.',need:null,sp:'d'},
  {id:'paseo',t:'Salir de paseo',d:'Una vuelta por el parque: mucho ánimo, pero cansa. Cada '+WALK_H+' horas.',need:null,sp:'d'},
  {id:'burbujas',t:'Burbujas',d:'Salen burbujas: tócalas y tu perro salta a reventarlas antes de que se vayan. 20 segundos.',need:null,sp:'d'},
  {id:'tira',t:'Tira y afloja',d:'Tu perro agarra la cuerda: toca la escena lo más rápido que puedas para ganarle. 10 segundos.',need:null,sp:'d'},
  {id:'trucos',t:'Trucos',d:'Tu perro hace una serie de trucos y tú la repites con los botones. Cada ronda es más larga.',need:null,sp:'d'},
  {id:'cajas',t:'Cajas sorpresa',d:'Se esconde en una de 3 cajas y se asoma: toca la caja justo cuando lo veas. 20 segundos.',need:null},
  {id:'pluma',t:'Pluma',d:'Agita la pluma y mira cómo la caza.',need:null,sp:'c'},
  {id:'polilla',t:'Polilla',d:'Una polilla de juguete revolotea: toca para que salte cuando vuele bajito. 20 segundos.',need:null,sp:'c'},
  {id:'pelota',t:'Pelota con cascabel',d:'Toca el suelo para lanzarla. 20 segundos.',need:'pelota'},
  {id:'laser',t:'Puntero láser',d:'Toca o arrastra en el suelo para mover el punto. 20 segundos.',need:'laser',sp:'c'},
  {id:'raton',t:'Ratón de juguete',d:'Acecha y salta. Toca el ratón para que corra.',need:'raton',sp:'c'},
  {id:'catnip',t:'Hierba gatera',d:'Una vez al día: se revuelca feliz.',need:'catnip',sp:'c'},
  {id:'snack',t:'Snack de atún',d:'Dáselo en la mano.',need:'snack'}
];
const gameFits=g=>!g.sp||(g.sp==='d')===isDog(C);
function canPlay(g){
  if(!C||C.gone) return 'No hay gato en casa.';
  if(B==='vet') return C.name+' está en el veterinario.';
  if(battle) return C.name+' está en plena batalla.';
  if(fut) return C.name+' está pateando penales.';
  if(hueso) return C.name+' está buscando el hueso.';
  if(tricks) return C.name+' está haciendo trucos.';
  if(B==='walk') return C.name+' está de paseo.';
  if(B==='roomgo') return C.name+' se está cambiando de pieza.';
  if(brush) return C.name+' se está cepillando.';
  if(bath) return C.name+' se está bañando.';
  if(asleepNow()) return C.name+(C.nap?' toma una siesta.':' duerme. Es de noche.');
  if(g!=='snack'&&C.energy<15) return C.name+' está muy cansado para jugar.';
  if(g!=='snack'&&C.sick==='herido') return C.name+' quedó herido en la arena. Primero llévalo al veterinario.';
  if(g!=='snack'&&C.sick&&!(g==='bano'&&C.sick==='pulgas')) return C.name+' está enfermo. Primero llévalo al veterinario.';
  if(B==='eat'||B==='drink') return 'Espera a que termine de '+(B==='eat'?'comer':'beber')+'.';
  if((g==='trip'||g==='paseo')&&wxNow()==='tormenta') return 'Hay tormenta: mejor no salir hasta que pase.';
  return '';
}
function startGame(id){
  closeAll();
  if(id==='ruleta'){openLuck();return}
  if(id==='huerto'){openHuerto();return}
  if(id==='reto'){openFriends();return}
  if(id==='gol'){openGol();return}
  const why=canPlay(id);if(why){msg(why);return}
  endGame(true);endVisit(true);clearTimeout(mt);cat.classList.remove('walk');pose('');
  if(catY!==CATY){catY=CATY;place()}
  if(id==='sorpresa'){openSpinGames();return}
  if(id==='memo'){openMemo();return}
  if(id==='vasos'){openVasos();return}
  if(id==='cepillo'){startBrush();return}
  if(id==='bano'){startBath();return}
  const t=performance.now();
  if(id==='snack'){
    if(G.snacks<1){msg('No te quedan snacks. Cómpralos en la tienda.');return}
    G.snacks--;busy(2800);pose('snack');SND.chomp();setTimeout(()=>SND.chomp(),900);
    setTimeout(()=>{pose('');B='idle';C.food=clamp(C.food+15);C.mood=clamp(C.mood+10);hearts(3);SND.trill();note(C.name+' se comió un snack de atún');save();render()},2600);
    return;
  }
  if(id==='catnip'){
    const k=dayKey(now());
    if(C.nip===k){msg(C.name+' ya tuvo su hierba gatera hoy. Mañana de nuevo.');return}
    C.nip=k;busy(6500);pose('roll');SND.trill();setTimeout(()=>SND.purr(3),1200);setTimeout(()=>SND.trill(),3800);
    let n=0;const iv=setInterval(()=>{hearts(1);if(++n>5)clearInterval(iv)},900);
    setTimeout(()=>{pose('');B='idle';C.mood=clamp(C.mood+25);note(C.name+' se revolcó en la hierba gatera');save();render()},6400);
    return;
  }
  if(id==='paseo'){startWalk();return}
  if(id==='hueso'){startHueso();return}
  if(id==='trucos'){startTricks();return}
  game={id,score:0,end:t+(id==='pluma'?7000:id==='tira'?10000:20000),last:0,arrive:0,idleAt:t,ivl:0};
  B='game';
  catX=SITX;place();
  if(id==='palo'){$('ball').classList.add('stick');setBall(SITX+80,true);msg('Toca el suelo para lanzar el palo.')}
  if(id==='pluma'){
    $('toyg').setAttribute('transform','translate('+(SITX+38)+',0)');$('toy').classList.add('on');pose('play');
    setTimeout(()=>SND.meow('corto'),900);
  }
  if(id==='pelota'){setBall(SITX+80,true);msg('Toca el suelo para lanzar la pelota.')}
  if(id==='laser'){setDot(SITX+90,268);$('dot').classList.add('on');msg('Toca o arrastra sobre el suelo para mover el punto rojo.')}
  if(id==='raton'){setMouse(330);$('mouse').classList.add('on');game.next=t+800;msg(C.name+' vio un ratón…')}
  if(id==='burbujas'){game.bub=[];game.next=t+400;game.lost=0;$('bubbles').textContent='';$('bubbles').classList.add('on');msg('¡Burbujas! Tócalas para que '+C.name+' salte a reventarlas.')}
  if(id==='tira'){game.pull=50;game.taps=0;catX=SITX-40;place();pose('stalk');$('rope').classList.add('on');drawRope();SND.bark('corto');say('¡Grrr!',1000);msg('¡Tira y afloja! Toca la escena muy rápido para ganarle a '+C.name+'.')}
  if(id==='cajas'){
    if(roomOf(C)!=='living') setRoom('living');
    game.box=1;game.peek=false;game.next=t+1400;game.miss=0;
    $('boxes').classList.add('on');cat.classList.add('inbox');cat.setAttribute('clip-path','url(#boxClip)');
    boxJump(1);SND.pop();msg('¡Cajas sorpresa! '+C.name+' se escondió. Toca la caja cuando se asome.');
  }
  if(id==='golos'){
    game.items=[];game.next=t+600;game.tx=SITX;game.stun=0;game.end=t+GOL_MS;
    $('bubbles').textContent='';$('bubbles').classList.add('on');cat.classList.add('catch');
    msg('¡Atrapa golosinas! Toca o arrastra para mover a '+C.name+'. ¡Ojo con '+(isDog(C)?'el chocolate':'la cebolla')+'!');
  }
  if(id==='polilla'){
    game.ph=rnd(0,6);game.jumpAt=0;game.mo={x:300,y:200};$('moth').classList.add('on');mothTick(t);
    msg('Toca la escena para que '+C.name+' salte cuando la polilla vuele bajito.');
  }
  game.ivl=setInterval(gameTick,120);
  $('stage').classList.add('playing');
}
function setBall(x,instant){
  const b=$('ball'),r=$('ballr');
  const old=game&&game.bx!=null?game.bx:(visit&&visit.bx!=null?visit.bx:x);
  if(instant){b.style.transition='none';r.style.transition='none'}
  b.style.transform='translate('+x+'px,268px)';
  const rot=(parseFloat(r.dataset.rot||'0')+(x-old)/(2*Math.PI*7)*360);
  r.dataset.rot=String(rot);r.style.transform='rotate('+rot+'deg)';
  if(instant){b.getBoundingClientRect();b.style.transition='';r.style.transition=''}
  b.classList.add('on');if(game)game.bx=x;if(visit)visit.bx=x;
}
function setDot(x,y){$('dot').style.transform='translate('+x+'px,'+y+'px)';if(game){game.dx=x;game.dy=y}}
function setMouse(x){
  const m=$('mouse'),f=$('mousef'),old=game&&game.mx!=null?game.mx:x;
  m.style.transform='translate('+x+'px,272px)';
  f.setAttribute('transform',x>old?'scale(-1,1)':'');
  if(game)game.mx=x;
}
function chaseTo(x){
  const tx=Math.max(40,Math.min(360,x));
  if(Math.abs(tx-catX)>6){
    cat.classList.add('run','walk');catX=tx;place();game.arrive=performance.now()+620;
    if(C.wear.neck==='collar') SND.bell(1,.03);
  }
}
function gameTick(){
  if(!game) return;
  const t=performance.now();
  if(asleepNow()||C.gone){endGame();return}
  if(t>game.arrive) cat.classList.remove('walk');
  if(game.id==='pluma'&&t>game.last+1500){game.last=t;game.score++}
  if(game.id==='laser'){
    if(t-game.idleAt>1400&&t>game.last+700){game.idleAt=t;setDot(Math.max(30,Math.min(370,game.dx+rnd(-140,140))),rnd(250,290))}
    chaseTo(game.dx-14);
    if(t>game.arrive&&Math.abs(catX-(game.dx-14))<8&&t-game.last>950){
      game.last=t;game.score++;pose('pounce');SND.thump();sparks(game.dx,game.dy,'#ff3b3b');
      setTimeout(()=>{if(game&&game.id==='laser'){pose('');setDot(Math.max(30,Math.min(370,game.dx+rnd(-120,120)*(Math.random()<.5?-1:1))),rnd(250,290))}},450);
    }
    msg('Láser: '+C.name+' lo atrapó '+game.score+' '+(game.score===1?'vez':'veces')+' · quedan '+Math.ceil((game.end-t)/1000)+' s',400);
  }
  if(game.id==='palo'&&!game.thrown) msg('Palo: te lo trajo '+game.score+' '+(game.score===1?'vez':'veces')+' · toca el suelo para lanzarlo · quedan '+Math.ceil((game.end-t)/1000)+' s',400);
  else if(game.id==='pelota'||game.id==='palo'){
    const side=game.bx>catX?-16:16,gid=game.id;
    chaseTo(game.bx+side);
    if(t>game.arrive&&Math.abs(catX-(game.bx+side))<8&&t-game.last>900){
      game.last=t;game.score++;
      if(gid==='palo'){
        game.thrown=false;
        // lo recoge y te lo trae de vuelta al centro
        pose('pounce');SND.thump();if(game.score%2)setTimeout(()=>SND.bark('corto'),250);
        setTimeout(()=>{if(game&&game.id==='palo'){pose('');setBall(SITX+rnd(-30,30));chaseTo(SITX+rnd(-10,10));hearts(1)}},300);
      }else{
        pose('bat');SND.bell(3,.06);
        setTimeout(()=>{if(game&&game.id==='pelota'){pose('');const nx=Math.max(30,Math.min(370,game.bx+(side<0?1:-1)*rnd(40,120)));setBall(nx)}},250);
      }
    }
    msg(gid==='palo'?'Palo: te lo trajo '+game.score+' '+(game.score===1?'vez':'veces')+' · quedan '+Math.ceil((game.end-t)/1000)+' s':'Pelota: '+game.score+' golpes · quedan '+Math.ceil((game.end-t)/1000)+' s',400);
  }
  if(game.id==='raton'){
    if(!game.phase&&t>game.next){
      game.phase='stalk';chaseTo(game.mx+(game.mx>catX?-60:60));
      setTimeout(()=>{if(game&&game.id==='raton'){cat.classList.remove('walk');pose('stalk');game.pounceAt=performance.now()+rnd(900,1700)}},650);
    }
    if(game.phase==='stalk'&&game.pounceAt&&t>game.pounceAt){
      game.pounceAt=0;pose('pounce');chaseTo(game.mx+(game.mx>catX?-12:12));SND.thump();
      const caught=Math.random()<.6;
      setTimeout(()=>{
        if(!game||game.id!=='raton')return;
        if(caught){game.score++;SND.squeak();sparks(game.mx,262,'#b5b5ba');say('¡Te tengo!',900)}
        else runMouse();
        pose('');game.phase='';game.next=performance.now()+rnd(900,1600);
        setTimeout(()=>{if(game&&game.id==='raton')runMouse()},700);
      },500);
    }
    msg('Ratón: lo atrapó '+game.score+' '+(game.score===1?'vez':'veces')+' · quedan '+Math.ceil((game.end-t)/1000)+' s',400);
  }
  if(game.id==='burbujas') bubTick(t);
  if(game.id==='golos') golTick(t);
  if(game.id==='cajas') boxTick(t);
  if(game.id==='polilla'){
    mothTick(t);
    if(t>game.arrive&&t-game.jumpAt>1600&&t-game.idleAt>1300){game.idleAt=t;chaseTo(game.mo.x+(game.mo.x>catX?-30:30))}
    msg('Polilla: la atrapó '+game.score+' '+(game.score===1?'vez':'veces')+' · toca para que salte · quedan '+Math.max(0,Math.ceil((game.end-t)/1000))+' s',400);
  }
  if(game.id==='tira'){
    // el perro tira con fuerza; de vez en cuando da un tirón
    game.pull-=1.05+(Math.random()<.06?rnd(3,6):0)+levelOf(C)*.04;
    if(game.pull<=0||game.pull>=100){game.score=game.pull>=100?1:0;game.end=0}
    game.pull=Math.max(0,Math.min(100,game.pull));
    catX=SITX-40+(game.pull-50)*.5;place();drawRope();
    const n=Math.round(game.pull/10);
    msg('Tira y afloja: Tú '+'▮'.repeat(n)+'▯'.repeat(10-n)+' '+C.name+' · quedan '+Math.max(0,Math.ceil((game.end-t)/1000))+' s',400);
    if(t>game.end) game.score=game.pull>=50?1:0;
  }
  if(t>game.end) endGame();
}
/* --- perros: burbujas --- */
function bubTick(t){
  const g=game;
  if(t>g.next&&t<g.end-1500){
    g.next=t+rnd(650,1100);
    const x=rnd(40,360),el=svgEl('g',{class:'bub'},$('bubbles')),r=rnd(9,15);
    svgEl('circle',{r,fill:'#bfe6ff','fill-opacity':.35,stroke:'#7cc7ef','stroke-width':1.6},el);
    svgEl('path',{d:'M'+(-r*.5)+' '+(-r*.2)+' a'+(r*.55)+' '+(r*.55)+' 0 0 1 '+(r*.45)+' '+(-r*.4),stroke:'#fff','stroke-width':1.6,fill:'none','stroke-linecap':'round'},el);
    const b={el,x,y:262,vy:rnd(26,40),r,dx:rnd(-8,8)};el.style.transform='translate('+x+'px,262px)';g.bub.push(b);
  }
  for(const b of g.bub.slice()){
    if(b.hit) continue;
    b.y-=b.vy*.12;b.x=Math.max(20,Math.min(380,b.x+b.dx*.12));
    b.el.style.transform='translate('+b.x.toFixed(1)+'px,'+b.y.toFixed(1)+'px)';
    if(b.y<24){g.lost++;b.el.remove();g.bub.splice(g.bub.indexOf(b),1)}
  }
  msg('Burbujas: '+g.score+' reventadas · quedan '+Math.max(0,Math.ceil((g.end-t)/1000))+' s',400);
}
function bubTap(q){
  const g=game;let best=null,bd=34;
  for(const b of g.bub){if(b.hit)continue;const d=Math.hypot(q.x-b.x,q.y-b.y);if(d<bd){bd=d;best=b}}
  if(!best) return;
  best.hit=true;chaseTo(best.x);
  const wait=Math.max(150,Math.min(620,Math.abs(catX-best.x)*3));
  setTimeout(()=>{
    if(game!==g) return;
    cat.classList.remove('walk');pose('pounce');SND.pop();sparks(best.x,best.y,'#bfe6ff');sparks(best.x,best.y,'#ffffff');
    best.el.remove();g.bub.splice(g.bub.indexOf(best),1);g.score++;
    if(g.score%3===0) SND.bark('corto',1.15);
    setTimeout(()=>{if(game===g)pose('')},450);
  },wait);
}
/* --- cajas sorpresa: se esconde y se asoma --- */
const BOXES=[110,200,290];
function boxJump(i){
  game.box=i;cat.classList.remove('peek','walk','run');cat.classList.add('quick');catX=BOXES[i];place();
  setTimeout(()=>cat.classList.remove('quick'),60);
}
function boxTick(t){
  const g=game;
  if(t>g.next){
    if(!g.peek){
      g.peek=true;cat.classList.add('peek');if(Math.random()<.35)(isDog(C)?SND.bark('corto',1.2):SND.meow('corto'));
      g.next=t+Math.max(650,1300-g.score*60);
    } else {
      g.peek=false;cat.classList.remove('peek');
      g.next=t+rnd(500,1100);
      setTimeout(()=>{if(game===g&&!g.peek){let n=Math.floor(Math.random()*3);if(n===g.box)n=(n+1+Math.floor(Math.random()*2))%3;boxJump(n)}},230);
    }
  }
  msg('Cajas: lo encontraste '+g.score+' '+(g.score===1?'vez':'veces')+' · quedan '+Math.max(0,Math.ceil((g.end-t)/1000))+' s',400);
}
function boxTap(q){
  const g=game;if(q.y<200) return;
  let i=-1,bd=50;BOXES.forEach((x,k)=>{const d=Math.abs(q.x-x);if(d<bd){bd=d;i=k}});
  if(i<0) return;
  const bx=document.querySelector('#boxes .box[data-i="'+i+'"] .bx');
  if(bx){bx.classList.remove('hit');void bx.getBoundingClientRect();bx.classList.add('hit')}
  if(i===g.box&&g.peek){
    g.score++;g.peek=false;cat.classList.remove('peek');g.next=performance.now()+rnd(700,1100);
    SND.pop();sparks(BOXES[i],CATY-60,'#f2c230');floatText('¡Te vi!',BOXES[i],CATY-80,'#ffffff','#6d4a35',15);
    if(g.score%3===0)(isDog(C)?SND.bark('corto'):SND.trill());
    setTimeout(()=>{if(game===g&&!g.peek){let n=Math.floor(Math.random()*3);if(n===g.box)n=(n+1)%3;boxJump(n)}},260);
  } else {g.miss++;SND.thump();floatText('¡Nada!',BOXES[i],CATY-60,'#ffffff','#7a675b',13)}
}
/* --- gatos: polilla de juguete --- */
function mothTick(t){
  const g=game,k=t/1000,x=200+150*Math.sin(k*1.1+g.ph),y=192+46*Math.sin(k*2.3+g.ph*1.7);
  g.mo.x=x;g.mo.y=y;$('moth').style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';
}
function mothTap(){
  const g=game,t=performance.now();if(t-g.jumpAt<900) return;
  g.jumpAt=t;chaseTo(g.mo.x);
  const wait=Math.max(140,Math.min(560,Math.abs(catX-g.mo.x)*2.6));
  setTimeout(()=>{
    if(game!==g) return;
    cat.classList.remove('walk');pose('pounce');SND.thump();
    if(g.mo.y>182&&Math.abs(catX-g.mo.x)<46){
      g.score++;sparks(g.mo.x,g.mo.y,'#e6dcc4');sparks(g.mo.x,g.mo.y,'#f2c230');say('¡Te tengo!',900);
      g.ph+=rnd(1.2,2.4);if(g.score%2===0)SND.trill();
    } else floatText('¡Uy!',catX,CATY-150,'#ffffff','#7a675b',13);
    setTimeout(()=>{if(game===g)pose('')},480);
  },wait);
}
/* --- perros: tira y afloja --- */
function drawRope(){
  const x0=catX-2,y0=CATY-74,x1=420,y1=CATY-96,mx=(x0+x1)/2,my=(y0+y1)/2+10+Math.random()*2;
  const d='M'+x0+' '+y0+' Q'+mx+' '+my+' '+x1+' '+y1;
  $('ropeP').setAttribute('d',d);$('ropeL').setAttribute('d',d);
  $('ropeK').setAttribute('transform','translate('+(mx).toFixed(1)+','+(my-4).toFixed(1)+')');
}
function tiraTap(){
  game.pull=Math.min(100,game.pull+4.6);game.taps++;
  if(game.taps%4===0){SND.thump();sparks(catX+20,CATY-70,'#e3cfa8')}
}
/* --- perros: trucos (repite la secuencia) --- */
let tricks=null;
const TRICKS={echado:{n:'¡Échate!',p:'stalk'},pata:{n:'¡La pata!',p:'bat'},giro:{n:'¡Giro!',p:'roll'},salto:{n:'¡Salto!',p:'pounce'}};
const TRICK_ROUNDS=5;
function startTricks(){
  tricks={seq:[],i:0,round:0,busy:true,tm:[]};
  B='tricks';catX=SITX;place();pose('');
  $('trickBox').classList.add('on');$('stage').classList.add('playing');
  trickRound();render();
  try{$('trickBox').scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
}
function tkT(fn,ms){const k=tricks;k.tm.push(setTimeout(()=>{if(tricks===k)fn()},ms))}
function doTrick(k,lit){
  const T=TRICKS[k];pose(T.p);floatText(T.n,catX,CATY-150,'#ffffff','#6d4a35',15);
  if(k==='salto')SND.thump();else if(k==='giro')SND.whoosh();else if(k==='pata')SND.pop();else SND.pant(.6);
  const btn=document.querySelector('#tkBtns [data-k="'+k+'"]');
  if(btn&&lit){btn.classList.add('lit');setTimeout(()=>btn.classList.remove('lit'),600)}
  setTimeout(()=>{if(cat.classList.contains(T.p))pose('')},650);
}
function trickRound(){
  const k=tricks;k.busy=true;k.i=0;
  const ks=Object.keys(TRICKS);
  while(k.seq.length<k.round+2) k.seq.push(ks[Math.floor(Math.random()*ks.length)]);
  renderTricks('Ronda '+(k.round+1)+' de '+TRICK_ROUNDS+': mira bien lo que hace '+C.name+'…');
  k.seq.forEach((t,i)=>tkT(()=>doTrick(t,true),700+i*950));
  tkT(()=>{k.busy=false;renderTricks('¡Tu turno! Repite los '+k.seq.length+' trucos en el mismo orden.')},700+k.seq.length*950);
}
function renderTricks(t){
  if(!tricks) return;
  if(t) $('tkT').textContent=t;
  document.querySelectorAll('#tkBtns button').forEach(b=>{b.disabled=tricks.busy});
  $('tkQuit').disabled=false;
}
function trickPress(k){
  const g=tricks;if(!g||g.busy||!has(TRICKS,k)) return;
  ac();doTrick(k,false);
  if(k!==g.seq[g.i]){
    g.busy=true;renderTricks('¡Ups! Era «'+TRICKS[g.seq[g.i]].n.replace(/[¡!]/g,'')+'». Lograste '+g.round+' '+(g.round===1?'ronda':'rondas')+'.');
    SND.whine();tkT(()=>endTricks(false),1500);return;
  }
  g.i++;
  if(g.i>=g.seq.length){
    g.round++;g.busy=true;hearts(2);SND.trill();
    if(g.round>=TRICK_ROUNDS){renderTricks('¡Perfecto! '+C.name+' es un genio de los trucos.');tkT(()=>endTricks(false),1400);return}
    renderTricks('¡Muy bien! Viene una más larga…');tkT(trickRound,1300);
  } else renderTricks('Bien: '+g.i+' de '+g.seq.length+'.');
}
function endTricks(silent){
  if(!tricks) return;
  const g=tricks;tricks=null;g.tm.forEach(clearTimeout);
  $('trickBox').classList.remove('on');$('stage').classList.remove('playing');pose('');B='idle';
  if(silent||!C) return;
  const xp=2+g.round*2,gain=6+g.round*4;
  C.xp+=xp;C.mood=clamp(C.mood+gain);C.energy=clamp(C.energy-6);C.food=clamp(C.food-2);
  if(g.round>=TRICK_ROUNDS){G.coins+=10;bumpCoins();SND.coin()}
  note(C.name+' hizo trucos: '+g.round+' de '+TRICK_ROUNDS+' rondas');
  msg((g.round>=TRICK_ROUNDS?'¡5 de 5 rondas! +10 monedas. ':'Rondas logradas: '+g.round+'. ')+'Ánimo +'+gain+' y +'+xp+' de experiencia.',6000);
  hearts(3);mission('play');save();render();
}
function runMouse(){
  if(!game) return;
  let nx=game.mx+(Math.random()<.5?-1:1)*rnd(60,150);
  if(nx<30||nx>370) nx=game.mx>200?rnd(40,140):rnd(260,360);
  setMouse(nx);SND.squeak();
}
function endGame(silent){
  if(silent&&brush) endBrush(true);
  if(silent&&bath) endBath(true);
  if(!game) return;
  const g=game;game=null;clearInterval(g.ivl);$('stage').classList.remove('playing');
  ['toy','ball','dot','mouse','bubbles','rope','boxes','moth'].forEach(i=>$(i).classList.remove('on'));$('ball').classList.remove('stick');$('bubbles').textContent='';
  if(cat.classList.contains('inbox')){cat.classList.remove('inbox','peek');cat.removeAttribute('clip-path')}
  cat.classList.remove('catch');
  cat.classList.remove('run','walk');pose('');B='idle';
  if(silent||!C) return;
  if(g.id==='tira'){
    if(g.score){say('¡Ganaste tú!',1400);SND.cheer()}else{SND.bark('corto');say('¡Gané yo! ¡Wuf!',1400)}
    g.score=g.score?6:3;
  }
  const gain=Math.min(30,8+g.score*3);
  C.mood=clamp(C.mood+gain);C.energy=clamp(C.energy-10);C.food=clamp(C.food-4);C.water=clamp(C.water-4);
  const xp=2+Math.min(4,g.score);C.xp+=xp;
  let gco=0;
  if(g.id==='golos'){mission('golos');if(g.score>G.golB)G.golB=g.score;gco=Math.min(10,Math.floor(g.score/3));if(gco&&mgLeft()>0){G.mg.n++;G.coins+=gco;bumpCoins()}else gco=0}
  hearts(3);SND.trill();
  const names={pluma:'la pluma',pelota:'la pelota',laser:'el láser',raton:'el ratón',palo:'el palo',burbujas:'burbujas',tira:'la cuerda',cajas:'las cajas sorpresa',polilla:'la polilla',golos:'atrapa golosinas'};
  note(g.id==='tira'?'Tira y afloja con '+C.name+': '+(g.score>3?'ganaste tú':'ganó '+C.name):'Jugaste con '+C.name+' con '+names[g.id]+(g.id==='pluma'?'':' ('+g.score+')'));
  msg('¡Buen juego! Ánimo +'+gain+' y +'+xp+' de experiencia.'+(gco?' +'+gco+' monedas.':'')+(g.id==='golos'?' Puntaje: '+g.score+' (récord: '+G.golB+').':''));mission('play');
  moveTo(SITX,()=>{B='idle'});save();render();
}
/* --- perros: paseo --- */
function walkLeft(c){return Math.max(0,(c.walkAt||0)+WALK_H*36e5-now())}
function startWalk(){
  const c=C,left=walkLeft(c);
  if(left>0){const m=Math.ceil(left/6e4);msg(c.name+' ya salió hace poco. Próximo paseo en '+(m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min')+'.');return}
  c.walkAt=now();
  // minimapa del parque: el punto muestra dónde va
  const stops=WALK_STOPS.slice(1).sort(()=>Math.random()-.5).slice(0,3);
  const coin=Math.random()<.35?1+Math.floor(Math.random()*3):0;
  goOut(c,{map:'park',n:'el parque',a:'al parque',title:'Paseo de',start:WALK_STOPS[0],stops,leave:'Salieron de paseo al parque…',
    stop:i=>{if(coin!==i)return '';G.coins+=3;bumpCoins();SND.coin();note(c.name+' encontró una moneda en el paseo');return ' ¡Y encontró una moneda! (+3)'},
    end:wet=>{
      const md=wet?11:22;
      c.mood=clamp(c.mood+md);c.energy=clamp(c.energy-14);c.food=clamp(c.food-5);c.water=clamp(c.water-9);c.health=clamp(c.health+3);c.xp+=6;
      const sniff=stops.map(s=>s.n).join(', ').replace(/, ([^,]*)$/,' y $1');
      note('Paseo por el parque: '+c.name+' pasó por '+sniff);
      mission('play');
      return '¡Volvieron del paseo! '+c.name+' pasó por '+sniff+'. Ánimo +'+md+'.'+(wet?' Llovía: volvieron mojados.':'');
    }});
}
/* Salidas (paseo, playa, cerro, feria): sale por la izquierda y el minimapa muestra por dónde va */
let outing=null;
function goOut(c,o){
  B='walk';outing=o;
  if(isDog(c)){SND.bark('hola');say('¡Guau guau!',1200)}else{SND.meow('hola');say('¡Miau!',1200)}
  setTimeout(()=>{if(C===c&&B==='walk'){SND.door();moveTo(-60,()=>{if(C===c&&B==='walk')cat.classList.add('away')},'walk')}},700);
  msg(o.leave,3500);save();render();
  const route=[o.start,...o.stops,o.start];
  const map=$('walkMap'),mk=$('wmPet');
  map.setAttribute('data-map',o.map);$('wmT').textContent=o.title;$('wmName').textContent=c.name;mk.style.setProperty('--pc',COATS[c.coat].fur);
  mk.classList.add('quick');mk.style.transform='translate('+route[0].x+'px,'+route[0].y+'px)';mk.getBoundingClientRect();mk.classList.remove('quick');
  $('wmTxt').textContent=c.name+' '+(o.start.d||'sale de la casa')+'.';
  setTimeout(()=>{if(C===c&&B==='walk')map.classList.add('on')},1500);
  route.forEach((s,i)=>{
    if(!i) return;
    setTimeout(()=>{
      if(C!==c||B!=='walk'||outing!==o) return;
      mk.style.transform='translate('+s.x+'px,'+s.y+'px)';
      $('wmTxt').textContent=i===route.length-1?'Volviendo a casa…':c.name+' '+s.d+'.';
      if(i<route.length-1){setTimeout(()=>{if(C===c&&B==='walk'&&outing===o){
        if(isDog(c))SND.bark('corto',1.1);else SND.meow('corto');
        const ex=o.stop?o.stop(i,s):'';if(ex)$('wmTxt').textContent=c.name+' '+s.d+'.'+ex;
      }},1200)}
    },1500+i*2600);
  });
  setTimeout(()=>{
    if(outing===o){outing=null;map.classList.remove('on')}
    if(c.gone) return;
    const w=wxAt(now()),wet=wetWx(w)&&c.wear.neck!=='bufanda';
    const m=o.end(wet);
    mission('salida');
    if(C===c&&B==='walk'){
      cat.classList.remove('away');catX=-60;cat.classList.add('quick');place();
      setTimeout(()=>{cat.classList.remove('quick');B='idle';moveTo(SITX,()=>{B='idle';pose('happy');
        if(isDog(c)){SND.pant(2);say('¡Wuf!',1400)}else{SND.purr(2);say('¡Qué buen día!',1400)}
        hearts(4);setTimeout(()=>{if(cat.classList.contains('happy'))pose('')},2000)})},60);
      msg(m,7000);
    }
    save();render();
  },1500+(route.length-1)*2600+1200);
}
const tripDone=id=>!!(G.trips&&G.trips.d===dayKey(now())&&G.trips.l.includes(id));
function startTrip(id){
  const T=TRIP[id];if(!T) return;
  closeAll();
  if(!canAct()) return;
  const why=canPlay('trip');if(why){msg(why);return}
  if(tripDone(id)){msg(C.name+' ya fue '+T.a+' hoy. Mañana pueden volver.');return}
  if(C.energy<T.e){msg(C.name+' está muy cansado para ir '+T.a+': necesita '+T.e+'% de energía.');return}
  if(G.coins<T.p){msg('El pasaje '+T.a+' cuesta '+T.p+' monedas y tienes '+G.coins+'.');return}
  endGame(true);endVisit(true);clearTimeout(mt);cat.classList.remove('walk');pose('');
  if(catY!==CATY){catY=CATY;place()}
  G.coins-=T.p;bumpCoins();
  const k=dayKey(now());if(!G.trips||G.trips.d!==k)G.trips={d:k,l:[]};G.trips.l.push(id);
  const c=C;
  // 3 paradas al azar, en el orden del recorrido
  const stops=T.st.slice(1).map((s,i)=>[Math.random(),i,s]).sort((a,b)=>a[0]-b[0]).slice(0,3).sort((a,b)=>a[1]-b[1]).map(x=>x[2]);
  const lucky=Math.random()<.5?1+Math.floor(Math.random()*3):0;
  goOut(c,{map:id,n:T.n,a:T.a,title:T.t+' con',start:T.st[0],stops,leave:'¡Partieron '+T.a+'! (pasaje: '+T.p+' monedas)',
    stop:i=>{if(lucky!==i)return '';G.coins+=5;bumpCoins();SND.coin();note(c.name+' encontró 5 monedas en '+T.n);return ' ¡Y encontró 5 monedas!'},
    end:wet=>{
      const g=T.g,f=wet?.5:1,md=Math.round(g.mood*f);
      c.mood=clamp(c.mood+md);c.health=clamp(c.health+g.health);c.xp+=g.xp;
      c.energy=clamp(c.energy-Math.round(T.e*.6));c.food=clamp(c.food-6+(g.food||0));c.water=clamp(c.water-9);
      const where=stops.map(s=>s.n).join(', ').replace(/, ([^,]*)$/,' y $1');
      note('Salida '+T.a+': '+c.name+' pasó por '+where);
      let m='¡Volvieron '+T.de+'! '+c.name+' pasó por '+where+'. Ánimo +'+md+' y +'+g.xp+' de experiencia.';
      if(g.food) m+=' Volvió con la guatita llena.';
      if(!G.souv.includes(T.sv)){G.souv.push(T.sv);note('Recuerdo nuevo para el álbum: '+SOUV[T.sv].toLowerCase());m+=' Trajo un recuerdo: '+SOUV[T.sv].toLowerCase()+' (está en el Álbum).';setTimeout(()=>SND.buy(),400)}
      if(wet) m+=' Llovía y volvieron mojados.';
      return m;
    }});
}
function openTrips(){
  if(!canAct()) return;
  renderTrips();openSheet('mTrips');
}
function renderTrips(){
  $('tpCoins').textContent=G.coins+' monedas';
  const w=wxNow(),why=canPlay('trip');
  $('tpP').textContent=why||'Lleva a '+C.name+' a pasear fuera de casa. Cada lugar, una vez al día. La primera vez trae un recuerdo para el álbum.';
  $('tpWx').textContent='Clima ahora: '+WX[w].toLowerCase()+(w==='tormenta'?'. Con rayos y truenos no se sale: esperen a que pase.':w==='lluvia'?'. Si salen con lluvia vuelven mojados y disfrutan la mitad (con bufanda, no).':w==='nieve'?'. ¡Hace frío! Abríguense.':'.');
  const ul=$('tripList');ul.textContent='';
  const row=(id,title,desc,label,dis,fn)=>{
    const li=document.createElement('li'),gl=document.createElement('span'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bt=document.createElement('button');
    gl.className='gl';gl.innerHTML=glyph(id);tx.className='tx';b.textContent=title;s.textContent=desc;tx.append(b,s);
    bt.type='button';bt.className='bt';bt.textContent=label;bt.disabled=dis;bt.onclick=fn;
    li.append(gl,tx,bt);ul.appendChild(li);
  };
  if(isDog(C)){
    const left=walkLeft(C),m=Math.ceil(left/6e4);
    row('parque','Parque','Un paseo gratis por el parque. '+(left>0?'Próximo paseo en '+(m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min')+'.':'Cada '+WALK_H+' horas.'),'Salir',!!why||left>0,()=>startGame('paseo'));
  }
  for(const T of TRIPS){
    const done=tripDone(T.id);
    let d=T.d+' Pasaje: '+T.p+' monedas · energía '+T.e+'%.';
    if(done) d+=' Ya fueron hoy.';
    else if(!G.souv.includes(T.sv)) d+=' Recuerdo: '+SOUV[T.sv].toLowerCase()+'.';
    row(T.id,T.t,d,done?'Mañana':T.p+' monedas',!!why||done||G.coins<T.p||C.energy<T.e,()=>startTrip(T.id));
  }
}
// lugares del minimapa (coordenadas del mapa de 200x130)
const WALK_STOPS=[
 {id:'casa',n:'la casa',x:24,y:104,d:'sale de la casa'},
 {id:'arbol',n:'el árbol',x:58,y:38,d:'está olfateando el árbol grande'},
 {id:'banca',n:'la banca',x:110,y:30,d:'saluda a la gente de la banca'},
 {id:'laguna',n:'la laguna',x:122,y:92,d:'mira los patos de la laguna'},
 {id:'juegos',n:'los juegos',x:174,y:56,d:'corre por la zona de juegos'},
 {id:'flores',n:'las flores',x:78,y:80,d:'huele las flores'}
];
/* --- perros: busca el hueso --- */
const MOUNDS=[128,214,300];
function drawMounds(){
  const g=$('mounds');g.textContent='';
  MOUNDS.forEach((x,i)=>{
    const m=svgEl('g',{class:'mound','data-i':i,transform:'translate('+x+',292)'},g);
    svgEl('ellipse',{cx:0,cy:2,rx:26,ry:5,fill:'#000',opacity:.18},m);
    svgEl('path',{d:'M-26 2 C-20 -16 20 -16 26 2Z',fill:'#7a4e2c'},m);
    svgEl('path',{d:'M-16 -4 q4 -4 8 -1 M4 -8 q5 -2 8 2',stroke:'#5c3a1f','stroke-width':1.6,fill:'none'},m);
    const b=svgEl('g',{class:'bone',transform:'translate(0,-20)'},m);
    svgEl('path',{d:'M-12 -2 a4 4 0 1 1 2-6 h20 a4 4 0 1 1 2 6 a4 4 0 1 1-2 6 h-20 a4 4 0 1 1-2-6z',fill:'#f6f0e2',stroke:'#c9bda5','stroke-width':1.2},b);
  });
}
function startHueso(){
  hueso={round:0,found:0,bone:Math.floor(Math.random()*3),busy:false};
  B='hueso';drawMounds();$('mounds').classList.add('on');$('stage').classList.add('playing');
  catX=SITX;place();huesoRound(true);render();
}
function huesoRound(first){
  const h=hueso;if(!h) return;
  h.bone=Math.floor(Math.random()*3);h.busy=true;
  document.querySelectorAll('#mounds .mound').forEach(m=>m.classList.remove('dug','win'));
  // la nariz da una pista (acierta 2 de cada 3 veces)
  const hint=Math.random()<.67?h.bone:Math.floor(Math.random()*3),hx=MOUNDS[hint];
  msg('Ronda '+(h.round+1)+' de '+HUESO_ROUNDS+': '+C.name+' está olfateando…',2400);
  setTimeout(()=>{if(hueso!==h)return;moveTo(hx+(hx>SITX?-30:30),()=>{if(hueso!==h)return;B='hueso';pose('tilt');say('¡Snif snif!',1300);
    setTimeout(()=>{if(hueso!==h)return;pose('');h.busy=false;msg('¿Dónde está el hueso? Toca un montículo.',4000)},900)},'hueso')},first?300:50);
}
function huesoPick(i){
  const h=hueso;if(!h||h.busy) return;
  h.busy=true;const x=MOUNDS[i],m=document.querySelector('#mounds .mound[data-i="'+i+'"]');msg(C.name+' está cavando…',3000);
  moveTo(x+(x>catX?-26:26),()=>{
    if(hueso!==h) return;B='hueso';
    let n=0;const dig=setInterval(()=>{if(hueso!==h){clearInterval(dig);return}pose(n%2?'':'pounce');SND.scratch();sparks(x,284,'#7a4e2c');if(++n>3){clearInterval(dig);reveal()}},260);
  },'hueso');
  function reveal(){
    pose('');m.classList.add('dug');
    const ok=i===h.bone;
    if(ok){h.found++;m.classList.add('win');SND.bark('corto');hearts(2,x);say('¡Un hueso!',1300);msg('¡Lo encontró! Huesos: '+h.found+' de '+(h.round+1)+'.',2000)}
    else{const r=document.querySelector('#mounds .mound[data-i="'+h.bone+'"]');setTimeout(()=>{if(hueso===h&&r)r.classList.add('dug','win')},600);SND.whine();say('Nada…',1200);msg('Ahí no estaba. Huesos: '+h.found+' de '+(h.round+1)+'.',2000)}
    h.round++;
    setTimeout(()=>{if(hueso!==h)return;if(h.round>=HUESO_ROUNDS)endHueso(false);else huesoRound(false)},1500);
  }
}
function endHueso(silent){
  if(!hueso) return;
  const h=hueso;hueso=null;
  $('mounds').classList.remove('on');$('stage').classList.remove('playing');pose('');B='idle';
  if(silent||!C) return;
  const k=dayKey(now());if(G.hDay!==k){G.hDay=k;G.hWins=0}
  let coins=0;
  if(h.found&&G.hWins<MAXHUESO){coins=h.found*4+(h.found===HUESO_ROUNDS?4:0);G.hWins++;G.coins+=coins;bumpCoins();SND.coin()}
  C.mood=clamp(C.mood+8+h.found*5);C.energy=clamp(C.energy-8);C.food=clamp(C.food-3);C.xp+=2+h.found*2;
  note(C.name+' encontró '+h.found+' de '+HUESO_ROUNDS+' huesos'+(coins?' (+'+coins+' monedas)':''));
  msg(h.found===HUESO_ROUNDS?'¡Perfecto! Encontró todos los huesos.'+(coins?' +'+coins+' monedas.':''):'Encontró '+h.found+' de '+HUESO_ROUNDS+'.'+(coins?' +'+coins+' monedas.':h.found&&G.hWins>=MAXHUESO?' (Premios de hoy ya entregados.)':''));
  hearts(3);moveTo(SITX,()=>{B='idle'});mission('play');save();render();
}
function scenePoint(e){
  const svg=$('scene'),m=svg.getScreenCTM();if(!m) return null;
  const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m.inverse());
}
function frameTap(fr){
  const id=fr.getAttribute('data-f')||'',box=fr.getBBox(),tr=fr.getAttribute('transform')||'';
  const mm=tr.match(/translate\(([-\d.]+),([-\d.]+)\)/),x=(mm?+mm[1]:0)+box.width/2,y=(mm?+mm[2]:0);
  const m=id.match(/^ret-(\d+)$/);
  fr.classList.remove('tap');void fr.getBoundingClientRect();fr.classList.add('tap');
  if(m){
    const c=G.cats.find(k=>k.id===+m[1]);if(!c)return;
    SND.meow('hola',.85+((c.id*37)%30)/100,c);floatText(c.name,x,y-4,'#ffffff','#6d4a35',14);
    return;
  }
  if(!has(ITEM,id)) return;
  const T=TEAM[ITEM[id].team];
  SND.gol();floatText('¡GOOOL!',x,y-6,T.a==='#ffffff'?T.b:T.a,T.a==='#ffffff'?'#ffffff':T.b,26);
  sparks(x,y+20,T.a);sparks(x,y+20,T.b);if(T.c)sparks(x,y+20,T.c);
  if(C&&!C.gone&&B==='idle'){pose('pounce');setTimeout(()=>{if(cat.classList.contains('pounce'))pose('')},520);setTimeout(()=>{SND.meow('corto');say('¡Gol!',1400)},300)}
}
function floatText(t,x,y,fill,stroke,size){
  const g=svgEl('g',{transform:'translate('+x+','+y+')'},$('fx'));
  const tx=svgEl('text',{x:0,y:0,'text-anchor':'middle','font-size':size,'font-weight':900,'font-family':'system-ui,sans-serif',fill,stroke,'stroke-width':size>20?3:2,'paint-order':'stroke',class:'gol'},g);
  tx.textContent=t;setTimeout(()=>g.remove(),1800);
}
function sceneDown(e){
  if(brush){e.preventDefault();brushMove(e);return}
  if(bath){e.preventDefault();bathMove(e);return}
  if(fut){
    e.preventDefault();
    if(fut.mode==='gk'){const q=scenePoint(e);if(q&&q.x>=GOAL.x0-20&&q.x<=GOAL.x1+20)futDive(zoneOf(q.x))}
    else futShoot();
    return;
  }
  if(hueso){
    e.preventDefault();const q0=scenePoint(e);if(!q0||q0.y<236) return;
    let best=-1,bd=40;MOUNDS.forEach((x,i)=>{const d=Math.abs(q0.x-x);if(d<bd){bd=d;best=i}});
    if(best>=0) huesoPick(best);
    return;
  }
  if(e.target.closest&&e.target.closest('#pkg')&&!game&&!battle){e.preventDefault();openPkg();return}
  const fr=e.target.closest&&e.target.closest('.frame');
  if(fr&&!game&&!battle){e.preventDefault();ac();frameTap(fr);return}
  const it=e.target.closest&&e.target.closest('[data-int]');
  if(it&&!game&&!battle&&!visit){e.preventDefault();ac();tapInter(it);eggTap(it.getAttribute('data-int'));return}
  const q=scenePoint(e);
  if(game&&q){
    if(game.id==='laser'){e.preventDefault();game.idleAt=performance.now();game.drag=true;setDot(Math.max(20,Math.min(380,q.x)),Math.max(244,Math.min(292,q.y)));return}
    if(game.id==='pelota'){e.preventDefault();setBall(Math.max(20,Math.min(380,q.x)));SND.bell(2,.05);return}
    if(game.id==='palo'){e.preventDefault();if(game.thrown)return;game.thrown=true;setBall(Math.max(20,Math.min(380,q.x)));SND.whoosh();return}
    if(game.id==='raton'&&Math.abs(q.x-game.mx)<30&&q.y>240){runMouse();return}
    if(game.id==='burbujas'){e.preventDefault();bubTap(q);return}
    if(game.id==='tira'){e.preventDefault();tiraTap();return}
    if(game.id==='cajas'){e.preventDefault();boxTap(q);return}
    if(game.id==='polilla'){e.preventDefault();mothTap();return}
    if(game.id==='golos'){e.preventDefault();game.tx=Math.max(30,Math.min(370,q.x));return}
    return;
  }
  if(e.target.closest&&e.target.closest('#cat')){e.preventDefault();pet()}
  else if(visit&&e.target.closest&&e.target.closest('#visitor')){e.preventDefault();petVisitor()}
}

/* ================= premios y minijuegos en archivos aparte ================= */
let PREM=null;const premL=import('./premios.js').then(m=>{PREM=m.PREMIOS}).catch(()=>{});
function pzHoy(){const k=dayKey(Date.now()),z=G.pz;if(z.d!==k){z.d=k;z.c={}}return z}
const pzQuedan=t=>PREM?Math.max(0,PREM[t].dia-(pzHoy().c[t]||0)):0;
function pzPaga(t,k,m){G.coins+=m;G.pz.k.push(k);if(G.pz.k.length>200)G.pz.k=G.pz.k.slice(-200);note('Premio: +'+m+' monedas');bumpCoins();SND.coin()}
// cada premio se paga una vez. Con cuenta, lo valida y registra el servidor; sin conexión queda pendiente
async function cobrar(t,k,m){
  await premL;const g=G;
  if(!PREM||!has(PREM,t)||!PZK.test(k)||!Number.isInteger(m)||m<1) return '';
  m=Math.min(m,PREM[t].max);const z=pzHoy();
  if(z.k.includes(k)||z.p.some(x=>x.k===k)) return 'Ese premio ya lo cobraste.';
  if(pzQuedan(t)<1) return 'Ya cobraste los '+PREM[t].dia+' premios de hoy. Mañana hay más.';
  z.c[t]=(z.c[t]||0)+1;
  if(!gAlive()){pzPaga(t,k,m);save();render();return '+'+m+' monedas'}
  z.p.push({t,k,m});save();
  const n=await pzEnvia();
  if(G!==g) return '';
  return z.k.includes(k)?'+'+(n[k]||m)+' monedas':z.p.some(x=>x.k===k)?'+'+m+' monedas quedaron pendientes: se suman cuando vuelva la conexión.':'Tu cuenta ya cobró los premios de hoy.';
}
let pzB=null;
function pzEnvia(){return pzB||(pzB=(async()=>{
  const g=G,n={};
  for(const x of g.pz.p.slice()){
    if(!gAlive()) break;
    let r;try{r=await gApi('POST',JSON.stringify({tipo:x.t,clave:x.k,monedas:x.m}),'/api/premio')}catch(e){if(e.message!=='400')break;r=null}
    if(G!==g) break;
    g.pz.p=g.pz.p.filter(y=>y.k!==x.k);
    // ya: el servidor lo había registrado, pero la respuesta se perdió antes de sumarlo aquí
    const m=r?Math.floor(num(r.monedas||r.ya,0,0,x.m)):0;
    if(m&&!g.pz.k.includes(x.k)){pzPaga(x.t,x.k,m);n[x.k]=m}
    save();render();
  }
  return n;
})().finally(()=>{pzB=null}))}
addEventListener('online',()=>{if(G&&G.pz.p.length)pzEnvia()});
// lo que los minijuegos pueden usar de la app
const API={
  G:()=>G,C:()=>C,snd:SND,abrirHoja:openSheet,cerrar:closeAll,nuevoId:newId,guardar:()=>{save();render()},nota:note,aviso:msg,cobrar,
  quedan:t=>pzQuedan(t),puede:()=>canPlay('gol'),dia:()=>dayKey(Date.now()),
  traje(c){const K=COATS[c.coat],it=ITEM[c.wear.body],T=it&&TEAM[it.team];return {fur:K.fur,pt:K.pt,bel:K.muz,dog:!!K.dog,ear:K.ear,a:T?T.a:'#e8692b',b:T?T.b:'#fff',s:T?T.s:'solid'}},
  jugado(q,gano){C.energy=clamp(C.energy-12);C.mood=clamp(C.mood+(gano?18:10));C.food=clamp(C.food-4);C.water=clamp(C.water-5);C.xp+=gano?6:3;note(C.name+' jugó Gol de Michi: '+q.goles[0]+' a '+q.goles[1]);mission('play');save();render()},
  codigoGol:(g,gd)=>location.origin+location.pathname+'#reto=GOL1.'+b64e(JSON.stringify({v:1,p:G.pid,n:C.name,c:C.coat,w:C.wear,u:C.num,g,gd})),
  nombre:cleanName,ahora:()=>ahoraS(),copas:()=>copasUI(true),
  trofeo(t){const s=svgEl('svg',{viewBox:'-18 -42 36 44',class:'trf','aria-hidden':'true'});trofeoG(t,s);return s},
  animo(g,t){if(C){C.mood=clamp(C.mood+(g?6:2));C.xp+=g?3:1}note(t);mission('play')},
  async compartir(t,b){const o=b.textContent;try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share({text:'¡Supera mi marca en Gol de Michi!',url:t.value});else{await navigator.clipboard.writeText(t.value);b.textContent='¡Copiado!'}}catch(e){if(e.name!=='AbortError'){t.focus();t.select()}}setTimeout(()=>{b.textContent=o},2200)}
};
function openGol(f){
  const why=canPlay('gol');if(why){msg(why);closeAll();return}
  endGame(true);endVisit(true);
  Promise.all([import('./gol.js'),premL]).then(([m])=>m.abrir(API,f)).catch(()=>msg('No se pudo abrir el juego. Revisa tu conexión e inténtalo de nuevo.'));
}
/* --- La Liga: puerta de entrada, copas en el living y cuenta regresiva --- */
function openLiga(v){
  if(!G||!C){openAdopt();return}
  if(battle||fut||hueso||game||tricks||visit){msg('Termina primero lo que estás haciendo.');return}
  Promise.all([import('./liga.js'),premL]).then(([m])=>m.abrir(API,v)).catch(()=>msg('No se pudo abrir La Liga. Revisa tu conexión e inténtalo de nuevo.'));
}
$('aLiga').onclick=()=>openLiga();
// hora real: con cuenta manda el reloj del servidor; sin cuenta, el del dispositivo. No le afecta la velocidad x10 o x60
let srvOff=null;const ahoraS=()=>Date.now()+(gSes&&srvOff!==null?srvOff:0);
const copaFalta=()=>{const c=G&&G.liga&&G.liga.copa;return c&&!c.fin?c.at-ahoraS():null};
let copSig='',copAv=0;
function copasUI(f){
  if(!G) return;
  const l=G.liga,q=copaFalta(),mm=q===null?-1:Math.max(0,Math.ceil(q/6e4)),hm=mm>0?String(Math.floor(mm/60)).padStart(2,'0')+':'+String(mm%60).padStart(2,'0'):'';
  $('ligL').textContent=!l?'Crea a tu futbolista':l.pm?'Partido en curso':!l.eq?'Elige tu equipo':q!==null?(mm>0?'Tu copa empieza en '+hm:'¡Tu copa ya empezó!'):l.res.length>=15?'Temporada '+l.n+' terminada':'Fecha '+(l.res.length+1)+' de 15';
  const k=(l?l.tro.length+l.tro.slice(-3).map(x=>x.t).join():'')+'|'+mm;
  if(k!==copSig||f){copSig=k;
    const b=$('copasG');b.textContent='';
    if(l&&l.tro.length){
      const ts=l.tro.slice(-3),w=ts.length*19+6,g=svgEl('g',{'data-int':'trofeo',transform:'translate(4,298) scale(.78)',role:'button',tabindex:0,'aria-label':'Tus copas de fútbol'},b);
      svgEl('rect',{x:0,y:-8,width:w,height:9,rx:1.5,fill:'#6d4a35'},g);svgEl('rect',{x:0,y:-8,width:w,height:2.5,rx:1,fill:'#8a6146'},g);
      ts.forEach((x,i)=>trofeoG(x.t,svgEl('g',{transform:'translate('+(12.5+i*19)+',-8)'},g)));
    }
    if(mm>=0){const g=svgEl('g',{'data-int':'marcador',transform:'translate(145,112)',role:'button',tabindex:0,'aria-label':mm>0?'Tu copa empieza en '+hm:'Tu copa ya empezó'},b);
      svgEl('rect',{x:0,y:0,width:38,height:25,rx:3,fill:'#1d2433',stroke:'#6d4a35','stroke-width':2},g);
      for(const[t,y,s,c] of[['COPA',9,6.5,'#9fb4d8'],[mm>0?hm:'¡YA!',20,10,'#ffd76a']]) svgEl('text',{x:19,y,'text-anchor':'middle','font-size':s,'font-weight':800,'font-family':'system-ui,sans-serif',fill:c},g).textContent=t}
  }
  // aviso opcional, solo si la persona tocó «Avísame»
  clearTimeout(copAv);
  if(l&&l.copa&&l.copa.av===1&&q>0&&q<864e5) copAv=setTimeout(()=>{if(copaFalta()>1500){copasUI(true);return}const t={body:'Entra cuando quieras: te está esperando.',icon:'icon-192.png',tag:'copa'};copasUI(true);if(G.liga.copa)G.liga.copa.av=0;save();try{if(Notification.permission==='granted')navigator.serviceWorker.ready.then(r=>r.showNotification('¡Tu copa ya empezó!',t)).catch(()=>{})}catch(e){}},q+500);
}
function tapTrofeo(){
  const l=G&&G.liga;if(!l||!l.tro.length) return;
  const x=l.tro[l.tro.length-1],N={liga:'Campeonato de Liga',continental:'Copa Continental',sur:'Copa del Sur'}[x.t];
  const m=e=>msg(N+', temporada '+x.n+(e?', con '+e:'')+': '+x.c+'.'+(l.tro.length>1?' Mira tus '+l.tro.length+' copas en la vitrina de La Liga.':''),9000);
  fetch('equipos.json').then(r=>r.json()).then(E=>{const t=E.liga.find(t=>t.id===x.e);m(t?(l.fic?t.ficticio:t.nombre):'')}).catch(()=>m(''));
  if(!C||C.gone||asleepNow()||B!=='idle'||roomOf(C)!=='living') return;
  const d=isDog(C),r=Math.floor(Math.random()*3);
  moveTo(96,()=>r===0?act('tilt',2400,()=>say('Snif, snif…',1500)):r===1?act('bat',1200,()=>{hearts(2);say(d?'¡Es mía!':'Prrr… huele a victoria',1600);d?SND.bark('corto'):SND.purr(2)}):act('sleep',5200,()=>{say('Zzz… guardando la copa',2200)}));
}
/* ================= amigos (códigos para compartir, sin servidor) ================= */
let visit=null;
const vis=buildVisitor();
function buildVisitor(){
  const v=cat.cloneNode(true);
  v.removeAttribute('style');v.setAttribute('id','visitor');v.setAttribute('class','visitor');
  v.querySelectorAll('[id]').forEach(e=>{e.classList.add('v-'+e.id);e.removeAttribute('id')});
  cat.parentNode.insertBefore(v,cat.nextSibling);
  return v;
}
function b64e(s){const b=new TextEncoder().encode(s);let t='';b.forEach(x=>{t+=String.fromCharCode(x)});return btoa(t).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function b64d(s){const t=atob(s.replace(/-/g,'+').replace(/_/g,'/'));return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(t,c=>c.charCodeAt(0)))}
function myCode(){return 'GATO1.'+b64e(JSON.stringify({v:1,p:G.pid,n:C.name,c:C.coat,w:C.wear,u:C.num}))}
function giftCode(f){return 'REGALO1.'+b64e(JSON.stringify({v:1,p:G.pid,n:C.name,c:C.coat,w:C.wear,g:newId(),to:f.p}))}
function shareLink(code){return location.origin+location.pathname+'#amigo='+code}
function parseCode(raw){
  if(typeof raw!=='string'||raw.length>3000) return null;
  const m=raw.match(/(GATO1|REGALO1|RETO1|GOL1)\.([A-Za-z0-9_-]{10,1200})/);if(!m) return null;
  let o;try{o=JSON.parse(b64d(m[2]))}catch(e){return null}
  const f=fixFriend(o);if(!f) return null;
  f.rw=0;f.rl=0;f.fs={};
  if(m[1]==='RETO1'){f.g=0;if(!f.l) return null;return {kind:'reto',f}}
  f.l=0;f.m=[];f.rw=0;f.rl=0;
  if(m[1]==='GOL1') return f.g?{kind:'gol',f}:null;
  f.g=0;
  if(m[1]==='REGALO1'){
    if(!o||!isId(o.g)||!isId(o.to)) return null;
    return {kind:'gift',f,g:o.g,to:o.to};
  }
  return {kind:'friend',f};
}
const friendKey=f=>f.p+':'+f.n;
function friendship(f){return C?(f.fs[C.id]||0):0}
function addFs(f,n){if(!C)return;f.fs[C.id]=clamp((f.fs[C.id]||0)+n)}
const fsLabel=v=>v>=70?'Mejores amigos':v>=30?'Amigos':'Se están conociendo';
function upsertFriend(f){
  const i=G.friends.findIndex(x=>friendKey(x)===friendKey(f));
  if(i>=0){const old=G.friends[i];old.c=f.c;old.w=f.w;return old}
  if(G.friends.length>=MAXFRIENDS) return null;
  f.fs={};f.at=Date.now();G.friends.push(f);return f;
}
function useCode(raw){
  const out=$('fMsg');
  if(!G||!C){out.textContent='Primero adopta un gato.';return}
  const r=parseCode(raw);
  if(!r){out.textContent='Ese código no es válido. Revisa que esté completo.';return}
  if(r.f.p===G.pid){out.textContent='Ese código es tuyo. Compártelo con un amigo.';return}
  if(r.kind==='friend'){
    const f=upsertFriend(r.f);
    if(!f){out.textContent='Ya tienes '+MAXFRIENDS+' amigos: quita uno para agregar otro.';return}
    out.textContent=f.n+' está en tu lista. Invítalo a jugar con '+C.name+'.';
    note(f.n+' es amigo de '+C.name);SND.trill();
  } else if(r.kind==='gol'){
    const f=upsertFriend(r.f);
    if(!f){out.textContent='Ya tienes '+MAXFRIENDS+' amigos: quita uno para aceptar desafíos de otro.';return}
    f.g=r.f.g;f.gd=r.f.gd;
    out.textContent=f.n+' te desafía en Gol de Michi: '+f.g+' puntos. Toca «Superar marca» en su tarjeta, aquí abajo.';
    note(f.n+' desafió a '+C.name+' en Gol de Michi');SND.whistle(1);
  } else if(r.kind==='reto'){
    const f=upsertFriend(r.f);
    if(!f){out.textContent='Ya tienes '+MAXFRIENDS+' amigos: quita uno para aceptar retos de otro.';return}
    f.l=r.f.l;f.m=r.f.m.slice();
    out.textContent=f.n+' (nivel '+f.l+') te retó a una batalla amistosa. Toca «Pelear» en su tarjeta, aquí abajo.';
    note(f.n+' retó a '+C.name+' a una batalla');SND.drum(.6);
  } else {
    if(r.to!==G.pid){out.textContent='Este regalo es para otra persona.';return}
    if(G.redeemed.includes(r.g)){out.textContent='Ese regalo ya lo abriste.';return}
    const f=upsertFriend(r.f)||G.friends.find(x=>friendKey(x)===friendKey(r.f));
    G.redeemed.push(r.g);if(G.redeemed.length>300)G.redeemed=G.redeemed.slice(-300);
    C.mood=clamp(C.mood+10);C.food=clamp(C.food+5);
    if(f) addFs(f,10);
    out.textContent=r.f.n+' le regaló una galleta a '+C.name+'. ¡Su amistad crece!';
    note(r.f.n+' le regaló una galleta a '+C.name);
    if(!asleepNow()&&!C.gone){hearts(4);SND.chomp();setTimeout(()=>SND.trill(),700)}
  }
  $('fIn').value='';save();renderFriends();render();
}
function renderFriends(){
  if(!G||!C){$('myCode').value='';return}
  $('frH').textContent='Amigos de '+C.name;
  $('myCode').value=shareLink(myCode());
  $('ckN').textContent='Tienes '+G.cookies+' '+(G.cookies===1?'galleta':'galletas')+' para regalar.';
  const ul=$('friendList');ul.textContent='';
  if(!G.friends.length){const li=document.createElement('li');li.className='empty';li.textContent='Aún no tienes amigos. Pídele su código a alguien y pégalo arriba.';ul.appendChild(li)}
  for(const f of G.friends){
    const li=document.createElement('li'),sw=document.createElement('i'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bar=document.createElement('span'),fill=document.createElement('i');
    sw.className='sw';sw.style.background=swatch(f.c);tx.className='tx';
    const v=Math.round(friendship(f));
    b.textContent=f.n;s.textContent=fsLabel(v)+' con '+C.name+' · '+v+'%'+(f.l?' · nivel '+f.l+((f.rw||f.rl)?' · retos: '+f.rw+' ganados, '+f.rl+' perdidos':''):'')+(f.g?' · Gol de Michi: '+f.g+' puntos':'');
    bar.className='fbar';fill.style.width=v+'%';bar.appendChild(fill);
    tx.append(b,s,bar);
    const acts=document.createElement('span');acts.className='fa';
    const inv=document.createElement('button');inv.type='button';inv.className='bt';inv.textContent='Invitar';inv.onclick=()=>startVisit(f);
    const gift=document.createElement('button');gift.type='button';gift.className='bt alt';gift.textContent='Regalar galleta';gift.onclick=()=>makeGift(f);
    const del=document.createElement('button');del.type='button';del.className='bt ghost2';del.textContent='Quitar';
    del.onclick=()=>{G.friends=G.friends.filter(x=>x!==f);save();renderFriends()};
    const lk=document.createElement('button');lk.type='button';lk.className='bt ghost2';lk.textContent='Copiar link';
    lk.onclick=async()=>{
      const u=friendLink(f);
      try{await navigator.clipboard.writeText(u);lk.textContent='¡Copiado!'}
      catch(e){$('fIn').value=u;$('fIn').focus();$('fIn').select();lk.textContent='Está arriba'}
      setTimeout(()=>{lk.textContent='Copiar link'},1800);
    };
    if(f.l){const fi=document.createElement('button');fi.type='button';fi.className='bt';fi.textContent='Pelear';fi.onclick=()=>startReto(f);acts.append(fi)}
    if(f.g){const go=document.createElement('button');go.type='button';go.className='bt';go.textContent='Superar marca';go.onclick=()=>openGol(f);acts.append(go)}
    acts.append(inv,gift,lk,del);
    li.append(sw,tx,acts);ul.appendChild(li);
  }
}
function makeGift(f){
  if(G.cookies<1){$('fMsg').textContent='No tienes galletas. Cómpralas en la tienda (10 monedas).';return}
  G.cookies--;addFs(f,5);
  const code=giftCode(f);
  $('giftOut').classList.add('on');$('giftTxt').value=shareLink(code);
  $('giftFor').textContent='Envíale este regalo a '+f.n+'. Solo funciona para esa persona, una vez.';
  note(C.name+' le envió una galleta a '+f.n);SND.buy();save();renderFriends();
}
async function copyText(id,btn){
  const el=$(id),txt=el.value;
  try{await navigator.clipboard.writeText(txt);btn.textContent='¡Copiado!'}
  catch(e){el.focus();el.select();btn.textContent='Selecciónalo y copia'}
  setTimeout(()=>{btn.textContent='Copiar'},1800);
}
async function shareText(id,title){
  const url=$(id).value;
  if(navigator.share){try{await navigator.share({title,text:title,url})}catch(e){}}
  else copyText(id,$(id==='myCode'?'cpMy':id==='retoTxt'?'cpReto':'cpGift'));
}
function startVisit(f){
  closeAll();
  const why=canPlay('x');
  if(why&&!(C&&C.sick&&!asleepNow())){msg(why);return}
  endGame(true);endVisit(true);clearTimeout(mt);pose('');catY=CATY;
  visit={f,until:performance.now()+120000,busy:false,bx:null};
  B='visit';
  dressUp(vis,f.c,f.w,'.v-',f.u);
  vis.classList.remove('happy','bat','cookie','pounce');
  vis.style.transition='none';vis.style.transform='translate(430px,'+CATY+'px)';vis.getBoundingClientRect();vis.style.transition='';
  vis.classList.add('on');
  setTimeout(()=>{if(visit)vis.style.transform='translate('+VISITX+'px,'+CATY+'px)'},30);
  SND.door();
  catX=SITX-30;place();
  $('visitBox').classList.add('on');$('vName').textContent=f.n+' vino de visita.';
  setTimeout(()=>{if(!visit)return;SND.meow('hola',1.15,{coat:visit.f.c,id:7});setTimeout(()=>{SND.meow('corto')},450);hearts(2,(catX+VISITX)/2)},1400);
  note(f.n+' vino a visitar a '+C.name);
  renderVisit();
}
function renderVisit(){
  if(!visit) return;
  const v=Math.round(friendship(visit.f));
  $('vFs').textContent=fsLabel(v)+' · amistad '+v+'%';
  $('vCookie').textContent='Dar galleta ('+G.cookies+')';
  $('vCookie').disabled=G.cookies<1||visit.busy;$('vPlay').disabled=visit.busy;
}
function petVisitor(){
  if(!visit||visit.busy) return;
  vis.classList.add('happy');SND.purr(1.8);hearts(2,VISITX);addFs(visit.f,1);
  setTimeout(()=>vis.classList.remove('happy'),1800);renderVisit();save();
}
function giveCookie(){
  if(!visit||visit.busy) return;
  if(G.cookies<1){msg('No tienes galletas. Cómpralas en la tienda.');return}
  G.cookies--;visit.busy=true;vis.classList.add('cookie');SND.chomp();
  setTimeout(()=>{if(!visit)return;vis.classList.remove('cookie');vis.classList.add('happy');SND.trill();hearts(4,VISITX);
    addFs(visit.f,10);note(C.name+' le dio una galleta a '+visit.f.n);
    setTimeout(()=>{if(visit){vis.classList.remove('happy');visit.busy=false;renderVisit()}},1400);save();render()},1600);
  renderVisit();
}
function playTogether(){
  if(!visit||visit.busy) return;
  if(C.energy<15){msg(C.name+' está muy cansado para jugar.');return}
  visit.busy=true;renderVisit();
  const L=SITX-34,R=VISITX-24;let turn=0;
  setBall((L+R)/2,true);SND.bell(2,.05);
  const iv=setInterval(()=>{
    if(!visit){clearInterval(iv);return}
    const mine=turn%2===0;
    if(mine){pose('bat');setTimeout(()=>pose(''),420)}else{vis.classList.add('bat');setTimeout(()=>vis.classList.remove('bat'),420)}
    setBall(mine?R:L);SND.bell(3,.05);
    if(turn%3===2){(mine?vis:cat).classList.add('pounce');SND.thump();setTimeout(()=>{vis.classList.remove('pounce');cat.classList.remove('pounce')},500)}
    if(++turn>=10){
      clearInterval(iv);$('ball').classList.remove('on');
      addFs(visit.f,8);C.mood=clamp(C.mood+20);C.energy=clamp(C.energy-8);
      hearts(3,catX);hearts(3,VISITX);SND.trill();setTimeout(()=>{if(visit)SND.meow('corto',1.15,{coat:visit.f.c,id:7})},400);
      note(C.name+' y '+visit.f.n+' jugaron juntos con la pelota');
      msg('¡Jugaron juntos! Su amistad creció.');
      visit.busy=false;renderVisit();save();render();
    }
  },850);
}
function endVisit(silent){
  if(!visit) return;
  const f=visit.f;visit=null;
  $('visitBox').classList.remove('on');$('ball').classList.remove('on');
  vis.style.transform='translate(440px,'+CATY+'px)';
  setTimeout(()=>{if(!visit)vis.classList.remove('on')},1300);
  if(B==='visit')B='idle';
  if(!silent){SND.door();note(f.n+' volvió a su casa');moveTo(SITX,()=>{B='idle'});save()}
}

/* ================= arena de superpoderes ================= */
let battle=null,lastFoe='';
const ENX=300,BATX=150;
const ri=(a,b)=>Math.round(rnd(a,b));
function battleCount(){const k=dayKey(now());if(G.bDay!==k){G.bDay=k;G.bWins=0}return G.bWins}
function startBattle(){
  closeAll();
  const why=canPlay('arena');if(why){msg(why);return}
  if(C.energy<20){msg(C.name+' necesita al menos 20 de energía para pelear.');return}
  endGame(true);endVisit(true);clearTimeout(mt);pose('');catY=CATY;
  const lv=levelOf(C);
  // nivel del rival al azar: casi siempre cerca del tuyo, a veces más fuerte; 1 de cada 8 es un jefe
  const boss=lv>=2&&Math.random()<.125;
  const elv=Math.max(1,Math.min(12,lv+[-2,-1,-1,0,0,0,1,1,2][Math.floor(Math.random()*9)]+(boss?2:0)));
  // no repite el mismo rival dos veces seguidas
  let pool=ENEMIES.filter(e=>e.lv<=elv);if(pool.length>1)pool=pool.filter(e=>e.id!==lastFoe);
  const E=pool[Math.floor(Math.random()*pool.length)];lastFoe=E.id;
  // casi la mitad de las veces trae un rasgo que lo hace distinto
  const tp=TRAITS.filter(t=>!(t.sc&&/gigante/i.test(E.n)));
  const T=Math.random()<.45?tp[Math.floor(Math.random()*tp.length)]:null;
  const name=E.n+(T?' '+T.s:'');
  const emax=Math.round(E.hp*(1+.14*(elv-1))*(boss?1.25:1)*(T?T.hp:1)),pmax=40+lv*8;
  battle={E,T,name,elv,boss,ehp:emax,emax,php:pmax,pmax,cd:{},conf:0,weak:0,stun:0,guard:0,busy:true,lv};
  showIntro(battle);
  $('enemy').classList.toggle('boss',boss);
  B='battle';catX=BATX;cat.classList.add('run','walk');place();setTimeout(()=>cat.classList.remove('walk'),650);
  const en=$('enemy');en.setAttribute('data-k',E.id);en.setAttribute('data-t',T?T.id:'');en.style.setProperty('--es',String((boss?1.22:1)*(T&&T.sc||1)));
  en.classList.remove('hit','lunge','ko','dL','dR','dC','tL','tR','kickE','ready');
  en.style.transition='none';en.style.transform='translate(440px,'+CATY+'px)';en.getBoundingClientRect();en.style.transition='';en.classList.add('on');
  setTimeout(()=>{if(battle)en.style.transform='translate('+ENX+'px,'+CATY+'px)'},30);
  $('battleBox').classList.add('on');$('stage').classList.add('fight');
  SND.whoosh();setTimeout(()=>{if(battle){SND.hiss();say('¡Fff!',1200)}},900);
  blog((boss?'¡Cuidado! Apareció un jefe: ':'¡Apareció ')+name.toLowerCase()+' de nivel '+elv+'!'+(T?' Ojo: '+T.d+'.':'')+' Elige un superpoder.');
  setTimeout(()=>{if(battle){battle.busy=false;renderBattle()}},2600);
  renderBattle();
  try{$('battleBox').scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
}
function blog(t){$('bLog').textContent=t}
// presentación del rival: "Tu mascota VS rival" con su frase
function showIntro(b){
  const el=$('intro');
  $('inMe').textContent=C.name;$('inMeL').textContent='Nivel '+b.lv;
  $('inEn').textContent=b.name;$('inEnL').textContent=(b.boss?'Jefe · ':'')+(b.A?'Aventura '+b.elv+' de 100':'Nivel '+b.elv)+(b.T?' · '+b.T.d:'');
  $('inQ').textContent='«'+(b.F?'¡Que gane el mejor, '+C.name+'!':(b.E.q||ENEMY_Q[b.E.id]||'¡A pelear!'))+'»';
  el.classList.remove('on');void el.offsetWidth;el.classList.add('on');
  SND.drum(.9);setTimeout(()=>{if(battle===b)SND.whoosh()},900);
  clearTimeout(showIntro.t);showIntro.t=setTimeout(()=>el.classList.remove('on'),2500);
}
// superpoderes por nivel + ataques comprados de su especie
function battleMoves(){return POWERS.concat((C.moves||[]).map(id=>MOVE[id]).filter(m=>m&&moveFits(m,C)))}
function renderBattle(){
  if(!battle) return;
  const b=battle;
  $('bEn').textContent=(b.boss?'Jefe · ':'')+b.name+(b.A?' · aventura ':' · nivel ')+b.elv;$('bMe').textContent=C.name+' · nivel '+b.lv;
  $('bEnHp').style.width=(b.ehp/b.emax*100)+'%';$('bMeHp').style.width=(b.php/b.pmax*100)+'%';
  $('bEnN').textContent=Math.ceil(b.ehp)+' / '+b.emax;$('bMeN').textContent=Math.ceil(b.php)+' / '+b.pmax;
  const box=$('bPowers');box.textContent='';
  for(const p of battleMoves()){
    const bt=document.createElement('button'),s1=document.createElement('b'),s2=document.createElement('small');
    const locked=b.lv<p.lv,cd=b.cd[p.id]||0;
    bt.type='button';bt.className='pw'+(p.sp?' mv':'');
    s1.textContent=pwName(p);s2.textContent=locked?'Se aprende en nivel '+p.lv:cd?'Recargando: '+cd+' turno'+(cd>1?'s':''):p.d;
    bt.append(s1,s2);bt.disabled=locked||cd>0||b.busy;
    bt.onclick=()=>usePower(p);box.appendChild(bt);
  }
  $('bFlee').disabled=b.busy;
}
function usePower(p){
  const b=battle;if(!b||b.busy) return;
  b.busy=true;ac();
  for(const k in b.cd) if(b.cd[k]>0) b.cd[k]--;
  if(p.cd) b.cd[p.id]=p.cd;
  renderBattle();
  let dmg=0,heal=0,delay=700;
  const ex=ENX,ey=CATY-40;
  if(p.id==='zarpazo'){
    dmg=ri(8,12);cat.classList.add('run','walk');catX=ENX-62;place();
    setTimeout(()=>{cat.classList.remove('walk');pose('bat');SND.whoosh()},560);
    setTimeout(()=>{claws(ex-6,ey);pose('');cat.classList.add('walk');catX=BATX;place()},900);
    setTimeout(()=>cat.classList.remove('walk'),1550);delay=950;
  }
  if(p.id==='bola'){dmg=ri(6,10);b.conf=2;SND.meow('queja');projectile(catX+10,CATY-70,ex-10,ey,COATS[C.coat].fur);delay=750}
  if(p.id==='laser'){dmg=ri(14,20);cat.classList.add('glow');SND.zap();setTimeout(()=>beam(catX,CATY-87,ex-14,ey-6),120);setTimeout(()=>cat.classList.remove('glow'),700);delay=650}
  if(p.id==='ronroneo'){heal=ri(15,22);pose('happy');SND.purr(1.6);SND.heal();for(let i=0;i<3;i++)setTimeout(()=>sparks(catX,CATY-60,'#7fd17f'),i*200);setTimeout(()=>pose(''),1200);delay=900}
  if(p.id==='sonico'){dmg=ri(10,14);b.weak=2;SND.meow('hambre',1.35);rings(catX+20,CATY-90);delay=800}
  if(p.id==='meteoro'){
    dmg=ri(22,30);cat.classList.add('meteor');SND.whoosh();
    setTimeout(()=>{SND.thump();SND.hit();$('stage').classList.add('shake');sparks(ex,ey+20,'#f2c230');sparks(ex,ey+20,'#e8692b')},700);
    setTimeout(()=>{cat.classList.remove('meteor');$('stage').classList.remove('shake')},1100);delay=900;
  }
  // ataques comprados
  const dash=(ms)=>{cat.classList.add('run','walk');catX=ENX-62;place();setTimeout(()=>cat.classList.remove('walk'),560);setTimeout(()=>{pose('');cat.classList.add('walk');catX=BATX;place()},ms);setTimeout(()=>cat.classList.remove('walk'),ms+650)};
  let hits=0;
  if(p.id==='triple'){hits=3;dmg=ri(4,7)+ri(4,7)+ri(4,7);dash(1500);for(let i=0;i<3;i++)setTimeout(()=>{pose('bat');SND.whoosh();claws(ex-6+i*5,ey-8+i*8);setTimeout(()=>pose(''),200)},600+i*280);delay=1500}
  if(p.id==='bigotes'){dmg=ri(12,16);b.stun=1;cat.classList.add('glow');SND.zap();setTimeout(()=>{beam(catX,CATY-72,ex-14,ey);sparks(ex,ey,'#f2e830');sparks(ex,ey,'#ffffff')},150);setTimeout(()=>cat.classList.remove('glow'),800);delay=750}
  if(p.id==='siesta'){heal=ri(26,34);pose('sleep');SND.purr(1.4);setTimeout(()=>{pose('');SND.heal();sparks(catX,CATY-50,'#7fd17f');sparks(catX,CATY-70,'#7fd17f')},1000);delay=1200}
  if(p.id==='ovillazo'){dmg=ri(18,24);b.weak=2;projectile(catX+10,CATY-70,ex-10,ey,'#e84f6a');setTimeout(()=>projectile(ex-10,ey,catX+10,CATY-70,'#e84f6a'),800);delay=780}
  if(p.id==='mordisco'){dmg=ri(15,20);dash(1000);setTimeout(()=>{pose('pounce');SND.bark('corto',.9);claws(ex-4,ey+4)},600);delay=1000}
  if(p.id==='aullido'){heal=ri(18,24);b.guard=1;pose('tilt');SND.bark('hola',.7);rings(catX,CATY-110);setTimeout(()=>{pose('');SND.heal();sparks(catX,CATY-60,'#9fc3ff')},900);delay=1000}
  if(p.id==='excavar'){dmg=ri(20,26);b.guard=1;pose('pounce');SND.scratch();sparks(catX,CATY-4,'#7a4e2c');sparks(catX,CATY-4,'#5c3a1f');
    cat.classList.add('quick','away');setTimeout(()=>{catX=ENX-40;place();sparks(ENX-10,CATY-6,'#7a4e2c');SND.thump();cat.classList.remove('away')},600);
    setTimeout(()=>{cat.classList.remove('quick');pose('');cat.classList.add('walk');catX=BATX;place()},1000);setTimeout(()=>cat.classList.remove('walk','quick'),1700);delay=900}
  if(p.id==='cola'){hits=2;dmg=ri(8,12)+ri(8,12);b.conf=2;pose('roll');SND.whoosh();setTimeout(()=>{claws(ex,ey);SND.hit()},400);setTimeout(()=>{claws(ex-8,ey+10);pose('')},800);delay=950}
  setTimeout(()=>{
    if(!battle) return;
    let t='';
    if(dmg&&b.T&&b.T.dodge&&Math.random()<b.T.dodge){
      blog(b.name+' es muy rápido: ¡esquivó '+pwName(p)+'!');SND.whoosh();renderBattle();setTimeout(enemyTurn,1000);return;
    }
    if(dmg) dmg+=Math.floor((b.lv-1)*1.2);
    if(heal) heal+=b.lv-1;
    if(b.A){dmg=Math.round(dmg*b.pw);heal=Math.round(heal*b.pw)}
    if(dmg&&Math.random()<.1){dmg=Math.round(dmg*1.5);t='¡Golpe crítico! '}
    if(dmg){b.ehp=Math.max(0,b.ehp-dmg);hitEnemy();t+=C.name+' usó '+pwName(p)+': '+dmg+' de daño.'}
    if(heal){b.php=Math.min(b.pmax,b.php+heal);t+=C.name+' usó '+pwName(p)+' y recuperó '+heal+'.'}
    if(p.id==='bola') t+=' ¡Le causó confusión!';
    if(p.id==='sonico'||p.id==='ovillazo') t+=' Su ataque bajó.';
    if(hits) t+=' ('+hits+' golpes)';
    if(p.id==='bigotes') t+=' ¡Quedó paralizado!';
    if(p.id==='cola') t+=' ¡Quedó mareado!';
    if(p.id==='aullido'||p.id==='excavar') t+=' Se protegerá del próximo golpe.';
    blog(t);renderBattle();
    if(b.ehp<=0){setTimeout(()=>endBattle(true),700);return}
    setTimeout(enemyTurn,1000);
  },delay);
}
function enemyTurn(){
  const b=battle;if(!b) return;
  const en=$('enemy'),mv=b.E.m[Math.floor(Math.random()*b.E.m.length)];
  if(b.stun>0){b.stun--;blog(b.name+' está paralizado y no se puede mover.');sparks(ENX,CATY-40,'#f2e830');finishTurn();return}
  if(b.conf>0){
    b.conf--;
    if(Math.random()<.5){b.ehp=Math.max(0,b.ehp-3);hitEnemy();blog('¡Confusión! '+b.name+' chocó contra un mueble.');finishTurn();return}
  }
  if(b.F){friendTurn();return}
  // jefes de la aventura: cada 4 turnos juntan energía (avisan) y luego usan su ataque especial
  let sp=0;
  if(b.A&&b.boss){
    b.tn++;
    if(b.tn%4===3){en.classList.add('carga');SND.zap();blog('¡Cuidado! '+b.name+' está juntando energía para '+b.E.sp+'.');finishTurn();return}
    if(b.tn%4===0){sp=1;en.classList.remove('carga');$('stage').classList.add('shake');setTimeout(()=>$('stage').classList.remove('shake'),700)}
  }
  en.classList.add('lunge');SND.whoosh();
  setTimeout(()=>{
    en.classList.remove('lunge');
    if(Math.random()<.12){blog(b.name+' usó '+(sp?b.E.sp:mv)+', pero '+C.name+' saltó a tiempo.');finishTurn();return}
    const atk=ri(b.E.atk[0],b.E.atk[1]);
    let d=Math.round(b.A?atk*(sp?1.8:1)*(b.boss&&b.ehp<b.emax*.4?1.15:1)*(b.T?Math.min(1.12,b.T.atk):1):(atk+(b.elv-1)*.9)*(b.boss?1.15:1)*(b.T?b.T.atk:1));
    if(b.weak>0){d=Math.round(d*.6);b.weak--}
    let gd='';
    if(b.guard>0){b.guard--;d=Math.round(d*.35);gd=' (se protegió)'}
    b.php=Math.max(0,b.php-d);cat.classList.add('hurt');SND.hit();setTimeout(()=>cat.classList.remove('hurt'),450);
    blog((sp?'¡':'')+b.name+' usó '+(sp?b.E.sp:mv)+(sp?'! ':': ')+C.name+' recibió '+d+' de daño'+gd+'.');
    finishTurn();
  },420);
}
function finishTurn(){
  const b=battle;if(!b)return;
  if(b.ehp<=0){renderBattle();setTimeout(()=>endBattle(true),600);return}
  if(b.php<=0){renderBattle();setTimeout(()=>endBattle(false),600);return}
  b.busy=false;renderBattle();
}
function hitEnemy(){const en=battle&&battle.F?vis:$('enemy');en.classList.remove('hit');void en.getBoundingClientRect();en.classList.add('hit');SND.hit();setTimeout(()=>en.classList.remove('hit'),420)}
function clearBattleUI(){
  $('battleBox').classList.remove('on');$('stage').classList.remove('fight','shake','adv');$('intro').classList.remove('on');
  cat.classList.remove('run','walk','meteor','hurt','glow');
}
function enemyLeave(){const en=$('enemy');en.style.transform='translate(440px,'+CATY+'px)';setTimeout(()=>{if(!battle)en.classList.remove('on')},1300)}
function endBattle(won,fled){
  const b=battle;if(!b) return;battle=null;
  clearBattleUI();pose('');
  if(b.F){endReto(b,won,fled);return}
  if(b.A){endAdv(b,won,fled);return}
  if(fled){
    enemyLeave();C.energy=clamp(C.energy-5);note(C.name+' huyó de '+b.name.toLowerCase());msg('Huyeron a tiempo.');
  } else if(won){
    const en=$('enemy');en.classList.add('ko');setTimeout(()=>{if(!battle)en.classList.remove('on','ko')},1200);
    const lv0=levelOf(C),xp=Math.round((12+3*b.elv)*(b.boss?1.5:1))+(b.T?4:0);C.xp+=xp;C.mood=clamp(C.mood+12);C.energy=clamp(C.energy-12);
    let extra='',coins=0;
    if(battleCount()<MAXBATTLE){G.bWins++;coins=6+3*b.elv+(b.boss?10:0)+(b.T?b.T.bon:0);extra=' +'+coins+' monedas.'}
    else extra=' (Hoy ya cobraste '+MAXBATTLE+' premios en monedas.)';
    const first=!G.dex[b.E.id];G.dex[b.E.id]=Math.min(9999,(G.dex[b.E.id]||0)+1);
    if(first){coins+=20;extra+=' ¡Nuevo rival en tu álbum! +20 monedas.'}
    const loot=lootDrop(b);if(loot) extra+=' Encontró: '+loot+'.';
    if(coins){G.coins+=coins;bumpCoins();floatText('+'+coins,catX,CATY-150,'#f2c230','#6d4a35',18)}
    SND.win();setTimeout(()=>SND.cheer(),500);hearts(4);
    const lv1=levelOf(C);
    let m='¡'+C.name+' ganó! +'+xp+' de experiencia.'+extra;
    if(lv1>lv0){const np=POWERS.find(p=>p.lv===lv1);m+=' ¡Subió a nivel '+lv1+'!'+(np?' Aprendió '+pwName(np)+'.':'');setTimeout(()=>{SND.heal();sparks(catX,CATY-120,'#f2c230')},900)}
    note(C.name+' venció a '+b.name.toLowerCase()+(lv1>lv0?' y subió a nivel '+lv1:''));
    if(lv1>lv0&&MOVES.some(x=>x.lv===lv1&&moveFits(x,C))) m+=' Hay un ataque nuevo para comprar en la tienda (pestaña Ataques).';
    msg(m,7000);mission('win');
  } else {
    // si gana el rival, queda herido y tiene que ir al veterinario
    enemyLeave();C.xp+=8;C.mood=clamp(C.mood-6);C.energy=clamp(C.energy-12);C.health=clamp(C.health-15);
    if(!C.sick){C.sick='herido';C.sickH=0}
    SND.sad();setTimeout(()=>{if(C&&!C.gone)SND.meow('triste')},900);
    note(C.name+' perdió contra '+b.name.toLowerCase()+(C.sick==='herido'?' y quedó herido':''));
    msg(C.name+' perdió y '+(C.sick==='herido'?'quedó herido':'está más débil')+' (+8 de experiencia). Llévalo al veterinario ('+VET_SICK+' monedas) antes de volver a jugar.',9000);
  }
  B='idle';moveTo(SITX,()=>{B='idle'});save();render();
}
// premio al azar: los jefes siempre sueltan algo; a más nivel, más chance de ropa o juguetes
function lootDrop(b){
  if(!b.boss&&Math.random()>.35+.03*b.elv) return '';
  const r=Math.random();
  if(r<.25+.03*b.elv){
    const max=30+15*b.elv,pool=SHOP.filter(x=>['neck','head','eyes','toy'].includes(x.k)&&!x.adv&&!G.own[x.id]&&x.p<=max);
    if(pool.length){
      const x=pool[Math.floor(Math.random()*pool.length)];G.own[x.id]=true;
      if(SLOTS.some(([s])=>s===x.k)&&!C.wear[x.k]){C.wear[x.k]=x.id;applyCoat()}
      note(C.name+' encontró '+x.t.toLowerCase()+' en la arena');return x.t.toLowerCase();
    }
  }
  if(r<.6){G.snacks=Math.min(999,G.snacks+1);return 'un snack de atún'}
  G.cookies=Math.min(999,G.cookies+1);return 'una galleta';
}
function claws(x,y){
  const g=svgEl('g',{transform:'translate('+x+','+y+')'},$('fx'));
  for(let i=-1;i<=1;i++) svgEl('path',{d:'M'+(i*7-6)+' -14 L'+(i*7+6)+' 14',stroke:'#ffffff','stroke-width':3,'stroke-linecap':'round',class:'claw'},g);
  setTimeout(()=>g.remove(),650);
}
function projectile(x0,y0,x1,y1,color){
  const g=svgEl('g',{class:'proj'},$('fx'));
  g.style.transform='translate('+x0+'px,'+y0+'px)';
  svgEl('circle',{r:9,fill:color,stroke:'#000','stroke-opacity':.2},g);
  svgEl('path',{d:'M-6 -2 q6 -6 12 0 M-5 3 q5 -5 10 0',stroke:'#000','stroke-opacity':.25,fill:'none'},g);
  g.getBoundingClientRect();g.style.transform='translate('+x1+'px,'+y1+'px) rotate(540deg)';SND.whoosh();
  setTimeout(()=>g.remove(),800);
}
function beam(x0,y0,x1,y1){
  const g=svgEl('g',{class:'beam'},$('fx'));
  for(const dx of[-11,11]){
    svgEl('line',{x1:x0+dx,y1:y0,x2:x1,y2:y1,stroke:'#ff3b3b','stroke-width':7,'stroke-linecap':'round',opacity:.35},g);
    svgEl('line',{x1:x0+dx,y1:y0,x2:x1,y2:y1,stroke:'#fff3f3','stroke-width':2.2,'stroke-linecap':'round'},g);
  }
  setTimeout(()=>g.remove(),550);
}
function rings(x,y){
  for(let i=0;i<3;i++){
    const g=svgEl('g',{transform:'translate('+x+','+y+')'},$('fx'));
    const c=svgEl('circle',{r:10,fill:'none',stroke:'#ffffff','stroke-width':3,class:'ring'},g);c.style.animationDelay=(i*.15)+'s';
    setTimeout(()=>g.remove(),1300);
  }
}

/* ================= modo aventura: El Sol de Lana ================= */
// 10 mundos de 10 niveles; el último de cada mundo es un jefe. {m} = nombre de tu mascota.
// f: rivales de los niveles 1 a 9; l: una línea de historia por nivel; c: cielo arriba, cielo abajo, cerros, suelo; h: color del hilo
const ADV=[
 {n:'El barrio dormido',h:'#ff8a5c',c:['#7d86a8','#d9c7bf','#8b8494','#8f9a86'],
  f:['calcetin','ovillo','lombriz','pepino','abeja','sapo','cuervo','rata','aspiradora'],
  s:'En lo alto del cielo flotaba el Sol de Lana, un ovillo dorado que les daba color y calor a todas las cosas. Una noche, Grisón, el Emperador Gris, lo deshizo de un zarpazo. Sus diez hilos cayeron en diez rincones del mundo, y el mundo empezó a perder el color. Doña Hebra, una vieja tejedora, tocó a tu puerta: «{m}, alguien tiene que traerlos de vuelta».',
  e:'El tarro cae de lado y de adentro sale brillando el Hilo Naranja. Las tejas, las frutas y las mejillas del barrio recuperan su color. «Quedan nueve», dice Doña Hebra. «El siguiente cayó en el bosque».',
  l:['Algo se arrastra bajo la reja: un calcetín que ya no recuerda su color.','La lana del vecindario rueda sola por la calle.','La lombriz de la plaza baila sin música. Está hechizada.','En la feria, los pepinos se pusieron de mal genio.','Las flores están grises y la abeja culpa a quien pase.','El charco de la esquina tiene dueño nuevo.','El cuervo vio caer el hilo, pero no lo dirá gratis.','Una rata robot vigila el callejón de los tarros.','Un rugido sale del callejón. Hay que pasar sin temblar.','El hilo está en el fondo del tarro más grande. Y el tarro despertó.'],
  b:{n:'Basurón, rey de los tarros',q:'¡Todo lo que cae en mi callejón es MÍO!',m:['Tapazo','Lluvia de cáscaras'],sp:'Avalancha de basura'}},
 {n:'El bosque de los susurros',h:'#5fbf6a',c:['#5f7f8c','#c9d9c4','#5c7a63','#6f8a5c'],
  f:['lombriz','abeja','sapo','ovillo','cuervo','mapache','abeja','mapache','buho'],
  s:'Los árboles hablan bajito porque olvidaron el verde. Dicen que el segundo hilo quedó enredado en las ramas del árbol más viejo, y que desde entonces está de muy mal humor.',
  e:'El viejo tronco bosteza, sonríe y suelta el Hilo Verde. Las hojas brotan de golpe. «Perdona, {m}. Sin mi verde no me reconocía». Entre las raíces se oye el mar.',
  l:['El sendero se mueve. No es el sendero: es una lombriz.','Un enjambre perdió su panal y busca con quién enojarse.','El estanque repite todo lo que dices, pero más feo.','Lana entre las ramas: el hilo pasó por aquí.','El cuervo volvió, y trajo una deuda que cobrarte.','El bandido del bosque pide peaje en croquetas.','La reina de las abejas quiere revancha.','El mapache tiene un mapa. No lo quiere prestar.','El búho sabe el camino, pero no ha dormido y no está de humor.','El árbol más viejo abre los ojos. El hilo brilla entre sus ramas.'],
  b:{n:'Don Tronco, el árbol gruñón',q:'¿Quién pisa mis raíces sin permiso?',m:['Ramazo','Lluvia de piñas'],sp:'Abrazo de raíces'}},
 {n:'La playa sin olas',h:'#3fa9dc',c:['#6f94b5','#e3ddd0','#7f9fb0','#cdbf9f'],
  f:['cangrejo','pato','sapo','cangrejo','pinguino','pulpo','pato','cangrejo','pulpo'],
  s:'El mar está quieto como un plato de sopa fría. Sin el azul, las olas no saben hacia dónde ir. Una luz tiembla en el fondo: allá abajo está el tercer hilo.',
  e:'La reina abre sus tentáculos y deja ir el Hilo Azul. La primera ola llega y te moja las patas. «Solo quería una lámpara para no estar a oscuras», dice. Le prometes que pronto habrá sol.',
  l:['Un cangrejo cuida la entrada de la playa.','El pirata encalló y busca tripulación, por las malas.','Un sapo perdido jura que esto es un charco enorme.','Las tenazas marcan el ritmo de la marea que no llega.','El pingüino se equivocó de playa y culpa a la tuya.','La tinta oscurece el agua. Alguien esconde algo.','El capitán vuelve con más migas en el cañón.','Último guardia de la orilla. Desde aquí se nada.','Ocho brazos cierran la puerta de la gruta.','En la gruta, una corona transparente se enciende.'],
  b:{n:'Medusina, reina del abismo',q:'La luz se queda conmigo, en lo profundo.',m:['Latigazo eléctrico','Burbuja pesada'],sp:'Tormenta de tentáculos'}},
 {n:'El desierto florido',h:'#e85fa8',c:['#a77f8c','#f0d6b0','#b98a6a','#cfa873'],
  f:['cactus','lombriz','secador','cuervo','cactus','cangrejo','rata','secador','cactus'],
  s:'Cada cierto tiempo este desierto se llena de flores. Este año no salió ninguna. El hilo de las flores está enterrado, y algo con aguijón camina en círculos sobre él.',
  e:'La arena se abre y sale el Hilo Fucsia. En un minuto el desierto entero florece. Hasta el escorpión se pone una flor en el aguijón. Más allá, una cueva canta.',
  l:['El primer cactus del camino no cree en los abrazos.','Algo baila bajo la duna.','Un viento caliente con enchufe.','El cuervo encontró un espejo y ahora son dos los enojados.','El cactus mayor protege una semilla.','Este cangrejo busca el mar hace tres años.','Una rata robot excava. Grisón también busca el hilo.','La tormenta de aire caliente no deja ver.','La última espina antes del cráter.','La arena se hunde. Dos pinzas salen primero.'],
  b:{n:'Escorpio, señor de las dunas',q:'Una flor más en mi desierto y te pincho.',m:['Pinzas de arena','Coletazo'],sp:'Aguijón del mediodía'}},
 {n:'Las cuevas de cristal',h:'#a06be8',c:['#2f2a55','#6a5c98','#4a4180','#5a5078'],
  f:['fantasma','rata','sapo','fantasma','buho','ovillo','rata','fantasma','dragon'],
  s:'Aquí los cristales guardan las voces de quienes pasan. Hoy repiten una sola: la de un gatito que pregunta si hay alguien. Nadie sabe de quién es.',
  e:'El gigante se queda quieto y te entrega el Hilo Violeta. Un cristal repite aquella voz: «¿Hay alguien?». Doña Hebra baja la mirada. «Yo conozco esa voz», dice, y no quiere decir más.',
  l:['Un maullido helado sale de la pared.','Unas luces rojas te siguen en la oscuridad.','El eco del sapo croa antes que el sapo.','El fantasma quiere saber quién se comió su atún.','Dos ojos enormes, y no son cristales.','Un ovillo rodó hasta aquí y se volvió piedra.','Las máquinas de Grisón pican el cristal.','El fantasma pide revancha. Esta vez trajo frío.','Un dragoncito cuida la última puerta.','Las paredes se juntan y se ponen de pie.'],
  b:{n:'Cuarzón, el gigante de cristal',q:'Aquí… nadie… hace… ruido.',m:['Puño de cuarzo','Lluvia de esquirlas'],sp:'Derrumbe'}},
 {n:'La cordillera helada',h:'#8fe3f0',c:['#7f9cc0','#e4edf5','#a9bfd4','#e6eef4'],
  f:['pinguino','nube','buho','pinguino','yeti','nube','paraguas','buho','yeti'],
  s:'Arriba, donde el aire es delgado, el frío se quedó sin su celeste y se volvió pena. Un cóndor de hielo da vueltas sobre la cumbre y no deja pasar a nadie.',
  e:'El cóndor abre las alas y el Hilo Celeste baja flotando. El hielo cruje, corre el agua y los valles vuelven a beber. Desde la cumbre ves humo: es una ciudad de puras máquinas.',
  l:['El camino es una pista de patinaje con dueño.','Una nube te sigue solo a ti.','El búho no duerme: vigila la nieve.','El patinador trajo a su entrenador. Es él mismo.','Huellas gigantes. Y quien las hizo.','Viento blanco: no se ve ni la nariz.','Un paraguas vuela cerro abajo, furioso.','Queda poco. El búho dice que no vale la pena.','El guardián de la cumbre no quiere visitas.','Una sombra enorme tapa el cielo. Baja la temperatura.'],
  b:{n:'Cóndor Escarcha',q:'Nadie vuela más alto que mi invierno.',m:['Garras de hielo','Viento blanco'],sp:'Caída en picada'}},
 {n:'La ciudad de las máquinas',h:'#f2c230',c:['#56606e','#b9b4a8','#5d6672','#7d828a'],
  f:['despertador','tostadora','aspiradora','rata','secador','tostadora','despertador','aspiradora','rata'],
  s:'Grisón construyó esta ciudad para no tener que hablar con nadie. Las máquinas trabajan día y noche tejiendo una manta gris que quiere cubrir el cielo. El hilo amarillo alimenta la caldera.',
  e:'La máquina se apaga con un pitido contento. Recuperas el Hilo Amarillo y las ampolletas de la ciudad brillan. En la caldera hay un dibujo viejo: dos gatos junto a un ovillo dorado.',
  l:['Son las seis de la mañana. Siempre son las seis.','El desayuno ataca.','Limpieza general, y tú eres la mugre.','Control de seguridad: bip, bop, no pasas.','El sistema de ventilación perdió la paciencia.','Turno de noche en la fábrica de tostadas.','Suena la alarma. Ya saben que llegaste.','La última escoba… no, es la aspiradora jefa.','La guardia personal de la caldera.','La fábrica entera se levanta sobre dos ruedas.'],
  b:{n:'Mega Tostón 3000',q:'ERROR: MASCOTA DETECTADA. INICIANDO TOSTADO.',m:['Tostada láser','Martillo hidráulico'],sp:'Tostado máximo'}},
 {n:'El volcán de las siestas',h:'#e8413a',c:['#4a2a35','#d98a5c','#6b3a3a','#5a4040'],
  f:['dragon','secador','tostadora','dragon','cactus','rata','dragon','secador','dragon'],
  s:'El volcán dormía feliz hasta que le cayó encima un hilo rojo ardiendo. Ahora tiene pesadillas y cada ronquido tira piedras. Dentro vive una salamandra que no quiere despertar.',
  e:'La salamandra bosteza una llamita y te da el Hilo Rojo. El volcán vuelve a roncar suave. «Grisón pasó por aquí de chico», recuerda. «Tenía frío. Nadie le abrió la puerta».',
  l:['Un dragoncito de peluche cuida la ladera.','El aire quema y tiene mal carácter.','Alguien dejó una tostadora en la lava. No le gustó.','El hermano mayor del peluche.','Hasta los cactus sudan por aquí.','Una rata robot a punto de derretirse.','La familia completa de dragoncitos hace fila.','Una ráfaga del cráter te empuja hacia atrás.','El último guardián del cráter.','La lava se mueve, tiene ojos y tiene sueño.'],
  b:{n:'Brasalina, la salamandra de lava',q:'Shhh… ¡QUE ESTOY DURMIENDO!',m:['Escupo de lava','Coletazo ardiente'],sp:'Erupción'}},
 {n:'El castillo de las nubes',h:'#4f63d9',c:['#3b4470','#a9a7cf','#7c80ae','#c5c9e2'],
  f:['nube','paraguas','escoba','cuervo','nube','fantasma','paraguas','escoba','nube'],
  s:'Una escalera de nubes sube hasta el castillo donde vive la tormenta. Es la guardiana del último hilo antes de la luna. Doña Hebra teje un puente detrás de ti. Ya casi no le quedan fuerzas.',
  e:'La tormenta se deshace en llovizna y aparece el Hilo Añil. Doña Hebra por fin lo cuenta: «Grisón era mi gato. Una noche se perdió, me buscó y no lo encontré. Creyó que lo había olvidado». Sobre el castillo espera la luna gris.',
  l:['El primer peldaño truena.','Llueve hacia arriba.','El personal de aseo del castillo no perdona las huellas.','El cuervo eligió su bando. Eligió mal.','Los pasillos cambian de forma cuando no miras.','Un fantasma toca el órgano. Muy fuerte.','El guardarropa del castillo también pelea.','La escoba real, con corona y todo.','La antesala del trono huele a lluvia.','El trono es un relámpago. Está ocupado.'],
  b:{n:'Titán Tormenta',q:'¡Arrodíllate ante el trueno!',m:['Puño de trueno','Granizada'],sp:'Relámpago real'}},
 {n:'La luna gris',h:'#ffffff',c:['#15151f','#4a4a5a','#5e5e6c','#8a8a94'],
  f:['rata','fantasma','buho','yeti','dragon','nube','aspiradora','fantasma','yeti'],
  s:'Aquí arriba no hay color, ni ruido, ni olor a pan. Solo un castillo pequeño con una sola cama. Con nueve hilos en el lomo, {m} brilla como una brasa. Grisón ya sabe que vienes.',
  e:'Grisón cae sentado. No ruge: llora. {m} se acerca y le toca la nariz. Doña Hebra llega sin aliento: «Te busqué todas las noches». El Hilo Blanco se suelta de su capa y los diez se enredan solos. El Sol de Lana vuelve a subir al cielo. El mundo tiene color, Grisón tiene casa, y {m} tiene una corona tejida con luz. ¡Salvaste al mundo!',
  l:['La primera patrulla de la luna.','Aquí hasta los fantasmas se sienten solos.','El vigía ve todo, menos lo que importa.','Un yeti lejos de casa, bajo el hechizo gris.','El dragón de peluche era el juguete de alguien.','La niebla cubre los cráteres.','El silencio de Grisón se traga los sonidos.','Un fantasma susurra: «No es malo. Está triste».','La puerta del castillo. No hay vuelta atrás.','Grisón se levanta del trono. Por el mundo, {m}.'],
  b:{n:'Grisón, el Emperador Gris',q:'Si nadie me recordó, que nadie recuerde los colores.',m:['Zarpazo gris','Capa de sombras'],sp:'Noche sin fin'}}
];
const ADV_ATK=[[1,8.5],[10,11.5],[20,21],[30,29],[40,35],[100,39.5]];
const advAt=L=>{const w=ADV[Math.floor((L-1)/10)],i=(L-1)%10;return {L,w,wi:Math.floor((L-1)/10),i,boss:i===9}};
const advN=()=>G?G.adv.length:0,advThreads=()=>Math.floor(advN()/10);
// nivel sugerido de la mascota para cada etapa
const advRec=L=>Math.min(10,Math.max(1,Math.ceil(L/4)));
const advTxt=t=>t.split('{m}').join(C?C.name:'tu mascota');
// rival de la etapa L. La fuerza se ajustó simulando miles de peleas.
function advFoe(L){
  const a=advAt(L);let k=0;while(ADV_ATK[k+1][0]<L)k++;
  const[p,q]=[ADV_ATK[k],ADV_ATK[k+1]],atk=p[1]+(q[1]-p[1])*(L-p[0])/(q[0]-p[0]);
  const T=!a.boss&&(a.i===4||a.i===7)?TRAITS[(a.wi+a.i)%3]:null;
  const base=a.boss?{id:'jefe'+(a.wi+1),...a.w.b}:ENEMY[a.w.f[a.i]];
  const hp=Math.round((42+3*L+.008*L*L)*(a.boss?1.3:1)*(T?Math.min(1.15,T.hp):1));
  return {E:{id:base.id,n:base.n,m:base.m,sp:base.sp,q:base.q||ENEMY_Q[base.id],atk:[Math.round(atk*.78),Math.round(atk*1.22)]},T,hp,name:base.n+(T?' '+T.s:'')};
}
let advSel=0,advSeen=0;
function openAdv(){
  if(!G||!C){openAdopt();return}
  advSel=Math.min(100,advN()+1);renderAdv();openSheet('mAdv');
}
function advWhy(){
  const w=canPlay('arena');if(w) return w;
  return C.energy<15?C.name+' necesita al menos 15 de energía. Que duerma un rato.':'';
}
function renderAdv(){
  const n=advN(),a=advAt(advSel),w=a.w;
  $('avP').textContent=n>=100?'¡Salvaron al mundo! Puedes repetir cualquier nivel para mejorar tus estrellas.':n+' de 100 niveles · '+advThreads()+' de 10 hilos del Sol de Lana.';
  const th=$('avTh');th.textContent='';
  ADV.forEach((x,i)=>{const s=document.createElement('i');if(i<advThreads()){s.className='on';s.style.setProperty('--h',x.h)}th.appendChild(s)});
  $('avW').textContent='Mundo '+(a.wi+1)+': '+w.n;
  $('avPrev').disabled=a.wi===0;$('avNext').disabled=a.wi>=9||(a.wi+1)*10>n;
  $('avS').textContent=advTxt(w.s);
  const g=$('avG');g.textContent='';
  for(let i=0;i<10;i++){
    const L=a.wi*10+i+1,bt=document.createElement('button'),st=+(G.adv[L-1]||0),b=document.createElement('b'),s=document.createElement('small');
    bt.type='button';bt.disabled=L>n+1;bt.className=(i===9?'jefe':'')+(st?' ok':'')+(L===n+1?' now':'');
    bt.setAttribute('aria-pressed',String(L===advSel));
    bt.setAttribute('aria-label','Nivel '+L+(i===9?', jefe final':'')+(st?', superado con '+st+' de 3 estrellas':L>n+1?', bloqueado':''));
    b.textContent=L;s.textContent=st?'★'.repeat(st)+'☆'.repeat(3-st):i===9?'JEFE':L>n+1?'—':'';
    bt.append(b,s);bt.onclick=()=>{advSel=L;SND.pop();renderAdv()};g.appendChild(bt);
  }
  const f=advFoe(advSel),rec=advRec(advSel);
  $('avD').textContent=advTxt(w.l[a.i]);
  $('avR').textContent=(a.boss?'Jefe: ':'Rival: ')+f.name+' · '+f.hp+' de vida'+(f.T?' · '+f.T.d:'')+'. Nivel sugerido: '+rec+' ('+C.name+' es nivel '+levelOf(C)+').';
  const why=advWhy();
  $('avWhy').textContent=why||(levelOf(C)<rec?'Te conviene subir de nivel o comprar un ataque antes de esta pelea. Aquí nadie queda herido si pierde.':'');
  $('avGo').textContent=(advSel<=n?'Repetir nivel ':'Pelear nivel ')+advSel;$('avGo').disabled=!!why;
}
function advMove(d){const wi=advAt(advSel).wi+d;if(wi<0||wi>9||wi*10>advN())return;advSel=Math.min(wi*10+10,Math.max(wi*10+1,Math.min(100,advN()+1)));SND.pop();renderAdv()}
// ventana de historia y resultados: título, texto y hasta dos botones
function advStory(o){
  $('asH').textContent=o.h;$('asSt').textContent=o.st||'';$('asT').textContent=o.t;$('asX').textContent=o.x||'';
  $('asSt').style.setProperty('--h',o.c||'#f2c230');
  $('asGo').textContent=o.go;$('asGo').onclick=o.fn;$('asGo').disabled=!!o.off;
  openSheet('mAdvS');$('asH').focus();
}
function goAdv(L){
  if(!G||!C||L<1||L>100||L>advN()+1) return;
  const why=advWhy();if(why){closeAll();msg(why);return}
  const a=advAt(L);
  // la historia del mundo se cuenta al entrar por primera vez
  if(a.i===0&&L===advN()+1&&advSeen!==L){advSeen=L;advStory({h:'Mundo '+(a.wi+1)+': '+a.w.n,t:advTxt(a.w.s),c:a.w.h,go:'¡A la aventura!',fn:()=>goAdv(L)});return}
  startAdv(a);
}
function startAdv(a){
  closeAll();endGame(true);endVisit(true);clearTimeout(mt);pose('');catY=CATY;
  const L=a.L,lv=levelOf(C),f=advFoe(L),th=advThreads(),pmax=40+lv*8+14*th,en=$('enemy');
  const b=battle={A:a,pw:1+.1*th,tn:0,E:f.E,T:f.T,name:f.name,elv:L,boss:a.boss,ehp:f.hp,emax:f.hp,php:pmax,pmax,cd:{},conf:0,weak:0,stun:0,guard:0,busy:true,lv};
  drawAdvBg(a.wi);$('stage').classList.add('adv');
  showIntro(b);
  B='battle';catX=BATX;cat.classList.add('run','walk');place();setTimeout(()=>cat.classList.remove('walk'),650);
  en.classList.toggle('boss',a.boss);en.setAttribute('data-k',f.E.id);en.setAttribute('data-t',f.T?f.T.id:'');en.style.setProperty('--es',a.boss?'1.3':'1');
  en.classList.remove('hit','lunge','ko','dL','dR','dC','tL','tR','kickE','ready','carga');
  en.style.transition='none';en.style.transform='translate(440px,'+CATY+'px)';en.getBoundingClientRect();en.style.transition='';en.classList.add('on');
  setTimeout(()=>{if(battle===b)en.style.transform='translate('+ENX+'px,'+CATY+'px)'},30);
  $('battleBox').classList.add('on');$('stage').classList.add('fight');
  SND.whoosh();blog(advTxt(a.w.l[a.i])+(a.boss?' ¡Es el jefe! Cuando junte energía, protégete, debilítalo o paralízalo.':' Elige un superpoder.'));
  setTimeout(()=>{if(battle===b){b.busy=false;renderBattle()}},2600);
  renderBattle();
  try{$('battleBox').scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
}
function endAdv(b,won,fled){
  const L=b.A.L,w=b.A.w,en=$('enemy'),st=$('stage'),c=C;
  st.classList.add('adv');en.classList.remove('carga');
  setTimeout(()=>{if(!(battle&&battle.A))st.classList.remove('adv')},1400);
  let o=null;
  if(fled){enemyLeave();C.energy=clamp(C.energy-3);note(C.name+' se retiró del nivel '+L+' de la aventura');msg('Se retiraron a tiempo. El nivel '+L+' los espera.')}
  else if(won){
    en.classList.add('ko');setTimeout(()=>{if(!battle)en.classList.remove('on','ko')},1200);
    const p=b.php/b.pmax,s=p>.6?3:p>.25?2:1,first=L===advN()+1,old=+(G.adv[L-1]||0),lv0=levelOf(C);
    let xp=10+Math.floor(L/4)+(b.boss?20:0),coins=0;
    if(first){G.adv+=s;coins=b.boss?60+15*(b.A.wi+1):8+Math.floor(L/5)}
    else{xp=Math.ceil(xp/2);if(s>old)G.adv=G.adv.slice(0,L-1)+s+G.adv.slice(L)}
    C.xp+=xp;C.mood=clamp(C.mood+8);C.energy=clamp(C.energy-6);
    if(coins){G.coins+=coins;bumpCoins();floatText('+'+coins,catX,CATY-150,'#f2c230','#6d4a35',18)}
    if(L===100&&first)G.own.coronasol=true;
    SND.win();setTimeout(()=>SND.cheer(),500);hearts(4);mission('win');
    const lv1=levelOf(C),np=lv1>lv0&&POWERS.find(x=>x.lv===lv1);
    note(C.name+' superó el nivel '+L+' de la aventura'+(b.boss?' y venció a '+b.name:''));
    const x='+'+xp+' de experiencia'+(coins?' · +'+coins+' monedas':'')+(lv1>lv0?' · ¡Subió a nivel '+lv1+'!'+(np?' Aprendió '+pwName(np)+'.':''):'')+(b.boss&&first?' · Hilo recuperado: +14 de vida y +10 % de fuerza en la aventura.':'')+(L===100&&first?' · Ganaste la Corona del Sol de Lana (está en Ropa).':'');
    const nx=L<100;
    o={h:b.boss?(L===100?'¡El mundo está a salvo!':'¡Venciste al jefe!'):'¡Nivel '+L+' superado!',st:'★'.repeat(s)+'☆'.repeat(3-s),c:b.boss?w.h:'',t:b.boss?advTxt(w.e):b.name+' se rinde y se aparta del camino.',x,go:nx?'Seguir: nivel '+(L+1):'Ver el mapa',fn:()=>nx?goAdv(L+1):openAdv()};
  } else {
    enemyLeave();C.xp+=4;C.mood=clamp(C.mood-3);C.energy=clamp(C.energy-5);
    SND.sad();note(C.name+' no pudo superar el nivel '+L+' de la aventura');
    const rec=advRec(L);
    o={h:'Esta vez no se pudo',t:b.name+' ganó, pero '+C.name+' salió sin heridas y puede volver a intentarlo.',x:'+4 de experiencia. '+(levelOf(C)<rec?'Consejo: el nivel sugerido es '+rec+'. Sube en la arena o repite niveles anteriores.':b.boss?'Consejo: cuando el jefe junte energía, usa un poder que debilite, paralice o proteja.':'Consejo: compra un ataque nuevo en la tienda (pestaña Ataques).'),go:'Intentar de nuevo',fn:()=>goAdv(L)};
  }
  B='idle';moveTo(SITX,()=>{B='idle'});save();render();
  if(o) setTimeout(()=>{
    // si ya abriste otra cosa, el resultado sale como mensaje y no interrumpe
    if(battle||C!==c||document.querySelector('.modal.on')){msg(o.h+' '+o.x,7000);return}
    if(advWhy()&&o.go!=='Ver el mapa'){o.x+=' '+advWhy();o.off=true}
    advStory(o);
  },1500);
}
/* paisajes: dibujos fijos del juego, uno por mundo */
const ADV_DECO=[
 '<path d="M-34 0V-46L0 -72L34 -46V0Z" fill="#a79a9c"/><path d="M-40 -44L0 -76L40 -44" fill="none" stroke="#6f6670" stroke-width="7"/><path d="M-8 0V-24H8V0Z" fill="#6f6670"/><path d="M-26 -38h12v12h-12zM14 -38h12v12h-12z" fill="#ffe2a0"/>',
 '<path d="M-6 0L-4 -50H4L6 0Z" fill="#5e4a3c"/><path d="M0 -128L30 -76H14L36 -40H-36L-14 -76H-30Z" fill="#456b50"/>',
 '<path d="M0 0L5 -70" stroke="#8a6d4e" stroke-width="5"/><path d="M-36 -62A42 40 0 0 1 46 -62Z" fill="#c9857a"/><path d="M-8 -64A20 40 0 0 1 18 -64L5 -101Z" fill="#efe6d8"/>',
 '<path d="M-8 0V-78a8 8 0 0 1 16 0V0ZM-8 -30H-22V-54M8 -42H22V-64" fill="#7f8f62" stroke="#7f8f62" stroke-width="9" stroke-linecap="round"/><circle cx="0" cy="-88" r="6" fill="#d98aa8"/>',
 '<path d="M-22 0L-30 -58L-14 -84L-4 -50L6 -110L22 -70L18 0Z" fill="#8a7cc4"/><path d="M-14 -84L-10 0M6 -110L4 0" stroke="#c9bff0" stroke-width="2.5"/>',
 '<path d="M-80 0L-20 -112L4 -76L22 -100L84 0Z" fill="#8fa6be"/><path d="M-20 -112L-42 -70L-26 -78L-14 -66L-4 -80L4 -76ZM22 -100L4 -76L14 -72L24 -80L38 -72Z" fill="#fff"/>',
 '<path d="M-30 0V-96H4V-66H32V0Z" fill="#4c5562"/><path d="M-22 -86h8v9h-8zM-8 -86h8v9h-8zM-22 -66h8v9h-8zM-8 -46h8v9h-8zM12 -54h8v9h-8zM-22 -26h8v9h-8zM12 -30h8v9h-8z" fill="#f0cf72"/><path d="M-20 -96V-116" stroke="#4c5562" stroke-width="7"/>',
 '<path d="M-78 0L-22 -100H22L78 0Z" fill="#5a3034"/><path d="M-22 -100H22L12 -84L18 -52L4 -72L-2 -30L-10 -74L-18 -84Z" fill="#f08a3c"/>',
 '<path d="M-28 -18V-84h10v10h9v-10h18v10h9v-10h10V-18Z" fill="#8f93c4"/><path d="M-6 -18V-42a6 6 0 0 1 12 0V-18Z" fill="#4a4f80"/><g fill="#e6e8f6"><ellipse cx="0" cy="-12" rx="52" ry="14"/><circle cx="-22" cy="-20" r="15"/><circle cx="20" cy="-22" r="18"/></g>',
 '<ellipse cx="0" cy="-2" rx="44" ry="9" fill="#6e6e7a"/><ellipse cx="0" cy="1" rx="34" ry="6" fill="#50505c"/><path d="M-58 -2L-50 -30L-36 -22L-28 -2Z" fill="#74747f"/>'
];
let advBg=-1;
function drawAdvBg(i){
  if(advBg===i) return;advBg=i;
  const g=$('advBg'),c=ADV[i].c;g.textContent='';
  const gr=svgEl('linearGradient',{id:'advSky',gradientUnits:'userSpaceOnUse',x1:0,y1:-140,x2:0,y2:170},g);
  svgEl('stop',{offset:0,'stop-color':c[0]},gr);svgEl('stop',{offset:1,'stop-color':c[1]},gr);
  svgEl('rect',{x:-500,y:-300,width:1400,height:580,fill:'url(#advSky)'},g);
  if(i===9||i===4) for(let k=0;k<46;k++) svgEl('circle',{cx:(k*197)%1400-500,cy:(k*83)%400-250,r:k%3?1.2:2,fill:'#fff',opacity:.7},g);
  else svgEl('circle',{cx:200,cy:46,r:26,fill:ADV[i].h,opacity:.45},g);
  let d='M-500 300V170';for(let x=-500;x<900;x+=140)d+=' Q'+(x+70)+' '+(110+(x/140&1)*22)+' '+(x+140)+' 172';
  svgEl('path',{d:d+' V300Z',fill:c[2]},g);
  svgEl('rect',{x:-500,y:212,width:1400,height:600,fill:c[3]},g);
  svgEl('path',{d:'M-500 212H900V222H-500Z',fill:'#000',opacity:.1},g);
  const step=i===5||i===7?190:128;
  for(let x=-460,k=0;x<900;x+=step,k++){const e=svgEl('g',{transform:'translate('+x+','+(k%2?224:217)+') scale('+(k%2?1:.82)+')'},g);e.innerHTML=ADV_DECO[i]} // dibujo fijo del juego
}
$('aAdv').onclick=openAdv;$('avPrev').onclick=()=>advMove(-1);$('avNext').onclick=()=>advMove(1);$('avGo').onclick=()=>goAdv(advSel);$('asMap').onclick=openAdv;

/* ================= penales (minijuego de fútbol) ================= */
let fut=null;
const GOAL={x0:282,x1:390,y0:180,y1:262},KEEPX=336,KICKX=200,BALLX=232,BALLY=257;
function futCount(){const k=dayKey(now());if(G.fDay!==k){G.fDay=k;G.fWins=0}return G.fWins}
function setFball(x,y,s,anim){
  const b=$('fball');b.style.transition=anim?'transform '+anim+'s cubic-bezier(.2,.7,.4,1)':'none';
  b.style.transform='translate('+x+'px,'+y+'px) scale('+(s||1)+')';
}
function setKeeper(cls){const en=$('enemy');en.classList.remove('dL','dR','dC');if(cls)en.classList.add(cls)}
// mode: 'kick' (tú pateas) o 'gk' (tú atajas)
function startFutbol(mode){
  closeAll();
  const why=canPlay('futbol');if(why){msg(why);return}
  if(C.energy<20){msg(C.name+' necesita al menos 20 de energía para jugar a la pelota.');return}
  endGame(true);endVisit(true);clearTimeout(mt);pose('');catY=CATY;
  toLiving();
  const gk=mode==='gk';
  const E=ENEMIES[Math.floor(Math.random()*ENEMIES.length)];
  fut={E,mode:gk?'gk':'kick',shot:0,goals:0,res:[],busy:true,t0:performance.now(),raf:0,ax:KEEPX,ay:220,skill:.3+Math.random()*.12,lock:false,pick:'',tm:[]};
  B='futbol';
  $('stage').classList.add('futbol');$('stage').classList.toggle('gkm',gk);
  $('arco').classList.add('on');$('arcoF').classList.add('on');$('fball').classList.add('on');
  const en=$('enemy');en.setAttribute('data-k',E.id);en.setAttribute('data-t','');en.style.setProperty('--es','1');
  en.classList.remove('hit','lunge','ko','boss','tL','tR','kickE','ready');setKeeper('');
  en.style.transition='none';
  if(gk){
    // el rival patea desde la izquierda (dibujo dado vuelta) y tu mascota va al arco
    en.style.transform='translate(-60px,'+CATY+'px) scale(-.82,.82)';en.getBoundingClientRect();en.style.transition='';en.classList.add('on');
    setTimeout(()=>{if(fut)en.style.transform=shooterAt(KICKX)},30);
    catX=KEEPX;cat.classList.add('run','walk','gk');place();setTimeout(()=>cat.classList.remove('walk'),650);
  } else {
    en.style.transform='translate(440px,'+CATY+'px) scale(.82)';en.getBoundingClientRect();en.style.transition='';en.classList.add('on');
    setTimeout(()=>{if(fut)en.style.transform='translate('+KEEPX+'px,'+CATY+'px) scale(.82)'},30);
    catX=KICKX;cat.classList.add('run','walk');place();setTimeout(()=>cat.classList.remove('walk'),650);
  }
  setFball(BALLX,BALLY,1);
  $('futBox').classList.add('on');$('futBox').classList.toggle('gk',gk);
  SND.whistle(1);
  if(gk) futT(fut,1500,gkRound);
  else{
    futT(fut,1300,()=>{fut.busy=false;fut.t0=performance.now();$('aim').classList.add('on');renderFut()});
    fut.raf=requestAnimationFrame(futAim);
  }
  renderFut();
  try{$('futBox').scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
}
const shooterAt=x=>'translate('+x+'px,'+CATY+'px) scale(-.82,.82)';
// temporizador ligado a esta tanda: si la tanda termina, no hace nada
function futT(f,ms,fn){f.tm.push(setTimeout(()=>{if(fut===f)fn()},ms))}
function futAim(){
  if(!fut) return;
  if(!fut.lock){
    const t=(performance.now()-fut.t0)/1000,sp=1+fut.shot*.2;
    fut.ax=KEEPX+48*Math.sin(t*1.6*sp);fut.ay=220+34*Math.sin(t*2.35*sp+1.2);
    $('aim').setAttribute('transform','translate('+fut.ax.toFixed(1)+','+fut.ay.toFixed(1)+')');
  }
  fut.raf=requestAnimationFrame(futAim);
}
function renderFut(){
  if(!fut) return;
  const gk=fut.mode==='gk';
  $('fTitle').textContent=gk?'Atajas los penales de '+fut.E.n.toLowerCase():'Penales contra '+fut.E.n.toLowerCase();
  const d=$('fDots');d.textContent='';
  for(let i=0;i<FUT_SHOTS;i++){
    const s=document.createElement('i'),r=fut.res[i];
    s.className=r==='g'?'g':r?'x':i===fut.shot?'now':'';
    s.setAttribute('aria-label',r==='g'?(gk?'atajado':'gol'):r?(gk?'gol del rival':'fallado'):'pendiente');
    d.appendChild(s);
  }
  $('fScore').textContent=gk?fut.goals+' '+(fut.goals===1?'atajada':'atajadas')+' de '+FUT_SHOTS:fut.goals+' '+(fut.goals===1?'gol':'goles')+' de '+FUT_SHOTS;
  $('fShoot').disabled=fut.busy;
  for(const z of['L','C','R']){const b=$('fD'+z);b.disabled=!gk||fut.busy||!!fut.pick;b.setAttribute('aria-pressed',String(fut.pick===z))}
}
const zoneOf=x=>x<318?'L':x>354?'R':'C';
// tú pateas: tomas distancia, redoble, carrera, patada y… suspenso
function futShoot(){
  const f=fut;if(!f||f.busy||f.mode!=='kick') return;
  f.busy=true;f.lock=true;ac();renderFut();
  const tx=f.ax+rnd(-5,5),ty=f.ay+rnd(-4,4),zone=zoneOf(tx),en=$('enemy');
  SND.drum(1.25);msg(C.name+' toma distancia…',1400);
  catX=KICKX-48;cat.classList.add('walk');place();en.classList.add('ready');
  futT(f,650,()=>{catX=KICKX-6;place();msg('¡Corre hacia la pelota!',900)});
  // el arquero adivina: cada penal es un poco más difícil
  const guess=Math.random()<f.skill+f.shot*.05?zone:['L','C','R'].filter(z=>z!==zone)[Math.floor(Math.random()*2)];
  futT(f,1250,()=>{cat.classList.remove('walk');pose('kick');SND.kick();$('aim').classList.remove('on');setFball(tx,ty,.72,.75)});
  futT(f,1420,()=>{en.classList.remove('ready');setKeeper('d'+guess)});
  futT(f,2300,()=>{
    let r,txt;
    const post=tx<GOAL.x0+5||tx>GOAL.x1-5,bar=ty<GOAL.y0+5;
    const corner=ty<198&&zone!=='C'&&Math.random()<.5;
    if(post||bar){r='x';txt=bar?'¡Travesaño!':'¡Palo!';SND.clang();setTimeout(()=>SND.ooh(),150);setFball(tx+(tx<KEEPX?-30:30),BALLY,.8,.6)}
    else if(guess===zone&&!corner){r='x';txt='¡Atajó!';SND.thump();SND.ooh();setFball(tx-50,BALLY,.9,.6)}
    else{
      r='g';f.goals++;txt=corner&&guess===zone?'¡GOLAZO al ángulo!':'¡GOOOL!';SND.gol();
      $('arco').classList.remove('net');void $('arco').getBoundingClientRect();$('arco').classList.add('net');
      const T=C.wear.body?TEAM[ITEM[C.wear.body].team]:null;
      sparks(tx,ty,T?T.a:'#f2c230');sparks(tx,ty,T?T.b:'#e8692b');
      futT(f,400,()=>{pose('happy');hearts(2);SND.meow('corto')});
      futT(f,1600,()=>{if(cat.classList.contains('happy'))pose('')});
    }
    if(r==='x') futT(f,300,()=>{pose('annoyed');futT(f,1100,()=>{if(cat.classList.contains('annoyed'))pose('')})});
    f.res.push(r);floatText(txt,KEEPX,GOAL.y0-10,r==='g'?'#ffffff':'#ffe08a',r==='g'?'#2e7d32':'#6d4a35',r==='g'?22:18);
    renderFut();
    futT(f,2000,()=>{
      f.shot++;setKeeper('');setFball(BALLX,BALLY,1);$('arco').classList.remove('net');pose('');
      catX=KICKX;place();
      if(f.shot>=FUT_SHOTS){endFutbol(false);return}
      f.busy=false;f.lock=false;f.t0=performance.now();$('aim').classList.add('on');renderFut();
    });
  });
}
// tú atajas: el rival toma carrera y "mira" hacia un lado (a veces engaña). Elige antes de que patee.
function gkRound(){
  const f=fut;if(!f||f.mode!=='gk') return;
  const en=$('enemy');en.classList.remove('tL','tR','kickE');
  cat.classList.remove('gkL','gkR','gkC');pose('');
  const r=Math.random(),zone=r<.4?'L':r<.8?'R':'C';
  const miss=Math.random()<Math.max(.06,.2-.03*f.shot);
  let tx=zone==='L'?rnd(292,312):zone==='R'?rnd(360,380):rnd(324,348),ty=rnd(192,252);
  if(miss){if(Math.random()<.5){tx=zone==='R'||(zone==='C'&&Math.random()<.5)?GOAL.x1:GOAL.x0;ty=rnd(205,250)}else ty=GOAL.y0-8}
  const honest=Math.random()<.6,tell=honest?zone:zone==='L'?'R':zone==='R'?'L':(Math.random()<.5?'L':'R');
  Object.assign(f,{zone,miss,tx,ty,pick:'',busy:false});
  renderFut();
  msg(f.E.n+' acomoda la pelota… ¿hacia dónde te tiras?',2000);
  en.style.transform=shooterAt(KICKX-42);
  SND.drum(1.9);
  futT(f,750,()=>{
    if(tell!=='C') en.classList.add(tell==='L'?'tL':'tR');
    msg(f.E.n+(tell==='C'?' mira fijo al medio…':' mira hacia la '+(tell==='L'?'izquierda':'derecha')+'…'),1400);
  });
  futT(f,1250,()=>{en.style.transition='transform .55s ease-in';en.style.transform=shooterAt(KICKX)});
  futT(f,1850,()=>{
    f.busy=true;renderFut();en.classList.remove('tL','tR');en.classList.add('kickE');SND.kick();
    setFball(tx,ty,.72,.6);
    pose('');if(f.pick) cat.classList.add('gk'+f.pick);
    else msg('¡'+C.name+' se quedó quieto!',1200);
  });
  futT(f,2650,()=>{
    en.style.transition='';
    const pk=f.pick||'C',post=tx<=GOAL.x0+1||tx>=GOAL.x1-1;
    const saved=!miss&&pk===zone&&!(ty<200&&zone!=='C'&&Math.random()<.3);
    let r,txt;
    if(miss){r='g';txt=post?'¡Al palo!':'¡Por arriba!';SND.clang();setTimeout(()=>SND.cheer(),150);setFball(tx+(tx<KEEPX?-30:30),post?BALLY:150,.8,.6)}
    else if(saved){r='g';txt='¡ATAJÓ!';SND.thump();SND.cheer();setFball(tx+(tx<KEEPX?-46:46),BALLY,.9,.55);sparks(tx,ty,'#f2c230');futT(f,1200,()=>{cat.classList.remove('gkL','gkR','gkC');pose('happy');hearts(2,KEEPX);SND.meow('corto')})}
    else{r='x';txt='Gol de '+f.E.n.toLowerCase();SND.ooh();sparks(tx,ty,'#ffffff');futT(f,1200,()=>{cat.classList.remove('gkL','gkR','gkC');pose('annoyed')})}
    if(r==='g')f.goals++;
    f.res.push(r);floatText(txt,KEEPX,GOAL.y0-10,r==='g'?'#ffffff':'#ffe08a',r==='g'?'#2e7d32':'#6d4a35',r==='g'?22:17);
    renderFut();
    futT(f,2000,()=>{
      f.shot++;cat.classList.remove('gkL','gkR','gkC');pose('');setFball(BALLX,BALLY,1);en.classList.remove('kickE');
      if(f.shot>=FUT_SHOTS){endFutbol(false);return}
      gkRound();
    });
  });
}
function futDive(z){
  const f=fut;if(!f||f.mode!=='gk'||f.busy||f.pick) return;
  f.pick=z;ac();SND.pop();pose('stalk');renderFut();
  msg(C.name+' se prepara para tirarse '+(z==='L'?'a la izquierda':z==='R'?'a la derecha':'al medio')+'…',1500);
}
// limpia la cancha sin premios (al cambiar de mascota o al terminar)
function clearFut(){
  const f=fut;if(!f) return null;fut=null;
  cancelAnimationFrame(f.raf);f.tm.forEach(clearTimeout);
  $('futBox').classList.remove('on','gk');$('aim').classList.remove('on');$('fball').classList.remove('on');
  $('arco').classList.remove('on','net');$('arcoF').classList.remove('on');$('stage').classList.remove('futbol','gkm');
  setKeeper('');const en=$('enemy');en.classList.remove('tL','tR','kickE','ready');en.style.transition='';
  cat.classList.remove('run','walk','gk','gkL','gkR','gkC');pose('');
  return f;
}
function endFutbol(quit){
  const f=clearFut();if(!f) return;
  const en=$('enemy');en.style.transform='translate('+(f.mode==='gk'?-80:440)+'px,'+CATY+'px)';setTimeout(()=>{if(!battle&&!fut)en.classList.remove('on')},1300);
  if(quit){C.energy=clamp(C.energy-3);msg('Salieron de la cancha.')}
  else{
    SND.whistle(3);
    const g=f.goals,won=g>=3,gk=f.mode==='gk';
    C.xp+=4*g;C.mood=clamp(C.mood+5+3*g);C.energy=clamp(C.energy-10);
    let coins=0,m='';
    if(futCount()<MAXFUT){coins=g*3+(won?6:0)+(g===FUT_SHOTS?10:0);if(coins){G.fWins++;G.coins+=coins;bumpCoins()}}
    const best=gk?'gBest':'fBest',rec=g>G[best];if(rec)G[best]=g;
    if(gk) m=(g===FUT_SHOTS?'¡Una muralla! No le hicieron ningún gol. ':won?'¡Ganaste la tanda! ':'Esta vez ganó '+f.E.n.toLowerCase()+'. ')+C.name+' atajó '+g+' de '+FUT_SHOTS+'.';
    else m=(g===FUT_SHOTS?'¡Perfecto! 5 de 5. ':won?'¡Ganaste la tanda! ':'Esta vez ganó el arquero. ')+C.name+' metió '+g+' '+(g===1?'gol':'goles')+'.';
    if(coins) m+=' +'+coins+' monedas.';else if(futCount()>=MAXFUT) m+=' (Hoy ya cobraste '+MAXFUT+' premios de fútbol.)';
    if(g) m+=' +'+4*g+' de experiencia.';
    if(rec&&g) m+=' ¡Nuevo récord!';
    if(won){setTimeout(()=>{SND.cheer();hearts(4)},700)}
    note(C.name+(gk?' atajó penales: ':' pateó penales: ')+g+' de '+FUT_SHOTS);msg(m,7000);mission('pen');
  }
  B='idle';moveTo(SITX,()=>{B='idle'});save();render();
}

/* ================= noticias del día ================= */
/* Un robot de GitHub Actions junta cada mañana (8:00 de Chile) 10 titulares de economía y
   tecnología desde fuentes fijas y los publica en news.json. La app solo lee ese archivo:
   no llama a otros sitios, y cada dato se valida antes de mostrarse como texto. */
const NEWS_KEY='criaGato.news';
const NEWS_SRC=/(^|\.)netlify\.app$/.test(location.hostname)?'https://jisbej28.github.io/cria-tu-gato/news.json':'news.json';
const NEWS_LINK=['elpais.com','france24.com','elmundo.es','xataka.com','dw.com','bbc.com','bbc.co.uk'];
const NEWS_IMG=['imagenes.elpais.com','s.france24.com','e00-elmundo.uecdn.es','i.blogs.es','ichef.bbci.co.uk'];
let news=null,newsBusy=false,newsTab='all';
function hostOk(u,list){
  if(typeof u!=='string'||u.length>600) return false;
  try{const x=new URL(u);return x.protocol==='https:'&&!x.username&&!x.password&&list.some(h=>x.hostname===h||x.hostname.endsWith('.'+h))}catch(e){return false}
}
const cleanTxt=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f​-‏‪-‮]/g,' ').replace(/\s+/g,' ').trim().slice(0,n):'';
function fixNews(o){
  if(!o||typeof o!=='object'||!Array.isArray(o.items)) return null;
  const date=typeof o.date==='string'&&/^\d{4}-\d\d-\d\d$/.test(o.date)?o.date:'';
  const items=o.items.slice(0,12).map(n=>{
    if(!n||typeof n!=='object') return null;
    const t=cleanTxt(n.t,200);if(!t||!hostOk(n.u,NEWS_LINK)) return null;
    const d=typeof n.d==='string'&&!isNaN(Date.parse(n.d))?new Date(n.d).toISOString():'';
    return {c:n.c==='tec'?'tec':'eco',t,s:cleanTxt(n.s,40),u:n.u,d,x:cleanTxt(n.x,260),i:hostOk(n.i,NEWS_IMG)?n.i:''};
  }).filter(Boolean).slice(0,10);
  return items.length&&date?{date,items}:null;
}
// edición vigente: cambia a las 8:00 de Chile (antes de esa hora sigue la de ayer)
function newsEdition(){
  try{return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()-8*36e5))}
  catch(e){const d=new Date(Date.now()-8*36e5);return dayKey(d.getTime())}
}
function loadNewsCache(){try{const t=localStorage.getItem(NEWS_KEY);news=t&&t.length<200000?fixNews(JSON.parse(t)):null}catch(e){news=null}}
async function fetchNews(force){
  if(newsBusy) return;
  if(!force&&news&&news.date>=newsEdition()) return;
  newsBusy=true;renderNewsDot();
  try{
    const r=await fetch(NEWS_SRC,{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer'});
    if(!r.ok) throw 0;
    const txt=await r.text();if(txt.length>200000) throw 0;
    const n=fixNews(JSON.parse(txt));
    if(n&&(!news||n.date>=news.date)){news=n;try{localStorage.setItem(NEWS_KEY,JSON.stringify(n))}catch(e){}}
  }catch(e){}
  newsBusy=false;renderNewsDot();
  if($('mNews').classList.contains('on')) renderNews();
}
function renderNewsDot(){$('newsDot').classList.toggle('on',!!(news&&G&&news.date!==G.nSeen))}
const fmtDay=s=>{const[y,m,d]=s.split('-').map(Number);return d+' de '+['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][m-1]}
function newsCover(n){
  const c=document.createElement('span');c.className='cover '+n.c;
  c.innerHTML=n.c==='tec'
    ?'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>'
    :'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18"/><path d="M4 16l5-5 4 3 7-8"/><path d="M15 6h5v5"/></svg>';
  const s=document.createElement('small');s.textContent=n.s;c.appendChild(s);
  return c;
}
function renderNews(){
  for(const k of['all','eco','tec']) $('nt-'+k).setAttribute('aria-selected',String(newsTab===k));
  const ul=$('newsList');ul.textContent='';
  if(!news){
    const li=document.createElement('li');li.className='empty';
    li.textContent=newsBusy?'Buscando el diario…':'No se pudieron cargar las noticias. Revisa tu conexión e inténtalo de nuevo.';
    ul.appendChild(li);$('nwP').textContent='Economía y tecnología del mundo. Se actualizan todos los días a las 8:00 (hora de Chile).';return;
  }
  const fresh=news.date>=newsEdition();
  $('nwP').textContent='Edición del '+fmtDay(news.date)+'. '+(fresh?'La próxima llega mañana a las 8:00 (hora de Chile).':'La edición de hoy llega a las 8:00 (hora de Chile); si ya pasó esa hora, puede tardar unos minutos.');
  for(const n of news.items){
    if(newsTab!=='all'&&n.c!==newsTab) continue;
    const li=document.createElement('li'),a=document.createElement('a'),tx=document.createElement('span'),tag=document.createElement('em'),b=document.createElement('b'),meta=document.createElement('small'),p=document.createElement('span');
    a.href=n.u;a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';
    if(n.i){
      const img=document.createElement('img');img.alt='';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.className='cover';
      img.onerror=()=>img.replaceWith(newsCover(n));img.src=n.i;a.appendChild(img);
    } else a.appendChild(newsCover(n));
    tag.className='tag '+n.c;tag.textContent=n.c==='tec'?'Tecnología':'Economía';
    b.textContent=n.t;
    let when='';if(n.d){const d=new Date(n.d);when=' · '+(Date.now()-d<864e5?String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'):d.getDate()+'/'+(d.getMonth()+1))}
    meta.textContent=n.s+when;p.className='ex';p.textContent=n.x;
    tx.className='tx';tx.append(tag,b,meta);if(n.x)tx.appendChild(p);
    a.appendChild(tx);li.appendChild(a);ul.appendChild(li);
  }
}
const READ_SAY=['Mmm… interesante.','¿La bolsa subió?','¡Inteligencia artificial!','Miau… el dólar.','Esto lo comento en el arenero.','¡Qué noticia!'];
function openNews(){
  if(!G){openAdopt();return}
  newsTab='all';renderNews();openSheet('mNews');mission('news');
  fetchNews(false).then(()=>{
    if(!news) return;
    if(G.nSeen!==news.date){G.nSeen=news.date;renderNewsDot();save()}
  });
  if(C&&!C.gone&&B==='idle'&&!asleepNow()&&!game&&!visit){
    pose('read');busy(7000);setTimeout(()=>SND.page(),200);
    setTimeout(()=>{if(cat.classList.contains('read'))say(READ_SAY[Math.floor(Math.random()*READ_SAY.length)],2200)},1800);
    setTimeout(()=>{if(cat.classList.contains('read')){SND.page();pose('');B='idle'}},7000);
    const k=dayKey(now());
    if(G.nDay!==k){
      G.nDay=k;C.xp+=10;C.mood=clamp(C.mood+4);
      note(C.name+' leyó las noticias del día');
      setTimeout(()=>msg(C.name+' leyó el diario y aprendió algo nuevo: +10 de experiencia.',5000),400);
      save();
    }
  }
}

/* ================= novedades (releases) ================= */
const REL_URL='https://github.com/Jisbej28/cria-tu-gato/releases';
function renderRelBanner(){
  gBar();
  const r=RELEASES[0],isNew=!!G&&G.relSeen!==r.v;
  $('relV').textContent='v'+r.v;$('relT').textContent=(isNew?'Nueva versión: ':'')+r.t+' · ver novedades';
  $('relNew').classList.toggle('on',isNew);$('relBanner').classList.toggle('fresh',isNew);
}
function openReleases(){
  const ul=$('relList');ul.textContent='';
  const seen=G?G.relSeen:APP_VERSION;
  for(const r of RELEASES){
    const li=document.createElement('li'),h=document.createElement('div'),v=document.createElement('b'),t=document.createElement('span'),d=document.createElement('small'),notes=document.createElement('ul');
    h.className='rh';v.textContent='v'+r.v;t.textContent=r.t;d.textContent=fmtDay(r.d)+' '+r.d.slice(0,4);
    h.append(v,t,d);
    if(seen?parseFloat(r.v)>parseFloat(seen):r===RELEASES[0]){const e=document.createElement('em');e.textContent='Nuevo';h.appendChild(e)}
    for(const n of r.n){const x=document.createElement('li');x.textContent=n;notes.appendChild(x)}
    li.append(h,notes);ul.appendChild(li);
  }
  openSheet('mRel');
  if(G&&G.relSeen!==APP_VERSION){G.relSeen=APP_VERSION;save();renderRelBanner()}
}

/* ================= bucle ================= */
let last=performance.now(),saveT=0,lastWx='',nextBolt=0,scaredAt=0;
function tick(){
  const t=performance.now(),dt=(t-last)/1000;last=t;
  if(!G){renderClock();return}
  if(dt>120){G.saved=Date.now()-dt*1000;catchUp()}
  else{
    const f=G.speed||1;
    if(f>1) G.offset+=dt*1000*(f-1);
    const h=dt*f/3600,tn=now();
    for(const c of G.cats) sim(c,h,tn,c===C);
  }
  checkDaily();checkBdays();
  const w=wxNow();
  if(lastWx&&w!==lastWx){
    const t2={lluvia:'Empezó a llover',nieve:'¡Empezó a nevar!',nubes:'Se nubló el cielo',sol:'Salió el sol',tormenta:'¡Se largó una tormenta!'}[w];
    if(w==='tormenta') nextBolt=performance.now()+rnd(2500,5000);
    note(t2);if(C&&!C.gone&&!game&&!battle&&!fut)msg(t2+(w==='tormenta'?' '+C.name+' se asusta con los truenos: acarícialo para calmarlo.':w==='lluvia'?': '+C.name+' mira las gotas por la ventana.':w==='nieve'?'. Todo se pone blanco afuera.':'.'),5000);
  }
  lastWx=w;
  if(w==='tormenta'&&performance.now()>nextBolt){nextBolt=performance.now()+rnd(7000,16000);lightning()}
  eggClock();pkgTick();
  if(brush&&performance.now()>brush.until) endBrush();
  if(bath&&bath.ph!=='seca'&&performance.now()>bath.until) endBath();
  birdTick();huertoTick();
  if(pendingCoin){pendingCoin=false;SND.coin();bumpCoins()}
  if(C&&!C.gone&&B!=='vet') liveCat(t,dt);
  saveT+=dt;if(saveT>5){saveT=0;save()}
  render();
}
function liveCat(t,dt){
  const asleep=asleepNow();
  if(visit&&(asleep||t>visit.until)){endVisit(asleep);if(!asleep)return}
  if(B==='visit') return;
  if(battle){if(asleep)endBattle(false,true);return}
  if(fut){if(asleep)endFutbol(true);return}
  if(B==='walk') return;
  if(hueso){if(asleep)endHueso(true);else return}
  if(tricks){if(asleep)endTricks(true);else return}
  if(B==='roomgo') return;
  if(B==='busy'&&t>busyUntil+3000){pose('');B='idle';if(catY!==CATY){catY=CATY;place()}}
  if(asleep&&B!=='sleep'&&B!=='going'){
    endGame(true);$('toy').classList.remove('on');pose('');
    // duerme en el dormitorio si lo tiene; si no, en la cama del living
    const bed=()=>{
      moveTo(BEDX,()=>{pose('sleep');B='sleep'},'going');
      setTimeout(()=>{if(B==='going'){cat.classList.remove('walk');pose('sleep');B='sleep'}},2400);
    };
    const sr=C.house.rooms.includes('dormitorio')?'dormitorio':'living';
    if(roomOf(C)===sr||!goRoom(sr,bed)) bed();
  } else if(asleep&&B==='sleep'){
    if(!nextDream) nextDream=t+rnd(4000,8000);
    else if(t>nextDream){nextDream=t+rnd(10000,18000);dream()}
  } else if(!asleep&&B==='sleep'){
    nextDream=0;
    pose('');cat.classList.add('stretch');busy(1500);
    note(C.name+' se despertó y se estiró');
    setTimeout(()=>{cat.classList.remove('stretch');moveTo(SITX,()=>{B='idle';SND.meow('hola');say('¡Miau!')})},1400);
  } else if(B==='eat'||B==='drink'){
    const eat=B==='eat',wf=G.own.fuente?.5:1,cap=eat&&C.sick==='estomago'?80:100;
    const a=Math.max(0,Math.min(eat?C.bowlF:C.bowlW/wf,cap-(eat?C.food:C.water),(eat?(C.sick==='estomago'?2:5):7)*dt));
    if(eat){C.bowlF-=a;C.food+=a;C.litter=clamp(C.litter+a*.25);if(Math.random()<.25)SND.chomp()}
    else{C.bowlW-=a*wf;C.water+=a;C.litter=clamp(C.litter+a*.12)}
    if((eat?C.food:C.water)>=cap-2||(eat?C.bowlF:C.bowlW)<=.5){
      pose('');note(C.name+(eat?' comió':' bebió agua'));B='idle';
      if(eat&&!pooAt&&Math.random()<.6) pooAt=t+rnd(10000,25000);
      moveTo(SITX,()=>{B='idle'});save();
    }
  } else if(B==='idle'&&!asleep){
    if(C.food<(C.sick==='estomago'?50:70)&&C.bowlF>1) goEat();
    else if(C.water<70&&C.bowlW>1) goDrink();
    else if(pooAt&&t>pooAt){pooAt=0;nextIdle=t+rnd(9000,14000);doPoop()}
    else if(t>nextIdle){nextIdle=t+rnd(7000,16000);idleAct()}
  }
}

/* ================= pintar ================= */
const statVal=k=>k==='clean'?100-C.litter:C[k];
function buildStats(){
  $('stats').innerHTML=STATS.map(([k,l])=>'<button type="button" class="stat" id="s_'+k+'" aria-expanded="false" aria-controls="statTip"><span class="top"><span>'+l+' <small class="q" aria-hidden="true">?</small></span><b>0%</b></span><span class="bar"><i></i></span></button>').join('');
  for(const[k,l] of STATS){const b=$('s_'+k);b.title=l+': '+STAT_TIPS[k].up.replace(/\{caja\}/g,'el arenero').replace(/\{Caja\}/g,'Arenero');b.onclick=()=>toggleTip(k)}
}
function renderClock(){
  const t=now();$('clk').textContent=fmt(t);copasUI();
  const ph=G?phase(t):(hourOf(t)>=22||hourOf(t)<7?'night':'day');
  const w=wxAt(t),sn=seasonOf(t),fe=festOf(t),sc=$('scene');sc.setAttribute('data-wx',w);
  sc.classList.toggle('seeds',seedsOn());
  if(sc.getAttribute('data-season')!==sn) sc.setAttribute('data-season',sn);
  if(sc.getAttribute('data-deco')!==(fe||sn)) sc.setAttribute('data-deco',fe||sn);
  $('speed').title=SEASONS[sn]+(fe==='navidad'?' · Navidad':fe==='patrias'?' · Fiestas Patrias':'');
  $('phase').textContent=(ph==='night'?'Noche':ph==='dusk'?'Atardecer':'Día')+' · '+(w==='sol'?(ph==='night'?'Despejado':'Sol'):WX[w])+' · x'+(G?G.speed:1);
  $('speed').classList.toggle('fast',!!G&&G.speed>1);
  const sky='url(#sky'+(ph==='night'?'N':ph==='dusk'?'K':'D')+')';
  $('sky').setAttribute('fill',sky);
  for(const e of document.querySelectorAll('.skyfill')) e.setAttribute('fill',sky);
  for(const e of document.querySelectorAll('.sunf')) e.style.display=ph==='day'?'':'none';
  for(const e of document.querySelectorAll('.moonf')) e.style.display=ph==='night'?'':'none';
  $('sun').style.display=ph==='day'?'':'none';$('moon').style.display=ph==='night'?'':'none';
  $('night').style.opacity=ph==='night'?.5:0;$('dusk').style.opacity=ph==='dusk'?.14:0;$('glow').style.opacity=ph==='night'&&!lampOff?1:0;
  const rx=game&&game.id==='laser'?4.6:ph==='night'?4.3:ph==='dusk'?3:1.8;
  for(const p of document.querySelectorAll('.pup')) p.setAttribute('rx',rx);
}
function renderStatus(){
  if(!G) return;
  let m;
  if(!C) m='Adopta un gato para empezar.';
  else if(C.gone) m=C.name+' se escapó por la ventana. Puedes buscarlo por '+RESCUE+' monedas o despedirte.';
  else if(Date.now()<flashUntil) m=flash;
  else if(bath) m=bath.ph==='jabon'?'Enjabonando a '+C.name+': '+Math.round(bath.p)+'%. Pasa el dedo por su pelaje.':bath.ph==='agua'?'Enjuagando: '+Math.round(bath.p)+'%. Pasa la ducha por encima de '+C.name+'.':C.name+' se sacude el agua.';
  else if(brush) m='Cepillando a '+C.name+': '+Math.round(brush.p)+'%. Pasa el dedo por su pelaje.';
  else if(B==='vet') m=C.name+' está en el veterinario.';
  else if(battle) m=C.name+' pelea contra '+(battle.F||battle.A&&battle.boss?battle.name:battle.name.toLowerCase())+'. Elige un superpoder.';
  else if(fut) m=fut.mode==='gk'?'Elige un lado (botones o tocando el arco) antes de que '+fut.E.n.toLowerCase()+' patee.':'Toca la cancha o «¡Patear!» cuando la mira esté donde quieres el tiro.';
  else if(B==='roomgo') m=C.name+' se cambia de pieza…';
  else if(visit) m=C.name+' y '+visit.f.n+' están juntos. Toca a '+visit.f.n+' para acariciarlo.';
  else if(B==='sleep'||B==='going') m=C.nap?C.name+' toma una siesta. '+(isDog(C)?'Los perros':'Los gatos')+' duermen muchas horas al día.':C.name+' duerme. Despertará a las '+hh(G.sleepTo)+'.';
  else if(C.sick==='herido') m=C.name+' quedó herido en la arena: '+ILL.herido.s+' Llévalo al veterinario ('+VET_SICK+' monedas).';
  else if(C.sick) m=C.name+' está enfermo ('+ILL[C.sick].n.toLowerCase()+'): '+ILL[C.sick].s+' Llévalo al veterinario ('+VET_SICK+' monedas).';
  else if(C.neglect>=WARN_H) m=C.name+' mira la ventana… Si no lo cuidas pronto, se escapará.';
  else if(B==='eat') m=C.name+' está comiendo.';
  else if(B==='drink') m=C.name+' está bebiendo agua.';
  else if(C.health<40) m=C.name+' se ve decaído. Llévalo al veterinario y dale comida y agua.';
  else if(C.food<30&&C.bowlF<2) m='Tiene hambre y el plato está vacío.';
  else if(C.water<30&&C.bowlW<2) m='Tiene sed y no queda agua.';
  else if(C.litter>70) m=(isDog(C)?'El patio está sucio: ':'El arenero está sucio: ')+C.name+' no está contento.';
  else if(C.mood<30) m=C.name+' se siente solo. Acarícialo o juega con él.';
  else if(tricks) m=C.name+' está haciendo trucos: mira la secuencia y repítela con los botones.';
  else if(cat.classList.contains('poop')) m=C.name+' está haciendo popó… dale un poco de privacidad.';
  else if(B==='walk'&&$('walkMap').classList.contains('on')) m=(outing&&outing.map!=='park'?'En '+outing.n:'De paseo')+': mira en el mapa por dónde va '+C.name+'.';
  else if(cat.classList.contains('groom')) m=C.name+' se está lamiendo la pata.';
  else if(cat.classList.contains('scratch')) m=C.name+' se afila las uñas en el rascador.';
  else if(cat.classList.contains('happy')) m=C.name+(isDog(C)?' mueve la cola feliz.':' ronronea.');
  else if(B==='walk') m=C.name+' salió '+(outing?outing.a:'de paseo')+' contigo.';
  else if(hueso) m='Busca el hueso: toca un montículo de tierra para que '+C.name+' cave ahí.';
  else if(cat.classList.contains('play')) m=C.name+' caza la pluma.';
  else if(game&&game.id==='cajas') m='Cajas sorpresa: toca la caja donde se asoma '+C.name+'.';
  else if(wxNow()==='tormenta'&&Math.floor(Date.now()/12000)%3===0) m='Hay tormenta. '+C.name+(isDog(C)?' se esconde con cada trueno.':' tiene las orejas para atrás con los truenos.')+' Acarícialo para calmarlo.';
  else if(wxNow()==='lluvia'&&Math.floor(Date.now()/12000)%3===0) m='Llueve afuera. '+C.name+' escucha las gotas en la ventana.';
  else if(wxNow()==='nieve'&&Math.floor(Date.now()/12000)%3===0) m='¡Está nevando!'+(isDog(C)?' A '+C.name+' le encanta la nieve.':' '+C.name+' prefiere mirarla desde adentro.');
  else if(C.mood>75&&C.health>80) m=C.name+' está feliz y tranquilo'+(roomOf(C)!=='living'?' en '+(roomOf(C)==='jardin'?'el jardín':roomOf(C)==='juegos'?'la sala de juegos':roomOf(C)==='dormitorio'?'el dormitorio':'la '+ROOM[roomOf(C)].n.toLowerCase()):'')+'.';
  else m=C.name+' anda por la casa.';
  $('status').textContent=m;
}
let chipSig='';
function renderChips(){
  const sig=G?G.cats.map(c=>c.id+c.name+c.coat+(c.gone?'g':'')+(alertOf(c)?'a':'')).join('|')+'#'+G.active:'';
  if(sig===chipSig) return;chipSig=sig;
  const box=$('chips');box.textContent='';
  if(!G) return;
  for(const c of G.cats){
    const b=document.createElement('button'),i=document.createElement('i'),s=document.createElement('span');
    b.type='button';b.setAttribute('aria-current',String(c===C));if(c.gone)b.classList.add('away');
    i.style.background=swatch(c.coat);s.textContent=c.name+(c.gone?' (se fue)':'');
    b.append(i,s);
    if(alertOf(c)){const d=document.createElement('b');d.setAttribute('aria-label','necesita atención');b.appendChild(d)}
    b.onclick=()=>{if(G.active!==c.id){G.active=c.id;showActive();save();render(true);SND.pop()}};
    box.appendChild(b);
  }
  if(G.cats.length<MAXCATS){
    const a=document.createElement('button');a.type='button';a.className='add';a.textContent='+ Adoptar';
    a.onclick=openAdopt;box.appendChild(a);
  }
}
function alertOf(c){return !c.gone&&(!!c.sick||c.food<25||c.water<25||c.mood<25||c.litter>75||c.health<40||c.neglect>=WARN_H)}
function swatch(k){const c=COATS[k];return 'linear-gradient(135deg,'+c.fur+' 55%,'+(c.stO?c.st:k==='siames'?c.pt:c.bel)+' 55%)'}
let frameSig='';
function renderFrames(){
  const sig=G.frames.join(',')+'|'+G.cats.map(c=>c.id+c.coat).join(',');if(sig===frameSig) return;frameSig=sig;
  const box=$('frames');box.textContent='';
  G.frames.forEach((id,i)=>{
    const[x,y]=FRAME_SLOTS[i];
    const g=svgEl('g',{transform:'translate('+x+','+y+')',class:'frame','data-f':id},box);
    svgEl('rect',{x:0,y:0,width:40,height:48,rx:2,fill:'#6d4a35'},g);
    const m=id.match(/^ret-(\d+)$/);
    if(m){
      const c=G.cats.find(k=>k.id===+m[1]);const K=COATS[c?c.coat:'naranja'];
      svgEl('rect',{x:3,y:3,width:34,height:42,fill:'#bfe0ef'},g);
      if(K.dog&&K.ear==='up') svgEl('path',{d:'M9 22 L6 5 L18 15Z M31 22 L34 5 L22 15Z',fill:K.pt,stroke:K.pt,'stroke-width':1.5,'stroke-linejoin':'round'},g);
      else if(!K.dog) svgEl('path',{d:'M9 20 L10 8 L17 15Z M31 20 L30 8 L23 15Z',fill:K.pt,stroke:K.pt,'stroke-width':1.5,'stroke-linejoin':'round'},g);
      svgEl('ellipse',{cx:20,cy:26,rx:13,ry:11,fill:K.fur},g);
      if(K.dog&&K.ear!=='up') svgEl('path',{d:'M10 17 C3 17 3 30 7 34 C10 34 12 28 12 22Z M30 17 C37 17 37 30 33 34 C30 34 28 28 28 22Z',fill:K.pt},g);
      if(K.dog){
        svgEl('ellipse',{cx:20,cy:31,rx:7,ry:5,fill:K.muz},g);
        svgEl('circle',{cx:15,cy:25,r:2.4,fill:'#1a120d'},g);svgEl('circle',{cx:25,cy:25,r:2.4,fill:'#1a120d'},g);
        svgEl('ellipse',{cx:20,cy:29,rx:2.6,ry:1.8,fill:K.nose},g);
        svgEl('path',{d:'M18 34 q2 3 4 0',fill:'#e46f7d'},g);
        svgEl('rect',{x:3,y:39,width:34,height:6,fill:'#6d4a35',opacity:.25},g);
        return;
      }
      svgEl('ellipse',{cx:17,cy:31,rx:4,ry:3,fill:K.muz},g);svgEl('ellipse',{cx:23,cy:31,rx:4,ry:3,fill:K.muz},g);
      svgEl('ellipse',{cx:15,cy:25,rx:3,ry:2.6,fill:K.eye},g);svgEl('ellipse',{cx:25,cy:25,rx:3,ry:2.6,fill:K.eye},g);
      svgEl('ellipse',{cx:15,cy:25,rx:.8,ry:2.2,fill:'#120d0b'},g);svgEl('ellipse',{cx:25,cy:25,rx:.8,ry:2.2,fill:'#120d0b'},g);
      svgEl('path',{d:'M18.5 28.5 h3 l-1.5 2z',fill:K.nose},g);
      svgEl('rect',{x:3,y:39,width:34,height:6,fill:'#6d4a35',opacity:.25},g);
      return;
    }
    const T=TEAM[ITEM[id].team];
    svgEl('rect',{x:3,y:3,width:34,height:42,fill:'#f4e6c8'},g);
    const sh='M8 8 h24 v14 c0 10 -6 15 -12 18 c-6 -3 -12 -8 -12 -18z';
    svgEl('path',{d:sh,fill:T.a,stroke:T.b,'stroke-width':2.2},g);
    if(T.s==='band') svgEl('rect',{x:9,y:19,width:22,height:6,fill:T.b},g);
    if(T.s==='stripes') for(let s=11;s<31;s+=6) svgEl('rect',{x:s,y:9,width:3,height:22,fill:T.b},g);
    if(T.s==='tri') svgEl('rect',{x:9,y:9,width:22,height:5,fill:T.c},g);
    if(T.logo==='herradura'){
      // insignia original: herradura (símbolo de Colchagua), no el escudo oficial
      // herradura hacia abajo (abierta abajo)
      svgEl('path',{d:'M14.5 29.5 v-6 a5.5 5.5 0 0 1 11 0 v6',fill:'none',stroke:T.b,'stroke-width':3.2,'stroke-linecap':'round'},g);
      for(const[cx,cy] of[[14.5,27],[14.8,22.5],[25.5,27],[25.2,22.5]]) svgEl('circle',{cx,cy,r:.7,fill:'#ffffff'},g);
      const t2=svgEl('text',{x:20,y:15,'text-anchor':'middle','font-size':6.5,'font-weight':900,'font-family':'system-ui,sans-serif',fill:T.b},g);t2.textContent=T.i;
      return;
    }
    const tx=svgEl('text',{x:20,y:T.s==='band'?17:27,'text-anchor':'middle','font-size':T.i.length>3?6.5:T.i.length>2?7.5:T.i.length>1?9:12,'font-weight':900,'font-family':'system-ui,sans-serif',fill:T.s==='stripes'?'#ffffff':T.b},g);
    tx.textContent=T.i;
  });
}
function render(full){
  renderClock();
  if(!G) return;
  $('coinN').textContent=String(G.coins);
  $('advL').textContent=advN()>=100?'¡Salvaron al mundo!':'Nivel '+(advN()+1)+' de 100 · '+ADV[advThreads()].n;
  renderChips();renderFrames();
  for(const x of SHOP) if(x.k==='room') $(x.id==='camaP'?'bedB':x.id==='rascador'?'iRasc':x.id==='fuente'?'iFuente':'iCom').classList.toggle('on',!!G.own[x.id]);
  $('bedA').style.display=G.own.camaP?'none':'';$('bowlW').style.display=G.own.fuente?'none':'';
  renderXp();renderRoomChips();
  const party=partyOn(C);cat.classList.toggle('bday',party);$('scene').classList.toggle('bday',party);
  if(!C){
    $('title').textContent='Tu gato';$('age').textContent='Esperando adopción';renderMis();
    renderStatus();if(full)renderLog();return;
  }
  cat.classList.toggle('herido',C.sick==='herido');
  $('title').textContent=C.name;
  const days=Math.floor((Date.now()-C.born)/864e5);
  $('age').textContent=party?'¡Hoy cumple '+ageLabel(monthsOf(C))+' contigo! · Nv\u00a0'+levelOf(C):COATS[C.coat].n+' · '+(days<1?'llegó hoy':days===1?'1 día contigo':days+' días contigo')+' · Nv\u00a0'+levelOf(C)+(C.sick==='herido'?' · herido':C.sick?' · enfermo':'');
  for(const[k] of STATS){
    const v=Math.round(statVal(k)),el=$('s_'+k);
    el.querySelector('b').textContent=v+'%';el.querySelector('i').style.width=v+'%';
    el.classList.toggle('low',v<25||(k==='health'&&!!C.sick));
  }
  cat.classList.toggle('sick',!!C.sick);
  const kn=Math.ceil(C.bowlF/10);Array.from($('kib').children).forEach((c,i)=>c.style.display=i<kn?'':'none');
  $('wat').setAttribute('opacity',C.bowlW>1?(.35+.65*C.bowlW/100).toFixed(2):'0');
  $('wat').setAttribute('ry',(1.5+2.3*C.bowlW/100).toFixed(2));
  $('jet').style.display=C.bowlW>1?'':'none';
  const cn=Math.round(C.litter/100*6);Array.from($('clumps').children).forEach((c,i)=>c.style.display=i<cn?'':'none');
  $('flies').setAttribute('display',C.litter>70?'inline':'none');
  $('aVet').disabled=C.gone||B==='vet';
  $('vetL').textContent=C.sick?'Veterinario · '+VET_SICK:'Veterinario';
  for(const i of['aFood','aWater','aPet','aPlay','aClean','aWear','aFriends','aSleep','aTrips']) $(i).disabled=C.gone;
  const zz=asleepNow();$('sleepL').textContent=zz?'Despertar':'Dormir';$('aSleep').classList.toggle('zz',!!zz);
  renderMis();renderTipTitles();if(tipK)renderTip();
  $('goneBox').classList.toggle('on',C.gone);
  $('rescue').textContent='Buscarlo ('+RESCUE+' monedas)';
  renderStatus();
  if(full) renderLog();
}
// barra de experiencia: cuánto falta para el siguiente nivel (60 exp por nivel, máximo 10)
let xpSeen=null;
function renderXp(){
  const box=$('xpBar');
  if(!C||C.gone){box.classList.remove('on');xpSeen=null;return}
  box.classList.add('on');
  const lv=levelOf(C),max=lv>=10,cur=max?60:C.xp%60;
  $('xpL').textContent='Nivel '+lv;
  $('xpN').textContent=max?C.xp+' exp':cur+' / 60 exp';
  $('xpI').style.width=(cur/60*100)+'%';
  $('xpH').textContent=max?'¡Nivel máximo! Es una leyenda de la arena.':'Faltan '+(60-cur)+' de experiencia para el nivel '+(lv+1)+'. Se gana en la arena, los penales, los juegos y leyendo el diario.';
  if(xpSeen&&xpSeen.id===C.id&&lv>xpSeen.lv){box.classList.remove('up');void box.offsetWidth;box.classList.add('up')}
  xpSeen={id:C.id,lv};
}
function renderLog(){
  const ul=$('log');ul.textContent='';
  if(!G) return;
  for(const e of G.log.slice(-8).reverse()){
    const li=document.createElement('li'),tm=document.createElement('time'),sp=document.createElement('span');
    tm.textContent=fmt(e.t);sp.textContent=e.m;li.append(tm,sp);ul.appendChild(li);
  }
}
function note(m){if(!G)return;G.log.push({t:now(),m});if(G.log.length>40)G.log=G.log.slice(-40);renderLog()}
function bumpCoins(){const c=$('coins');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
function showActive(){
  if(battle){battle=null;clearBattleUI();$('enemy').classList.remove('on','ko','hit','lunge')}
  if(fut){clearFut();$('enemy').classList.remove('on')}
  endHueso(true);endTricks(true);radioOff();
  C=G?G.cats.find(c=>c.id===G.active)||null:null;
  endGame(true);endVisit(true);clearTimeout(mt);clearTimeout(roomT);pets=[];
  $('stage').classList.remove('fade');catY=CATY;pooAt=0;nextDream=0;
  $('walkMap').classList.remove('on');$('intro').classList.remove('on');misSig='';
  // cada mascota en su casa: si duerme, en su dormitorio (o en la cama del living)
  if(C&&!C.gone&&asleepNow()) C.house.room=C.house.rooms.includes('dormitorio')?'dormitorio':'living';
  applyRoom();
  $('cleanL').textContent=isDog(C)?'Patio':'Arenero';
  cat.classList.add('quick');cat.classList.remove('walk','run','stretch');
  applyCoat();
  if(!C||C.gone){cat.classList.add('away');$('gone').classList.toggle('on',!!(C&&C.gone));pose('');B='idle'}
  else{
    cat.classList.remove('away');$('gone').classList.remove('on');
    if(asleepNow()){catX=BEDX;pose('sleep');B='sleep'}else{catX=SITX;pose('');B='idle'}
  }
  place();cat.getBoundingClientRect(); // fija la posición ya: sin esto podía entrar volando desde la esquina
  setTimeout(()=>cat.classList.remove('quick'),60);
  chipSig='';$('byeC').classList.remove('on');
}

/* ================= hojas ================= */
function openSheet(id){closeAll();$(id).classList.add('on')}
function closeAll(){document.querySelectorAll('.modal.on').forEach(m=>m.classList.remove('on'));$('albumGrid').textContent='';miniStop();$('miBox').textContent=''}
/* ================= álbum de fotos ================= */
function takePhoto(){
  ac();
  if(!G||!C){openAdopt();return}
  if(C.gone){msg(C.name+' no está en casa para la foto.');return}
  if(B==='vet'||B==='walk'||B==='roomgo'||battle||fut||(game&&game.id==='cajas')){msg('Ahora no sale bien la foto. Espera a que '+C.name+' esté en casa y tranquilo.');return}
  const t=now(),p=PHOTO_POSES.find(x=>cat.classList.contains(x))||'';
  const rec=fixPhoto({t,id:C.id,n:C.name,c:C.coat,w:C.wear,u:C.num,r:roomOf(C),s:C.house.style,x:catX,y:catY,p,wx:wxAt(t),ph:phase(t),b:partyOn(C),sn:seasonOf(t),fe:festOf(t)},t);
  if(!rec) return;
  G.photos.push(rec);
  const full=G.photos.length>MAXPHOTOS;if(full)G.photos=G.photos.slice(-MAXPHOTOS);
  SND.shutter();const f=$('flashFx');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');
  if(B==='idle'&&!asleepNow()&&Math.random()<.5) setTimeout(()=>{if(B==='idle'){SND.meow('corto');say(isDog(C)?'¡Wuf! ¿Salí bien?':'¿Salí bonito?',1500)}},500);
  note('Foto de '+C.name+' para el álbum');mission('foto');
  msg('¡Clic! Foto guardada en el álbum'+(full?' (se borró la más antigua: caben '+MAXPHOTOS+')':'')+'.',3500);
  save();
}
let photoSeq=0;
// arma la foto clonando la escena y poniéndola como estaba ese momento
function photoSvg(p){
  const live=$('scene'),s=live.cloneNode(true),uid='ph'+(++photoSeq);
  const a=live.querySelectorAll('[style]'),b=s.querySelectorAll('[style]');
  for(let i=0;i<a.length&&i<b.length;i++) b[i].style.cssText=a[i].style.cssText;
  for(const id of['fx','enemy','visitor','toy','ball','mouse','bubbles','rope','dot','moth','boxes','mounds','gone','arco','arcoF','fball','aim','bub','bolt','obra','pkg','tubB','tubF','foam','shower','birds']){const e=s.querySelector('#'+id);if(e)e.remove()}
  s.setAttribute('class','photo');s.setAttribute('role','img');s.setAttribute('aria-label','Foto de '+p.n);
  s.setAttribute('data-room',p.r);s.setAttribute('data-wx',p.wx);s.setAttribute('data-season',p.sn);s.setAttribute('data-deco',p.fe||p.sn);s.classList.toggle('bday',p.b);
  s.setAttribute('preserveAspectRatio','xMidYMid slice');
  const vx=Math.max(-20,Math.min(120,p.x-150)),vy=Math.min(70,p.y-150);
  s.setAttribute('viewBox',vx+' '+vy+' 300 225');
  // la pintura de la casa de ese momento (los degradados se copian con otro id)
  const st=HSTYLES[p.s]||HSTYLES[0];
  for(const[gid,c1,c2] of[['wall',st.w[0],st.w[1]],['floor',st.f[0],st.f[1]]]){
    const gr=s.querySelector('#'+gid);if(!gr) continue;
    gr.setAttribute('id',gid+uid);const ss=gr.querySelectorAll('stop');if(ss[0])ss[0].setAttribute('stop-color',c1);if(ss[1])ss[1].setAttribute('stop-color',c2);
    s.querySelectorAll('[fill="url(#'+gid+')"]').forEach(e=>e.setAttribute('fill','url(#'+gid+uid+')'));
  }
  const sky='url(#sky'+(p.ph==='night'?'N':p.ph==='dusk'?'K':'D')+')',sun=p.ph==='day'&&p.wx==='sol';
  const sk=s.querySelector('#sky');if(sk)sk.setAttribute('fill',sky);
  s.querySelectorAll('.skyfill').forEach(e=>{e.setAttribute('fill',sky);e.classList.remove('skyfill')});
  s.querySelectorAll('.sunf').forEach(e=>{e.style.display=sun?'':'none';e.classList.remove('sunf')});
  s.querySelectorAll('.moonf').forEach(e=>{e.style.display=p.ph==='night'?'':'none';e.classList.remove('moonf')});
  const set=(id,k,v)=>{const e=s.querySelector('#'+id);if(e)e.style.setProperty(k,String(v))};
  set('sun','display',sun?'inline':'none');set('moon','display',p.ph==='night'?'inline':'none');
  set('night','opacity',p.ph==='night'?.5:0);set('dusk','opacity',p.ph==='dusk'?.14:0);set('glow','opacity',p.ph==='night'?1:0);
  const c=s.querySelector('#cat');
  if(c){
    c.setAttribute('class','');c.removeAttribute('clip-path');
    dressUp(c,p.c,p.w,'#',p.u);
    if(p.p) c.classList.add(p.p);
    if(p.b) c.classList.add('bday');
    c.style.setProperty('transform','translate('+p.x+'px,'+p.y+'px)');
    const lk=c.querySelector('#look');if(lk)lk.setAttribute('transform','');
  }
  return s;
}
function openAlbum(){
  if(!G){openAdopt();return}
  openSheet('mAlbum');renderAlbum();renderAves();
}
const fmtDate=t=>{const d=new Date(t);return d.getDate()+'/'+(d.getMonth()+1)+' · '+fmt(t)};
function renderAlbum(){
  $('alN').textContent=G.photos.length+' de '+MAXPHOTOS;
  const box=$('albumGrid');box.textContent='';
  if(!G.photos.length){const p=document.createElement('p');p.className='empty';p.textContent='Todavía no hay fotos. Toca la cámara en la esquina de la escena para sacar la primera.';box.appendChild(p)}
  for(let j=G.photos.length-1;j>=0;j--){
    const p=G.photos[j],fig=document.createElement('figure'),cap=document.createElement('figcaption'),b=document.createElement('b'),sm=document.createElement('span'),del=document.createElement('button');
    fig.appendChild(photoSvg(p));
    b.textContent=p.n+(p.b?' · ¡de cumpleaños!':'');
    sm.textContent=fmtDate(p.t)+' · '+ROOM[p.r].n+' · '+(p.ph==='night'?'de noche':p.ph==='dusk'?'al atardecer':'de día')+' · '+WX[p.wx].toLowerCase()+' · '+(p.fe==='navidad'?'en Navidad':p.fe==='patrias'?'en Fiestas Patrias':'en '+SEASONS[p.sn].toLowerCase());
    cap.append(b,sm);fig.appendChild(cap);
    del.type='button';del.className='del';del.textContent='×';del.setAttribute('aria-label','Borrar esta foto');
    del.onclick=e=>{
      e.stopPropagation();
      if(!del.classList.contains('sure')){del.classList.add('sure');del.textContent='¿Borrar?';setTimeout(()=>{if(del.isConnected){del.classList.remove('sure');del.textContent='×'}},3000);return}
      const i=G.photos.indexOf(p);if(i>=0){G.photos.splice(i,1);save();SND.pop();renderAlbum()}
    };
    fig.appendChild(del);
    fig.onclick=()=>{fig.classList.toggle('big');SND.pop()};
    box.appendChild(fig);
  }
  const sv=$('souvList');sv.textContent='';
  for(const T of TRIPS){
    const has1=G.souv.includes(T.sv),sp=document.createElement('span');sp.classList.toggle('no',!has1);
    sp.innerHTML=glyph(T.sv); // ícono fijo del juego
    sp.appendChild(document.createTextNode(has1?SOUV[T.sv]:'Falta: ve '+T.a));
    sv.appendChild(sp);
  }
  const bl=$('bdayList');bl.textContent='';
  for(const c of G.cats){
    if(c.gone) continue;
    const li=document.createElement('li'),n=monthsOf(c),next=c.born+(n+1)*MONTH,d=Math.ceil((next-now())/864e5);
    li.textContent=partyOn(c)?'¡'+c.name+' está de cumpleaños hoy! ('+ageLabel(n)+')':c.name+' cumple '+ageLabel(n+1)+' contigo en '+(d<=1?'1 día':d+' días')+'.';
    bl.appendChild(li);
  }
}
function coatPicker(id,cur,onPick){
  const box=$(id);box.textContent='';
  for(const k in COATS){
    if(isDogCoat(k)!==isDogCoat(cur)) continue;
    const b=document.createElement('button');
    b.type='button';b.setAttribute('aria-pressed',String(k===cur));b.setAttribute('data-k',k);
    b.append(face(k),document.createTextNode(COATS[k].n));
    b.onclick=()=>{Array.from(box.children).forEach(c=>c.setAttribute('aria-pressed',String(c===b)));onPick(k)};
    box.appendChild(b);
  }
}
/* Dedicatoria: aparece la primera vez; se vuelve a abrir con el corazón de arriba. */
const HIKEY='criaGato.hola';
function hiPending(){try{return !localStorage.getItem(HIKEY)}catch(e){return false}}
function openHi(){
  try{localStorage.setItem(HIKEY,'1')}catch(e){}
  openSheet('mHi');setTimeout(()=>{try{$('hiClose').focus()}catch(e){}},50);
}
function closeHi(){
  $('mHi').classList.remove('on');
  if(!G||!G.cats.length) openAdopt();
}
/* --- vista previa: el mismo dibujo de la mascota, dentro de su propio espacio (shadow DOM) para no mezclar identificadores ---
   Interfaz fija para que la etapa 3D pueda reemplazar solo este bloque: ver(pelaje,ropa,número), postura(p), noche(b), parar() */
const PV={};
function preview(id){
  if(PV[id]) return PV[id];
  const box=$(id),host=box.querySelector('.pvs'),sh=host.attachShadow({mode:'open'}),lk=document.createElement('link');
  lk.rel='stylesheet';lk.href='styles.css';
  const sv=svgEl('svg',{viewBox:'-115 -162 230 182',class:'pvsvg','aria-hidden':'true'});
  svgEl('rect',{x:-600,y:-400,width:1200,height:396,class:'pvwall'},sv);svgEl('rect',{x:-600,y:-10,width:1200,height:300,class:'pvfloor'},sv);
  svgEl('ellipse',{cx:0,cy:4,rx:92,ry:11,class:'pvrug'},sv);
  sv.appendChild($('scene').querySelector('defs').cloneNode(true));
  const c=$('cat').cloneNode(true);c.removeAttribute('style');c.setAttribute('class','');
  const b=c.querySelector('#bub');if(b)b.remove();
  const mv=svgEl('g',{class:'pvmove'},sv);mv.appendChild(c);
  svgEl('rect',{x:-600,y:-400,width:1200,height:900,class:'pvnight'},sv);
  sv.style.visibility='hidden';lk.onload=lk.onerror=()=>{sv.style.visibility=''};
  sh.append(lk,sv);
  let iv=0;
  const V=PV[id]={
    ver(coat,wear,num){dressUp(c,coat,wear,'#',num)},
    postura(p){c.classList.toggle('walk',p==='walk');c.classList.toggle('sleep',p==='sleep');mv.classList.toggle('va',p==='walk');box.querySelectorAll('[data-p]').forEach(x=>x.setAttribute('aria-pressed',String(x.getAttribute('data-p')===p)));V.p=p},
    noche(n){sv.classList.toggle('noche',n);const x=box.querySelector('[data-n]');x.setAttribute('aria-pressed',String(n));V.n=n},
    abrir(){V.postura('');V.noche(false);clearInterval(iv);iv=setInterval(()=>{if(!host.getClientRects().length){clearInterval(iv);return}if(V.p!=='sleep'){c.classList.add('blink');setTimeout(()=>c.classList.remove('blink'),140)}},3200)}
  };
  box.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>V.postura(x.getAttribute('data-p')));
  box.querySelector('[data-n]').onclick=()=>V.noche(!V.n);
  return V;
}
// cara de la mascota con un pelaje, para elegir sin adivinar por el color
let faceT=null;
function face(k){
  if(!faceT){faceT=vis.cloneNode(true);faceT.removeAttribute('id');faceT.removeAttribute('style');for(const q of['.v-pshadow','.v-tail','.v-dtail','.v-sleep','.v-paper','.v-sit'])faceT.querySelectorAll(q).forEach(e=>{if(!e.querySelector('.v-head'))e.remove()})}
  const s=svgEl('svg',{viewBox:'-50 -142 100 100','aria-hidden':'true',class:'face'}),g=faceT.cloneNode(true);
  g.setAttribute('class','visitor on');s.appendChild(g);dressUp(g,k,emptyWear(),'.v-',10);return s;
}
const adName=()=>cleanName($('nm').value)||(isDogCoat(pickCoat)?'Toby':'Michi');
function adPrev(){const V=preview('pvA');V.ver(pickCoat,emptyWear(),10);$('adopt').textContent='Adoptar a '+adName()}
$('nm').addEventListener('input',()=>{$('adopt').textContent='Adoptar a '+adName()});
// probador de la tienda: muestra la prenda puesta sin guardar nada
let tryX=null;
const canTry=x=>!!C&&!C.gone&&SLOTS.some(([s])=>s===x.k);
function openTry(x){
  tryX=x;const V=preview('pvT'),w={...C.wear,[x.k]:x.id};if(x.k!=='cost')w.cost='';
  V.ver(C.coat,w,C.num);
  const own=!!G.own[x.id],off=x.k==='cost'&&!seaOn(x.sea,now());
  $('tyH').textContent=x.t;$('tyP').textContent='Así se ve '+C.name+'. '+(off?'Se vende en '+SEA_N[x.sea]+'.':'Tienes '+G.coins+' monedas.');
  $('tyBuy').textContent=own?'Ya es tuya':off?'Fuera de temporada':'Comprar por '+x.p+' monedas';$('tyBuy').disabled=own||off||G.coins<x.p;
  openSheet('mTry');V.abrir();
}
$('tyBuy').onclick=()=>{if(tryX){const x=tryX;tryX=null;openSheet('mShop');buy(x)}};
$('tyBack').onclick=()=>{tryX=null;renderShop();openSheet('mShop')};
// el teclado del celular tapa la parte de abajo: las ventanas se ajustan a lo que queda visible
if(window.visualViewport){
  const f=()=>{const v=window.visualViewport,r=document.documentElement.style;r.setProperty('--vvh',Math.round(v.height)+'px');r.setProperty('--vvb',Math.max(0,Math.round(innerHeight-v.height-v.offsetTop))+'px')};
  window.visualViewport.addEventListener('resize',f);window.visualViewport.addEventListener('scroll',f);f();
}
let lastCoat={gato:'naranja',perro:'golden'};
function openAdopt(){
  if(G&&G.cats.length>=MAXCATS){msg('Ya tienes '+MAXCATS+' mascotas: es el máximo.');return}
  if(hiPending()){openHi();return}
  $('nm').value='';
  renderAdopt();
  openSheet('mAdopt');preview('pvA').abrir();gUI();gLoad();
}
function renderAdopt(){
  const first=!G||!G.cats.length,dog=isDogCoat(pickCoat),sp=dog?'perro':'gato';
  $('sp-gato').setAttribute('aria-selected',String(!dog));$('sp-perro').setAttribute('aria-selected',String(dog));
  $('adH').textContent=(first?'Adopta un ':'Adopta otro ')+sp;
  $('adP').textContent=first?'Ponle nombre y elige su pelaje. Vive con tu hora real: de noche duerme.':'Cada mascota necesita sus propios platos y cariño. Puedes tener hasta '+MAXCATS+', gatos y perros juntos.';
  $('adClose').style.display=first?'none':'';
  $('nm').placeholder=dog?'Toby':'Michi';
  coatPicker('coats1',pickCoat,k=>{pickCoat=k;lastCoat[speciesOf(k)]=k;adPrev();if(!C||C.gone)applyCoatPreview(k)});
  adPrev();
  if(!C||C.gone)applyCoatPreview(pickCoat);
}
function pickSpecies(sp){
  if(speciesOf(pickCoat)===sp) return;
  pickCoat=lastCoat[sp];SND.pop();renderAdopt();
}
function applyCoatPreview(k){dressUp(cat,k,emptyWear(),'#');cat.classList.remove('away')}
function glyph(x){
  if(x&&x.k==='portrait'){
    const c=G.cats.find(k=>k.id===x.cat),K=COATS[c?c.coat:'naranja'];
    if(K.dog) return '<svg viewBox="0 0 24 24" aria-hidden="true" class="team">'+(K.ear==='up'?'<path d="M4 12L3 2l7 5zM20 12l1-10-7 5z" fill="'+K.pt+'"/>':'')+'<ellipse cx="12" cy="13" rx="8.5" ry="7.5" fill="'+K.fur+'" stroke="none"/>'+(K.ear==='up'?'':'<path d="M5 8C1 8 1 16 3.5 18 6 18 6.5 13 6.5 10zM19 8c4 0 4 8 1.5 10-2.5 0-3-5-3-8z" fill="'+K.pt+'" stroke="none"/>')+'<ellipse cx="12" cy="16.5" rx="4.4" ry="3.2" fill="'+K.muz+'" stroke="none"/><circle cx="9" cy="12" r="1.4" fill="#1a120d" stroke="none"/><circle cx="15" cy="12" r="1.4" fill="#1a120d" stroke="none"/><ellipse cx="12" cy="15" rx="1.7" ry="1.2" fill="'+K.nose+'" stroke="none"/></svg>';
    return '<svg viewBox="0 0 24 24" aria-hidden="true" class="team"><path d="M4 11L5 3l5 4zM20 11l-1-8-5 4z" fill="'+K.pt+'"/><ellipse cx="12" cy="14" rx="9" ry="7.5" fill="'+K.fur+'" stroke="none"/><circle cx="8.5" cy="13" r="1.6" fill="'+K.eye+'" stroke="none"/><circle cx="15.5" cy="13" r="1.6" fill="'+K.eye+'" stroke="none"/></svg>';
  }
  if(x&&x.team){
    const T=TEAM[x.team];
    if(x.k!=='body'&&T.logo==='herradura') return '<svg viewBox="0 0 24 24" aria-hidden="true" class="team"><path d="M5 3h14v8c0 6-4 8-7 10-3-2-7-4-7-10z" fill="'+T.a+'" stroke="'+T.b+'" stroke-width="1.6"/><path d="M9 15.5V12a3 3 0 0 1 6 0v3.5" fill="none" stroke="'+T.b+'" stroke-width="2" stroke-linecap="round"/></svg>';
    if(x.k==='body') return '<svg viewBox="0 0 24 24" aria-hidden="true" class="team"><path d="M8 3l-5 3 2 5 2-1v11h10V10l2 1 2-5-5-3c-1 2-2 3-4 3s-3-1-4-3z" fill="'+T.a+'" stroke="'+T.b+'"/></svg>';
    return '<svg viewBox="0 0 24 24" aria-hidden="true" class="team"><path d="M5 3h14v8c0 6-4 8-7 10-3-2-7-4-7-10z" fill="'+T.a+'" stroke="'+T.b+'" stroke-width="1.6"/></svg>';
  }
  return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(GLYPH[x&&x.id||x]||'')+'</svg>';
}
let shopTab='things';
const TABS={things:['use','cookie','toy','room'],clothes:['neck','head','eyes'],cost:['cost'],futbol:['body','frame'],moves:[]};
function renderShop(){
  $('shCoins').textContent=G.coins+' monedas';
  for(const k in TABS) $('tab-'+k).setAttribute('aria-selected',String(shopTab===k));
  const ul=$('shopList');ul.textContent='';
  if(shopTab==='moves'){renderMoves(ul);return}
  const list=SHOP.filter(x=>!x.adv&&TABS[shopTab].includes(x.k));
  if(shopTab==='things') list.unshift(...G.cats.map(c=>({id:'ret-'+c.id,cat:c.id,t:'Retrato de '+c.name,p:25,k:'portrait',d:'Un cuadro con su cara para la pared. Tócalo y te saluda.'})));
  if(shopTab==='cost'){
    const head=document.createElement('li'),p=document.createElement('p');
    head.className='mhead';p.className='note';
    p.textContent='Cada disfraz se compra solo en su temporada. Después lo usa cuando quieras (en Ropa). Si lo usa en su temporada, se pone feliz.';
    head.appendChild(p);ul.appendChild(head);
    list.sort((a,b)=>seaOn(b.sea,now())-seaOn(a.sea,now()));
  }
  for(const x of list){
    const li=document.createElement('li'),gl=document.createElement('span'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bt=document.createElement('button');
    gl.className='gl';gl.innerHTML=glyph(x);tx.className='tx';
    b.textContent=x.t;s.textContent=x.d+(x.id==='snack'?' Tienes '+G.snacks+'.':x.id==='galleta'?' Tienes '+G.cookies+'.':'')+(x.k==='cost'?(seaOn(x.sea,now())?' ¡Disponible ahora!':' Se vende en '+SEA_N[x.sea]+'.'):'');
    tx.append(b,s);bt.type='button';bt.className='bt';
    const owned=x.k==='portrait'?G.portraits.includes(x.cat):(x.k!=='use'&&x.k!=='cookie'&&G.own[x.id]);
    if(owned){bt.textContent='Comprado';bt.classList.add('own');bt.disabled=true}
    else if(x.k==='cost'&&!seaOn(x.sea,now())){bt.textContent='Fuera de temporada';bt.disabled=true}
    else{bt.textContent=x.p+' monedas';bt.disabled=G.coins<x.p;bt.onclick=()=>buy(x)}
    if(!owned&&canTry(x)){const pk=document.createElement('span'),t=document.createElement('button');pk.className='pk';t.type='button';t.className='bt alt';t.textContent='Probar';t.setAttribute('aria-label','Probar '+x.t);t.onclick=()=>openTry(x);pk.append(t,bt);li.append(gl,tx,pk)}
    else li.append(gl,tx,bt);
    ul.appendChild(li);
  }
}
// ataques para enseñar: cada especie tiene los suyos y se compran por mascota
function renderMoves(ul){
  const head=document.createElement('li'),p=document.createElement('p');
  head.className='mhead';p.className='note';
  if(!C||C.gone){p.textContent='Elige una mascota que esté en casa para enseñarle ataques.';head.appendChild(p);ul.appendChild(head);return}
  const lv=levelOf(C),dog=isDog(C);
  p.textContent='Ataques para '+(dog?'perros':'gatos')+'. Se le enseñan a '+C.name+' (nivel '+lv+') y los usa en la arena. '+(dog?'Los gatos aprenden otros.':'Los perros aprenden otros.');
  head.appendChild(p);ul.appendChild(head);
  for(const m of MOVES){
    if(!moveFits(m,C)) continue;
    const li=document.createElement('li'),gl=document.createElement('span'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bt=document.createElement('button');
    gl.className='gl';gl.innerHTML=glyph('arena');tx.className='tx';
    b.textContent=m.t;s.textContent=m.d+' · recarga '+m.cd+' turnos · desde nivel '+m.lv+'.';
    tx.append(b,s);bt.type='button';bt.className='bt';
    if(C.moves.includes(m.id)){bt.textContent='Aprendido';bt.classList.add('own');bt.disabled=true}
    else if(lv<m.lv){bt.textContent='Nivel '+m.lv;bt.disabled=true}
    else{bt.textContent=m.p+' monedas';bt.disabled=G.coins<m.p;bt.onclick=()=>buyMove(m)}
    li.append(gl,tx,bt);ul.appendChild(li);
  }
}
function buyMove(m){
  if(!C||C.gone||C.moves.includes(m.id)||!moveFits(m,C)) return;
  if(levelOf(C)<m.lv){msg(C.name+' necesita nivel '+m.lv+' para aprenderlo.');return}
  if(G.coins<m.p){msg('No te alcanza. Mañana recibes '+DAILY+' monedas.');return}
  G.coins-=m.p;C.moves.push(m.id);bumpCoins();SND.buy();setTimeout(()=>SND.heal(),250);
  note(C.name+' aprendió un ataque nuevo: '+m.t);
  msg('¡'+C.name+' aprendió '+m.t+'! Úsalo en la arena.',5000);
  save();render();renderShop();
}
async function redeemCoins(){
  const msgEl=$('rcMsg'),btn=$('rcGo');
  if(!G){msgEl.textContent='Primero adopta una mascota.';return}
  const norm=String($('rcIn').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  const tooShort='Escribe el código completo, por ejemplo GATO-100-XXXX-XXXX-XXXX.';
  if(norm.length<3||norm.length>40){msgEl.textContent=tooShort;return}
  let h='';
  try{const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(norm));h=Array.from(new Uint8Array(d),b=>b.toString(16).padStart(2,'0')).join('')}
  catch(e){msgEl.textContent='Este navegador no puede revisar códigos.';return}
  if(has(SECRET_WORDS,h)){
    $('rcIn').value='';
    const first=findEgg('miau');
    msgEl.textContent=first?'¡Palabra mágica! Encontraste un secreto: +10 monedas.':'¡Palabra mágica! (ese secreto ya lo tenías)';
    if(C&&!C.gone&&!asleepNow()){if(isDog(C)){SND.bark('hola');say('¡Guau guau guau!',1600)}else{SND.meow('hola');say('¡Miaaau!',1600)}hearts(4)}
    return;
  }
  if(norm.length<8){msgEl.textContent=tooShort;return}
  if(!has(COIN_CODES,h)){
    msgEl.textContent='Ese código no existe. Revisa que esté bien escrito.';
    btn.disabled=true;setTimeout(()=>{btn.disabled=false},2500);return;
  }
  if(G.cc.includes(h)){msgEl.textContent='Ese código ya lo canjeaste en esta partida.';return}
  const n=COIN_CODES[h];
  G.cc.push(h);G.coins+=n;$('rcIn').value='';
  msgEl.textContent='¡Listo! +'+n+' monedas.';
  note('Canjeaste un código: +'+n+' monedas');SND.coin();setTimeout(()=>SND.buy(),150);bumpCoins();save();render();renderShop();
}
function buy(x){
  if(x.k==='cost'&&!seaOn(x.sea,now())){msg('Ese disfraz se vende en '+SEA_N[x.sea]+'.');return}
  if(G.coins<x.p){msg('No te alcanza. Mañana recibes '+DAILY+' monedas.');return}
  G.coins-=x.p;
  if(x.k==='use') G.snacks++;else if(x.k==='cookie') G.cookies++;else if(x.k==='portrait') G.portraits.push(x.cat);else G.own[x.id]=true;
  if(SLOTS.some(([s])=>s===x.k)&&C&&!C.gone&&!C.wear[x.k]){C.wear[x.k]=x.id;applyCoat();if(x.k==='cost')czBonus(x.id)}
  if((x.k==='frame'||x.k==='portrait')&&G.frames.length<MAXFRAMES) G.frames.push(x.id);
  if(x.team) SND.goal();else SND.buy();
  note('Compraste: '+x.t);save();render();renderShop();bumpCoins();
}
// propuestas de qué hacer según cómo está la mascota
function ideas(){
  if(!C||C.gone) return [];
  const dog=isDog(C),out=[],lv=levelOf(C),k=dayKey(now());
  const n=monthsOf(C),dd=Math.ceil((C.born+(n+1)*MONTH-now())/864e5);
  if(partyOn(C)) out.push('¡Está de cumpleaños! Sácale una foto con la torta para el álbum.');
  else if(dd<=7) out.push('En '+(dd<=1?'1 día':dd+' días')+' cumple '+ageLabel(n+1)+' contigo: habrá torta y regalo.');
  const w=wxNow();
  if(w==='tormenta') out.push('Hay tormenta: después de cada trueno, acarícialo para calmarlo. Hoy no se sale.');
  else if(w==='lluvia') out.push('Está lloviendo: buen día para Cajas sorpresa adentro de la casa.');
  else if(w==='nieve'&&dog) out.push('¡Nieva! Si tienes jardín, a tu perro le encanta jugar en la nieve.');
  else if(w==='sol'&&TRIPS.some(T=>!tripDone(T.id))&&C.energy>40) out.push('Hace buen día: llévalo de salida a la playa, el cerro o la feria.');
  const sl=spinInfo().left;if(sl>0) out.unshift('Tienes '+(sl===1?'un giro':sl+' giros')+' en la Ruleta de la suerte.');
  if(C.sick==='pulgas') out.unshift('Tiene pulgas: un Baño se las quita sin ir al veterinario.');
  if(C.house.rooms.includes('jardin')){if(!seedsOn())out.push('Llena el comedero de pájaros del jardín: llevas '+G.aves.length+' de '+BIRDS.length+' aves.')}
  else out.push('Con un jardín tendrás un comedero de pájaros: hay '+BIRDS.length+' aves por descubrir.');
  if(bathLeft(C)===0&&C.health<90) out.push('Dale un baño: le sube la salud.');
  if(pkgShown) out.unshift('¡Hay un paquete sorpresa en el living! Tócalo para abrirlo.');
  if(C.house.rooms.includes('jardin')){
    const P=G.huerto.p,tn=now();
    if(P.some(q=>q.s&&cropFrac(q)>=1)) out.unshift('¡Hay algo listo para cosechar en el huerto!');
    else if(P.some(q=>q.s&&cropDry(q,tn))) out.push('Las plantas del huerto tienen sed: riégalas.');
    else if(P.some(q=>!q.s)) out.push('Planta algo en el huerto del jardín: zanahorias, frutillas, girasoles…');
  }
  const cz=COSTUMES.find(x=>seaOn(x.sea,now())&&!G.own[x.id]);if(cz) out.push('Llegó un disfraz de temporada a la tienda: '+cz.t.toLowerCase()+'.');
  const rf=G.friends.find(f=>f.l);if(rf&&retoCount()<MAXRETO) out.push('Pelea un reto contra '+rf.n+' (en Amigos).');
  if(brushLeft(C)===0&&C.mood<85) out.push('Cepíllalo: pasa el dedo por su pelaje y le sube el ánimo y la salud.');
  if(!radio&&C.house.room==='living') out.push('Toca la radio del living: '+C.name+' se pone a bailar.');
  if(G.photos.length<3) out.push('Saca fotos con la cámara de la escena y arma su álbum.');
  if(C.mood<50) out.push('Está aburrido: '+(dog?'una tanda de Burbujas':'el puntero láser o la pluma')+' le sube el ánimo.');
  if(dog&&walkLeft(C)===0&&C.energy>30) out.push('Hace rato que no sale: llévalo de paseo y mira el mapa.');
  if(dog&&C.energy>70) out.push('Tiene energía de sobra: ¡gánale en Tira y afloja!');
  if(dog&&lv>=2) out.push('Prueba Trucos: si llegas a 5 rondas ganas 10 monedas.');
  if(!dog&&!G.own.rascador) out.push('Un rascador en la tienda lo pone feliz (y salva tus muebles).');
  const mv=MOVES.find(m=>moveFits(m,C)&&lv>=m.lv&&!C.moves.includes(m.id));
  if(mv) out.push('Ya puede aprender '+mv.t+' en la tienda (pestaña Ataques).');
  const seen=ENEMIES.filter(e=>G.dex[e.id]).length;
  if(C.energy>=20&&!C.sick&&seen<ENEMIES.length) out.push('Faltan '+(ENEMIES.length-seen)+' rivales en tu álbum: el primer triunfo contra cada uno da 20 monedas.');
  const M=ensureMis(),left=M?M.l.filter(x=>x.n<MIS[x.k].n):[];
  if(left.length) out.push('Misión pendiente: '+MIS[left[0].k].t.toLowerCase()+'.');
  if(C.house.rooms.length<ROOMS.length) out.push('Amplía su casa: cada ambiente nuevo trae cosas para hacer.');
  if(G.nDay!==k) out.push('Todavía no lee el diario de hoy: +10 de experiencia.');
  return out;
}
function renderPlay(){
  const ul=$('playList');ul.textContent='';
  const why=C?canPlay('x'):'';
  $('plP').textContent=why||'Elige un juego. Jugar sube el ánimo y cansa.';
  const box=$('plIdeas');box.textContent='';
  const id=why?[]:ideas().slice(0,3);box.classList.toggle('on',id.length>0);
  if(id.length){const h=document.createElement('b');h.textContent='Ideas para hoy';box.appendChild(h);
    const l=document.createElement('ul');for(const t of id){const li=document.createElement('li');li.textContent=t;l.appendChild(li)}box.appendChild(l)}
  for(const g of GAMES){
    if(!gameFits(g)) continue;
    const ok=!g.need||(g.need==='snack'?G.snacks>0:G.own[g.need]);
    const li=document.createElement('li'),gl=document.createElement('span'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bt=document.createElement('button');
    gl.className='gl';gl.innerHTML=glyph(g.id);tx.className='tx';b.textContent=g.t;
    let d=g.d;
    if(g.id==='snack') d+=' Tienes '+G.snacks+'.';
    if(g.id==='catnip'&&C&&C.nip===dayKey(now())) d='Ya la usó hoy. Mañana de nuevo.';
    if(g.id==='paseo'&&C&&walkLeft(C)>0){const m=Math.ceil(walkLeft(C)/6e4);d='Ya salió. Próximo paseo en '+(m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min')+'.'}
    if(g.id==='ruleta') d+=' Hoy te quedan '+spinInfo().left+'.';
    if(g.id==='memo'||g.id==='vasos') d+=' Premios en monedas hoy: '+mgLeft()+' de '+MINI_PRIZES+'.';
    if(g.id==='golos'&&G.golB) d+=' Récord: '+G.golB+' puntos.';
    if(g.id==='huerto') d=huertoSum();
    if(g.id==='reto'){const n=G.friends.filter(f=>f.l).length;d+=' Retos hoy con premio: '+Math.max(0,MAXRETO-retoCount())+' de '+MAXRETO+'.'+(n?' Tienes '+n+' amigo'+(n>1?'s':'')+' para retar.':'')}
    if(g.id==='bano'&&C&&bathLeft(C)>0) d='Ya está limpio. Próximo baño en '+fmtLeft(bathLeft(C))+'.';
    if(g.id==='bano'&&C&&C.sick==='pulgas') d='¡Tiene pulgas! Un baño se las quita.';
    if(g.id==='cepillo'&&C&&brushLeft(C)>0) d='Ya está bien peinado. De nuevo en '+fmtLeft(brushLeft(C))+'.';
    if(g.id==='hueso'){const left=Math.max(0,MAXHUESO-(G.hDay===dayKey(now())?G.hWins:0));d+=' Premios hoy: '+left+' de '+MAXHUESO+'.'}
    s.textContent=ok?d:'Cómpralo en la tienda ('+ITEM[g.need].p+' monedas).';
    tx.append(b,s);bt.type='button';bt.className='bt';
    if(ok){bt.textContent=g.id==='snack'?'Dar':g.id==='paseo'?'Salir':'Jugar';bt.disabled=!!canPlay(g.id)||(g.id==='paseo'&&walkLeft(C)>0);bt.onclick=()=>startGame(g.id);
      if(g.id==='ruleta'){bt.textContent='Girar';bt.disabled=spinInfo().left<1}
      if(g.id==='huerto'||g.id==='reto'){bt.textContent='Abrir';bt.disabled=false}
      if(g.id==='cepillo'&&C&&brushLeft(C)>0) bt.disabled=true;
      if(g.id==='bano'&&C&&bathLeft(C)>0) bt.disabled=true}
    else{bt.textContent='Ir a tienda';bt.onclick=()=>{shopTab='things';renderShop();openSheet('mShop')}}
    li.append(gl,tx,bt);ul.appendChild(li);
  }
  {
    const li=document.createElement('li'),gl=document.createElement('span'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bt=document.createElement('button');
    const lv=C?levelOf(C):1,left=Math.max(0,MAXBATTLE-(G.bDay===dayKey(now())?G.bWins:0));
    li.className='arena';gl.className='gl';gl.innerHTML=glyph('arena');tx.className='tx';b.textContent='Arena de superpoderes';
    const seen=ENEMIES.filter(e=>G.dex[e.id]).length;
    s.textContent='Batalla por turnos contra '+ENEMIES.length+' criaturas de nivel y rasgos al azar. Si pierdes, queda herido y va al veterinario. '+C.name+': nivel '+lv+(lv<10?' ('+((C?C.xp:0)%60)+'/60 exp)':'')+'. Álbum: '+seen+'/'+ENEMIES.length+' rivales vencidos. Premios en monedas hoy: '+left+' de '+MAXBATTLE+'.';
    tx.append(b,s);bt.type='button';bt.className='bt';bt.textContent='Pelear';
    bt.disabled=!!canPlay('arena')||!!(C&&C.energy<20);bt.onclick=startBattle;
    li.append(gl,tx,bt);ul.appendChild(li);
  }
  {
    const li=document.createElement('li'),gl=document.createElement('span'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bt=document.createElement('button');
    const left=Math.max(0,MAXFUT-(G.fDay===dayKey(now())?G.fWins:0));
    li.className='arena';gl.className='gl';gl.innerHTML=glyph('futbol');tx.className='tx';b.textContent='Tanda de penales';
    s.textContent='5 penales: tú eliges si patear o atajar. Récord pateando: '+G.fBest+' de 5 · atajando: '+G.gBest+' de 5. Premios hoy: '+left+' de '+MAXFUT+'.';
    tx.append(b,s);
    const pk=document.createElement('span');pk.className='pk';
    const off=!!canPlay('futbol')||!!(C&&C.energy<20);
    for(const[m,l] of[['kick','Patear'],['gk','Atajar']]){
      const x=document.createElement('button');x.type='button';x.className='bt'+(m==='gk'?' alt':'');x.textContent=l;
      x.disabled=off;x.onclick=()=>startFutbol(m);pk.appendChild(x);
    }
    li.append(gl,tx,pk);ul.appendChild(li);
  }
}
function optButtons(box,items,isOn,onPick){
  const o=document.createElement('div');o.className='opts';
  for(const x of items){
    const b=document.createElement('button');b.type='button';b.textContent=x.t;b.setAttribute('aria-pressed',String(isOn(x)));
    b.onclick=()=>onPick(x);o.appendChild(b);
  }
  box.appendChild(o);
}
function renderWear(){
  const box=$('wearBox');box.textContent='';
  $('wrH').textContent='Ropa de '+C.name;
  let any=false;
  for(const[s,label] of SLOTS){
    const owned=SHOP.filter(x=>x.k===s&&G.own[x.id]);
    if(!owned.length) continue;any=true;
    const d=document.createElement('div'),l=document.createElement('span');
    d.className='slot';l.className='lb';l.textContent=label;d.appendChild(l);
    optButtons(d,[{id:'',t:'Nada'}].concat(owned.map(x=>({id:x.id,t:x.team?TEAM[x.team].n:x.t}))),x=>C.wear[s]===x.id,x=>{
      C.wear[s]=x.id;applyCoat();renderWear();save();
      if(x.id==='collar')SND.bell(3,.06);else if(x.id&&ITEM[x.id].team)SND.goal();else SND.pop();
      if(s==='cost'&&x.id) czBonus(x.id);
    });
    box.appendChild(d);
  }
  if(C.wear.body){
    // dorsal: cualquier número del 0 al 99
    const d=document.createElement('div'),l=document.createElement('span'),row=document.createElement('div');
    d.className='slot';l.className='lb';l.textContent='Número de la camiseta';row.className='rrow';
    const inp=document.createElement('input'),b=document.createElement('button');
    inp.type='number';inp.min='0';inp.max='99';inp.step='1';inp.inputMode='numeric';inp.value=String(C.num);inp.setAttribute('aria-label','Número de la camiseta (0 a 99)');
    b.type='button';b.className='bt';b.textContent='Usar';
    const setNum=v=>{
      v=Math.round(Number(v));
      if(!Number.isFinite(v)||v<0||v>99){inp.value=String(C.num);msg('Elige un número del 0 al 99.');return}
      if(v===C.num) return;
      C.num=v;applyCoat();save();SND.pop();note(C.name+' ahora usa la '+v);renderWear();
    };
    b.onclick=()=>setNum(inp.value);inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();setNum(inp.value)}};
    row.append(inp,b);d.append(l,row);
    optButtons(d,[1,7,9,10,11,23].map(n=>({id:n,t:String(n)})),x=>C.num===x.id,x=>setNum(x.id));
    box.appendChild(d);
  }
  const frames=G.portraits.map(id=>{const c=G.cats.find(k=>k.id===id);return {id:'ret-'+id,t:'Retrato de '+(c?c.name:'')}})
    .concat(SHOP.filter(x=>x.k==='frame'&&G.own[x.id]).map(x=>({id:x.id,t:TEAM[x.team].n})));
  if(frames.length){
    any=true;
    const d=document.createElement('div'),l=document.createElement('span');
    d.className='slot';l.className='lb';l.textContent='Cuadros en la pared ('+G.frames.length+' de '+MAXFRAMES+')';d.appendChild(l);
    optButtons(d,frames,x=>G.frames.includes(x.id),x=>{
      if(G.frames.includes(x.id)) G.frames=G.frames.filter(f=>f!==x.id);
      else if(G.frames.length<MAXFRAMES) G.frames.push(x.id);
      else{msg('Solo caben '+MAXFRAMES+' cuadros. Quita uno primero.');return}
      SND.pop();save();render();renderWear();
    });
    box.appendChild(d);
  }
  if(!any){const p=document.createElement('p');p.className='empty';p.textContent='Todavía no tienes ropa ni cuadros. Cómpralos en la tienda.';box.appendChild(p)}
}
let setCoat='naranja';
function openSet(){
  if(!G){openAdopt();return}
  $('nm2').value=C?C.name:'';$('nm2').disabled=!C;setCoat=C?C.coat:'naranja';
  coatPicker('coats2',setCoat,k=>{setCoat=k;if(C){C.coat=k;applyCoat();chipSig=''}});
  const opts=sel=>Array.from({length:24},(_,h)=>'<option value="'+h+'"'+(h===sel?' selected':'')+'>'+hh(h)+'</option>').join('');
  $('sf').innerHTML=opts(G.sleepFrom);$('sw').innerHTML=opts(G.sleepTo);
  $('snd').checked=!!G.sound;
  $('syncT').style.display=Math.abs(G.offset)>6e4?'':'none';
  renderEggs();
  bkPending=null;$('bkC').classList.remove('on');$('bkMsg').textContent='';$('bkIn').value='';
  $('rc').classList.remove('on');$('reset').style.display=C?'':'none';
  if(C)$('rcP').textContent=C.name+' se irá a otro hogar y no volverá.';
  openSheet('mSet');gUI();gLoad();
}
function openFriends(prefill){
  if(!G||!C){openAdopt();return}
  $('fMsg').textContent='';$('giftOut').classList.remove('on');$('retoOut').classList.remove('on');
  if(prefill) $('fIn').value=prefill;
  renderFriends();openSheet('mFriends');
}
// Un enlace de amigo o regalo se guarda solo: si aún no tienes gato, queda pendiente
// (también en el teléfono) y se agrega apenas adoptes.
const PKEY='criaGato.pend';
function readHash(){
  const h=location.hash;
  if(!/^#(amigo|regalo|reto)=/.test(h)) return;
  const code=h.slice(h.indexOf('=')+1).slice(0,1500);
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  if(!parseCode(code)){if(G)msg('Ese enlace de amigo está incompleto o no es válido.');return}
  if(!G||!C){setPending(code);return}
  autoUse(code);
}
function setPending(code){try{if(code)localStorage.setItem(PKEY,code);else localStorage.removeItem(PKEY)}catch(e){}}
function getPending(){try{const c=localStorage.getItem(PKEY);return c&&c.length<=1500&&parseCode(c)?c:''}catch(e){return ''}}
function autoUse(code){
  setPending('');
  openFriends();useCode(code);
}
function friendLink(f){return shareLink('GATO1.'+b64e(JSON.stringify({v:1,p:f.p,n:f.n,c:f.c,w:f.w,u:f.u})))}
// copia de seguridad: toda la partida en un código, para pasarla a otro teléfono o navegador
function backupCode(){save();return 'GATOSAVE1.'+b64e(JSON.stringify(G))}
let bkPending=null;
function readBackup(raw){
  if(typeof raw!=='string'||raw.length>600000) return null;
  const m=raw.trim().match(/GATOSAVE1\.([A-Za-z0-9_-]{20,})/);if(!m) return null;
  try{const g=fixGame(JSON.parse(b64d(m[1])));return g&&g.cats.length?g:null}catch(e){return null}
}

/* ================= eventos ================= */
$('adopt').onclick=()=>{
  const n=adName();
  if(!G){G=newGame();G.lastDaily=dayKey(now())}
  if(G.cats.length>=MAXCATS) return;
  const c=newCat(n,pickCoat,G.nextId++);
  G.cats.push(c);G.active=c.id;ac();
  note(n+' llegó a casa');closeAll();showActive();save();render(true);
  setTimeout(()=>{SND.meow('hola');say('¡Miau!')},500);
  if(isDog(c)) setTimeout(()=>msg(n+' llegó a casa. Prueba «Jugar»: palo, hueso y paseo.',5000),900);
  const pend=getPending();if(pend) setTimeout(()=>autoUse(pend),900);
};
$('adClose').onclick=()=>{closeAll();applyCoat();if(!C||C.gone)cat.classList.add('away')};
$('saveSet').onclick=()=>{
  if(C){
    const n=cleanName($('nm2').value);
    if(n&&n!==C.name){note(C.name+' ahora se llama '+n);C.name=n}
    C.coat=setCoat;
  }
  const a=+$('sf').value,b=+$('sw').value;
  if(a!==b&&a>=0&&a<24&&b>=0&&b<24){G.sleepFrom=a;G.sleepTo=b}
  G.sound=$('snd').checked;
  chipSig='';applyCoat();closeAll();save();render(true);
};
$('reset').onclick=()=>$('rc').classList.add('on');
$('resetYes').onclick=()=>{closeAll();removeActive()};
$('rescue').onclick=rescue;
$('bye').onclick=()=>$('byeC').classList.add('on');
$('byeYes').onclick=removeActive;
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeAll);
document.querySelectorAll('.modal').forEach(m=>{
  if(m.id==='mHi'){
    m.addEventListener('click',e=>{if(e.target===m)closeHi()});
    m.addEventListener('keydown',e=>{if(e.key==='Escape')closeHi()});
    return;
  }
  if(m.id==='mLogin'){
    m.addEventListener('click',e=>{if(e.target===m)logSkip()});
    m.addEventListener('keydown',e=>{if(e.key==='Escape')logSkip()});
    return;
  }
  m.addEventListener('click',e=>{if(e.target===m&&(m.id!=='mAdopt'||(G&&G.cats.length)))closeAll()});
  m.addEventListener('keydown',e=>{if(e.key==='Escape'&&(m.id!=='mAdopt'||(G&&G.cats.length)))closeAll()});
});
$('hiClose').onclick=closeHi;$('hiX').onclick=closeHi;$('hiBtn').onclick=()=>{openHi();SND.pop()};
$('sp-gato').onclick=()=>pickSpecies('gato');$('sp-perro').onclick=()=>pickSpecies('perro');
$('gear').onclick=openSet;
$('coins').onclick=()=>{if(!G)return;renderShop();openSheet('mShop')};
$('aShop').onclick=()=>{if(!G){openAdopt();return}renderShop();openSheet('mShop')};
for(const k in TABS) $('tab-'+k).onclick=()=>{shopTab=k;renderShop()};
$('aPlay').onclick=()=>{if(!canAct())return;renderPlay();openSheet('mPlay')};
$('aWear').onclick=()=>{if(!canAct())return;renderWear();openSheet('mWear')};
$('aFriends').onclick=()=>{if(!canAct())return;openFriends()};
$('aSleep').onclick=sleepToggle;
$('aTrips').onclick=openTrips;
$('aAlbum').onclick=openAlbum;
$('camBtn').onclick=takePhoto;
$('miGo').onclick=miniGo;$('miClose').onclick=closeAll;
$('stipX').onclick=()=>{tipK='';renderTip()};
$('title').addEventListener('click',()=>{if(tapCount('title',5,3000))disco()});
$('aFood').onclick=feed;$('aWater').onclick=water;$('aPet').onclick=pet;$('aClean').onclick=clean;$('aVet').onclick=vet;
$('speed').onclick=()=>{
  if(!G)return;const i=SPEEDS.indexOf(G.speed);G.speed=SPEEDS[(i+1)%SPEEDS.length];SND.pop();
  msg(G.speed===1?'Tiempo normal: el reloj avanza como la hora real.':G.speed===10?'Tiempo x10: 1 minuto real = 10 minutos del juego.':'Tiempo x60: 1 minuto real = 1 hora del juego. ¡Ojo con el hambre!',5000);
  save();render();
};
$('syncT').onclick=()=>{G.offset=0;G.speed=1;closeAll();msg('El reloj volvió a la hora real.');save();render()};
$('bkCopy').onclick=async()=>{
  if(!G) return;
  const t=backupCode();$('bkIn').value=t;
  try{await navigator.clipboard.writeText(t);$('bkMsg').textContent='Copia guardada en el portapapeles. Pégala en tus notas o envíatela a ti mismo.'}
  catch(e){$('bkIn').focus();$('bkIn').select();$('bkMsg').textContent='Selecciona el texto de abajo y cópialo.'}
};
$('bkLoad').onclick=()=>{
  const g=readBackup($('bkIn').value);
  if(!g){bkPending=null;$('bkC').classList.remove('on');$('bkMsg').textContent='Ese código de copia no es válido. Revisa que esté completo.';return}
  bkPending=g;$('bkMsg').textContent='';
  $('bkP').textContent='Se cargará: '+g.cats.map(c=>c.name).join(', ')+' y '+g.coins+' monedas. Tu partida actual en este teléfono se reemplazará.';
  $('bkC').classList.add('on');
};
$('bkYes').onclick=()=>{
  if(!bkPending) return;
  G=bkPending;bkPending=null;G.saved=Date.now();
  $('bkC').classList.remove('on');$('bkIn').value='';closeAll();
  chipSig='';frameSig='';showActive();save();render(true);renderRelBanner();
  note('Partida restaurada desde una copia de seguridad');msg('¡Listo! Tu partida se restauró.');
};
$('aNews').onclick=openNews;
$('relBanner').onclick=openReleases;
$('relAll').href=REL_URL;
for(const k of['all','eco','tec']) $('nt-'+k).onclick=()=>{newsTab=k;renderNews()};
$('fShoot').onclick=futShoot;
for(const z of['L','C','R']) $('fD'+z).onclick=()=>futDive(z);
document.querySelectorAll('#tkBtns button').forEach(b=>{b.onclick=()=>trickPress(b.getAttribute('data-k'))});
$('tkQuit').onclick=()=>{if(tricks)endTricks(false)};
$('fQuit').onclick=()=>{if(fut&&!fut.busy)endFutbol(true)};
$('bFlee').onclick=()=>{if(battle&&!battle.busy)endBattle(false,true)};
$('fAdd').onclick=()=>useCode($('fIn').value);
$('cpMy').onclick=()=>copyText('myCode',$('cpMy'));
$('shMy').onclick=()=>shareText('myCode','Conoce a mi '+(C?speciesOf(C.coat)+' '+C.name:'mascota')+' en Gatoworld');
$('cpGift').onclick=()=>copyText('giftTxt',$('cpGift'));
$('shGift').onclick=()=>shareText('giftTxt','Te mandé una galleta para tu mascota en Gatoworld');
$('rcGo').onclick=redeemCoins;
$('rcIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();redeemCoins()}});
$('buyCk').onclick=()=>{shopTab='things';renderShop();openSheet('mShop')};
$('vCookie').onclick=giveCookie;$('vPlay').onclick=playTogether;$('vBye').onclick=()=>endVisit(false);
const svg=$('scene');
svg.addEventListener('pointerdown',sceneDown);svg.addEventListener('pointermove',brushMove);svg.addEventListener('pointermove',bathMove);svg.addEventListener('pointermove',golMove);
svg.addEventListener('pointermove',e=>{
  const q=scenePoint(e);if(!q) return;
  if(game&&game.id==='laser'&&game.drag){game.idleAt=performance.now();setDot(Math.max(20,Math.min(380,q.x)),Math.max(244,Math.min(292,q.y)))}
  if(cat.classList.contains('sleep')) return;
  const tx=game&&game.id==='laser'?game.dx:q.x,ty=game&&game.id==='laser'?game.dy:q.y;
  const dx=Math.max(-2.4,Math.min(2.4,(tx-catX)/35)),dy=Math.max(-1.6,Math.min(1.6,(ty-(CATY-87))/35));
  $('look').setAttribute('transform','translate('+dx.toFixed(2)+','+dy.toFixed(2)+')');
});
addEventListener('pointerup',()=>{if(game)game.drag=false});
svg.addEventListener('pointerleave',()=>$('look').setAttribute('transform',''));
addEventListener('hashchange',readHash);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
addEventListener('pagehide',save);

/* ================= v11: estaciones, tormentas, ayuda de porcentajes y secretos ================= */
// adornos del living según la estación (o la fiesta): se dibujan una vez y el CSS muestra el que toca
function buildSeasons(){
  const host=$('ssDeco');if(!host||host.childNodes.length) return;
  const P=[[178,13],[198,17],[218,18.5],[238,17],[258,13],[298,13],[318,17],[338,18.5],[358,17],[378,13]];
  const grp=k=>{const g=svgEl('g',{class:'ssn dc-'+k},host);svgEl('path',{d:'M158 6 Q218 30 278 8 Q338 30 398 6',fill:'none',stroke:'#6d4a35','stroke-width':1.2},g);return g};
  const at=(g,x,y,r)=>svgEl('g',{transform:'translate('+x+','+y+')'+(r?' rotate('+r+')':'')},g);
  let g=grp('verano');           // sandías y limones
  P.forEach(([x,y],i)=>{const o=at(g,x,y);
    if(i%2) svgEl('ellipse',{cx:0,cy:3.6,rx:3.8,ry:2.8,fill:'#f2d340',stroke:'#c9a21e','stroke-width':.8},o);
    else{svgEl('path',{d:'M-5.5 1 A5.5 5.5 0 0 0 5.5 1Z',fill:'#e84f6a',stroke:'#3aa35b','stroke-width':1.6},o);svgEl('circle',{cx:-2,cy:3,r:.7,fill:'#2b1d16'},o);svgEl('circle',{cx:2,cy:3,r:.7,fill:'#2b1d16'},o)}});
  g=grp('otono');                // hojas secas
  P.forEach(([x,y],i)=>{const o=at(g,x,y,i%2?16:-16);svgEl('path',{d:'M0 0 C4 2 5 7 0 11 C-5 7 -4 2 0 0Z',fill:['#d9822b','#c4513b','#e0a83a'][i%3]},o);svgEl('path',{d:'M0 1 V10',stroke:'#7a4e2c','stroke-width':.6},o)});
  g=grp('invierno');             // copos de papel
  P.forEach(([x,y])=>{const o=at(g,x,y+6),d='M0 -5V5M-4.3 -2.5L4.3 2.5M-4.3 2.5L4.3 -2.5';
    svgEl('path',{d,stroke:'#8fb4d6','stroke-width':2.8,'stroke-linecap':'round'},o);svgEl('path',{d,stroke:'#ffffff','stroke-width':1.3,'stroke-linecap':'round'},o)});
  g=grp('primavera');            // flores
  P.forEach(([x,y],i)=>{const o=at(g,x,y+4),c=['#f7a8c4','#c9a0f0','#ffffff'][i%3];
    for(let j=0;j<5;j++){const a=j*Math.PI*2/5;svgEl('circle',{cx:(Math.cos(a)*2.6).toFixed(2),cy:(Math.sin(a)*2.6).toFixed(2),r:2.1,fill:c,stroke:'#b07a8a','stroke-width':.3},o)}
    svgEl('circle',{cx:0,cy:0,r:1.5,fill:'#f2c230'},o)});
  g=grp('navidad');              // luces que parpadean y un arbolito en la repisa
  P.forEach(([x,y],i)=>{const o=at(g,x,y);svgEl('rect',{x:-1.2,y:-.4,width:2.4,height:1.8,fill:'#555'},o);
    svgEl('ellipse',{cx:0,cy:4,rx:2.4,ry:3.4,fill:['#e84f6a','#f2c230','#3aa35b','#3d7dca'][i%4],class:'blk'+(i%2?' b2':'')},o)});
  const tr=at(g,88,144);
  svgEl('rect',{x:-2,y:-5,width:4,height:5,fill:'#6d4a35'},tr);
  svgEl('path',{d:'M0 -33 L-10 -15 H10Z M0 -25 L-12 -4 H12Z',fill:'#2f7a3a'},tr);
  svgEl('path',{d:'M0 -39 L1.6 -35.6 L5 -35.2 L2.4 -33 L3.2 -29.6 L0 -31.4 L-3.2 -29.6 L-2.4 -33 L-5 -35.2 L-1.6 -35.6Z',fill:'#f2c230'},tr);
  [[-4,-19,'#e84f6a'],[4,-22,'#3d7dca'],[-6,-8,'#f2c230'],[5,-9,'#e84f6a'],[0,-14,'#ffffff']].forEach(([x,y,c],i)=>svgEl('circle',{cx:x,cy:y,r:1.5,fill:c,class:'blk'+(i%2?' b2':'')},tr));
  g=grp('patrias');              // banderines rojo, blanco y azul
  P.forEach(([x,y],i)=>{const o=at(g,x,y);svgEl('path',{d:'M-5.5 0 H5.5 L0 10Z',fill:['#d52b1e','#ffffff','#0039a6'][i%3],stroke:'#7a675b','stroke-width':.4},o)});
  // escarcha en la ventana del living (invierno)
  const fr=$('ssWin');
  if(fr) svgEl('path',{d:'M38 138 Q46 122 62 128 Q72 131 80 138Z M126 138 Q118 124 104 130 Q94 134 86 138Z M38 44 Q44 55 56 50 Q62 48 66 44Z M126 44 Q120 53 110 50 Q104 49 100 44Z',fill:'#ffffff',opacity:.6},fr);
}
// rayo: destello, trueno y la mascota se asusta (acariciarla después la calma)
function lightning(){
  const sc=$('scene');sc.classList.remove('flash');void sc.getBoundingClientRect();sc.classList.add('flash');
  setTimeout(()=>sc.classList.remove('flash'),650);
  setTimeout(()=>SND.thunder(),rnd(250,1100));
  if(!C||C.gone||B!=='idle'||game||battle||fut||hueso||tricks||visit||asleepNow()) return;
  scaredAt=performance.now();C.mood=clamp(C.mood-2);
  if(isDog(C)){act('tilt',1800);SND.whine();say('¡Auuu!',1300)}
  else{act('stalk',1800);setTimeout(()=>SND.meow('queja'),200);say('¡Qué miedo!',1300)}
}
/* ayuda de los porcentajes: al tocar uno, se abre una tarjeta con qué lo sube y qué lo baja */
let tipK='';
function tipText(k,w){const dog=!!(C&&isDog(C));return STAT_TIPS[k][w].replace(/\{caja\}/g,dog?'el patio':'el arenero').replace(/\{Caja\}/g,dog?'Patio':'Arenero')}
function tipNow(k){
  const v=Math.round(statVal(k)),dog=isDog(C),caja=dog?'el patio':'el arenero',zz=asleepNow();
  if(k==='food') return v<30?(C.bowlF<2?'tiene hambre y el plato está vacío: toca Comida.':'tiene hambre; hay comida en el plato y '+(zz?'comerá al despertar.':'irá a comer.')):v>85?'está bien comido.':'va bien. Rellena el plato cuando baje.';
  if(k==='water') return v<30?(C.bowlW<2?'tiene sed y no queda agua: toca Agua.':'tiene sed; hay agua y '+(zz?'beberá al despertar.':'irá a tomar.')):v>85?'está bien hidratado.':'va bien. Deja agua fresca en el bebedero.';
  if(k==='mood'){
    if(scaredAt&&performance.now()-scaredAt<25000) return 'se asustó con el trueno: acarícialo para calmarlo.';
    if(wetWx(wxNow())&&outdoor(roomOf(C))) return 'está afuera con lluvia: llévalo adentro.';
    if(v<40) return C.litter>65?'primero limpia '+caja+', que lo tiene de mal humor.':'está aburrido: acarícialo o juega con él.';
    return v>80?'está feliz.':'está bien. Un juego o una salida lo pone feliz.';
  }
  if(k==='energy') return zz?'está durmiendo y recuperando energía.':v<30?'está cansado: mándalo a dormir con el botón Dormir.':'tiene energía para jugar.';
  if(k==='clean') return v<40?'toca '+(dog?'Patio':'Arenero')+' para limpiarlo.':v<70?'pronto habrá que limpiar '+caja+'.':'está limpio.';
  return C.sick?'está enfermo: llévalo al veterinario.':v<60?'dale comida y agua, y llévalo a un control al veterinario.':'está sano.';
}
function toggleTip(k){tipK=tipK===k?'':k;renderTip()}
function renderTip(){
  const box=$('statTip'),ok=!!(tipK&&C&&!C.gone);
  if(!ok) tipK='';
  for(const[k] of STATS){const b=$('s_'+k);b.setAttribute('aria-expanded',String(k===tipK));b.classList.toggle('sel',k===tipK)}
  box.classList.toggle('on',ok);
  if(!ok) return;
  const l=STATS.find(x=>x[0]===tipK)[1];
  $('stipT').textContent=l+' · '+Math.round(statVal(tipK))+'%';
  $('stipUp').textContent='▲ '+tipText(tipK,'up');
  $('stipDn').textContent='▼ '+tipText(tipK,'dn');
  $('stipNow').textContent='Ahora: '+C.name+' '+tipNow(tipK);
}
let tipSp='';
function renderTipTitles(){
  const sp=C&&isDog(C)?'d':'c';if(sp===tipSp) return;tipSp=sp;
  for(const[k,l] of STATS) $('s_'+k).title=l+': '+tipText(k,'up');
}
/* secretos (easter eggs) */
function findEgg(id){
  if(!G||!has(EGGS,id)||G.eggs.includes(id)) return false;
  G.eggs.push(id);G.coins+=10;bumpCoins();setTimeout(()=>SND.coin(),250);
  const tot=Object.keys(EGGS).length;
  note('Secreto encontrado: '+EGGS[id].toLowerCase()+' (+10 monedas)');
  msg('¡Encontraste un secreto: '+EGGS[id]+'! +10 monedas ('+G.eggs.length+' de '+tot+').',5000);
  save();render();
  return true;
}
const tapsAt={};
function tapCount(k,n,ms){
  const t=performance.now(),a=(tapsAt[k]||[]).filter(x=>t-x<ms);a.push(t);
  if(a.length>=n){tapsAt[k]=[];return true}
  tapsAt[k]=a;return false;
}
function eggTap(k){
  if(!G||!C||C.gone) return;
  if(k==='ventana'&&phase(now())==='night'&&tapCount('ventana',5,6000)) shootingStar();
  else if(k==='cuadro'&&tapCount('cuadro',8,8000)) showObra();
}
let discoT=0;
function disco(){
  if(!G||!C||C.gone||battle||fut) return;
  const st=$('stage');st.classList.add('disco');clearTimeout(discoT);discoT=setTimeout(()=>st.classList.remove('disco'),8000);
  SND.party();
  if(B==='idle'&&!asleepNow()&&!game) act('happy',2400,()=>hearts(3));
  ['#e84f6a','#f2c230','#3d7dca','#3aa35b','#9b6dd6','#ffffff'].forEach((k,i)=>setTimeout(()=>sparks(rnd(40,360),rnd(40,160),k),i*300));
  if(!findEgg('disco')) msg('¡Fiesta disco en la casa de '+C.name+'!',3000);
}
function shootingStar(){
  const g=svgEl('g',{class:'shoot'},$('fx'));
  svgEl('path',{d:'M0 0 L24 -13',stroke:'#fff6c8','stroke-width':2,'stroke-linecap':'round',opacity:.75},g);
  svgEl('circle',{cx:0,cy:0,r:2.6,fill:'#ffffff'},g);
  setTimeout(()=>g.remove(),1300);
  SND.chime();
  floatText('¡Pide un deseo!',SITX,CATY-170,'#fff6c8','#1c2756',22);
  if(!findEgg('deseo')) msg('Una estrella fugaz cruzó la ventana. ¿Pediste un deseo?',3500);
}
let obraT=0;
function showObra(){
  const o=$('obra');o.textContent='';
  const k=COATS[C.coat]||COATS.naranja,dog=isDog(C);
  svgEl('rect',{x:191,y:63,width:56,height:40,fill:'#fbe7c6'},o);
  svgEl('path',{d:'M191 103 Q219 90 247 103Z',fill:'#e8c9a0'},o);
  if(dog){svgEl('ellipse',{cx:206,cy:85,rx:4.5,ry:9,fill:k.st},o);svgEl('ellipse',{cx:232,cy:85,rx:4.5,ry:9,fill:k.st},o)}
  else svgEl('path',{d:'M208 80 L210 66 L218 76Z M230 80 L228 66 L220 76Z',fill:k.fur},o);
  svgEl('circle',{cx:219,cy:85,r:12.5,fill:k.fur},o);
  svgEl('ellipse',{cx:219,cy:90,rx:6,ry:4.2,fill:k.muz},o);
  svgEl('circle',{cx:214.5,cy:83,r:1.8,fill:'#2b1d16'},o);svgEl('circle',{cx:223.5,cy:83,r:1.8,fill:'#2b1d16'},o);
  svgEl('path',{d:'M217.5 88 H220.5 L219 89.8Z',fill:k.nose},o);
  svgEl('path',{d:'M195 70 l1.4 2.6 2.6 1.4 -2.6 1.4 -1.4 2.6 -1.4 -2.6 -2.6 -1.4 2.6 -1.4Z M241 92 l1 2 2 1 -2 1 -1 2 -1 -2 -2 -1 2 -1Z',fill:'#f2c230'},o);
  clearTimeout(obraT);obraT=setTimeout(()=>{o.textContent=''},30000);
  SND.chime();
  if(!findEgg('obra')) msg('El cuadro vuelve a ser un retrato de '+C.name+' por un ratito.',3500);
}
function eggClock(){
  if(!G||G.eggs.length>=Object.keys(EGGS).length) return;
  const d=new Date(now());
  if(d.getHours()%12===11&&d.getMinutes()===11&&!G.eggs.includes('once')){findEgg('once');if(C&&!C.gone)floatText('11:11',SITX,CATY-170,'#f2c230','#6d4a35',24)}
  if(d.getMonth()===11&&d.getDate()===20&&!G.eggs.includes('aniv')){findEgg('aniv');msg('¡Hoy Gatoworld está de aniversario! Gracias por cuidar a tus peludos. +10 monedas',6000)}
}
function renderEggs(){
  const tot=Object.keys(EGGS).length,next=Object.keys(EGGS).find(k=>!G.eggs.includes(k));
  $('eggN').textContent='Secretos encontrados: '+G.eggs.length+' de '+tot+'.'+(next?' Pista: '+EGG_HINTS[next]:' ¡Los encontraste todos!');
}

/* ================= v12: ruletas, juegos de mesa, cepillado y casa interactiva ================= */
const pickW=a=>{let r=Math.random()*a.reduce((s,x)=>s+x.w,0);for(let i=0;i<a.length;i++){r-=a[i].w;if(r<0)return i}return a.length-1};
const fmtLeft=ms=>{const m=Math.ceil(ms/6e4);return m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'};
// premios (ruleta y paquete): devuelve un texto extra
function award(k){
  const c=/^c(\d+)$/.exec(k);
  if(c){const n=+c[1];G.coins+=n;bumpCoins();SND.coin();
    if(n>=50){SND.cheer();for(let i=0;i<5;i++)setTimeout(()=>sparks(rnd(60,340),rnd(40,140),['#f2c230','#e84f6a','#3d7dca'][i%3]),i*200)}
    return ''}
  if(k==='snack'){G.snacks++;SND.buy();return ' Dáselo desde Jugar.'}
  if(k==='galleta'){G.cookies++;SND.buy();return ' Regálasela al gato de un amigo.'}
  if(k==='xp'){if(C&&!C.gone)C.xp+=15;SND.trill();return ''}
  if(k==='otra'){G.spin.b++;SND.bell(2,.05);return ' ¡Gira de nuevo!'}
  return '';
}
/* --- ventana de minijuegos (ruletas, memorice, vasos) --- */
let mini=null;
function miniStop(){if(!mini)return;mini.tm.forEach(clearTimeout);mini=null}
function miniT(fn,ms){const m=mini;if(!m)return 0;const id=setTimeout(()=>{if(mini===m)fn()},ms);m.tm.push(id);return id}
function miniOpen(kind,title,p){
  openSheet('mMini');mini={kind,tm:[]};
  $('miH').textContent=title;$('miP').textContent=p;$('miBox').textContent='';$('miRes').textContent='';$('miPill').textContent='';
  const go=$('miGo');go.style.display='';go.disabled=false;go.textContent='Girar';
  return mini;
}
function miniGo(){
  const m=mini;if(!m) return;
  if(m.kind==='luck') spinLuck();
  else if(m.kind==='gwheel') spinGames();
  else if(m.done) startGame(m.kind);
}
// rueda: sectores con texto o con ícono (íconos fijos del juego, nunca texto del usuario)
function wheelSvg(items){
  const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','-112 -122 224 236');s.setAttribute('class','wheel');s.setAttribute('aria-hidden','true');
  const rot=svgEl('g',{class:'wrot'},s),n=items.length,a=2*Math.PI/n;
  items.forEach((it,i)=>{
    const a0=-Math.PI/2+i*a-a/2,a1=a0+a,P=t=>(100*Math.cos(t)).toFixed(2)+' '+(100*Math.sin(t)).toFixed(2);
    svgEl('path',{d:'M0 0 L'+P(a0)+' A100 100 0 0 1 '+P(a1)+'Z',fill:it.c,stroke:'#fff','stroke-width':2},rot);
    const g=svgEl('g',{transform:'rotate('+(i*360/n).toFixed(2)+') translate(0,-66)'},rot);
    if(it.g){const ic=svgEl('g',{transform:'translate(-13,-13) scale(1.08)',fill:'none',stroke:'#fff','stroke-width':2,'stroke-linecap':'round','stroke-linejoin':'round'},g);ic.innerHTML=GLYPH[it.g]||''}
    else{const tx=svgEl('text',{x:0,y:6,'text-anchor':'middle',fill:'#fff','font-size':it.t.length>4?13:18,'font-weight':800,'font-family':'system-ui,sans-serif'},g);tx.textContent=it.t}
  });
  svgEl('circle',{r:102,fill:'none',stroke:'#6d4a35','stroke-width':4},s);
  svgEl('circle',{r:13,fill:'#fff',stroke:'#6d4a35','stroke-width':3},s);
  svgEl('path',{d:'M-11 -118 H11 L0 -92Z',fill:'#6d4a35',stroke:'#fff','stroke-width':1.5},s);
  return s;
}
function wheelTo(i,n){
  const m=mini,seg=360/n,cur=((m.rot%360)+360)%360,want=((-i*seg)%360+360)%360;
  let d=want-cur;if(d<0)d+=360;
  m.rot+=360*5+d+rnd(-seg*.3,seg*.3);
  m.w.style.transform='rotate('+m.rot.toFixed(1)+'deg)';
}
function spinTicks(){SND.whoosh();for(let k=1;k<24;k++)miniT(()=>SND.tick(),Math.round(4200*Math.pow(k/24,2.1)))}
/* ruleta de la suerte: 1 giro gratis al día y otro si completas las 3 misiones (no se compran giros) */
const LUCK=[
 {k:'c5',t:'5',l:'5 monedas',w:24,c:'#f2c230'},
 {k:'snack',t:'Snack',l:'un snack de atún',w:14,c:'#3d7dca'},
 {k:'c10',t:'10',l:'10 monedas',w:20,c:'#e8692b'},
 {k:'xp',t:'+15 exp',l:'15 de experiencia',w:12,c:'#3aa35b'},
 {k:'c20',t:'20',l:'20 monedas',w:12,c:'#9b6dd6'},
 {k:'galleta',t:'Galleta',l:'una galleta para amigos',w:10,c:'#c4613b'},
 {k:'c50',t:'50',l:'¡50 monedas!',w:3,c:'#e84f6a'},
 {k:'otra',t:'Otra',l:'otra vuelta',w:5,c:'#2f6c80'}
];
function spinInfo(){
  const k=dayKey(now());if(!G.spin||G.spin.d!==k)G.spin={d:k,u:0,b:0};
  const M=ensureMis(),tot=1+(M&&M.b?1:0)+G.spin.b;
  return {left:Math.max(0,tot-G.spin.u),tot};
}
function openLuck(){
  if(!G||!C){openAdopt();return}
  const m=miniOpen('luck','Ruleta de la suerte','Un giro gratis cada día, y otro más si completas las 3 misiones del día.');
  m.rot=0;const w=wheelSvg(LUCK);$('miBox').appendChild(w);m.w=w.querySelector('.wrot');
  luckUI();
}
function luckUI(){
  const s=spinInfo(),go=$('miGo');
  $('miPill').textContent=s.left+(s.left===1?' giro':' giros');
  go.textContent='Girar';go.disabled=s.left<1||!!mini.spinning;
  if(s.left<1&&!mini.spinning&&!$('miRes').textContent) $('miRes').textContent='Ya no te quedan giros hoy. '+(ensureMis().b?'Vuelve mañana.':'Completa las 3 misiones para ganar otro.');
}
function spinLuck(){
  const m=mini;if(!m||m.spinning) return;
  if(spinInfo().left<1){luckUI();return}
  ac();G.spin.u++;m.spinning=true;$('miRes').textContent='Girando…';luckUI();
  const i=pickW(LUCK),p=LUCK[i];
  wheelTo(i,LUCK.length);spinTicks();mission('ruleta');save();
  miniT(()=>{
    m.spinning=false;const ex=award(p.k);
    $('miRes').textContent=(p.k==='otra'?'¡Salió otra vuelta!':'¡Te tocó '+p.l+'!')+ex;
    note('Ruleta de la suerte: '+p.l);luckUI();save();render();
  },4400);
}
/* ruleta de juegos: elige un juego al azar y lo empieza */
const WCOL=['#e8692b','#3d7dca','#3aa35b','#9b6dd6','#f2c230','#e84f6a','#2f6c80','#c4613b'];
function openSpinGames(){
  const ids=GAMES.filter(g=>gameFits(g)&&!['snack','catnip','paseo','ruleta','sorpresa','cepillo'].includes(g.id)&&(!g.need||G.own[g.need])&&!canPlay(g.id)).map(g=>g.id).sort(()=>Math.random()-.5).slice(0,8);
  if(ids.length<2){msg('Ahora no hay juegos para sortear.');return}
  const m=miniOpen('gwheel','Ruleta de juegos','¿No sabes a qué jugar? Gira y la ruleta elige por ti.');
  m.rot=0;m.ids=ids;
  const w=wheelSvg(ids.map((id,i)=>({g:id,c:WCOL[i%WCOL.length]})));$('miBox').appendChild(w);m.w=w.querySelector('.wrot');
}
function spinGames(){
  const m=mini;if(!m||m.spinning) return;
  ac();m.spinning=true;$('miGo').disabled=true;$('miRes').textContent='Girando…';
  const i=Math.floor(Math.random()*m.ids.length),id=m.ids[i],g=GAMES.find(x=>x.id===id);
  wheelTo(i,m.ids.length);spinTicks();
  miniT(()=>{$('miRes').textContent='¡Salió '+g.t+'!';SND.bell(2,.05)},4300);
  miniT(()=>{closeAll();startGame(id)},5600);
}
/* juegos de mesa: premios en monedas limitados por día */
const MINI_PRIZES=5;
function mgLeft(){const k=dayKey(now());if(!G.mg||G.mg.d!==k)G.mg={d:k,n:0};return Math.max(0,MINI_PRIZES-G.mg.n)}
function miniEnd(sc,coins,txt,name){
  const m=mini;if(!m||m.done) return;m.done=true;
  if(!C||C.gone) return;
  if(coins>0&&mgLeft()>0){G.mg.n++;G.coins+=coins;bumpCoins();setTimeout(()=>SND.coin(),200)}else coins=0;
  const gain=Math.min(24,6+sc*3),xp=2+Math.min(4,sc);
  C.mood=clamp(C.mood+gain);C.energy=clamp(C.energy-5);C.xp+=xp;
  mission('play');mission('mesa');
  if(!asleepNow()){hearts(3);SND.trill()}
  note('Jugaste '+name+' con '+C.name);
  $('miRes').textContent=txt+' Ánimo +'+gain+(coins?' y +'+coins+' monedas.':mgLeft()<=0?'. Hoy ya no quedan premios en monedas.':'.');
  const go=$('miGo');go.style.display='';go.textContent='Otra vez';go.disabled=false;
  save();render();
}
/* memorice */
const MEMO_ICONS={snack:'snack',pelota:'pelota',raton:'ratón',pluma:'pluma',hueso:'hueso',palo:'palo',concha:'concha',pina:'piña',corona:'corona',galleta:'galleta',iman:'imán',catnip:'hierba gatera'};
function openMemo(){
  const m=miniOpen('memo','Memorice','Da vuelta dos cartas: si son iguales, quedan arriba. Encuentra los 6 pares con la menor cantidad de jugadas.');
  const ic=Object.keys(MEMO_ICONS).sort(()=>Math.random()-.5).slice(0,6),deck=ic.concat(ic).sort(()=>Math.random()-.5);
  Object.assign(m,{deck,open:[],moves:0,found:0,lock:false});
  const box=document.createElement('div');box.className='memo';
  deck.forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.className='card';b.setAttribute('aria-label','Carta '+(i+1)+', boca abajo');b.innerHTML=glyph(k);b.onclick=()=>memoFlip(i,b);box.appendChild(b)});
  $('miBox').appendChild(box);$('miGo').style.display='none';memoUI();
  if(!asleepNow()) say(isDog(C)?'¡Yo miro! ¡Wuf!':'Miau, a ver…',1400);
}
function memoUI(){$('miPill').textContent=mini.moves+' jugadas · '+mini.found+'/6'}
function memoFlip(i,b){
  const m=mini;if(!m||m.kind!=='memo'||m.lock||m.done||b.classList.contains('up')||b.classList.contains('ok')) return;
  ac();b.classList.add('up');b.setAttribute('aria-label','Carta '+(i+1)+': '+MEMO_ICONS[m.deck[i]]);SND.tick();m.open.push([i,b]);
  if(m.open.length<2) return;
  m.moves++;const[[i1,b1],[i2,b2]]=m.open;m.open=[];
  if(m.deck[i1]===m.deck[i2]){
    b1.classList.replace('up','ok');b2.classList.replace('up','ok');m.found++;SND.bell(2,.04);
    if(m.found===6){
      const sc=m.moves<=9?6:m.moves<=12?4:m.moves<=16?2:1,co=m.moves<=9?10:m.moves<=13?6:3;
      miniT(()=>miniEnd(sc,co,'¡Encontraste los 6 pares en '+m.moves+' jugadas!','memorice'),500);
    }
  } else {
    m.lock=true;
    miniT(()=>{for(const[j,x] of[[i1,b1],[i2,b2]]){x.classList.remove('up');x.setAttribute('aria-label','Carta '+(j+1)+', boca abajo')}m.lock=false},850);
  }
  memoUI();
}
/* vasos: mira bajo qué vaso queda la galleta (o el hueso) */
const CUP_SVG='<svg viewBox="0 0 60 64" aria-hidden="true"><path d="M17 4h26l11 56H6z" fill="#e84f6a"/><path d="M6 58h48" stroke="#b33a50" stroke-width="5" stroke-linecap="round"/><path d="M20 16h20" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/></svg>';
function openVasos(){
  const dog=isDog(C),it=dog?'el hueso':'la galleta';
  const m=miniOpen('vasos','Vasos','Mira bajo qué vaso queda '+it+'. Los vasos se mezclan: toca el correcto. Son 5 rondas, cada una más rápida.');
  const box=document.createElement('div');box.className='cups';
  const tr=document.createElement('div');tr.className='treat';tr.innerHTML=glyph(dog?'hueso':'galleta');box.appendChild(tr);
  const cups=[0,1,2].map(i=>{const b=document.createElement('button');b.type='button';b.className='cup';b.setAttribute('aria-label','Vaso '+(i+1));b.innerHTML=CUP_SVG;b.onclick=()=>cupPick(i);box.appendChild(b);return b});
  cups.forEach((c,i)=>c.style.setProperty('--s',String(i)));
  Object.assign(m,{cups,tr,it,pos:[0,1,2],treat:1,round:0,won:0,lock:true});
  $('miBox').appendChild(box);$('miGo').style.display='none';vasosUI();
  miniT(vasosRound,500);
}
function vasosUI(){$('miPill').textContent='Ronda '+Math.min(5,mini.round+1)+'/5 · '+mini.won+' bien'}
function vasosRound(){
  const m=mini;m.lock=true;vasosUI();
  m.treat=Math.floor(Math.random()*3);
  const c=m.cups[m.treat];m.tr.style.setProperty('--s',String(m.pos[m.treat]));m.tr.classList.add('on');c.classList.add('up');
  $('miRes').textContent='Mira: '+m.it+' está aquí…';
  miniT(()=>c.classList.remove('up'),1100);
  miniT(()=>{
    m.tr.classList.remove('on');
    const n=3+m.round*2,d=Math.max(.2,.46-m.round*.06),step=Math.round(d*1000)+60;
    m.cups.forEach(x=>x.style.setProperty('--d',d+'s'));
    $('miRes').textContent='¡Se mezclan!';
    for(let k=0;k<n;k++) miniT(()=>{
      const a=Math.floor(Math.random()*3),b=(a+1+Math.floor(Math.random()*2))%3,t=m.pos[a];
      m.pos[a]=m.pos[b];m.pos[b]=t;
      m.cups[a].style.setProperty('--s',String(m.pos[a]));m.cups[b].style.setProperty('--s',String(m.pos[b]));SND.tick();
    },k*step);
    miniT(()=>{m.lock=false;$('miRes').textContent='¿Dónde quedó? Toca un vaso.'},n*step+150);
  },1700);
}
function cupPick(i){
  const m=mini;if(!m||m.kind!=='vasos'||m.lock||m.done) return;
  ac();m.lock=true;
  const ok=i===m.treat;
  m.tr.style.setProperty('--s',String(m.pos[m.treat]));m.tr.classList.add('on');
  m.cups[i].classList.add('up');if(!ok)m.cups[m.treat].classList.add('up');
  if(ok){m.won++;SND.coin();$('miRes').textContent='¡Bien! Ahí estaba.';if(!asleepNow()&&Math.random()<.5)say('¡Ñam!',900)}
  else{SND.thump();$('miRes').textContent='Estaba en otro vaso…'}
  m.round++;vasosUI();
  miniT(()=>{
    m.cups.forEach(x=>x.classList.remove('up'));m.tr.classList.remove('on');
    if(!ok||m.round>=5) miniT(()=>miniEnd(m.won,m.won*2,m.won===5?'¡Perfecto! 5 de 5.':'Acertaste '+m.won+' de 5.','vasos'),400);
    else miniT(vasosRound,500);
  },1300);
}
/* cepillado: pasa el dedo sobre la mascota */
const BRUSH_H=4;
let brush=null;
const brushLeft=c=>Math.max(0,(c.brushAt||0)+BRUSH_H*36e5-now());
function startBrush(){
  const left=brushLeft(C);
  if(left>0){msg(C.name+' ya está bien peinado. Podrás cepillarlo de nuevo en '+fmtLeft(left)+'.');return}
  catX=SITX;place();
  brush={p:0,acc:0,last:null,purr:0,ui:0,until:performance.now()+20000};B='brush';pose('');
  $('stage').classList.add('playing','brushing');
  say(isDog(C)?'¿Me vas a peinar?':'¿Cepillo? Mrrr…',1500);
  msg('Pasa el dedo (o arrastra con el mouse) sobre '+C.name+' para cepillarlo. Tienes 20 segundos.',3500);
}
function tuft(x,y){
  const k=COATS[C.coat]||COATS.naranja,p=svgEl('path',{d:'M'+x.toFixed(1)+' '+y.toFixed(1)+' q3 -5 6 0 q-3 3 -6 0',fill:k.fur,stroke:k.st,'stroke-width':.5,class:'tuft'},$('fx'));
  p.style.setProperty('--tx',rnd(-16,16).toFixed(0)+'px');setTimeout(()=>p.remove(),1000);
}
function brushMove(e){
  if(!brush||!C) return;
  if(e.pointerType==='mouse'&&!(e.buttons&1)) return;
  const q=scenePoint(e);if(!q) return;
  if(!(Math.abs(q.x-catX)<50&&q.y>CATY-125&&q.y<CATY+6)){brush.last=null;return}
  if(brush.last){
    const d=Math.hypot(q.x-brush.last.x,q.y-brush.last.y);
    if(d<60){brush.p=Math.min(100,brush.p+d/8);brush.acc+=d;if(brush.acc>30){brush.acc=0;tuft(q.x,q.y)}}
  }
  brush.last={x:q.x,y:q.y};
  const t=performance.now();
  if(t>brush.purr){brush.purr=t+2200;if(isDog(C))SND.pant(1);else SND.purr(1.4);pose('happy')}
  if(brush.p>=100) endBrush();
  else if(t>brush.ui){brush.ui=t+250;renderStatus()}
}
function endBrush(cancel){
  if(!brush) return;
  const b=brush;brush=null;$('stage').classList.remove('playing','brushing');
  if(B==='brush'){B='idle';pose('')}
  if(cancel||!C||C.gone) return;
  if(b.p<25){msg('Casi no alcanzaste a cepillarlo. Inténtalo de nuevo desde Jugar.');render();return}
  const full=b.p>=100,md=Math.round(4+10*Math.min(1,b.p/100)),hp=full?4:2;
  C.mood=clamp(C.mood+md);C.health=clamp(C.health+hp);C.brushAt=now();C.xp+=3;
  mission('brush');hearts(4);
  if(isDog(C)){SND.pant(1.5);say('¡Qué rico! ¡Wuf!',1600)}else{SND.purr(2);say('Prrrr… más',1600)}
  note('Cepillaste a '+C.name);
  msg((full?'¡Quedó brillante! ':'Buen cepillado. ')+'Ánimo +'+md+' y salud +'+hp+'.',4500);
  save();render();
}
/* radio del living: suena una melodía original y la mascota baila */
let radio=null;
const TUNE=[[523,.3],[659,.3],[784,.3],[880,.3],[784,.45],[659,.15],[587,.6],[659,.3],[784,.3],[659,.3],[523,.3],[587,.45],[494,.15],[523,.6]];
function radioToggle(){
  if(radio){radioOff(true);return}
  radio={n:0};$('scene').classList.add('radioon');
  const play=()=>{if(!radio)return;if(radio.n++>=3){radioOff();return}SND.tune(TUNE)};
  play();radio.ivl=setInterval(play,5300);
  radio.notes=setInterval(()=>{if(radio&&C&&roomOf(C)==='living')floatText(Math.random()<.5?'♪':'♫',rnd(292,330),104,'#6d4a35','#fff',16)},650);
  C.mood=clamp(C.mood+5);
  const c=C;
  moveTo(250,()=>{
    if(!radio||C!==c) return;
    busy(15000);let i=0;
    radio.dance=setInterval(()=>{if(radio&&B==='busy'&&C===c)pose(['happy','tilt','roll','happy'][i++%4])},1300);
    say(isDog(C)?'¡A bailar! ¡Wuf!':'¡Mi canción!',1500);
  });
  note(C.name+' bailó con la radio');
}
function radioOff(byUser){
  if(!radio) return;
  clearInterval(radio.ivl);clearInterval(radio.notes);clearInterval(radio.dance);radio=null;
  $('scene').classList.remove('radioon');
  if(B==='busy'){pose('');B='idle'}
  if(byUser) msg('Apagaste la radio.',2000);
}
/* paquete sorpresa: una vez al día llega un paquete al living */
const PKG=[{k:'c10',l:'10 monedas',w:30},{k:'c20',l:'20 monedas',w:20},{k:'c30',l:'30 monedas',w:7},{k:'snack',l:'un snack de atún',w:18},{k:'galleta',l:'una galleta para amigos',w:12},{k:'xp',l:'15 de experiencia',w:13}];
let pkgShown=false;
function pkgTick(){
  if(!G) return;
  const k=dayKey(now());
  if(!G.pkg||G.pkg.d!==k){G.pkg={d:k,at:now()+rnd(3,25)*6e4,o:false};save()}
  const show=!!(C&&!C.gone&&!G.pkg.o&&now()>=G.pkg.at);
  if(show===pkgShown) return;
  pkgShown=show;$('scene').classList.toggle('pkgon',show);
  if(show){SND.door();note('Llegó un paquete sorpresa');if(!game&&!battle&&!fut)msg('¡Ding dong! Llegó un paquete sorpresa'+(roomOf(C)==='living'?'. Tócalo para abrirlo.':' al living.'),5000)}
}
function openPkg(){
  if(!pkgShown||!G||!G.pkg) return;
  ac();G.pkg.o=true;pkgShown=false;$('scene').classList.remove('pkgon');
  const p=PKG[pickW(PKG)],ex=award(p.k);
  sparks(26,238,'#f2c230');setTimeout(()=>sparks(26,238,'#e84f6a'),200);
  if(C&&!C.gone&&B==='idle'&&!asleepNow()&&roomOf(C)==='living'){
    const d=isDog(C);moveTo(66,()=>act(d?'bat':'pounce',900,()=>{SND.thump();say(d?'¡Lo abro yo! ¡Wuf!':'¡Una caja! ¿Es para mí?',1600)}));
  }
  note('Abriste un paquete sorpresa: '+p.l);
  msg('¡Abriste el paquete! Traía '+p.l+'.'+ex,5000);
  save();render();
}
let lampOff=false;

/* ================= v13: baño, comedero de pájaros y atrapa golosinas ================= */
/* --- atrapa golosinas: caen premios; lo tóxico (chocolate para perros, cebolla para gatos) resta --- */
const GOL_MS=25000;
function golDraw(k,dog){
  const g=svgEl('g',{class:'gol'},$('bubbles'));
  if(k==='t'){
    if(dog){svgEl('rect',{x:-7,y:-2.6,width:14,height:5.2,fill:'#f4e6c8'},g);for(const[x,y]of[[-7,-2.6],[-7,2.6],[7,-2.6],[7,2.6]])svgEl('circle',{cx:x,cy:y,r:3,fill:'#f4e6c8',stroke:'#b89a6a','stroke-width':.8},g)}
    else{svgEl('path',{d:'M-9 0 C-4 -6 4 -6 7 0 C4 6 -4 6 -9 0Z',fill:'#7fb0d8',stroke:'#4a7aa6','stroke-width':1},g);svgEl('path',{d:'M7 0 l6 -5 v10z',fill:'#7fb0d8',stroke:'#4a7aa6','stroke-width':1},g);svgEl('circle',{cx:-4,cy:-1,r:1,fill:'#1a120d'},g)}
  } else if(k==='g'){
    svgEl('path',{d:'M0 -10 L2.9 -3.6 L9.5 -3.1 L4.5 1.4 L6 8 L0 4.5 L-6 8 L-4.5 1.4 L-9.5 -3.1 L-2.9 -3.6Z',fill:'#f2c230',stroke:'#c9971a','stroke-width':1},g);
  } else if(dog){
    svgEl('rect',{x:-8,y:-6,width:16,height:12,rx:2,fill:'#6b3f22',stroke:'#4a2a14','stroke-width':1},g);svgEl('path',{d:'M-8 0 H8 M-2.7 -6 V6 M2.7 -6 V6',stroke:'#8a5a33','stroke-width':1},g);
  } else {
    svgEl('path',{d:'M0 -8 C6 -4 8 4 0 8 C-8 4 -6 -4 0 -8Z',fill:'#c9a0d8',stroke:'#8e5aa6','stroke-width':1},g);svgEl('path',{d:'M0 -8 l-2 -4 M0 -8 l2 -4',stroke:'#3aa35b','stroke-width':1.4,'stroke-linecap':'round'},g);
  }
  return g;
}
function golTick(t){
  const g=game,dog=isDog(C),prog=1-Math.max(0,g.end-t)/GOL_MS;
  if(t>g.next&&t<g.end-1200){
    g.next=t+900-450*prog+rnd(-120,120);
    const r=Math.random(),k=r<.12?'g':r<.3+.1*prog?'b':'t',x=rnd(30,370);
    const it={el:golDraw(k,dog),k,x,y:-14,vy:(70+90*prog)*rnd(.85,1.15)};
    it.el.style.transform='translate('+x.toFixed(1)+'px,-14px)';g.items.push(it);
  }
  if(t>g.stun){
    const d=g.tx-catX,step=Math.min(Math.abs(d),40);
    if(step>2){catX+=Math.sign(d)*step;place();cat.classList.add('walk');g.arrive=t+200}
  }
  for(const it of g.items.slice()){
    it.y+=it.vy*.12;it.el.style.transform='translate('+it.x.toFixed(1)+'px,'+it.y.toFixed(1)+'px)';
    if(it.y>=CATY-95&&it.y<=CATY-30&&Math.abs(it.x-catX)<36){golCatch(it);continue}
    if(it.y>292){it.el.remove();g.items.splice(g.items.indexOf(it),1)}
  }
  msg('Golosinas: '+g.score+' puntos · quedan '+Math.max(0,Math.ceil((g.end-t)/1000))+' s',400);
}
function golCatch(it){
  const g=game;it.el.remove();g.items.splice(g.items.indexOf(it),1);
  if(it.k==='b'){
    g.score=Math.max(0,g.score-2);g.stun=performance.now()+1200;pose('annoyed');SND.hiss();
    if(!g.warned){g.warned=true;say(isDog(C)?'¡Chocolate no! Es tóxico para los perros':'¡Cebolla no! Es tóxica para los gatos',2200)}
    floatText('-2',it.x,it.y-10,'#e84f6a','#fff',16);
    setTimeout(()=>{if(game===g)pose('')},1100);return;
  }
  const n=it.k==='g'?3:1;g.score+=n;SND.chomp();
  if(n===3){SND.coin();sparks(it.x,it.y,'#f2c230')}
  floatText('+'+n,it.x,it.y-10,'#f2c230','#6d4a35',16);
}
function golMove(e){
  if(!game||game.id!=='golos') return;
  if(e.pointerType==='mouse'&&!(e.buttons&1)) return;
  const q=scenePoint(e);if(q) game.tx=Math.max(30,Math.min(370,q.x));
}
/* --- baño: enjabonar, enjuagar con la ducha y sacudirse --- */
const BATH_H=12;
let bath=null,tubB=null,tubF=null,foamG=null,showerG=null;
const bathLeft=c=>Math.max(0,(c.bathAt||0)+BATH_H*36e5-now());
function buildTub(){
  const par=cat.parentNode;
  tubB=svgEl('g',{id:'tubB',class:'tub'});par.insertBefore(tubB,cat);
  svgEl('ellipse',{cx:0,cy:-30,rx:62,ry:11,fill:'#dfe7ee',stroke:'#c9d3dc','stroke-width':2},tubB);
  svgEl('ellipse',{cx:0,cy:-29,rx:55,ry:8,fill:'#a9d8f2'},tubB);
  tubF=svgEl('g',{id:'tubF',class:'tub'});par.insertBefore(tubF,vis.nextSibling);
  svgEl('path',{d:'M-62 -30 A62 11 0 0 0 62 -30 L58 -2 Q56 6 46 6 H-46 Q-56 6 -58 -2Z',fill:'#f4f6f9',stroke:'#c9d3dc','stroke-width':2},tubF);
  svgEl('path',{d:'M-50 -12 Q0 -4 50 -12',fill:'none',stroke:'#ffffff','stroke-width':3,'stroke-linecap':'round',opacity:.8},tubF);
  for(const x of[-44,44]) svgEl('circle',{cx:x,cy:8,r:4,fill:'#c4a35a'},tubF);
  foamG=svgEl('g',{id:'foam'});par.insertBefore(foamG,tubF.nextSibling);
  showerG=svgEl('g',{id:'shower'});par.insertBefore(showerG,foamG.nextSibling);
  svgEl('path',{d:'M0 -300 V-158',stroke:'#9aa6b0','stroke-width':4},showerG);
  svgEl('path',{d:'M-13 -150 Q0 -164 13 -150Z',fill:'#b8c2cb',stroke:'#7d8a96','stroke-width':1.5},showerG);
}
function startBath(){
  const left=bathLeft(C);
  if(left>0){msg(C.name+' ya está limpio. Próximo baño en '+fmtLeft(left)+'.');return}
  if(!tubB) buildTub();
  catX=SITX;place();B='bath';pose('');
  bath={ph:'jabon',p:0,acc:0,last:null,ui:0,snd:0,f0:1,until:performance.now()+45000};
  for(const e of[tubB,tubF,foamG,showerG]) e.setAttribute('transform','translate('+SITX+','+CATY+')');
  foamG.textContent='';tubB.classList.add('on');tubF.classList.add('on');foamG.classList.add('on');showerG.classList.remove('on');
  $('stage').classList.add('playing','brushing');
  SND.pour();
  if(isDog(C)){SND.bark('corto');say('¡Baño! ¡Wuf wuf!',1500);hearts(2)}
  else{pose('annoyed');say('¿Agua? ¡Nooo!',1600);setTimeout(()=>{if(bath&&bath.ph==='jabon')pose('')},1500)}
  msg('Paso 1 de 2: pasa el dedo sobre '+C.name+' para enjabonarlo.',4000);
}
function drip(x){
  const l=svgEl('line',{x1:x.toFixed(1),y1:CATY-144,x2:(x-1).toFixed(1),y2:CATY-136,stroke:'#7cc7ef','stroke-width':2,'stroke-linecap':'round',class:'drip'},$('fx'));
  setTimeout(()=>l.remove(),520);
}
function bathMove(e){
  if(!bath||!C||bath.ph==='seca') return;
  if(e.pointerType==='mouse'&&!(e.buttons&1)) return;
  const q=scenePoint(e);if(!q) return;
  if(bath.ph==='agua') showerG.setAttribute('transform','translate('+Math.max(30,Math.min(370,q.x)).toFixed(1)+','+CATY+')');
  if(!(Math.abs(q.x-catX)<55&&q.y>CATY-130&&q.y<CATY+6)){bath.last=null;return}
  if(bath.last){const d=Math.hypot(q.x-bath.last.x,q.y-bath.last.y);if(d<60){bath.p=Math.min(100,bath.p+d/7);bath.acc+=d}}
  bath.last={x:q.x,y:q.y};
  const t=performance.now();
  if(bath.ph==='jabon'){
    if(bath.acc>22){
      bath.acc=0;
      if(foamG.childNodes.length<34) svgEl('circle',{cx:(q.x-catX+rnd(-6,6)).toFixed(1),cy:(Math.min(-34,q.y-CATY)+rnd(-6,6)).toFixed(1),r:rnd(3.5,8).toFixed(1),fill:'#ffffff',stroke:'#bfe6ff','stroke-width':1,class:'suds'},foamG);
      if(t>bath.snd){bath.snd=t+450;SND.pop()}
    }
    if(bath.p>=100){
      bath.ph='agua';bath.p=0;bath.f0=Math.max(1,foamG.childNodes.length);
      showerG.setAttribute('transform','translate('+catX+','+CATY+')');showerG.classList.add('on');SND.pour();
      msg('Paso 2 de 2: pasa el dedo con la ducha para enjuagar la espuma.',4000);
      if(!isDog(C)) say('Mrrr…',1000);
    }
  } else {
    if(bath.acc>14){
      bath.acc=0;drip(Math.max(30,Math.min(370,q.x)));
      if(t>bath.snd){bath.snd=t+700;SND.pour()}
      const keep=Math.ceil(bath.f0*(1-bath.p/100));
      while(foamG.childNodes.length>keep){const c=foamG.childNodes[Math.floor(Math.random()*foamG.childNodes.length)];c.remove()}
    }
    if(bath.p>=100){foamG.textContent='';dryOff()}
  }
  if(bath&&t>bath.ui){bath.ui=t+250;renderStatus()}
}
function dryOff(){
  bath.ph='seca';showerG.classList.remove('on');pose('');
  cat.classList.add('shake');SND.whoosh();setTimeout(()=>SND.whoosh(),350);
  for(let i=0;i<10;i++) setTimeout(()=>sparks(catX+rnd(-40,40),CATY-rnd(30,90),'#bfe6ff'),i*90);
  say(isDog(C)?'¡Sacudón!':'¡Fff! Listo…',1200);
  setTimeout(()=>endBath(),1300);
}
function endBath(cancel){
  if(!bath) return;
  const b=bath;bath=null;
  for(const e of[tubB,tubF,foamG,showerG]) if(e) e.classList.remove('on');
  if(foamG) foamG.textContent='';
  $('stage').classList.remove('playing','brushing');cat.classList.remove('shake');
  if(B==='bath'){B='idle';pose('')}
  if(cancel||!C||C.gone) return;
  if(b.ph!=='seca'){msg('El baño quedó a medias. Inténtalo de nuevo desde Jugar.');render();return}
  const dog=isDog(C),fleas=C.sick==='pulgas',md=dog?12:3;
  C.health=clamp(C.health+8);C.mood=clamp(C.mood+md);C.xp+=4;C.bathAt=now();
  if(fleas){C.sick='';C.sickH=0;note('El baño le quitó las pulgas a '+C.name)}
  mission('bano');hearts(3);
  if(dog) SND.bark('corto');else SND.purr(1.5);
  note('Bañaste a '+C.name);
  msg('¡Quedó limpiecito! Salud +8 y ánimo +'+md+'.'+(fleas?' ¡Y se le fueron las pulgas!':'')+(dog?'':' A los gatos no les encanta el agua, pero quedó suave.'),6000);
  save();render();
}
/* --- comedero de pájaros del jardín: aves chilenas (dibujo original) --- */
const SEED_H=6;
const BIRDS=[
 {id:'chincol',n:'Chincol',a:'un',w:24,b:'#8a6a4a',h:'#8f8f8f',c:'#c7743a',k:'#3a2a22'},
 {id:'zorzal',n:'Zorzal',a:'un',w:20,b:'#8a7a5a',h:'#7a6a4a',c:'#e7dcc0',k:'#f2c230'},
 {id:'diuca',n:'Diuca',a:'una',w:16,b:'#8e98a4',h:'#7a8592',c:'#ffffff',k:'#5a5a5a'},
 {id:'chercan',n:'Chercán',a:'un',w:14,b:'#a07850',h:'#8a6440',c:'#d8b88a',k:'#3a2a22',s:.8},
 {id:'loica',n:'Loica',a:'una',w:10,b:'#6b5a48',h:'#5a4a3a',c:'#d52b1e',k:'#d8d0c0'},
 {id:'tordo',n:'Tordo',a:'un',w:8,b:'#2a2a2a',h:'#1a1a1a',c:'#3a3a3a',k:'#111111'},
 {id:'picaflor',n:'Picaflor',a:'un',w:8,b:'#2f9a5a',h:'#3aa35b',c:'#e8692b',k:'#222222',s:.7,hv:true}
];
const BIRD=Object.fromEntries(BIRDS.map(b=>[b.id,b]));
const seedsOn=()=>!!(G&&G.seedAt&&now()-G.seedAt<SEED_H*36e5&&now()>=G.seedAt);
let birdNext=0;const birdsOn=[];
function fillSeeds(){
  if(seedsOn()){
    moveTo(214,()=>act('tilt',2000,()=>say(isDog(C)?'¿Pájaros? ¡Los espero!':'Espero a los pajaritos…',1500)));
    msg('El comedero ya tiene semillas. Espera a que lleguen los pájaros.',3000);return;
  }
  G.seedAt=now();SND.kibble();$('scene').classList.add('seeds');
  note('Llenaste el comedero de pájaros');
  msg('Llenaste el comedero con semillas: ¡pronto llegarán pájaros! Duran '+SEED_H+' horas.',4500);
  birdNext=performance.now()+rnd(3000,6000);save();
}
function drawBird(sp,par){
  const s=svgEl('g',{transform:'scale('+(sp.s||1)+')'},par);
  svgEl('path',{d:'M-7 -8 l-7 -3 1 5z',fill:sp.b},s);
  svgEl('ellipse',{cx:0,cy:-7,rx:8,ry:5.5,fill:sp.b},s);
  svgEl('ellipse',{cx:3,cy:-6,rx:4.5,ry:4,fill:sp.c},s);
  svgEl('path',{d:'M-4 -9 q5 -6 9 -1 q-5 3 -9 1z',fill:sp.h,opacity:.9,class:'bw2'},s);
  const h=svgEl('g',{class:'bh'},s);
  svgEl('circle',{cx:6,cy:-13,r:4,fill:sp.h},h);
  svgEl('circle',{cx:7.4,cy:-13.8,r:.9,fill:'#111'},h);
  svgEl('path',{d:sp.hv?'M9.6 -13 l9 .8 -9 1z':'M9.6 -13.4 l4 1.2 -4 1.4z',fill:sp.k},h);
  if(!sp.hv) svgEl('path',{d:'M-1 -2 v2.4 M2 -2 v2.4',stroke:'#6d4a35','stroke-width':.9},s);
}
function birdTick(){
  const t=performance.now();
  const ok=!!(G&&C&&!C.gone&&roomOf(C)==='jardin'&&seedsOn()&&phase(now())!=='night'&&!wetWx(wxNow())&&!game&&!battle&&!fut&&B!=='walk');
  if(!ok){if(birdsOn.length)birdsOn.slice().forEach(b=>birdLeave(b,true));birdNext=Math.max(birdNext,t+rnd(3000,6000));return}
  if(t>birdNext&&birdsOn.length<2){birdNext=t+rnd(12000,22000);birdCome()}
}
function birdCome(){
  const sp=BIRDS[pickW(BIRDS)],fromL=Math.random()<.5,slot=birdsOn.some(b=>b.slot===0)?1:0;
  const px=slot?272:250,py=sp.hv?124:138;
  const g=svgEl('g',{class:'bird'+(sp.hv?' hover':'')},$('birds')),f=svgEl('g',{transform:fromL?'':'scale(-1,1)'},g);
  drawBird(sp,f);
  g.style.transform='translate('+(fromL?-30:430)+'px,'+rnd(20,70).toFixed(0)+'px)';
  g.getBoundingClientRect();
  g.style.transform='translate('+px+'px,'+py+'px)';
  const b={g,f,sp,slot,id:0};b.id=setTimeout(()=>birdLand(b),1900);birdsOn.push(b);
}
function birdLand(b){
  if(!birdsOn.includes(b)) return;
  b.g.classList.add('peck');SND.chirp();
  const sp=b.sp;
  if(!G.aves.includes(sp.id)){
    G.aves.push(sp.id);G.coins+=5;bumpCoins();setTimeout(()=>SND.coin(),300);
    note('Ave nueva en el comedero: '+sp.n.toLowerCase()+' (+5 monedas)');
    msg('¡Llegó '+sp.a+' '+sp.n.toLowerCase()+' al comedero! Ave nueva para el álbum: +5 monedas ('+G.aves.length+' de '+BIRDS.length+').',5000);
    save();
  } else if(Math.random()<.5) msg('Llegó '+sp.a+' '+sp.n.toLowerCase()+' a comer semillas.',3000);
  mission('aves');
  let stay=rnd(6000,11000);
  if(C&&B==='idle'&&!asleepNow()){
    if(isDog(C)){act('tilt',1500,()=>{SND.bark('corto');say('¡Guau! ¡Un pájaro!',1200)});stay=Math.min(stay,1800)}
    else moveTo(222,()=>act('tilt',2200,()=>{SND.trill();say('¡Ek-ek-ek!',1400)}));
  }
  b.id=setTimeout(()=>birdLeave(b),stay);
}
function birdLeave(b,instant){
  const i=birdsOn.indexOf(b);if(i<0) return;
  birdsOn.splice(i,1);clearTimeout(b.id);
  if(instant){b.g.remove();return}
  const toL=Math.random()<.5;
  b.f.setAttribute('transform',toL?'scale(-1,1)':'');
  b.g.classList.remove('peck');b.g.classList.add('fly');
  b.g.style.transform='translate('+(toL?-40:440)+'px,'+rnd(-10,40).toFixed(0)+'px)';
  SND.chirp();setTimeout(()=>b.g.remove(),2000);
}
function renderAves(){
  const box=$('aveList');box.textContent='';
  for(const sp of BIRDS){
    const s=document.createElement('span'),i=document.createElement('i'),seen=G.aves.includes(sp.id);
    i.className='bdot';i.style.setProperty('--bc',sp.c==='#ffffff'?sp.b:sp.c);
    s.className=seen?'':'no';s.append(i,document.createTextNode(seen?sp.n:'¿?'));box.appendChild(s);
  }
}

/* ================= v14: huerto, disfraces de temporada y retos entre amigos ================= */
/* --- disfraces --- */
function seaOn(sea,t){
  if(has(SEASONS,sea)) return seasonOf(t)===sea;
  if(sea==='halloween'){const d=new Date(t),m=d.getMonth(),n=d.getDate();return (m===9&&n>=20)||(m===10&&n<=2)}
  return festOf(t)===sea;
}
// si lo usa en su temporada, una vez al día se pone feliz
function czBonus(id){
  if(!C||C.gone||!has(ITEM,id)||!seaOn(ITEM[id].sea,now())) return;
  const k=dayKey(now());if(C.czD===k) return;
  C.czD=k;C.mood=clamp(C.mood+6);
  if(!asleepNow()){hearts(3);SND.trill()}
  note(C.name+' estrenó su '+ITEM[id].t.toLowerCase());
  msg('¡A '+C.name+' le encanta su disfraz de temporada! Ánimo +6.',4000);save();
}
/* --- huerto del jardín (uno por partida) --- */
const CROPS=[
 {id:'gatera',n:'Hierba gatera',h:3,p:10,y:2,fr:'#9b6dd6',d:'A los gatos les encanta: se revuelcan felices (+20 ánimo).'},
 {id:'zanahoria',n:'Zanahoria',h:5,p:8,y:3,fr:'#e8692b',d:'Crujiente: +10 comida y +4 salud.'},
 {id:'frutilla',n:'Frutilla',h:6,p:12,y:3,fr:'#e8453c',d:'Dulce: +6 comida y +12 ánimo.'},
 {id:'girasol',n:'Girasol',h:8,p:10,y:1,fr:'#f2c230',d:'Sus pepitas llenan el comedero de pájaros y vendes el resto: +20 monedas.'}
];
const CROP=Object.fromEntries(CROPS.map(c=>[c.id,c]));
const PLOTS=3,WET_H=8,PLOTX=[74,106,138],PLOTY=286,MAXRETO=3;
function hNew(){return {p:Array.from({length:PLOTS},()=>({s:'',g:0,t:0,w:0})),c:{}}}
function fixHuerto(h,t){
  const d=hNew();
  if(!h||typeof h!=='object'||Array.isArray(h)) return d;
  if(Array.isArray(h.p)) h.p.slice(0,PLOTS).forEach((q,i)=>{
    if(q&&typeof q==='object'&&has(CROP,q.s)) d.p[i]={s:q.s,g:num(q.g,0,0,CROP[q.s].h*36e5),t:num(q.t,t,0,t+864e8),w:num(q.w,0,0,t+864e8)};
  });
  if(h.c&&typeof h.c==='object'&&!Array.isArray(h.c)) for(const c of CROPS) if(c.id!=='girasol'&&has(h.c,c.id)){const v=Math.floor(num(h.c[c.id],0,0,99));if(v)d.c[c.id]=v}
  return d;
}
const cropFrac=q=>q.s?Math.min(1,q.g/(CROP[q.s].h*36e5)):0;
const cropDry=(q,tn)=>!(q.w&&tn>=q.w&&tn-q.w<WET_H*36e5);
// crece solo mientras la tierra está regada (la lluvia también riega)
function grow(q,tn){
  if(!q.s) return;
  if(tn>q.t&&q.w){
    const a=Math.max(q.t,q.w),b=Math.min(tn,q.w+WET_H*36e5);
    if(b>a) q.g=Math.min(CROP[q.s].h*36e5,q.g+(b-a));
  }
  q.t=tn;
}
let hSig='';
function huertoTick(){
  if(!G) return;
  const tn=now(),rain=wetWx(wxNow());
  for(const q of G.huerto.p){grow(q,tn);if(q.s&&rain&&cropFrac(q)<1)q.w=tn}
  const sig=G.huerto.p.map(q=>q.s+':'+Math.floor(cropFrac(q)*3)+(cropFrac(q)>=1?'R':cropDry(q,tn)?'D':'')).join('|');
  if(sig!==hSig){hSig=sig;drawHuerto()}
}
function drawHuerto(){
  const box=$('huerto');if(!box||!G) return;
  box.textContent='';
  const tn=now();
  G.huerto.p.forEach((q,i)=>{
    const fr=cropFrac(q),dry=q.s&&fr<1&&cropDry(q,tn);
    const g=svgEl('g',{'data-int':'huerto',class:'plot'+(dry?' dry':'')+(q.s&&fr>=1?' ready':''),transform:'translate('+PLOTX[i]+','+PLOTY+')'},box);
    svgEl('rect',{x:-15,y:-3,width:30,height:11,rx:3,fill:'#7a4e2c'},g);
    svgEl('ellipse',{cx:0,cy:-3,rx:14,ry:3.4,fill:q.s&&!dry?'#4a2c17':'#8a5a34'},g);
    if(!q.s){svgEl('path',{d:'M-3 -4 h6 M0 -7 v6',stroke:'#f4e6c8','stroke-width':1.4,'stroke-linecap':'round',opacity:.7},g);return}
    const c=CROP[q.s],pl=svgEl('g',{class:'pl'},g),st=fr>=1?3:Math.floor(fr*3);
    const lf='#4f9e3a';
    if(st===0){svgEl('path',{d:'M0 -3 v-4 M0 -6 q-4 -3 -6 0 q3 2 6 0z M0 -6 q4 -3 6 0 q-3 2 -6 0z',stroke:lf,fill:lf,'stroke-width':1},pl);return}
    const tall=q.s==='girasol'?(st===1?14:st===2?24:30):(st===1?8:12);
    svgEl('path',{d:'M0 -3 V'+(-3-tall),stroke:'#3f8a2e','stroke-width':2,'stroke-linecap':'round'},pl);
    for(let k=0;k<(st>=2?3:2);k++){const y=-6-k*(tall/3);svgEl('path',{d:'M0 '+y+' q-7 -4 -9 1 q5 2 9 -1z M0 '+(y-2)+' q7 -4 9 1 q-5 2 -9 -1z',fill:lf},pl)}
    if(st===3){
      const top=-3-tall;
      if(q.s==='girasol'){
        for(let a=0;a<8;a++){const r=a*Math.PI/4;svgEl('ellipse',{cx:(Math.cos(r)*5).toFixed(1),cy:(top+Math.sin(r)*5).toFixed(1),rx:3,ry:1.8,fill:c.fr,transform:'rotate('+(a*45)+' '+(Math.cos(r)*5).toFixed(1)+' '+(top+Math.sin(r)*5).toFixed(1)+')'},pl)}
        svgEl('circle',{cx:0,cy:top,r:3.6,fill:'#6d4a35'},pl);
      } else if(q.s==='zanahoria'){
        svgEl('path',{d:'M-4 -3 l4 6 l4 -6z',fill:c.fr},pl);svgEl('path',{d:'M-8 -3 l3 5 l3 -5z M2 -3 l3 5 l3 -5z',fill:c.fr,opacity:.85},pl);
      } else if(q.s==='frutilla'){
        for(const [x,y] of [[-7,-6],[6,-8],[-2,-11]]) svgEl('path',{d:'M'+x+' '+y+' q-3 0 -2.4 3 q1 3 2.4 4 q1.4 -1 2.4 -4 q.6 -3 -2.4 -3z',fill:c.fr},pl);
      } else {
        for(const x of [-5,0,5]) svgEl('ellipse',{cx:x,cy:top-1+(x?3:0),rx:1.8,ry:3.6,fill:c.fr},pl);
      }
    }
  });
}
function huertoSum(){
  if(!G) return '';
  const P=G.huerto.p,ready=P.filter(q=>q.s&&cropFrac(q)>=1).length,grow=P.filter(q=>q.s&&cropFrac(q)<1).length,emp=P.filter(q=>!q.s).length;
  return 'Huerto del jardín: '+(ready?ready+' listo'+(ready>1?'s':'')+' para cosechar, ':'')+(grow?grow+' creciendo, ':'')+(emp?emp+' vacío'+(emp>1?'s':''):'').replace(/, $/,'')+'.';
}
let hPick=-1;
function openHuerto(){
  if(!G||!C){openAdopt();return}
  hPick=-1;$('hoRes').textContent='';renderHuerto();openSheet('mHuerto');
}
function hLeft(q,tn){
  const ms=CROP[q.s].h*36e5-q.g;
  return fmtLeft(ms);
}
function renderHuerto(){
  const has_=C&&C.house.rooms.includes('jardin'),tn=now();
  $('huCoins').textContent=G.coins+' monedas';
  $('huP').textContent=has_?'Planta, riega y cosecha. Cada riego dura '+WET_H+' horas; si llueve, se riega solo. Las plantas crecen solo con la tierra húmeda.':'El huerto está en el jardín. Amplía la casa de '+C.name+' con un jardín (en Casa) para usarlo.';
  const ul=$('hoList');ul.textContent='';
  if(has_) G.huerto.p.forEach((q,i)=>{
    const li=document.createElement('li'),gl=document.createElement('span'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bt=document.createElement('button');
    gl.className='gl';gl.innerHTML=glyph(q.s||'huerto');tx.className='tx';bt.type='button';bt.className='bt';
    if(!q.s){
      b.textContent='Parcela '+(i+1)+': vacía';s.textContent=hPick===i?'Elige qué plantar aquí abajo.':'Elige una semilla para plantar.';
      bt.textContent=hPick===i?'Cancelar':'Plantar';bt.onclick=()=>{hPick=hPick===i?-1:i;renderHuerto()};
    } else {
      const c=CROP[q.s],fr=cropFrac(q),dry=cropDry(q,tn);
      b.textContent='Parcela '+(i+1)+': '+c.n;
      if(fr>=1){s.textContent='¡Lista para cosechar!';bt.textContent='Cosechar';bt.onclick=()=>harvest(i)}
      else{
        s.textContent=Math.floor(fr*100)+'% · '+(dry?'¡Tiene sed! No crece hasta que la riegues.':'Regada: tiene agua para '+fmtLeft(q.w+WET_H*36e5-tn)+'. Le faltan '+hLeft(q,tn)+' de crecer.');
        bt.textContent=dry?'Regar':'Regada';bt.disabled=!dry;bt.onclick=()=>waterPlot(i);
      }
    }
    tx.append(b,s);li.append(gl,tx,bt);ul.appendChild(li);
    if(hPick===i&&!q.s) for(const c of CROPS){
      const l2=document.createElement('li'),g2=document.createElement('span'),t2=document.createElement('span'),b2=document.createElement('b'),s2=document.createElement('small'),p2=document.createElement('button');
      l2.className='sub';g2.className='gl';g2.innerHTML=glyph(c.id);t2.className='tx';
      b2.textContent=c.n;s2.textContent=c.d+' Crece en '+c.h+' horas regada.'+(c.id==='gatera'&&isDog(C)?' (A los perros no les interesa.)':'');
      p2.type='button';p2.className='bt';p2.textContent=c.p+' monedas';p2.disabled=G.coins<c.p;p2.onclick=()=>plant(i,c.id);
      t2.append(b2,s2);l2.append(g2,t2,p2);ul.appendChild(l2);
    }
  });
  const cu=$('hoCrop');cu.textContent='';
  const items=CROPS.filter(c=>G.huerto.c[c.id]>0);
  $('hoCL').classList.toggle('on',items.length>0);
  for(const c of items){
    const li=document.createElement('li'),gl=document.createElement('span'),tx=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small'),bt=document.createElement('button');
    gl.className='gl';gl.innerHTML=glyph(c.id);tx.className='tx';
    b.textContent=c.n+' × '+G.huerto.c[c.id];s.textContent=c.d;
    bt.type='button';bt.className='bt';bt.textContent='Dar a '+C.name;bt.onclick=()=>giveCrop(c.id);
    tx.append(b,s);li.append(gl,tx,bt);cu.appendChild(li);
  }
}
function plotGo(i,fn){
  if(C&&!C.gone&&roomOf(C)==='jardin'&&B==='idle'&&!asleepNow()) moveTo(PLOTX[i]+34,()=>act('tilt',1600,fn));
  else if(fn) fn();
}
function plant(i,id){
  const q=G.huerto.p[i],c=CROP[id];if(!q||q.s||!c) return;
  if(G.coins<c.p){$('hoRes').textContent='No te alcanza para esa semilla.';return}
  G.coins-=c.p;bumpCoins();
  G.huerto.p[i]={s:id,g:0,t:now(),w:wetWx(wxNow())?now():0};
  hPick=-1;SND.kibble();note('Plantaste '+c.n.toLowerCase()+' en el huerto');
  $('hoRes').textContent='Plantaste '+c.n.toLowerCase()+'. '+(G.huerto.p[i].w?'Está lloviendo: ya quedó regada.':'Ahora riégala para que crezca.');
  hSig='';huertoTick();save();render();renderHuerto();
}
function waterPlot(i){
  const q=G.huerto.p[i];if(!q||!q.s||cropFrac(q)>=1) return;
  grow(q,now());q.w=now();SND.pour();mission('riego');
  for(let k=0;k<3;k++) setTimeout(()=>sparks(PLOTX[i],PLOTY-10,'#7fc8f8'),k*220);
  note('Regaste el huerto');
  $('hoRes').textContent='¡Regada! Crece durante las próximas '+WET_H+' horas.';
  plotGo(i,()=>say(isDog(C)?'¡Agua! ¿Puedo cavar?':'Mmm, tierra mojada…',1400));
  hSig='';huertoTick();save();renderHuerto();
}
function harvest(i){
  const q=G.huerto.p[i];if(!q||!q.s||cropFrac(q)<1) return;
  const c=CROP[q.s];G.huerto.p[i]={s:'',g:0,t:0,w:0};
  if(C&&!C.gone) C.xp+=3;
  let t;
  if(c.id==='girasol'){
    G.coins+=20;bumpCoins();SND.coin();G.seedAt=now();$('scene').classList.add('seeds');
    t='Cosechaste un girasol: llenaste el comedero de pájaros con sus pepitas y vendiste el resto (+20 monedas).';
  } else {
    G.huerto.c[c.id]=Math.min(99,(G.huerto.c[c.id]||0)+c.y);SND.trill();
    t='Cosechaste '+c.y+' '+(c.id==='gatera'?'ramitos de hierba gatera':c.id==='zanahoria'?'zanahorias':'frutillas')+'. Dá'+(c.id==='gatera'?'selos':'selas')+' a '+C.name+' cuando quieras.';
  }
  sparks(PLOTX[i],PLOTY-14,c.fr);sparks(PLOTX[i],PLOTY-14,'#f2c230');
  mission('cosecha');note('Cosechaste '+c.n.toLowerCase()+' del huerto');
  $('hoRes').textContent=t;
  plotGo(i,()=>{hearts(2)});
  hSig='';huertoTick();save();render();renderHuerto();
}
function giveCrop(id){
  const c=CROP[id];if(!c||!(G.huerto.c[id]>0)) return;
  const why=canPlay('snack');if(why){$('hoRes').textContent=why;return}
  if(id==='gatera'&&isDog(C)){$('hoRes').textContent='A los perros no les interesa la hierba gatera. Guárdala para un gato.';return}
  G.huerto.c[id]--;if(!G.huerto.c[id]) delete G.huerto.c[id];
  closeAll();endGame(true);endVisit(true);clearTimeout(mt);
  if(catY!==CATY){catY=CATY;place()}
  if(id==='gatera'){
    busy(5200);pose('roll');SND.trill();setTimeout(()=>SND.purr(2.4),1000);
    let n=0;const iv=setInterval(()=>{hearts(1);if(++n>4)clearInterval(iv)},900);
    setTimeout(()=>{pose('');B='idle';C.mood=clamp(C.mood+20);note(C.name+' se revolcó en la hierba gatera del huerto');save();render()},5000);
  } else {
    busy(2800);pose('snack');SND.chomp();setTimeout(()=>SND.chomp(),900);
    setTimeout(()=>{
      pose('');B='idle';
      if(id==='zanahoria'){C.food=clamp(C.food+10);C.health=clamp(C.health+4)}
      else{C.food=clamp(C.food+6);C.mood=clamp(C.mood+12)}
      hearts(3);if(isDog(C))SND.bark('corto');else SND.trill();
      note(C.name+' se comió '+(id==='zanahoria'?'una zanahoria':'una frutilla')+' del huerto');save();render();
    },2600);
  }
  save();
}
/* --- retos entre amigos (sin servidor: un código con nivel y ataques) --- */
function retoCode(){return 'RETO1.'+b64e(JSON.stringify({v:1,p:G.pid,n:C.name,c:C.coat,w:C.wear,u:C.num,l:levelOf(C),m:C.moves}))}
function retoCount(){const k=dayKey(now());if(G.rDay!==k){G.rDay=k;G.rWins=0}return G.rWins}
function makeReto(){
  if(!G||!C||C.gone) return;
  $('retoTxt').value=location.origin+location.pathname+'#reto='+retoCode();
  $('retoOut').classList.add('on');SND.pop();
}
const FDMG={zarpazo:[8,12],bola:[6,10],laser:[14,20],sonico:[10,14],meteoro:[22,30],triple:[12,21],bigotes:[12,16],ovillazo:[18,24],mordisco:[15,20],excavar:[20,26],cola:[16,24]};
const FHEAL={ronroneo:[15,22],siesta:[26,34],aullido:[18,24]};
function startReto(f){
  closeAll();
  const why=canPlay('arena');if(why){msg(why);return}
  if(C.energy<20){msg(C.name+' necesita al menos 20 de energía para pelear.');return}
  if(!f||!f.l){msg('Pídele a tu amigo un código de reto.');return}
  endGame(true);endVisit(true);clearTimeout(mt);pose('');catY=CATY;
  const lv=levelOf(C),emax=40+f.l*8,pmax=40+lv*8;
  battle={F:f,E:{id:'amigo',n:f.n,m:[]},T:null,name:f.n,elv:f.l,boss:false,ehp:emax,emax,php:pmax,pmax,cd:{},fcd:{},conf:0,weak:0,stun:0,guard:0,busy:true,lv};
  showIntro(battle);
  B='battle';catX=BATX;cat.classList.add('run','walk');place();setTimeout(()=>cat.classList.remove('walk'),650);
  dressUp(vis,f.c,f.w,'.v-',f.u);
  vis.classList.remove('happy','bat','cookie','pounce','hit','lunge','ko');
  vis.style.transition='none';vis.style.transform='translate(440px,'+CATY+'px)';vis.getBoundingClientRect();vis.style.transition='';
  vis.classList.add('on');
  setTimeout(()=>{if(battle&&battle.F===f)vis.style.transform='translate('+ENX+'px,'+CATY+'px)'},30);
  $('battleBox').classList.add('on');$('stage').classList.add('fight');
  SND.whoosh();
  blog('¡Reto contra '+f.n+' (nivel '+f.l+')! Es una pelea amistosa: nadie queda herido. Elige un superpoder.');
  setTimeout(()=>{if(battle&&battle.F===f){battle.busy=false;renderBattle()}},2600);
  renderBattle();
  try{$('battleBox').scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
}
function friendMoves(b){
  const f=b.F,dog=isDogCoat(f.c);
  return POWERS.filter(p=>p.lv<=f.l).concat(f.m.map(id=>MOVE[id]).filter(m=>m&&(m.sp==='d')===dog&&m.lv<=f.l));
}
function friendTurn(){
  const b=battle;if(!b) return;
  for(const k in b.fcd) if(b.fcd[k]>0) b.fcd[k]--;
  const all=friendMoves(b).filter(p=>!(b.fcd[p.id]>0));
  const heals=all.filter(p=>FHEAL[p.id]),hits=all.filter(p=>FDMG[p.id]);
  let p=null;
  if(b.ehp<b.emax*.4&&heals.length&&Math.random()<.75) p=heals[Math.floor(Math.random()*heals.length)];
  else if(hits.length){hits.sort((x,y)=>FDMG[y.id][1]-FDMG[x.id][1]);p=Math.random()<.6?hits[0]:hits[Math.floor(Math.random()*hits.length)]}
  if(!p) p=POWERS[0];
  if(p.cd) b.fcd[p.id]=p.cd;
  const nm=(isDogCoat(b.F.c)&&DOG_POWERS[p.id])||p.t;
  vis.classList.add('lunge');SND.whoosh();
  setTimeout(()=>{
    vis.classList.remove('lunge');
    if(battle!==b) return;
    if(FHEAL[p.id]){
      const h=ri(FHEAL[p.id][0],FHEAL[p.id][1])+(b.elv-1);b.ehp=Math.min(b.emax,b.ehp+h);
      sparks(ENX,CATY-60,'#7fd17f');SND.heal();blog(b.name+' usó '+nm+' y recuperó '+h+'.');finishTurn();return;
    }
    if(Math.random()<.1){blog(b.name+' usó '+nm+', pero '+C.name+' lo esquivó.');finishTurn();return}
    let d=ri(FDMG[p.id][0],FDMG[p.id][1])+Math.floor((b.elv-1)*1.2);
    if(b.weak>0){d=Math.round(d*.6);b.weak--}
    let gd='';if(b.guard>0){b.guard--;d=Math.round(d*.35);gd=' (se protegió)'}
    b.php=Math.max(0,b.php-d);cat.classList.add('hurt');SND.hit();setTimeout(()=>cat.classList.remove('hurt'),450);
    if(p.id==='laser'||p.id==='bigotes') beam(ENX,CATY-87,catX+14,CATY-60);else claws(catX+6,CATY-60);
    blog(b.name+' usó '+nm+': '+C.name+' recibió '+d+' de daño'+gd+'.');
    finishTurn();
  },420);
}
function endReto(b,won,fled){
  const f=b.F;
  const leave=ms=>setTimeout(()=>{if(battle||visit)return;vis.style.transform='translate(440px,'+CATY+'px)';setTimeout(()=>{if(!battle&&!visit)vis.classList.remove('on','ko','hit','lunge')},1300)},ms||0);
  addFs(f,5);
  if(fled){
    leave();C.energy=clamp(C.energy-3);note(C.name+' dejó el reto con '+f.n);msg('Dejaron el reto. ¡Otra vez será!');
  } else if(won){
    vis.classList.add('ko');setTimeout(()=>{if(!battle&&!visit)vis.classList.remove('on','ko')},1200);
    f.rw=Math.min(9999,(f.rw||0)+1);
    const lv0=levelOf(C),xp=10+2*b.elv;C.xp+=xp;C.mood=clamp(C.mood+10);C.energy=clamp(C.energy-10);
    let extra='';
    if(retoCount()<MAXRETO){G.rWins++;const coins=8+2*b.elv;G.coins+=coins;bumpCoins();floatText('+'+coins,catX,CATY-150,'#f2c230','#6d4a35',18);extra=' +'+coins+' monedas.'}
    else extra=' (Hoy ya cobraste '+MAXRETO+' premios de retos.)';
    SND.win();setTimeout(()=>SND.cheer(),500);hearts(4);
    const lv1=levelOf(C);if(lv1>lv0) extra+=' ¡Subió a nivel '+lv1+'!';
    note(C.name+' le ganó el reto a '+f.n);
    msg('¡'+C.name+' le ganó a '+f.n+'! +'+xp+' de experiencia.'+extra+' Mándale tu código de reto para la revancha.',8000);
  } else {
    leave(900);f.rl=Math.min(9999,(f.rl||0)+1);
    C.xp+=6;C.mood=clamp(C.mood-3);C.energy=clamp(C.energy-10);
    SND.sad();note(f.n+' le ganó el reto a '+C.name);
    msg(f.n+' ganó esta vez (+6 de experiencia). Era amistoso: '+C.name+' no quedó herido. ¡Pide la revancha!',8000);
  }
  mission('reto');
  B='idle';moveTo(SITX,()=>{B='idle'});save();render();
}
$('mkReto').onclick=makeReto;
$('cpReto').onclick=()=>copyText('retoTxt',$('cpReto'));
$('shReto').onclick=()=>shareText('retoTxt','¡Te reto a una batalla en Gatoworld!');

/* --- pantalla completa (iPhone no lo permite en el navegador: ahí se agrega a la pantalla de inicio) --- */
{
  const el=document.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen,isF=()=>document.fullscreenElement||document.webkitFullscreenElement;
  const app=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
  if(req&&!app&&(document.fullscreenEnabled||document.webkitFullscreenEnabled)) $('fsBtn').classList.add('on');
  $('fsBtn').onclick=()=>{
    try{const r=isF()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):req.call(el);if(r&&r.catch)r.catch(()=>{})}catch(e){}
  };
  const lab=()=>{const t=isF()?'Salir de pantalla completa':'Pantalla completa';$('fsBtn').title=t;$('fsBtn').setAttribute('aria-label',t)};
  document.addEventListener('fullscreenchange',lab);document.addEventListener('webkitfullscreenchange',lab);
}
/* --- cuenta de Google ---
   El botón propio lleva a /auth/google/start (servidor/sesion.mjs) y vuelve con una sesión en una cookie que este código no puede leer.
   No depende del script de Google: se ve siempre. Si el servidor aún no tiene ese flujo configurado, se usa el botón oficial de Google.
   El ID de cliente es público, no es un secreto. */
const GOOGLE_ID='841234034229-pefpa5ivridd98699rd75qdj5sq30mo8.apps.googleusercontent.com';
// solo en el sitio principal: el servidor vive ahí y no se aceptan otros orígenes
const G_ON=!!GOOGLE_ID&&/^(gatoworld\.netlify\.app|gatoworld\.pages\.dev|localhost|127\.0\.0\.1)$/.test(location.hostname);
// Google no permite entrar desde el navegador interno de otras apps
const G_INAPP=/FBAN|FBAV|FB_IAB|Instagram|BytedanceWebview|musical_ly|TikTok|Snapchat|\bLine\//i.test(navigator.userAgent);
const G_API='/api/partida',G_SES='/api/sesion',G_MARK='criaGato.g',G_HINT='criaGato.ses',G_MAX=400000,G_EACH=300000,G_PL=['','2','3'];
let gReady=false,gLoading=false,gSes=false,gFlow=null,gRev=0,gSync=false,gBusy=false,gPend=null,gDelAt=0,gLast='';
const gLS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';if(v)localStorage.setItem(k,String(v));else localStorage.removeItem(k)}catch(e){}return ''};
// marca: última versión que este dispositivo guardó o cargó
const gMark=v=>{if(v===undefined)return Math.floor(num(+gLS(G_MARK),0,0,2e9));gLS(G_MARK,v||'');return 0};
const gAlive=()=>gSes;
function gSay(t){for(const p of G_PL)$('gMsg'+(p||'')).textContent=t}
// aviso en la pantalla principal para quien aún no entra; «ahora no» lo oculta 7 días
const G_NO='criaGato.gno';
let gShown=false,gBad=false,gChk=0;
function gBar(){
  const t=+gLS(G_NO)||0;
  $('gBar').classList.toggle('on',!!(G&&G.cats.length)&&!gAlive()&&!gLS(G_HINT)&&!(t>Date.now()-6048e5&&t<=Date.now()));
  $('gBarT').textContent=!G_ON?'Guarda tu partida con Google en el sitio principal':gMark()?'Vuelve a entrar con Google para seguir guardando':'Entra con Google y guarda tu partida';
}
$('gGo').onclick=()=>{openSet();$('gBox').scrollIntoView({block:'center'})};
$('gNo').onclick=()=>{gLS(G_NO,Date.now());gBar()};
/* botón propio */
for(const p of G_PL){
  $('gOwn'+p).onclick=e=>{
    if(gBusy){e.preventDefault();return}
    if(navigator.onLine===false){e.preventDefault();gSay('No tienes conexión. Tu partida sigue guardada en este dispositivo; vuelve a intentarlo cuando tengas internet.');return}
    if(G&&G.cats.length) save(); // la partida queda guardada aquí antes de salir a Google
    gSay('Abriendo Google…');
  };
  $('gCop'+p).onclick=()=>{
    const t=location.origin+'/',b=$('gCop'+p),ok=()=>{b.textContent='¡Copiado!';setTimeout(()=>{b.textContent='Copiar enlace'},2500)},no=()=>gSay('Copia esta dirección: '+location.host);
    try{navigator.clipboard.writeText(t).then(ok,no)}catch(e){no()}
  };
}
/* botón oficial de Google: solo mientras el servidor no tenga el ingreso por redirección. Si en 4 segundos no se ve, ofrece reintentar */
const gSee=()=>G_PL.some(p=>[...$('gBtn'+p).querySelectorAll('iframe,button')].some(e=>e.offsetHeight>20));
function gDraw(){
  if(gFlow!==false||gAlive()) return;
  gShown=false;gBad=false;gUI();
  if(gReady) for(const p of G_PL){const e=$('gBtn'+p);if(e.offsetParent) window.google.accounts.id.renderButton(e,{type:'standard',theme:'outline',size:'large',text:'continue_with',shape:'pill',locale:'es-419',width:Math.max(200,Math.min(300,Math.floor(e.clientWidth)||240))})}
  const t0=Date.now();clearInterval(gChk);
  gChk=setInterval(()=>{
    if(gAlive()){clearInterval(gChk);return}
    if(gSee()){clearInterval(gChk);gShown=true;gUI()}
    else if(Date.now()-t0>4000) gFailBtn();
  },200);
}
function gFailBtn(){clearInterval(gChk);gBad=true;gUI();gSay('No pudimos mostrar el botón de Google. Revisa tu conexión o si un bloqueador lo impide para este sitio.')}
for(const p of G_PL) $('gTry'+p).onclick=()=>{gSay('');gLoad()};
function gUI(){
  const a=gAlive(),v=G_ON&&!a,of=v&&!G_INAPP&&gFlow===false;
  $('gBox').classList.add('on');$('gBox2').classList.toggle('on',G_ON);$('gAlt').hidden=G_ON;$('gP').hidden=!G_ON;
  for(const p of G_PL){
    $('gApp'+p).hidden=!(v&&G_INAPP);
    $('gOwn'+p).hidden=!v||G_INAPP||gFlow===false;
    $('gBtn'+p).hidden=!of||gBad;$('gWait'+p).hidden=!of||gShown||gBad;$('gTry'+p).hidden=!of||!gBad;
  }
  gBar();
  $('gIn').hidden=!a||!!gPend;$('gIn').disabled=gBusy;
  $('gOn').classList.toggle('on',a);$('gAsk').classList.toggle('on',!!gPend);
}
// menú para iniciar sesión al abrir el juego; «jugar sin cuenta» lo oculta 7 días, salvo a quien ya guardaba en su cuenta
const G_SKIP='criaGato.gmenu',logOn=()=>$('mLogin').classList.contains('on');
function logWant(){
  if(!G_ON||gAlive()||gLS(G_HINT)||(G&&G.cats.length&&(/^#(amigo|regalo|reto)=/.test(location.hash)||getPending()))) return false;
  if(gMark()) return true;
  const t=+gLS(G_SKIP)||0;
  return !(t>Date.now()-6048e5&&t<=Date.now());
}
function openLogin(){
  const back=!!gMark();
  $('lgH').textContent=back?'¡Hola de nuevo!':'Inicia sesión';
  $('lgP').textContent=back?'Entra con Google para seguir guardando tu partida en tu cuenta.':'Entra con Google para guardar tu partida y seguirla en otro teléfono o computador.';
  openSheet('mLogin');gUI();gLoad();$('lgH').focus();
}
// lo que toca después del menú: adoptar, la dedicatoria o jugar
function logNext(){if(!G||!G.cats.length)openAdopt();else if(hiPending())openHi();else closeAll()}
function logSkip(){gLS(G_SKIP,Date.now());logNext()}
function logDone(){if(gPend&&G&&G.cats.length){openSet();$('gBox').scrollIntoView({block:'center'})}else{logNext();if(!gPend&&G&&G.cats.length)msg('¡Listo! Tu partida se guarda en tu cuenta.')}}
$('lgNo').onclick=logSkip;
// la biblioteca de Google se carga solo si hace falta su botón
function gLoad(){
  if(!G_ON||G_INAPP||gAlive()||gFlow!==false) return;
  gDraw();
  if(gReady||gLoading) return;
  gLoading=true;
  const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;
  s.onload=()=>{
    gLoading=false;
    try{
      const id=window.google.accounts.id;
      id.initialize({client_id:GOOGLE_ID,callback:gGot,ux_mode:'popup',auto_select:false});
      gReady=true;gSay('');gDraw();
    }catch(e){gFailBtn()}
  };
  s.onerror=()=>{gLoading=false;s.remove();gFailBtn()};
  document.head.appendChild(s);
}
async function gFetch(u,o,ms){ // la cabecera Date trae la hora del servidor
  const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||20000);
  try{const r=await fetch(u,{credentials:'same-origin',cache:'no-store',signal:c.signal,...o}),h=Date.parse(r.headers.get('date'));if(h>0)srvOff=h-Date.now();return r}finally{clearTimeout(t)}
}
// el comprobante del botón oficial se canjea enseguida por la sesión propia; no se guarda en ninguna parte
function gGot(r){
  const t=r&&r.credential;
  if(typeof t!=='string'||t.length>4096||!/^[\w-]+\.[\w-]+\.[\w-]+$/.test(t)){gSay('No se completó el ingreso con Google.');return}
  gSay('Entrando…');
  gRun(async()=>{
    const q=await gFetch(G_SES,{method:'POST',headers:{Authorization:'Bearer '+t}});
    if(!q.ok) throw new Error(String(q.status));
    gOpen();await gCompare();
  });
}
function gOpen(){gSes=true;setTimeout(()=>{if(G&&G.pz.p.length&&gSync&&!gPend)pzEnvia()},4000);gSync=false;gLS(G_HINT,'1')}
// al abrir el juego: ¿hay sesión? Si la hay, trae o compara la partida
const G_ING={cancelado:'Cancelaste el ingreso con Google. Puedes intentarlo de nuevo cuando quieras.',vencido:'El ingreso tardó demasiado o se abrió en otra ventana. Inténtalo de nuevo.',error:'Google no pudo confirmar tu ingreso. Inténtalo de nuevo en un momento.',config:''};
async function gBoot(){
  if(!G_ON) return;
  const k=new URLSearchParams(location.search).get('ingreso');
  if(k!==null) try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}
  let r=null;
  try{const q=await gFetch(G_SES,{method:'GET'},9000);if(q.ok)r=await q.json()}catch(e){}
  if(r) gFlow=r.flujo===true;
  if(r&&r.dentro===true){
    gOpen();await gRun(gCompare);
    if(gPend&&G&&G.cats.length&&!logOn()&&!$('mSet').classList.contains('on')){openSet();$('gBox').scrollIntoView({block:'center'})}
    else if(k==='ok'&&!gPend&&gSync&&G&&G.cats.length) msg('¡Listo! Entraste y tu partida se guarda en tu cuenta.');
    return;
  }
  if(r&&gLS(G_HINT)) gLS(G_HINT,''); // la sesión terminó
  gUI();
  if(k&&k!=='ok'||r&&!document.querySelector('.modal.on')&&logWant()) openLogin();else gLoad();
  if(k==='ok') gSay('Tu navegador no guardó la sesión. Revisa que permita cookies para este sitio.');
  else if(k&&has(G_ING,k)&&G_ING[k]) gSay(G_ING[k]);
  else if(!r&&navigator.onLine===false) gSay('Sin conexión. Puedes seguir jugando: tu partida se guarda en este dispositivo.');
}
async function gApi(m,body,u){
  const r=await gFetch(u||G_API,{method:m,body,headers:body?{'Content-Type':'application/json'}:{},keepalive:!!body&&body.length<20000});
  if(r.status===401){gSes=false;gLS(G_HINT,'')}
  if(!r.ok) throw new Error(String(r.status));
  return r.status===204?null:await r.json();
}
function gFail(e){
  const k=e&&e.message;
  gSay(k==='401'?'Tu sesión terminó. Vuelve a entrar con Google para seguir guardando.':k==='413'?'Tu partida es demasiado grande para guardarla en tu cuenta. Sigue guardada en este dispositivo.':'No se pudo guardar en tu cuenta. Tu partida sigue guardada en este dispositivo.');
}
async function gRun(fn){if(gBusy)return;gBusy=true;gUI();try{await fn()}catch(e){gFail(e)}finally{gBusy=false;gUI();if(!gAlive()&&($('gBox').offsetParent||logOn())&&!gBad){const m=$('gMsg').textContent;gLoad();gSay(m)}if(logOn()&&gAlive()&&gSync)logDone()}}
const gRevOf=o=>o&&Number.isInteger(o.rev)&&o.rev>=0&&o.rev<=2e9?o.rev:-1;
async function gSend(){
  save();
  const d=JSON.stringify(G),o=await gApi('PUT','{"rev":'+gRev+',"datos":'+d+'}'),v=gRevOf(o);
  if(v<1) throw new Error('respuesta');
  gRev=v;gMark(v);gSync=true;gLast=d;
  gSay('Partida guardada en tu cuenta a las '+new Date().toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit',hour12:false})+'. Se guarda sola mientras juegas.');
}
// compara la partida de la cuenta con la de este dispositivo; nunca reemplaza una sin preguntar
async function gCompare(){
  const o=await gApi('GET'),v=gRevOf(o),mine=!!(G&&G.cats.length);
  if(v<0) throw new Error('respuesta');
  gPend=null;gRev=v;
  if(!v){if(mine)await gSend();else{gSync=true;gSay('Entraste, pero esta cuenta aún no tiene una partida guardada. Adopta una mascota y se guardará sola.')}return}
  if(mine&&gMark()===v){await gSend();return}
  let g=null;try{g=fixGame(o.datos)}catch(e){}
  if(g&&!g.cats.length) g=null;
  gSync=true;
  if(g&&!mine){gApply(g);return}
  gPend={g};
  const d=x=>x.cats.map(c=>c.name).join(', ')+', '+x.coins+' monedas';
  $('gUse').disabled=!g;
  $('gAskP').textContent=g?'Tienes dos partidas. En tu cuenta: '+d(g)+', guardada el '+new Date(g.saved).toLocaleString('es-CL',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:false})+'. En este dispositivo: '+d(G)+'. ¿Cuál quieres seguir? La otra se reemplaza.':'La partida guardada en tu cuenta no se puede leer. Puedes reemplazarla con la de este dispositivo.';
  gSay('Elige qué partida seguir.');
}
function gApply(g){
  if(!g) return;
  G=g;gPend=null;gMark(gRev);
  closeAll();catchUp();checkDaily();chipSig='';frameSig='';hSig='';showActive();save();render(true);renderRelBanner();
  gSay('Partida de tu cuenta cargada. Se guarda sola mientras juegas.');note('Partida cargada desde tu cuenta');msg('¡Listo! Cargaste la partida de tu cuenta.');
}
const gPush=()=>gRun(async()=>{
  if(!G||!G.cats.length) return;
  try{await gSend()}catch(e){
    // otro dispositivo guardó algo más nuevo: pregunta en vez de pisarlo
    if(e.message!=='409') throw e;
    gMark(0);await gCompare();if(gPend)msg('Tu partida cambió en otro dispositivo. Abre Ajustes para elegir cuál seguir.',7000);
  }
});
$('gIn').onclick=()=>{if(gAlive()&&!gPend){if(gSync)gPush();else gRun(gCompare)}};
$('gUse').onclick=()=>{if(gPend&&gPend.g&&!gBusy){gApply(gPend.g);gUI()}};
$('gKeep').onclick=()=>{if(gPend&&!gBusy)gRun(async()=>{try{await gSend();gPend=null}catch(e){if(e.message!=='409')throw e;gMark(0);await gCompare()}})};
function gLeave(t){
  try{window.google.accounts.id.disableAutoSelect()}catch(e){}
  gSes=false;gLS(G_HINT,'');gPend=null;gSync=false;gRev=0;gLast='';gMark(0);gUI();gLoad();gSay(t);
}
$('gOut').onclick=()=>gRun(async()=>{try{await gApi('DELETE','',G_SES)}catch(e){if(e.message!=='401'){gSay('No se pudo cerrar la sesión: revisa tu conexión e inténtalo de nuevo.');return}}gLeave('Cerraste la sesión. Tu partida sigue en este dispositivo.')});
$('gDel').onclick=()=>{
  if(gBusy) return;
  if(Date.now()-gDelAt>6000){gDelAt=Date.now();gSay('Toca otra vez para borrar la partida de tu cuenta. No se puede deshacer; la de este dispositivo queda igual.');return}
  gDelAt=0;gRun(async()=>{await gApi('DELETE');gLeave('Borramos la partida de tu cuenta. La de este dispositivo sigue aquí.')});
};
const gAuto=()=>{if(gAlive()&&gSync&&!gPend&&!gBusy&&G&&JSON.stringify(G)!==gLast)gPush()};
setInterval(()=>{if(!document.hidden)gAuto()},G_EACH);
document.addEventListener('visibilitychange',()=>{if(document.hidden)gAuto()});

/* ================= arranque ================= */
// gotas y copos del clima (se dibujan una vez; el CSS los muestra según el clima)
function buildWx(){
  const A={out:[-20,420,-30,'drop','flake'],w:[36,140,30,'dropw','flakew'],w2:[41,140,36,'dropw','flakew']};
  document.querySelectorAll('#scene .wxfx').forEach(g=>{
    const k=A[g.getAttribute('data-k')],n=Math.min(60,+g.getAttribute('data-n')||0),snow=g.classList.contains('wxs'),tt=g.getAttribute('data-t');
    if(!k) return;
    if(tt==='leaf'||tt==='petal'){
      const cs=tt==='leaf'?['#d9822b','#c4513b','#e0a83a']:['#f7a8c4','#ffffff','#f9c6d8'];
      for(let i=0;i<n;i++){
        const x=rnd(k[0],k[1]).toFixed(1),y=rnd(k[2]-30,k[2]).toFixed(1);
        const e=svgEl('path',{d:tt==='leaf'?'M'+x+' '+y+' c3 1.5 4 5 0 8 c-4 -3 -3 -6.5 0 -8Z':'M'+x+' '+y+' c2 -2 5 0 3 3 c-2 2 -4 0 -3 -3Z',fill:cs[i%3],opacity:.92,class:'leaf'},g);
        e.style.animationDelay=(-rnd(0,9)).toFixed(2)+'s';e.style.animationDuration=rnd(8,11).toFixed(2)+'s';
      }
      return;
    }
    for(let i=0;i<n;i++){
      const x=rnd(k[0],k[1]);
      const e=snow?svgEl('circle',{cx:x.toFixed(1),cy:k[2],r:rnd(1.4,2.8).toFixed(1),fill:'#ffffff',opacity:.9,class:k[4]},g)
                 :svgEl('line',{x1:x.toFixed(1),y1:k[2],x2:(x-2.4).toFixed(1),y2:k[2]+11,stroke:'#cfe6f7','stroke-width':1.4,'stroke-linecap':'round',opacity:.8,class:k[3]},g);
      e.style.animationDelay=(-rnd(0,snow?7:.8)).toFixed(2)+'s';
      if(!snow) e.style.animationDuration=rnd(.6,.9).toFixed(2)+'s';
    }
  });
}
function start(){
  buildStats();buildWx();buildSeasons();
  G=fixGame(loadLocal());
  if(G){catchUp();checkDaily()}
  showActive();
  render(true);
  if(logWant()) openLogin();
  else logNext();
  readHash();
  if(G&&C&&!C.gone){const pend=getPending();if(pend) setTimeout(()=>autoUse(pend),700)}
  loadNewsCache();renderNewsDot();renderRelBanner();setTimeout(()=>fetchNews(false),1500);
  setInterval(()=>{if(!document.hidden)fetchNews(false)},15*60*1000);
  setInterval(tick,1000);
  setTimeout(blink,2000);setTimeout(earTwitch,5000);
  gUI();gBoot();swStart();
}
/* --- service worker: deja abrir el juego sin conexión y avisa cuando hay una versión nueva --- */
function swStart(){
  if(!('serviceWorker' in navigator)||location.protocol!=='https:') return;
  navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&typeof e.data.v==='string'&&e.data.v!==APP_VERSION)$('verBar').classList.add('on')});
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{
    let t=Date.now();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-t>36e5){t=Date.now();r.update().catch(()=>{})}});
  }).catch(()=>{});
}
$('verGo').onclick=()=>{save();location.reload()};
start();
}
