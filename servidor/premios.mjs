// Premios en monedas de quien juega con cuenta: el servidor revisa el valor, el tope del día y que cada uno se cobre una sola vez.
import {PREMIOS} from '../premios.js';
import {crearTabla} from './tabla.mjs';

const TABLA=`CREATE TABLE IF NOT EXISTS premios(
  sub text NOT NULL CHECK (length(sub) BETWEEN 1 AND 255),
  clave text NOT NULL CHECK (length(clave) BETWEEN 1 AND 60),
  tipo text NOT NULL, monedas integer NOT NULL, dia date NOT NULL DEFAULT CURRENT_DATE,
  PRIMARY KEY(sub,clave))`;
export function crearPremios({db,hechas}){
  const listo=crearTabla(db,hechas,'premios',TABLA);
  return {
    // devuelve las monedas otorgadas; 0 si ya se cobró o si se llegó al tope de hoy
    async cobrar(sub,c){
      const t=c&&typeof c.tipo==='string'&&Object.hasOwn(PREMIOS,c.tipo)?PREMIOS[c.tipo]:null;
      if(!t||typeof c.clave!=='string'||!/^[\w:-]{4,60}$/.test(c.clave)||!Number.isInteger(c.monedas)||c.monedas<1||c.monedas>t.max) return null;
      await listo();
      const r=await db.query(`WITH hoy AS (SELECT count(*) n FROM premios WHERE sub=$1 AND tipo=$3 AND dia=CURRENT_DATE)
        INSERT INTO premios(sub,clave,tipo,monedas) SELECT $1,$2,$3,$4 FROM hoy WHERE n<$5 ON CONFLICT DO NOTHING RETURNING monedas`,[sub,c.clave,c.tipo,c.monedas,t.dia]);
      if(r.rows[0]) return {monedas:r.rows[0].monedas};
      // ya: cuánto se registró antes con esa clave, por si la respuesta anterior se perdió en el camino
      const y=await db.query('SELECT monedas FROM premios WHERE sub=$1 AND clave=$2',[sub,c.clave]);
      return y.rows[0]?{monedas:0,ya:y.rows[0].monedas}:{monedas:0};
    },
    async borrar(sub){await listo();await db.query('DELETE FROM premios WHERE sub=$1',[sub])}
  };
}
