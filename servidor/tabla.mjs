// crea la tabla la primera vez y lo recuerda mientras viva el servidor
export const crearTabla=(db,hechas,nombre,sql)=>async()=>{if(hechas.has(nombre))return;await db.query(sql);hechas.add(nombre)};
