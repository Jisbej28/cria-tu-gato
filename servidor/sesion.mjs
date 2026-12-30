// Ingreso con Google por redirección (OAuth 2.0, código de autorización con PKCE) y sesión propia en una cookie.
// De Google se pide solo "openid": llega el identificador (sub) y nada más. En la base va el hash de la sesión, nunca la sesión.
import {createHash,randomBytes,timingSafeEqual} from 'node:crypto';
import {jwtVerify} from 'jose';

export const SITIO='https://gatoworld.netlify.app';
export const VUELTA=SITIO+'/auth/google/callback';
const S='__Host-gw_s',O='__Host-gw_o',DIAS=30,SEG=DIAS*86400;
const EMISORES=['https://accounts.google.com','accounts.google.com'];
const TABLA=`CREATE TABLE IF NOT EXISTS sesiones(
  id text PRIMARY KEY CHECK (length(id)=64),
  sub text NOT NULL CHECK (length(sub) BETWEEN 1 AND 255),
  vence timestamptz NOT NULL)`;
const azar=()=>randomBytes(32).toString('base64url');
const hash=t=>createHash('sha256').update(t).digest('hex');
const galleta=(n,v,seg)=>`${n}=${v}; Path=/; Max-Age=${seg}; HttpOnly; Secure; SameSite=Lax`;
const lee=(req,n)=>{for(const c of (req.headers.get('cookie')||'').slice(0,8000).split(';')){const i=c.indexOf('=');if(c.slice(0,i).trim()===n)return c.slice(i+1).trim()}return ''};
const igual=(a,b)=>{const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length>0&&x.length===y.length&&timingSafeEqual(x,y)};

export function crearSesiones({db,llaves,clientId,secreto,pedir}){
  let tabla=null;
  const listo=()=>tabla||(tabla=db.query(TABLA).catch(e=>{tabla=null;throw e}));
  const CERRAR=galleta(S,'',0);

  async function verificar(t,nonce){
    if(typeof t!=='string'||t.length>4096) return null;
    let payload;
    try{({payload}=await jwtVerify(t,llaves,{algorithms:['RS256'],audience:clientId,issuer:EMISORES,requiredClaims:['sub','exp','iat'],clockTolerance:30}))}
    catch(e){
      // si fallan las llaves de Google es un problema nuestro, no una sesión vencida
      if(e&&(e.code==='ERR_JWKS_TIMEOUT'||!String(e.code||'').startsWith('ERR_J'))) throw e;
      return null;
    }
    if(nonce!==undefined&&!igual(payload.nonce||'',nonce)) return null;
    return typeof payload.sub==='string'&&/^[\w-]{1,255}$/.test(payload.sub)?payload.sub:null;
  }
  async function abrir(sub){
    await listo();
    const t=azar();
    await db.query('DELETE FROM sesiones WHERE vence<now()');
    await db.query("INSERT INTO sesiones(id,sub,vence) VALUES($1,$2,now()+interval '30 days')",[hash(t),sub]);
    // a lo más 10 dispositivos por persona: se cierran los más antiguos
    await db.query('DELETE FROM sesiones WHERE sub=$1 AND id NOT IN (SELECT id FROM sesiones WHERE sub=$1 ORDER BY vence DESC LIMIT 10)',[sub]);
    return galleta(S,t,SEG);
  }
  async function porCookie(req){
    const t=lee(req,S);if(!/^[\w-]{43}$/.test(t)) return null;
    await listo();
    const f=(await db.query("SELECT sub,vence<now()+interval '29 days' AS vieja FROM sesiones WHERE id=$1 AND vence>now()",[hash(t)])).rows[0];
    if(!f) return null;
    let renovar='';
    if(f.vieja){await db.query("UPDATE sesiones SET vence=now()+interval '30 days' WHERE id=$1",[hash(t)]);renovar=galleta(S,t,SEG)}
    return {sub:f.sub,cookie:true,renovar};
  }
  async function porBearer(req){
    const m=/^Bearer ([\w-]+\.[\w-]+\.[\w-]+)$/.exec(req.headers.get('authorization')||'');
    const sub=m?await verificar(m[1]):null;
    return sub?{sub}:null;
  }
  const quien=async req=>req.headers.has('authorization')?porBearer(req):porCookie(req);

  const ir=(a,...c)=>{const h=new Headers({Location:a,'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'});for(const x of c)h.append('Set-Cookie',x);return new Response(null,{status:302,headers:h})};
  const casa=k=>SITIO+'/?ingreso='+k,LIMPIA=galleta(O,'',0);

  async function auth(req,ruta){
    if(req.method!=='GET') return new Response(null,{status:405});
    try{
      if(!clientId||!secreto) return ir(casa('config'));
      if(ruta==='/auth/google/start'){
        const st=azar(),no=azar(),ve=azar();
        const q=new URLSearchParams({client_id:clientId,redirect_uri:VUELTA,response_type:'code',scope:'openid',state:st,nonce:no,prompt:'select_account',
          code_challenge:createHash('sha256').update(ve).digest('base64url'),code_challenge_method:'S256'});
        return ir('https://accounts.google.com/o/oauth2/v2/auth?'+q,galleta(O,[st,no,ve].join('.'),600));
      }
      if(ruta!=='/auth/google/callback') return new Response(null,{status:404});
      const q=new URL(req.url).searchParams,[st,no,ve]=lee(req,O).split('.');
      if(!ve||!igual(q.get('state')||'',st)) return ir(casa('vencido'),LIMPIA);
      if(q.get('error')) return ir(casa(q.get('error')==='access_denied'?'cancelado':'error'),LIMPIA);
      const code=q.get('code')||'';if(!code||code.length>2000) return ir(casa('error'),LIMPIA);
      const r=await pedir('https://oauth2.googleapis.com/token',{method:'POST',signal:AbortSignal.timeout(8000),headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body:new URLSearchParams({grant_type:'authorization_code',code,client_id:clientId,client_secret:secreto,redirect_uri:VUELTA,code_verifier:ve}).toString()});
      if(!r.ok){console.error('ingreso: Google respondió',r.status);return ir(casa('error'),LIMPIA)}
      const sub=await verificar((await r.json()).id_token,no);
      if(!sub) return ir(casa('error'),LIMPIA);
      return ir(casa('ok'),LIMPIA,await abrir(sub));
    }catch(e){
      console.error('ingreso: error',String((e&&e.code)||(e&&e.name)||'desconocido').slice(0,40));
      return ir(casa('error'),LIMPIA);
    }
  }
  // GET: ¿hay sesión? · POST con comprobante de Google: la abre · DELETE: la cierra
  async function api(req,res,h){
    if(req.method==='GET'){
      const q=await porCookie(req);if(q&&q.renovar) h['Set-Cookie']=q.renovar;
      return res(200,{dentro:!!q,flujo:!!secreto});
    }
    if(req.method==='POST'){
      const q=await porBearer(req);if(!q) return res(401,{error:'sesion'});
      h['Set-Cookie']=await abrir(q.sub);return res(200,{dentro:true,flujo:!!secreto});
    }
    const t=lee(req,S);
    if(t){await listo();await db.query('DELETE FROM sesiones WHERE id=$1',[hash(t)])}
    h['Set-Cookie']=CERRAR;return res(204);
  }
  const borrarTodas=async sub=>{await listo();await db.query('DELETE FROM sesiones WHERE sub=$1',[sub])};
  return {auth,api,quien,borrarTodas,CERRAR};
}
