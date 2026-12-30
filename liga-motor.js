// La Liga: reglas del campeonato y simulación. Todo sale de una semilla guardada: recargar no cambia un resultado.
export const FECHAS=15,POR_DIA=5,ESPERA=12*36e5;
export const POS={arq:'Arquero',def:'Defensa',vol:'Volante',del:'Delantero'};
export const HAB={tiro:'Tiro',pase:'Pase',velocidad:'Velocidad',defensa:'Defensa',resistencia:'Resistencia'};
export const PLAN={defensivo:'Defensivo',equilibrado:'Equilibrado',ofensivo:'Ofensivo'};
// a, m, d: cuánto suma a ataque, medio y defensa · x,y de cada puesto en la cancha (0 a 100; y=100 es el arco propio)
export const FORM={
  '4-4-2':  {a:1, m:1, d:1, t:'Pareja en todo, sin un punto fuerte.',l:[4,4,2]},
  '4-3-3':  {a:4, m:0, d:-1,t:'Muy ofensiva por las bandas. Deja espacios atrás.',l:[4,3,3]},
  '4-2-3-1':{a:1, m:3, d:-1, t:'Domina el medio y arma juego. Un solo delantero.',l:[4,2,3,1]},
  '3-5-2':  {a:1, m:5, d:-3,t:'Llena el mediocampo. Sufre con tres delanteros.',l:[3,5,2]},
  '5-3-2':  {a:-2,m:0, d:5, t:'Cuesta hacerle goles. Ataca con poca gente.',l:[5,3,2]},
  '3-4-3':  {a:5, m:1, d:-3,t:'La más ofensiva. Si pierde la pelota, sufre.',l:[3,4,3]}
};
// ventajas: la primera le complica el partido a la segunda (cada una gana dos y pierde dos)
const VENCE={'4-4-2':['4-3-3','3-4-3'],'4-3-3':['3-5-2','4-2-3-1'],'4-2-3-1':['4-4-2','5-3-2'],'3-5-2':['4-4-2','4-2-3-1'],'5-3-2':['4-3-3','3-4-3'],'3-4-3':['5-3-2','3-5-2']};
export const VENTAJA=.045;
export const venc=(a,b)=>VENCE[a].includes(b)?1:VENCE[b].includes(a)?-1:0;
export function puestos(f){const L=FORM[f].l,o=[{x:50,y:92,r:'arq'}],n=L.length;L.forEach((k,i)=>{const y=74-i*(54/(n-1));for(let j=0;j<k;j++)o.push({x:k===1?50:12+j*(76/(k-1)),y:y+(k>3&&(j===0||j===k-1)?-4:0),r:i===0?'def':i===n-1?'del':'vol'})});return o}
export function semilla(t){let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
export function azar(s){let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const lim=(v,a,b)=>v<a?a:v>b?b:v;
export function poisson(l,r){const L=Math.exp(-l);let k=0,p=1;do{k++;p*=r()}while(p>L&&k<15);return k-1}
/* e: {ataque,medio,defensa,arquero,f:formación,p:plan,forma:-1..1,cans:0..1,local,neutro} -> goles esperados en 90 minutos */
export function esperados(e,o){
  const F=FORM[e.f],Q=FORM[o.f],pl={defensivo:[-3,3],equilibrado:[0,0],ofensivo:[3.4,-3.4]};
  const fz=x=>(x.forma||0)*2.2-(x.cans||0)*4+(x.local?2:0);
  const at=e.ataque+F.a+pl[e.p][0]+fz(e),me=e.medio+F.m+fz(e),de=o.defensa+Q.d+pl[o.p][1]+fz(o),mo=o.medio+Q.m+fz(o);
  const dif=(at-de*.68-o.arquero*.32)*.034+(me-mo)*.024;
  return lim(1.26*Math.exp(dif)*(1+venc(e.f,o.f)*VENTAJA*2.2),.12,5.5);
}
/* ---------- calendario: todos contra todos, una rueda ---------- */
export function calendario(ids,s){
  const r=azar(semilla('cal'+s)),L=ids.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}
  const n=L.length,o=[];
  for(let k=0;k<n-1;k++){const f=[];for(let i=0;i<n/2;i++){const a=L[i],b=L[n-1-i];f.push((i===0?k%2:i%2)?[b,a]:[a,b])}o.push(f);L.splice(1,0,L.pop())}
  return o;
}
export const FS=Object.keys(FORM),PS=Object.keys(PLAN);
// el rival elige formación según el partido; se ve antes de jugar
export function planRival(id,s,fecha,estilo){const r=azar(semilla(s+id+fecha+'plan'));if(estilo)return {f:{presion:'4-3-3',cerrojo:'5-3-2',toque:'4-2-3-1',contra:'4-4-2'}[estilo]&&r()<.7?{presion:'4-3-3',cerrojo:'5-3-2',toque:'4-2-3-1',contra:'4-4-2'}[estilo]:FS[Math.floor(r()*6)],p:{presion:'ofensivo',cerrojo:'defensivo',toque:'equilibrado',contra:'equilibrado'}[estilo]};
  const f=semilla(id+s)%6;return {f:r()<.65?FS[f]:FS[Math.floor(r()*6)],p:PS[[0,1,1,1,2][Math.floor(r()*5)]]}}
export function consejo(f){const m=FS.filter(x=>venc(x,f)>0);return 'Contra un '+f+' suelen funcionar '+m.join(' y ')+'.'}
// forma del equipo en la temporada: sube y baja un poco cada fecha
export const forma=(id,s,fecha)=>azar(semilla(s+id+fecha+'forma'))()*2-1;
// partidos de los demás equipos
export function simple(a,b,s,neutro){const r=azar(semilla(s)),x=esperados({...a,local:!neutro},b),y=esperados(b,{...a,local:!neutro});return [poisson(x,r),poisson(y,r)]}
export function penales(s,pa=.75,pb=.75){const r=azar(semilla(s+'pen'));let a=0,b=0,i=0;for(;i<5;i++){if(r()<pa)a++;if(r()<pb)b++}while(a===b&&i++<30){if(r()<pa)a++;if(r()<pb)b++}if(a===b)a++;return [a,b]}
/* tabla: pts, dif de gol, goles a favor, enfrentamiento por sorteo fijo */
export function tabla(ids,fechas,s){
  const T={};for(const i of ids)T[i]={id:i,pj:0,g:0,e:0,p:0,gf:0,gc:0,pts:0};
  for(const F of fechas)for(const[a,b,x,y] of F){const A=T[a],B=T[b];if(!A||!B)continue;A.pj++;B.pj++;A.gf+=x;A.gc+=y;B.gf+=y;B.gc+=x;if(x>y){A.g++;B.p++;A.pts+=3}else if(x<y){B.g++;A.p++;B.pts+=3}else{A.e++;B.e++;A.pts++;B.pts++}}
  return Object.values(T).sort((a,b)=>b.pts-a.pts||(b.gf-b.gc)-(a.gf-a.gc)||b.gf-a.gf||semilla(s+a.id)-semilla(s+b.id));
}
/* ---------- partido del usuario ----------
   Los sucesos de cada tiempo salen de la semilla y de lo que el usuario decidió (formación, plan y jugadas); por eso basta con guardar esas decisiones. */
export const TIPOS={tiro:{t:'Rematar',h:'tiro',b:.34},pase:{t:'Dar el pase',h:'pase',b:.44},regate:{t:'Encarar',h:'velocidad',b:.38}};
const POSB={arq:-.05,def:-.03,vol:0,del:.04};
export function probJugada(k,j,cans){return lim(TIPOS[k].b+(j.hab[TIPOS[k].h]-50)*.006+(k==='tiro'?POSB[j.pos]:0)+(k==='pase'&&j.pos==='vol'?.04:0)-(cans||0)*.08,.12,.85)}
export function cuandoUsuario(s,n){const r=azar(semilla(s+'cuando')),k=n||1+Math.floor(r()*3),o=[];for(let i=0;i<k;i++)o.push(Math.floor(12+(i+r()*.8)*(72/k)));return o.map(m=>m>44&&m<47?48:m)}
// t: 1 o 2 · devuelve [{min,yo,k:'gol'|'ocasion'|'comenta'}]
export function tiempo(s,t,yo,ri){
  const r=azar(semilla(s+'t'+t)),a=esperados(yo,ri)*.46,b=esperados(ri,yo)*.46,o=[],ini=t===1?1:46,min=()=>ini+Math.floor(r()*44.9);
  const ga=poisson(a*.74,r),gb=poisson(b,r); // el resto de los goles propios sale de las jugadas del usuario
  for(let i=0;i<ga;i++)o.push({min:min(),yo:true,k:'gol'});for(let i=0;i<gb;i++)o.push({min:min(),yo:false,k:'gol'});
  const oc=Math.round(1+r()*2);for(let i=0;i<oc;i++)o.push({min:min(),yo:r()<a/(a+b),k:'ocasion',c:Math.floor(r()*6)});
  return {l:o.sort((x,y)=>x.min-y.min),a,b};
}
export function jugada(s,i,k,j,cans){const p=probJugada(k,j,cans),r=azar(semilla(s+'jug'+i+k));const bien=r()<p;
  // pase y regate dejan a un compañero o a ti frente al arco: a veces no terminan en gol
  const gol=bien&&(k==='tiro'||r()<.62);return {p,bien,gol}}
// para medir el equilibrio: partido completo entre equipos iguales
export function partidoCiego(e,o,r){return [poisson(esperados(e,o),r),poisson(esperados(o,e),r)]}
// alargue: media hora, de 91 a 120
export function prorroga(s,yo,ri){const r=azar(semilla(s+'pro')),a=esperados(yo,ri)*.3,b=esperados(ri,yo)*.3,o=[],m=()=>91+Math.floor(r()*29.9);for(let i=poisson(a,r);i>0;i--)o.push({min:m(),yo:true,k:'gol'});for(let i=poisson(b,r);i>0;i--)o.push({min:m(),yo:false,k:'gol'});return {l:o.sort((x,y)=>x.min-y.min),a,b}}
// penales: el usuario elige lado (0 izquierda, 1 centro, 2 derecha) en cada tiro; el arquero ya decidió con la semilla
export function tanda(s,el){
  const L=[];let a=0,b=0;
  for(let i=0;i<40;i++){
    if(i<el.length){const r=azar(semilla(s+'pk'+i)),q=Math.floor(r()*3),x=r(),g=q===el[i]?x<.22:x<.93;if(g)a++;L.push({yo:true,g,q,e:el[i]})}else return {L,a,b,falta:true};
    const cierra=n=>i<5?(a>b+(5-i-(n?1:0))||b>a+(5-i-1)):n&&a!==b;
    if(i<5&&cierra(false)) return {L,a,b,falta:false};
    const g=azar(semilla(s+'pr'+i))()<.74;if(g)b++;L.push({yo:false,g});
    if(cierra(true)) return {L,a,b,falta:false};
  }
  return {L,a:a+(a===b?1:0),b,falta:false};
}
// fuerza del equipo del usuario: la del club más lo que aporta su jugador
export function conJugador(e,j){const h=j.hab,v=k=>h[k]-50,o={ataque:e.ataque+v('tiro')*.09+v('velocidad')*.03,medio:e.medio+v('pase')*.1+v('velocidad')*.02,defensa:e.defensa+v('defensa')*.1,arquero:e.arquero+(j.pos==='arq'?v('defensa')*.1:0)};return o}
export function nuevoJugador(pos){const h={tiro:50,pase:50,velocidad:50,defensa:50,resistencia:50};h[{arq:'defensa',def:'defensa',vol:'pase',del:'tiro'}[pos]]+=8;return h}
export const RONDAS=['Octavos de final','Cuartos de final','Semifinal','Final'];
export function sorteoCopa(ids,s){const r=azar(semilla('copa'+s)),L=ids.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L}
export function dosEquipos(ids,s,prev){const r=azar(semilla('op'+s)),L=ids.filter(i=>!prev.includes(i)),a=L.splice(Math.floor(r()*L.length),1)[0];return [a,L[Math.floor(r()*L.length)]]}
