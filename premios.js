// Valores de los premios de los minijuegos nuevos. Este archivo lo usan el juego y el servidor: cambia aquí y cambia en ambos.
// max: monedas que puede dar un premio como máximo · dia: cuántos se cobran por día
export const PREMIOS={
  gol:   {max:40, dia:5, ganar:{barrio:12,estadio:20,clasico:30}, empatar:5, record:10},
  liga:  {max:30, dia:5, ganar:20, empatar:8, perder:3},
  titulo:{max:400,dia:3, liga:200, continental:400, sur:300, avanzar:40}
};
