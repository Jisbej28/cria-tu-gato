import pg from 'pg';
import {createRemoteJWKSet} from 'jose';
import {crearApi} from '../../servidor/api.mjs';
import {CLIENTE,conexion} from '../../servidor/cliente.mjs';

let api=null;
function preparar(){
  const db=new pg.Pool({...conexion(process.env.DATABASE_URL),max:2,idleTimeoutMillis:5000});
  db.on('error',()=>console.error('partida: conexión cerrada'));
  return crearApi({db,clientId:CLIENTE,secreto:process.env.GOOGLE_CLIENT_SECRET||'',llaves:createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))});
}
export default async req=>{
  try{api=api||preparar()}catch(e){console.error('partida: falta configurar DATABASE_URL');return new Response('{"error":"sin configurar"}',{status:503,headers:{'Content-Type':'application/json'}})}
  return api(req);
};
export const config={path:['/api/partida','/api/sesion','/api/premio','/auth/google/start','/auth/google/callback'],rateLimit:{windowLimit:60,windowSize:60,aggregateBy:['ip','domain']}};
