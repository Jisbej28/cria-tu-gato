// Guarda una partida por persona. Google confirma quién es; aquí se revisa ese ingreso en cada llamada.
// Solo se guarda el identificador de Google (sub) y la partida: ni correo, ni nombre, ni foto.
import {jwtVerify} from 'jose';

export const MAX_BYTES=400000;
const ORIGENES=['https://gatoworld.netlify.app','https://jisbej28.github.io'];
const TABLA=`CREATE TABLE IF NOT EXISTS partidas(
  sub text PRIMARY KEY CHECK (length(sub) BETWEEN 1 AND 255),
  datos jsonb NOT NULL,
  rev integer NOT NULL DEFAULT 1,
  guardada timestamptz NOT NULL DEFAULT now())`;

// lee el cuerpo sin aceptar más bytes que el máximo, diga lo que diga Content-Length
async function leer(req){
  if(Number(req.headers.get('content-length'))>MAX_BYTES) return null;
  if(!req.body) return '';
  const partes=[];let n=0;
  for await(const p of req.body){n+=p.length;if(n>MAX_BYTES)return null;partes.push(p)}
  return Buffer.concat(partes).toString('utf8');
}

export function crearApi({db,llaves,clientId}){
  let tabla=null;
  const listo=()=>tabla||(tabla=db.query(TABLA).catch(e=>{tabla=null;throw e}));

  async function quien(req){
    const m=/^Bearer ([\w-]+\.[\w-]+\.[\w-]+)$/.exec(req.headers.get('authorization')||'');
    if(!m||m[1].length>4096) return null;
    let payload;
    try{({payload}=await jwtVerify(m[1],llaves,{algorithms:['RS256'],audience:clientId,issuer:['https://accounts.google.com','accounts.google.com'],requiredClaims:['sub','exp','iat'],clockTolerance:30}))}
    catch(e){
      // si fallan las llaves de Google es un problema nuestro, no una sesión vencida
      if(e&&(e.code==='ERR_JWKS_TIMEOUT'||!String(e.code||'').startsWith('ERR_J'))) throw e;
      return null;
    }
    return typeof payload.sub==='string'&&/^[\w-]{1,255}$/.test(payload.sub)?payload.sub:null;
  }

  return async function(req){
    const origen=req.headers.get('origin'),ok=ORIGENES.includes(origen);
    const h={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'};
    if(ok) h['Access-Control-Allow-Origin']=origen;
    const res=(estado,datos)=>new Response(datos===undefined?null:JSON.stringify(datos),{status:estado,headers:datos===undefined?h:{...h,'Content-Type':'application/json; charset=utf-8'}});
    try{
      if(origen&&!ok) return res(403,{error:'origen'});
      if(req.method==='OPTIONS'){
        Object.assign(h,{'Access-Control-Allow-Methods':'GET, PUT, DELETE','Access-Control-Allow-Headers':'authorization, content-type','Access-Control-Max-Age':'86400'});
        return res(204);
      }
      if(!['GET','PUT','DELETE'].includes(req.method)) return res(405,{error:'metodo'});
      if(!clientId) return res(503,{error:'sin configurar'});
      const sub=await quien(req);
      if(!sub) return res(401,{error:'sesion'});

      if(req.method==='GET'){
        await listo();
        const f=(await db.query('SELECT datos,rev FROM partidas WHERE sub=$1',[sub])).rows[0];
        return res(200,f?{rev:f.rev,datos:f.datos}:{rev:0,datos:null});
      }
      if(req.method==='DELETE'){
        await listo();
        await db.query('DELETE FROM partidas WHERE sub=$1',[sub]);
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
