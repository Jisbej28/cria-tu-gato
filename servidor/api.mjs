// Guarda una partida por persona. Google confirma quién es (ver sesion.mjs) y aquí se revisa esa sesión en cada llamada.
// Solo se guarda el identificador de Google (sub) y la partida: ni correo, ni nombre, ni foto.
import {crearSesiones} from './sesion.mjs';
import {crearTabla} from './tabla.mjs';
import {crearPremios} from './premios.mjs';

export const MAX_BYTES=400000;
const TABLA=`CREATE TABLE IF NOT EXISTS partidas(
  sub text PRIMARY KEY CHECK (length(sub) BETWEEN 1 AND 255),
  datos jsonb NOT NULL,
  rev integer NOT NULL DEFAULT 1,
  guardada timestamptz NOT NULL DEFAULT now())`;

// lee el cuerpo sin aceptar más bytes que el máximo, diga lo que diga Content-Length
async function leer(req,max=MAX_BYTES){
  if(Number(req.headers.get('content-length'))>max) return null;
  if(!req.body) return '';
  const partes=[];let n=0;
  for await(const p of req.body){n+=p.length;if(n>max)return null;partes.push(p)}
  return Buffer.concat(partes).toString('utf8');
}

export function crearApi({db,llaves,clientId,secreto='',pedir=(...a)=>fetch(...a),sitio='https://gatoworld.netlify.app',hechas=new Set()}){
  const ORIGENES=[sitio];
  const listo=crearTabla(db,hechas,'partidas',TABLA);

  const sesiones=crearSesiones({db,llaves,clientId,secreto,pedir,sitio,hechas});
  const premios=crearPremios({db,hechas});
  return async function(req){
    const ruta=new URL(req.url).pathname;
    if(ruta.startsWith('/auth/')) return sesiones.auth(req,ruta);
    const origen=req.headers.get('origin'),ok=ORIGENES.includes(origen);
    const h={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'};
    if(ok) h['Access-Control-Allow-Origin']=origen;
    const res=(estado,datos)=>new Response(datos===undefined?null:JSON.stringify(datos),{status:estado,headers:datos===undefined?h:{...h,'Content-Type':'application/json; charset=utf-8'}});
    try{
      if(origen&&!ok) return res(403,{error:'origen'});
      if(req.method==='OPTIONS'){
        Object.assign(h,{'Access-Control-Allow-Methods':'GET, POST, PUT, DELETE','Access-Control-Allow-Headers':'authorization, content-type','Access-Control-Max-Age':'86400'});
        return res(204);
      }
      const cambia=req.method!=='GET';
      if(!clientId) return res(503,{error:'sin configurar'});
      if(ruta==='/api/sesion'){
        if(!['GET','POST','DELETE'].includes(req.method)) return res(405,{error:'metodo'});
        if(cambia&&!ok) return res(403,{error:'origen'});
        return await sesiones.api(req,res,h);
      }
      if(ruta==='/api/premio'?req.method!=='POST':!['GET','PUT','DELETE'].includes(req.method)) return res(405,{error:'metodo'});
      // con cookie, todo cambio debe venir de nuestra propia página
      const q0=await sesiones.quien(req);
      if(!q0) return res(401,{error:'sesion'});
      if(cambia&&q0.cookie&&!ok) return res(403,{error:'origen'});
      if(q0.renovar) h['Set-Cookie']=q0.renovar;
      const sub=q0.sub;
      if(ruta==='/api/premio'){
        if(!/^application\/json\b/i.test(req.headers.get('content-type')||'')) return res(415,{error:'tipo'});
        const t=await leer(req,1000);if(t===null) return res(413,{error:'tamano'});
        let c;try{c=JSON.parse(t)}catch(e){return res(400,{error:'json'})}
        const p=await premios.cobrar(sub,c);
        return p?res(200,p):res(400,{error:'premio'});
      }

      if(req.method==='GET'){
        await listo();
        const f=(await db.query('SELECT datos,rev FROM partidas WHERE sub=$1',[sub])).rows[0];
        return res(200,f?{rev:f.rev,datos:f.datos}:{rev:0,datos:null});
      }
      if(req.method==='DELETE'){
        await listo();
        await db.query('DELETE FROM partidas WHERE sub=$1',[sub]);
        await premios.borrar(sub);await sesiones.borrarTodas(sub);
        h['Set-Cookie']=sesiones.CERRAR;
        return res(204);
      }
      if(!/^application\/json\b/i.test(req.headers.get('content-type')||'')) return res(415,{error:'tipo'});
      const t=await leer(req);
      if(t===null) return res(413,{error:'tamano'});
      let c;try{c=JSON.parse(t)}catch(e){return res(400,{error:'json'})}
      const d=c&&c.datos;
      if(!Number.isInteger(c&&c.rev)||c.rev<0||c.rev>2e9||!d||typeof d!=='object'||!Array.isArray(d.cats)||!d.cats.length||d.cats.length>20) return res(400,{error:'partida'});
      // jsonb no acepta el carácter nulo
      const txt=JSON.stringify(d);
      if(/\\u0000/.test(txt)) return res(400,{error:'partida'});
      await listo();
      // rev es la versión que conocía el teléfono: si otra ya la cambió, no se pisa
      const q=c.rev===0
        ?await db.query('INSERT INTO partidas(sub,datos) VALUES($1,$2::jsonb) ON CONFLICT(sub) DO NOTHING RETURNING rev',[sub,txt])
        :await db.query('UPDATE partidas SET datos=$2::jsonb,rev=rev+1,guardada=now() WHERE sub=$1 AND rev=$3 RETURNING rev',[sub,txt,c.rev]);
      return q.rows[0]?res(200,{rev:q.rows[0].rev}):res(409,{error:'conflicto'});
    }catch(e){
      // al registro solo va el código del error: nunca datos, tokens ni la dirección de la base
      console.error('partida: error',String((e&&e.code)||'desconocido').slice(0,40));
      return res(500,{error:'servidor'});
    }
  };
}
