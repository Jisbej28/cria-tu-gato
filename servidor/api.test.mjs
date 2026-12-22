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
await db.query('DROP TABLE IF EXISTS partidas');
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
