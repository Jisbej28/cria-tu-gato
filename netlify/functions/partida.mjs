import pg from 'pg';
import {createRemoteJWKSet} from 'jose';
import {crearApi} from '../../servidor/api.mjs';

// público, igual que GOOGLE_ID en app.js
const CLIENTE='841234034229-pefpa5ivridd98699rd75qdj5sq30mo8.apps.googleusercontent.com';
let api=null;
function preparar(){
  const u=new URL(process.env.DATABASE_URL);
  u.search=''; // la conexión cifrada y con certificado verificado se exige aquí, no en la dirección
  const db=new pg.Pool({connectionString:u.href,ssl:{rejectUnauthorized:true},max:2,idleTimeoutMillis:5000,connectionTimeoutMillis:8000,query_timeout:8000});
  db.on('error',()=>console.error('partida: conexión cerrada'));
  return crearApi({db,clientId:CLIENTE,secreto:process.env.GOOGLE_CLIENT_SECRET||'',llaves:createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))});
}
export default async req=>{
  try{api=api||preparar()}catch(e){console.error('partida: falta configurar DATABASE_URL');return new Response('{"error":"sin configurar"}',{status:503,headers:{'Content-Type':'application/json'}})}
  return api(req);
};
export const config={path:['/api/partida','/api/sesion','/api/premio','/auth/google/start','/auth/google/callback'],rateLimit:{windowLimit:60,windowSize:60,aggregateBy:['ip','domain']}};
