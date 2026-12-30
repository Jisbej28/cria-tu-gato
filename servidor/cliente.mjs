// público, igual que GOOGLE_ID en app.js
export const CLIENTE='841234034229-pefpa5ivridd98699rd75qdj5sq30mo8.apps.googleusercontent.com';
// la conexión cifrada y con certificado verificado se exige aquí, no en la dirección (solo la base local de pruebas va sin cifrar)
export function conexion(url){
  const u=new URL(url);u.search='';
  return {connectionString:u.href,ssl:['localhost','127.0.0.1'].includes(u.hostname)?false:{rejectUnauthorized:true},connectionTimeoutMillis:8000,query_timeout:8000};
}
