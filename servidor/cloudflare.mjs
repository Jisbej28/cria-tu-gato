// Entrada para Cloudflare Pages. Ahí cada llamada abre y cierra su propia conexión: no se pueden compartir entre llamadas.
import pg from 'pg';
import {createRemoteJWKSet} from 'jose';
import {crearApi} from './api.mjs';
import {CLIENTE,conexion} from './cliente.mjs';

const llaves=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs')),hechas=new Set();
export async function onRequest({request,env,waitUntil}){
  if(!env.DATABASE_URL||!env.SITIO) return new Response('{"error":"sin configurar"}',{status:503,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
  let c=null;
  const abrir=()=>c||(c=(async()=>{const x=new pg.Client(conexion(env.DATABASE_URL));x.on('error',()=>console.error('partida: conexión cerrada'));await x.connect();return x})());
  const db={query:async(...a)=>(await abrir()).query(...a)};
  try{return await crearApi({db,llaves,hechas,clientId:CLIENTE,secreto:env.GOOGLE_CLIENT_SECRET||'',sitio:env.SITIO})(request)}
  finally{if(c)waitUntil(c.then(x=>x.end()).catch(()=>{}))}
}
