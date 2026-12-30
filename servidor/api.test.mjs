import test from 'node:test';
import assert from 'node:assert/strict';
import pg from 'pg';
import {generateKeyPair,SignJWT,UnsecuredJWT} from 'jose';
import {crearApi,MAX_BYTES} from './api.mjs';

const db=new pg.Pool({connectionString:process.env.TEST_DATABASE_URL});
const CID='prueba.apps.googleusercontent.com',O='https://gatoworld.netlify.app';
const {publicKey,privateKey}=await generateKeyPair('RS256'),otra=await generateKeyPair('RS256');
const api=crearApi({db,llaves:publicKey,clientId:CID});
const tok=(sub,o={})=>{const n=Math.floor(Date.now()/1000);return new SignJWT({email:'x@example.com',name:'X'}).setProtectedHeader({alg:'RS256'}).setSubject(sub).setIssuer(o.iss||'https://accounts.google.com').setAudience(o.aud||CID).setIssuedAt(n-7200).setExpirationTime(o.exp||n+3600).sign(o.key||privateKey)};
const ped=(m,t,b,h={})=>api(new Request('https://gatoworld.netlify.app/api/partida',{method:m,headers:{origin:O,...(t?{authorization:'Bearer '+t}:{}),...(b!==undefined?{'content-type':'application/json'}:{}),...h},body:b===undefined?undefined:typeof b==='string'?b:JSON.stringify(b)}));
const g=n=>({v:2,coins:5,cats:[{id:1,name:n}]});
await db.query('DROP TABLE IF EXISTS partidas,sesiones,premios');
test.after(()=>db.end());

test('guardar, leer, conflicto y borrar',async()=>{
  const a=await tok('111');
  assert.deepEqual(await (await ped('GET',a)).json(),{rev:0,datos:null});
  assert.deepEqual(await (await ped('PUT',a,{rev:0,datos:g('Michi')})).json(),{rev:1});
  assert.equal((await ped('PUT',a,{rev:0,datos:g('Otro')})).status,409);
  assert.deepEqual(await (await ped('PUT',a,{rev:1,datos:g('Ñandú <b>')})).json(),{rev:2});
  assert.equal((await ped('PUT',a,{rev:1,datos:g('Viejo')})).status,409);
  assert.equal((await (await ped('GET',a)).json()).datos.cats[0].name,'Ñandú <b>');
  assert.equal((await ped('DELETE',a)).status,204);
  assert.equal((await (await ped('GET',a)).json()).rev,0);
  assert.equal((await ped('PUT',a,{rev:2,datos:g('x')})).status,409);
});
test('cada persona llega solo a su partida',async()=>{
  const a=await tok('1'),b=await tok('2');
  await ped('PUT',a,{rev:0,datos:g('A')});await ped('PUT',b,{rev:0,datos:g('B'),sub:'1'});
  await ped('DELETE',b);
  assert.equal((await (await ped('GET',a)).json()).datos.cats[0].name,'A');
});
test('dos guardados a la vez: gana uno solo',async()=>{
  const a=await tok('3');await ped('PUT',a,{rev:0,datos:g('A')});
  const r=await Promise.all([1,2,3,4,5].map(i=>ped('PUT',a,{rev:1,datos:g('N'+i)})));
  assert.deepEqual(r.map(x=>x.status).sort(),[200,409,409,409,409]);
});
test('rechaza ingresos falsos',async()=>{
  const n=Math.floor(Date.now()/1000);
  const malos=[null,'a.b.c',await tok('1',{key:otra.privateKey}),await tok('1',{aud:'otra-app'}),await tok('1',{iss:'https://malo.example'}),await tok('1',{exp:n-3600}),await tok("1' OR '1'='1"),
    new UnsecuredJWT({}).setSubject('1').setIssuer('https://accounts.google.com').setAudience(CID).setIssuedAt().setExpirationTime('1h').encode()];
  for(const t of malos) for(const m of['GET','DELETE']) assert.equal((await ped(m,t)).status,401);
  assert.equal((await (await ped('GET',await tok('1'))).json()).rev,1);
});
test('rechaza cuerpos malos',async()=>{
  const a=await tok('4');
  for(const b of['{','null','[]','{}',{rev:0,datos:{cats:[]}},{rev:-1,datos:g('x')},{rev:'0',datos:g('x')},{rev:0,datos:g('a\u0000b')}]) assert.equal((await ped('PUT',a,b)).status,400);
  assert.equal((await ped('PUT',a,{rev:0,datos:{...g('x'),z:'a'.repeat(MAX_BYTES)}})).status,413);
  assert.equal((await ped('PUT',a,'{}',{'content-type':'text/plain'})).status,415);
  assert.equal((await ped('POST',a,'{}')).status,405);
});
test('origen y CORS',async()=>{
  const a=await tok('5');
  assert.equal((await ped('GET',a,undefined,{origin:'https://malo.example'})).status,403);
  for(const o of['https://jisbej28.github.io','null','https://gatoworld.netlify.app.malo.example']) assert.equal((await ped('OPTIONS',null,undefined,{origin:o})).status,403);
  const p=await ped('OPTIONS',null);
  assert.equal(p.status,204);assert.equal(p.headers.get('access-control-allow-origin'),O);
});
test('la base no guarda correo ni nombre, y los errores no filtran nada',async()=>{
  const c=(await db.query("SELECT column_name c FROM information_schema.columns WHERE table_name='partidas' ORDER BY 1")).rows.map(x=>x.c);
  assert.deepEqual(c,['datos','guardada','rev','sub']);
  const mala=crearApi({db:{query:async()=>{throw new Error('postgres://clave')}},llaves:publicKey,clientId:CID});
  const r=await mala(new Request('https://x.test/',{headers:{authorization:'Bearer '+await tok('1')}}));
  assert.equal(r.status,500);assert.equal(await r.text(),'{"error":"servidor"}');
});

/* --- ingreso por redirección, sesión y premios --- */
const SEC='secreto-de-prueba';
const cok=r=>Object.fromEntries((r.headers.getSetCookie()||[]).map(c=>c.split(';')[0].split(/=(.*)/s).slice(0,2)));
const pide=(a,ruta,{m='GET',c='',o=O,h={},b}={})=>a(new Request('https://gatoworld.netlify.app'+ruta,{method:m,headers:{...(o?{origin:o}:{}),...(c?{cookie:c}:{}),...(b?{'content-type':'application/json'}:{}),...h},body:b?JSON.stringify(b):undefined}));
let pedido=null,dar=null;
const conFlujo=crearApi({db,llaves:publicKey,clientId:CID,secreto:SEC,pedir:async(u,o)=>{pedido={u,b:new URLSearchParams(o.body)};return dar()}});
const idTok=(nonce,sub='900',aud=CID)=>{const n=Math.floor(Date.now()/1000);return new SignJWT({nonce}).setProtectedHeader({alg:'RS256'}).setSubject(sub).setIssuer('https://accounts.google.com').setAudience(aud).setIssuedAt(n).setExpirationTime(n+600).sign(privateKey)};
async function entrar(sub='900'){
  const r=await pide(conFlujo,'/auth/google/start',{o:''}),q=new URL(r.headers.get('location')).searchParams,c='__Host-gw_o='+cok(r)['__Host-gw_o'];
  dar=async()=>Response.json({id_token:await idTok(q.get('nonce'),sub)});
  const v=await pide(conFlujo,'/auth/google/callback?code=abc&state='+q.get('state'),{o:'',c});
  return {r,q,c,v,s:'__Host-gw_s='+cok(v)['__Host-gw_s']};
}
test('ingreso completo: PKCE, state, nonce y cookie segura',async()=>{
  const {r,q,v,s}=await entrar();
  assert.equal(r.status,302);assert.equal(q.get('scope'),'openid');assert.equal(q.get('code_challenge_method'),'S256');
  assert.equal(q.get('redirect_uri'),'https://gatoworld.netlify.app/auth/google/callback');
  assert.ok(!r.headers.get('location').includes(SEC));
  const {createHash}=await import('node:crypto');
  assert.equal(createHash('sha256').update(pedido.b.get('code_verifier')).digest('base64url'),q.get('code_challenge'));
  assert.equal(v.headers.get('location'),O+'/?ingreso=ok');
  const linea=v.headers.getSetCookie().find(x=>x.startsWith('__Host-gw_s='));
  for(const x of['HttpOnly','Secure','SameSite=Lax','Path=/','Max-Age=2592000']) assert.ok(linea.includes(x),x);
  assert.deepEqual(await (await pide(conFlujo,'/api/sesion',{c:s})).json(),{dentro:true,flujo:true});
  assert.equal((await pide(conFlujo,'/api/partida',{m:'PUT',c:s,b:{rev:0,datos:g('Nube')}})).status,200);
  assert.equal((await (await pide(conFlujo,'/api/partida',{c:s})).json()).datos.cats[0].name,'Nube');
  // la base guarda el hash, no la sesión
  assert.equal((await db.query('SELECT 1 FROM sesiones WHERE id=$1',[s.split('=')[1]])).rowCount,0);
});
test('ingreso: rechaza state, nonce, firma y cookies ajenas',async()=>{
  const {q,c}=await entrar();
  const dest=async(u,ck)=>(await pide(conFlujo,u,{o:'',c:ck})).headers.get('location');
  assert.equal(await dest('/auth/google/callback?code=a&state=otro',c),O+'/?ingreso=vencido');
  assert.equal(await dest('/auth/google/callback?code=a&state='+q.get('state'),''),O+'/?ingreso=vencido');
  assert.equal(await dest('/auth/google/callback?error=access_denied&state='+q.get('state'),c),O+'/?ingreso=cancelado');
  dar=async()=>Response.json({id_token:await idTok('otro-nonce')});
  assert.equal(await dest('/auth/google/callback?code=a&state='+q.get('state'),c),O+'/?ingreso=error');
  dar=async()=>Response.json({id_token:await idTok(q.get('nonce'),'900','otra-app')});
  assert.equal(await dest('/auth/google/callback?code=a&state='+q.get('state'),c),O+'/?ingreso=error');
  dar=async()=>new Response('{}',{status:400});
  assert.equal(await dest('/auth/google/callback?code=a&state='+q.get('state'),c),O+'/?ingreso=error');
  assert.equal(await (await pide(api,'/auth/google/start',{o:''})).headers.get('location'),O+'/?ingreso=config');
  assert.deepEqual(await (await pide(api,'/api/sesion',{c:'__Host-gw_s='+'a'.repeat(43)})).json(),{dentro:false,flujo:false});
});
test('la cookie no sirve desde otros sitios ni sin origen para hacer cambios',async()=>{
  const {s}=await entrar('901');
  for(const o of['','https://malo.example']) for(const [m,ruta] of [['PUT','/api/partida'],['DELETE','/api/partida'],['DELETE','/api/sesion'],['POST','/api/premio'],['POST','/api/sesion']])
    assert.equal((await pide(conFlujo,ruta,{m,c:s,o,b:m==='DELETE'?undefined:{rev:0,datos:g('x')}})).status,403,m+ruta+o);
});
test('sesión: canje del botón de Google, cierre, renovación y vencimiento',async()=>{
  const r=await pide(conFlujo,'/api/sesion',{m:'POST',h:{authorization:'Bearer '+await tok('902')}}),s='__Host-gw_s='+cok(r)['__Host-gw_s'];
  assert.equal(r.status,200);
  assert.equal((await pide(conFlujo,'/api/sesion',{m:'POST',h:{authorization:'Bearer a.b.c'}})).status,401);
  await db.query("UPDATE sesiones SET vence=now()+interval '5 days' WHERE sub='902'");
  assert.ok(cok(await pide(conFlujo,'/api/sesion',{c:s}))['__Host-gw_s']);
  assert.equal((await db.query("SELECT vence>now()+interval '29 days' x FROM sesiones WHERE sub='902'")).rows[0].x,true);
  await db.query("UPDATE sesiones SET vence=now()-interval '1 minute' WHERE sub='902'");
  assert.equal((await pide(conFlujo,'/api/partida',{c:s})).status,401);
  const b=(await entrar('902')).s;
  assert.equal((await pide(conFlujo,'/api/sesion',{m:'DELETE',c:b})).status,204);
  assert.equal((await pide(conFlujo,'/api/partida',{c:b})).status,401);
});
test('premios: valor máximo, una sola vez, tope diario y borrado',async()=>{
  const {s}=await entrar('903'),p=b=>pide(conFlujo,'/api/premio',{m:'POST',c:s,b});
  for(const b of[{tipo:'gol',clave:'gol:1',monedas:41},{tipo:'nada',clave:'gol:1',monedas:1},{tipo:'constructor',clave:'gol:1',monedas:1},{tipo:'gol',clave:'x y z',monedas:1},{tipo:'gol',clave:'gol:1',monedas:-5}]) assert.equal((await p(b)).status,400);
  assert.deepEqual(await (await p({tipo:'gol',clave:'gol:1',monedas:20})).json(),{monedas:20});
  assert.deepEqual(await (await p({tipo:'gol',clave:'gol:1',monedas:20})).json(),{monedas:0,ya:20});
  for(let i=2;i<=5;i++) assert.equal((await (await p({tipo:'gol',clave:'gol:'+i,monedas:5})).json()).monedas,5);
  assert.equal((await (await p({tipo:'gol',clave:'gol:6',monedas:5})).json()).monedas,0);
  assert.equal((await pide(conFlujo,'/api/partida',{m:'DELETE',c:s})).status,204);
  assert.equal((await db.query("SELECT 1 FROM premios WHERE sub='903' UNION ALL SELECT 1 FROM sesiones WHERE sub='903'")).rowCount,0);
});
