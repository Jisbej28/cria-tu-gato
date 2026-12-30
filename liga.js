// La Liga y las copas: pantallas. Las reglas están en liga-motor.js y los equipos en equipos.json
import * as M from './liga-motor.js';
import {PREMIOS} from './premios.js';
const $=id=>document.getElementById(id);
let A=null,E=null,T={},X=null,vis='',cal=null,calS='',raf=0,vel=1,tm=0,bor=null;
const box=$('lgaBox');
const h=(t,p,...k)=>{const e=document.createElement(t);for(const a in p||{}){if(a==='on')e.onclick=p[a];else if(a in e&&a!=='role')e[a]=p[a];else e.setAttribute(a,p[a])}for(const c of k.flat(9))if(c!=null&&c!==false)e.append(c);return e};
const bt=(t,on,c)=>h('button',{type:'button',className:c||'bt',on},t);
const L=()=>A.G().liga;
const nom=id=>id==='yo'?nom(L().eq):T[id]?(L()&&L().fic&&T[id].ficticio||T[id].nombre):'?';
const COPA={continental:'Copa Continental',sur:'Copa del Sur',liga:'Campeonato de Liga'};
const reloj=ms=>{const s=Math.max(0,Math.ceil(ms/1e3)),z=n=>String(n).padStart(2,'0');return z(Math.floor(s/3600))+':'+z(Math.floor(s/60)%60)+':'+z(s%60)};
const kit=(id,c)=>{const t=T[id==='yo'?L().eq:id],e=h('i',{className:'kit '+(c||''),'aria-hidden':'true'});e.style.background='linear-gradient(90deg,'+t.colores[0]+' 0 34%,'+t.colores[1]+' 34% 66%,'+t.colores[0]+' 66%)';return e};
function pinta(v,...k){vis=v;box.textContent='';box.className='lga '+v;box.append(...k.flat(9).filter(x=>x!=null&&x!==false));$('mLiga').querySelector('.sheet').scrollTop=0}
const h3=t=>h('h3',{tabIndex:-1},t),foco=()=>{const e=box.querySelector('h3');if(e)e.focus({preventScroll:true})};
const guardar=()=>A.guardar();
function calen(){const s=L().s;if(calS!==s){calS=s;cal=M.calendario(E.liga.map(t=>t.id),s)}return cal}
const hex=(a,b)=>Math.min(15,a).toString(16)+Math.min(15,b).toString(16);
function fechas(){return L().res.map((r,i)=>calen()[i].map(([a,b],k)=>[a,b,parseInt(r[k*2],16),parseInt(r[k*2+1],16)]))}
const tabla=()=>M.tabla(E.liga.map(t=>t.id),fechas(),L().s);
function dia(){const l=L(),d=A.dia();if(d>l.dia){l.dia=d;l.hoy=0;l.cans=Math.max(0,l.cans-.35)}return M.POR_DIA-l.hoy}
const cansT=c=>c<.2?'Fresco':c<.45?'Con minutos en las piernas':c<.7?'Cansado':'Muy cansado';

/* ---------- inicio y temporada ---------- */
export async function abrir(api,v){
  A=api;
  if(!E){const r=await fetch('equipos.json');if(!r.ok)throw new Error('equipos');E=await r.json();for(const t of[...E.liga,...E.copa])T[t.id]=t}
  A.abrirHoja('mLiga');
  if(L()&&((L().eq&&!T[L().eq])||L().op.some(i=>!T[i])))A.G().liga=null; // equipo que ya no existe en equipos.json
  if(v==='vitrina'&&L())return vitrina();
  inicio();cobra();
}
function inicio(){
  parar();const l=L();
  if(!l)return crear();
  if(!l.eq)return elegir();
  if(l.pm)return partido();
  if(l.pick)return mejora();
  hub();
}
function crear(){
  bor=bor||{n:'',num:10,pos:'del',pie:'derecho'};
  const er=h('p',{className:'fmsg','aria-live':'polite'}),n=h('input',{type:'text',id:'lgN',maxLength:18,autocomplete:'off',value:bor.n,oninput:e=>{bor.n=e.target.value}}),nu=h('input',{type:'number',id:'lgNu',min:1,max:99,inputMode:'numeric',value:bor.num,oninput:e=>{bor.num=e.target.value}});
  const op=(k,o,lab)=>[h('span',{className:'lb'},lab),h('div',{className:'ops',role:'group','aria-label':lab},Object.keys(o).map(q=>h('button',{type:'button','aria-pressed':String(bor[k]===q),on:()=>{bor[k]=q;crear();const b=[...box.querySelectorAll('.ops button')].find(x=>x.textContent===o[q]);if(b)b.focus()}},o[q])))];
  pinta('crear',h3('Crea a tu futbolista'),h('p',{},'Juegas en un equipo de la Liga 2027 y además decides la formación. Son 15 fechas, hasta 5 por día.'),h('label',{htmlFor:'lgN'},'Nombre'),n,h('label',{htmlFor:'lgNu'},'Número de camiseta'),nu,op('pos',M.POS,'Posición'),op('pie',{derecho:'Derecho',zurdo:'Zurdo'},'Pie hábil'),er,
    bt('Continuar',()=>{const N=A.nombre(bor.n),k=Math.floor(+bor.num);if(!N){er.textContent='Escribe un nombre.';n.focus();return}if(!(k>=1&&k<=99)){er.textContent='El número va de 1 a 99.';nu.focus();return}
      const s=A.nuevoId();A.G().liga={v:1,s,n:1,fic:false,op:M.dosEquipos(E.liga.map(t=>t.id),s,[]),eq:'',j:{n:N,num:k,pos:bor.pos,pie:bor.pie,hab:M.nuevoJugador(bor.pos)},f:'4-4-2',p:'equilibrado',x:{},cans:0,res:[],dia:A.dia(),hoy:0,pick:0,pm:null,fin:0,copa:null,tro:[],deb:[]};
      bor=null;guardar();elegir();foco()},'primary'),
    bt('Cerrar',A.cerrar,'ghost plain'));
}
function elegir(){
  const l=L();
  pinta('elegir',h3('Temporada '+l.n+': dos clubes te quieren'),h('p',{},'El sorteo ya quedó guardado. Elige tu camiseta.'),
    l.op.map(id=>h('button',{type:'button',className:'club',on:()=>{l.eq=id;guardar();A.nota(l.j.n+' firmó por '+nom(id));hub();foco()}},kit(id,'g'),h('span',{},h('b',{},nom(id)),h('small',{},T[id].ciudad+' · ataque '+T[id].ataque+' · medio '+T[id].medio+' · defensa '+T[id].defensa+' · arco '+T[id].arquero)))),
    ficS(elegir));
}
const ficS=f=>{const l=L(),c=h('input',{type:'checkbox',checked:l.fic,onchange:()=>{l.fic=c.checked;guardar();f()}});return h('label',{className:'check'},c,h('span',{},'Nombres de fantasía',h('small',{},'Cambia los nombres de los clubes por apodos inventados.')))};
const mio=f=>calen()[f].find(p=>p.includes(L().eq));
function hub(){
  const l=L(),qd=dia(),f=l.res.length,k=[];
  if(l.copa&&!l.copa.fin)k.push(copaHub());
  else if(f>=M.FECHAS){
    k.push(h('div',{className:'caja'},h('b',{},l.fin===1?'¡Campeones de la temporada '+l.n+'!':'Terminaron '+l.fin+'.º en la temporada '+l.n),l.copa?h('p',{},l.copa.fin==='campeon'?'¡Ganaron la '+COPA[l.copa.t]+'!':'La '+COPA[l.copa.t]+' terminó en '+M.RONDAS[l.copa.r].toLowerCase()+'.'):h('p',{},'Esta vez no alcanzó para una copa.'),bt('Empezar la temporada '+(l.n+1),nueva,'primary')));
  }else{
    const[a,b]=mio(f),ri=a===l.eq?b:a,pr=M.planRival(ri,l.s,f);
    k.push(h('div',{className:'caja'},h('small',{},'Fecha '+(f+1)+' de '+M.FECHAS+' · '+(a===l.eq?'de local':'de visita')),h('div',{className:'vs'},h('span',{},kit(l.eq),nom(l.eq)),h('em',{},'vs'),h('span',{},kit(ri),nom(ri))),h('p',{},'Probable formación rival: '+pr.f+', '+M.PLAN[pr.p].toLowerCase()+'. '+M.consejo(pr.f)),
      h('p',{className:'note'},'Tu plan: '+l.f+', '+M.PLAN[l.p].toLowerCase()+'. '+ventT(l.f,pr.f)),
      qd>0?bt('Jugar la fecha',()=>empezar(),'primary'):h('p',{className:'note'},h('b',{},'Ya jugaste tus '+M.POR_DIA+' fechas de hoy.'),' Mañana puedes seguir.'),
      qd>0&&h('p',{className:'note'},'Hoy te quedan '+qd+' de '+M.POR_DIA+' fechas.')));
  }
  const t=tabla(),po=t.findIndex(x=>x.id===l.eq)+1;
  pinta('hub',h3(nom(l.eq)),h('p',{},l.j.n+', '+l.j.num+' · '+M.POS[l.j.pos].toLowerCase()+' '+l.j.pie+' · '+(f?po+'.º en la tabla':'Temporada '+l.n)+' · '+cansT(l.cans)),k,
    h('div',{className:'men'},bt('Formación',()=>{pizarra(hub);foco()},'bt alt'),bt('Tabla',()=>{verTabla();foco()},'bt alt'),bt('Mi jugador',()=>{ficha();foco()},'bt alt'),bt('Vitrina ('+l.tro.length+')',()=>{vitrina();foco()},'bt alt')),bt('Cerrar',A.cerrar,'ghost plain'));
  if(l.copa&&!l.copa.fin)cuenta();
}
const ventT=(a,b)=>{const v=M.venc(a,b);return v>0?'Tu formación le complica el partido.':v<0?'Su formación te complica el partido.':'Las formaciones están parejas.'};
function nueva(){const l=L(),s=A.nuevoId(),prev=l.op;Object.assign(l,{s,n:l.n+1,op:M.dosEquipos(E.liga.map(t=>t.id),s,prev),eq:'',res:[],cans:0,fin:0,copa:null,pm:null,pick:0});guardar();elegir();foco()}
function verTabla(){
  const l=L(),t=tabla(),f=l.res.length;
  pinta('tab',h3('Tabla de posiciones'),h('div',{className:'tw'},h('table',{},h('thead',{},h('tr',{},['','Equipo','PJ','DG','GF','Pts'].map(x=>h('th',{scope:'col'},x)))),h('tbody',{},t.map((x,i)=>h('tr',{className:(x.id===l.eq?'yo ':'')+(i<4?'c1':i<8?'c2':'')},h('td',{},String(i+1)),h('td',{},kit(x.id),nom(x.id)),h('td',{},String(x.pj)),h('td',{},(x.gf-x.gc>0?'+':'')+(x.gf-x.gc)),h('td',{},String(x.gf)),h('td',{},h('b',{},String(x.pts)))))))),
    h('p',{className:'note'},'1.º al 4.º: Copa Continental. 5.º al 8.º: Copa del Sur. En empate de puntos vale la diferencia de gol y después los goles a favor.'),
    f>0&&[h('span',{className:'lb'},'Resultados de la fecha '+f),h('ul',{className:'rs'},fechas()[f-1].map(([a,b,x,y])=>h('li',{},nom(a)+' '+x+' – '+y+' '+nom(b))))],ficS(verTabla),bt('Volver',()=>{hub();foco()},'primary'));
}
function ficha(){const j=L().j;pinta('ficha',h3(j.n+', '+j.num),h('p',{},M.POS[j.pos]+' · pie '+j.pie+' · '+cansT(L().cans)),barras(j),h('p',{className:'note'},'Cada victoria te deja mejorar una habilidad. Un día de descanso baja el cansancio.'),bt('Volver',()=>{hub();foco()},'primary'))}
const barras=j=>h('div',{className:'bars'},Object.keys(M.HAB).map(k=>{const i=h('i');i.style.width=j.hab[k]+'%';return h('div',{},h('span',{},M.HAB[k],h('b',{},String(j.hab[k]))),h('span',{className:'fbar'},i))}));
function mejora(){
  const l=L(),j=l.j,ok=k=>()=>{if(!l.pick)return;j.hab[k]=Math.min(90,j.hab[k]+2);l.pick--;guardar();A.snd.coin();inicio();foco()};
  if(Object.values(j.hab).every(v=>v>=90)){l.pick=0;return hub()}
  pinta('mej',h3('¡Ganaste! Elige qué entrenar'),h('p',{},'Sube 2 puntos una habilidad de '+j.n+'.'),h('div',{className:'men uno'},Object.keys(M.HAB).map(k=>{const b=bt(M.HAB[k]+' '+j.hab[k]+' → '+Math.min(90,j.hab[k]+2),ok(k));b.disabled=j.hab[k]>=90;return b})));
}

/* ---------- pizarra: formación con jugadores que se arrastran ---------- */
const pos=f=>{const d=M.puestos(f),x=L().x[f];return d.map((p,i)=>x&&x[i]?{...p,x:x[i][0],y:x[i][1]}:p)};
const lin=f=>{const d=M.puestos(f),q=pos(f);let s=0;for(let i=1;i<11;i++)s+=d[i].y-q[i].y;return Math.max(-1,Math.min(1,s/80))};
const yoI=(f,p)=>M.puestos(f).findIndex(q=>q.r===p);
function pizarra(vol,rv){
  const l=L(),F=M.FORM[l.f],pz=h('div',{className:'pz'}),n=lin(l.f),j=l.j;
  const sg=v=>(v>0?'+':'')+v;
  const rs=bt('Volver a las posiciones originales',()=>{delete l.x[l.f];guardar();pizarra(vol,rv)},'ghost plain');rs.hidden=!l.x[l.f];
  pinta('piz',h3(rv?'Entretiempo: ajusta tu plan':'Formación'),h('div',{className:'ops',role:'group','aria-label':'Formación'},M.FS.map(f=>h('button',{type:'button','aria-pressed':String(f===l.f),on:()=>{l.f=f;guardar();pizarra(vol,rv)}},f))),
    h('p',{className:'note'},F.t+' Ataque '+sg(F.a)+', medio '+sg(F.m)+', defensa '+sg(F.d)+'.'+(rv?' '+ventT(l.f,rv.f)+' El rival juega '+rv.f+'.':'')),
    pz,h('p',{className:'note',id:'pzN'},n>.25?'Líneas adelantadas: más ataque y menos defensa.':n<-.25?'Líneas atrás: más defensa y menos ataque.':'Arrastra a los jugadores o muévelos con las flechas del teclado. Adelantar o atrasar las líneas cambia el equilibrio.'),
    h('div',{className:'ops',role:'group','aria-label':'Estilo'},M.PS.map(p=>h('button',{type:'button','aria-pressed':String(p===l.p),on:()=>{l.p=p;guardar();pizarra(vol,rv)}},M.PLAN[p]))),
    rs,
    bt(rv?'Jugar el segundo tiempo':'Listo',()=>{vol();foco()},'primary'));
  const mi=yoI(l.f,j.pos),K=T[l.eq].colores;
  pos(l.f).forEach((p,i)=>{
    const e=h('button',{type:'button',className:'pj'+(i===mi?' yo':'')+(p.r==='arq'?' arq':''),'aria-label':(i===mi?j.n+', ':'')+M.POS[p.r]+' '+i},i===mi?String(j.num):p.r==='arq'?'1':'');
    const pon=()=>{e.style.left=p.x+'%';e.style.top=p.y+'%'};e.style.background=K[0];e.style.borderColor=K[1];pon();
    if(p.r==='arq'&&i!==mi)e.disabled=true;
    const lim=()=>{p.x=Math.round(Math.max(6,Math.min(94,p.x)));p.y=Math.round(p.r==='arq'?92:Math.max(8,Math.min(82,p.y)))};
    const fin=()=>{l.x[l.f]=[...pos(l.f)].map((q,k)=>k===i?[p.x,p.y]:[Math.round(q.x),Math.round(q.y)]);rs.hidden=false;guardar()};
    let ar=false;
    e.onpointerdown=ev=>{if(p.r==='arq')return;ev.preventDefault();ar=true;try{e.setPointerCapture(ev.pointerId)}catch(x){}e.focus()};
    e.onpointermove=ev=>{if(!ar)return;const r=pz.getBoundingClientRect();p.x=(ev.clientX-r.left)/r.width*100;p.y=(ev.clientY-r.top)/r.height*100;lim();pon()};
    e.onpointerup=e.onpointercancel=()=>{if(ar){ar=false;fin();pizarra(vol,rv)}};
    e.onkeydown=ev=>{const d={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[ev.key];if(!d||p.r==='arq')return;ev.preventDefault();p.x+=d[0];p.y+=d[1];lim();pon();fin()};
    pz.append(e);
  });
}

/* ---------- partido ----------
   pm guarda solo decisiones y el minuto: el resto se vuelve a calcular igual con la semilla. */
function empezar(){
  const l=L();if(l.pm)return partido();
  const c=l.copa&&!l.copa.fin?l.copa:null;let ri,loc,k,ff;
  if(c){const p=parCopa();ri=p.find(i=>i!=='yo');loc=false;k=c.s+'r'+c.r;ff=100+c.r}
  else{if(l.res.length>=M.FECHAS||dia()<1)return hub();ff=l.res.length;const[a,b]=mio(ff);ri=a===l.eq?b:a;loc=a===l.eq;k=l.s+'f'+ff}
  const t=T[ri],pr=M.planRival(ri,c?c.s:l.s,ff,t.estilo),y=M.conJugador(T[l.eq],l.j),q=!c?0:c.t==='sur'?-6.5:-2.5;
  l.pm={k,c:c?1:0,ri,loc,yo:[y.ataque,y.medio,y.defensa,y.arquero].map(v=>Math.round(v*10)/10),r:[t.ataque+q,t.medio+q,t.defensa+q,t.arquero+q],ca:Math.round(l.cans*100)/100,fo:Math.round(M.forma(l.eq,l.s,ff)*100)/100,fr:Math.round(M.forma(ri,l.s,ff)*100)/100,rf:pr.f,rp:pr.p,h:[[l.f,l.p,Math.round(lin(l.f)*100)/100]],g:[],min:0,pen:[]};
  if(!c)l.hoy++;
  guardar();A.snd.whistle(1);partido();
}
const lado=(v,x)=>({ataque:v[0],medio:v[1],defensa:v[2],arquero:v[3],...x});
let eC='',eV=null;
function estado(){
  const q=L().pm,ck=q.k+JSON.stringify([q.h,q.g]);if(eC===ck)return eV;
  const ri=lado(q.r,{f:q.rf,p:q.rp,forma:q.fr,local:!q.c&&!q.loc}),yo=t=>{const[f,p,n]=q.h[Math.min(t,q.h.length)-1];const e=lado(q.yo,{f,p,forma:q.fo,cans:q.ca+(t-1)*.1,local:q.loc});e.ataque+=n*2;e.defensa-=n*2;return e};
  let ev=[];const a=M.tiempo(q.k,1,yo(1),ri);ev.push(...a.l);let ab=[a.a,a.b];
  if(q.h.length>1){const b=M.tiempo(q.k,2,yo(2),ri);ev.push(...b.l);ab=[b.a,b.b]}
  if(q.pro){const b=M.prorroga(q.k,yo(2),ri);ev.push(...b.l)}
  const cu=M.cuandoUsuario(q.k);
  q.g.forEach((k,i)=>{const r=M.jugada(q.k,i,k,L().j,q.ca);ev.push({min:cu[i],yo:true,k:r.gol?'gol':'falla',j:k,bien:r.bien})});
  ev.sort((x,y)=>x.min-y.min);eC=ck;eV={ev,cu,ab};return eV;
}
const goles=m=>{let a=0,b=0;for(const e of estado().ev)if(e.k==='gol'&&e.min<=m)e.yo?a++:b++;return [a,b]};
const AP=['Rojas','Muñoz','Soto','Vera','Pizarro','Tapia','Araya','Fuentes','Cáceres','Leiva','Bravo','Godoy','Salas','Vidal','Mella','Ortiz'].filter(x=>!['Salas','Vidal','Bravo'].includes(x));
const inv=(e,i)=>AP[M.semilla(L().s+e+i)%AP.length];
function dice(e){
  const l=L(),q=l.pm,r=nom(q.ri),y=nom(l.eq),n=M.semilla(q.k+e.min+(e.yo?1:0)),w=a=>a[n%a.length],o=inv(e.yo?l.eq:q.ri,e.min);
  if(e.j){const N=l.j.n,z=l.j.pie==='zurdo'?'de zurda':'de derecha';
    if(e.k==='gol')return e.j==='tiro'?'¡GOL DE '+N.toUpperCase()+'! Remate '+z+'.':e.j==='pase'?'¡GOL! '+N+' la puso perfecta y '+o+' definió.':'¡GOL! '+N+' dejó a dos en el camino y '+(n%2?'definió '+z:o+' la empujó')+'.';
    return e.bien?(e.j==='pase'?'Gran pase de '+N+', pero '+o+' la mandó afuera.':'Buena jugada de '+N+'. El arquero evitó el gol.'):e.j==='tiro'?'Remató '+N+' y se fue cerca.':e.j==='pase'?'Le cortaron el pase a '+N+'.':'Le quitaron la pelota a '+N+'.'}
  if(e.k==='gol')return e.yo?w(['¡GOL de '+y+'! '+o+' de cabeza.','¡GOL! '+o+' define cruzado para '+y+'.','¡GOL de '+y+'! Tiro libre de '+o+'.']):w(['Gol de '+r+': '+o+' no perdonó.','Gol de '+r+'. Contragolpe de '+o+'.','Descuidos atrás y '+o+' marca para '+r+'.']);
  return e.yo?w(['Se lo pierde '+o+' frente al arco.','¡Palo de '+y+'!','El arquero rival vuela y salva.','Centro de '+o+' que nadie alcanza.']):w([r+' avisa con un tiro lejano.','¡Qué atajada de tu arquero!','Se salva '+y+': la pelota pasa rozando.','Tiro de esquina peligroso para '+r+'.']);
}
const fase=()=>{const q=L().pm;return q.pt?'pen':q.pro?'pro':q.h.length>1?'2':'1'};
const tope=()=>({'1':45,'2':90,pro:120})[fase()];
function parar(){cancelAnimationFrame(raf);raf=0;clearInterval(tm);tm=0;X=null}
function partido(){
  parar();const l=L(),q=l.pm;
  if(q.pt)return penal();
  const cv=h('canvas',{role:'img','aria-label':'Cancha vista desde arriba'}),mk=h('b',{className:'mk'}),mi=h('b',{className:'mi'}),lg=h('ul',{className:'com','aria-live':'polite'}),op=h('div',{className:'dec'});
  const vb=[1,2,4].map(v=>h('button',{type:'button','aria-pressed':String(v===vel),'aria-label':'Velocidad '+v,on:()=>{vel=v;vb.forEach((b,i)=>b.setAttribute('aria-pressed',String([1,2,4][i]===v)))}},'x'+v));
  pinta('par',h3(q.c?COPA[l.copa.t]+' · '+M.RONDAS[l.copa.r]:'Fecha '+(l.res.length+1)),h('div',{className:'sc'},h('span',{},kit('yo'),nom(l.eq)),mk,h('span',{},nom(q.ri),kit(q.ri))),h('div',{className:'lbar'},mi,h('div',{className:'ops vel',role:'group','aria-label':'Velocidad'},vb)),cv,op,lg,bt('Cerrar y seguir después',A.cerrar,'ghost plain'));
  const c=cv.getContext('2d');
  X={cv,c,mk,mi,lg,op,m:q.min,t:performance.now(),pel:{x:50,y:50},met:{x:50,y:50},prox:0,g:0,quieto:matchMedia('(prefers-reduced-motion:reduce)').matches,esp:false};
  const ya=estado().ev.filter(e=>e.min<=q.min);for(const e of ya.slice(-4))apunta(e,true);
  marca();raf=requestAnimationFrame(cuadro);
}
function marca(){const[a,b]=goles(Math.floor(X.m));X.mk.textContent=a+' – '+b;X.mi.textContent=Math.min(tope(),Math.floor(X.m))+'′'}
function apunta(e,sil){const li=h('li',{className:e.k==='gol'?(e.yo?'gy':'gr'):''},h('b',{},e.min+'′ '),dice(e));X.lg.prepend(li);while(X.lg.children.length>6)X.lg.lastChild.remove();if(sil)return;if(e.k==='gol'){X.g=1.4;X.gy=e.yo;e.yo?A.snd.goal():A.snd.ooh();X.met={x:e.yo?98:2,y:50}}else{X.met={x:e.yo?92:8,y:30+M.semilla(e.min+'y')%40}}X.prox=.9}
function cuadro(t){
  raf=0;const l=L();if(!X||!l||!l.pm||!$('mLiga').classList.contains('on')||!X.cv.isConnected){if(X&&l&&l.pm){l.pm.min=Math.floor(X.m);guardar()}parar();return}
  const q=l.pm,d=Math.min(.1,(t-X.t)/1000);X.t=t;
  if(!X.esp){
    const de=Math.floor(X.m);X.m=Math.min(tope(),X.m+d*vel);const a=Math.floor(X.m);
    const S=estado(),i=q.g.length,pu=i<S.cu.length&&S.cu[i]<=a&&S.cu[i]<=tope()?S.cu[i]:0,hasta=pu?pu-1:a;
    for(const e of S.ev)if(e.min>de&&e.min<=hasta)apunta(e);
    if(pu){X.m=pu-.001;q.min=pu-1;guardar();marca();decide(i)}
    else{if(a>de){marca();if(a%5===0||S.ev.some(e=>e.min===a)){q.min=a;guardar()}}
      if(X.m>=tope()){dibuja(d);return corta()}}
  }
  dibuja(d);raf=requestAnimationFrame(cuadro);
}
addEventListener('pagehide',()=>{if(X&&L()&&L().pm){L().pm.min=Math.max(L().pm.min,Math.floor(X.m));guardar()}});
function decide(i){
  X.esp=true;const q=L().pm,j=L().j;A.snd.pop();X.met={x:82,y:50};
  X.op.append(h('p',{},h('b',{},'¡La tiene '+j.n+'! ¿Qué haces?')),h('div',{className:'men tres'},Object.keys(M.TIPOS).map(k=>h('button',{type:'button',className:'bt',on:()=>{if(q.g.length!==i)return;q.g.push(k);const m=estado().cu[i];q.min=m;X.m=m;X.op.textContent='';X.esp=false;guardar();apunta(estado().ev.find(e=>e.j&&e.min===m));marca()}},M.TIPOS[k].t,h('small',{},Math.round(M.probJugada(k,j,q.ca)*100)+' %')))),h('p',{className:'note'},'Remate: si resulta, es gol. Pase y encarar resultan más seguido, pero no siempre terminan en gol.'));
  X.op.querySelector('button').focus({preventScroll:true});
}
function corta(){
  const l=L(),q=l.pm,f=fase();q.min=tope();A.snd.whistle(f==='1'?2:3);
  if(f==='1'){guardar();parar();return pizarra(()=>{q.h.push([l.f,l.p,Math.round(lin(l.f)*100)/100]);q.min=45;guardar();A.snd.whistle(1);partido()},{f:q.rf})}
  const[a,b]=goles(200);
  if(q.c&&a===b){if(f==='2'){q.pro=1;guardar();A.aviso('Empate: hay alargue.');return partido()}q.pt=1;guardar();parar();return penal()}
  cierra(a,b);
}
function dibuja(d){
  const{cv,c}=X,w=cv.clientWidth||320,H=Math.round(w*.62),r=Math.min(2,devicePixelRatio||1);
  if(cv.width!==Math.round(w*r)){cv.width=Math.round(w*r);cv.height=Math.round(H*r);cv.style.height=H+'px'}
  c.setTransform(r,0,0,r,0,0);const q=L().pm,px=x=>8+x/100*(w-16),py=y=>8+y/100*(H-16);
  if(!X.esp&&!X.quieto){X.prox-=d*Math.min(2,vel);if(X.prox<=0){const[a,b]=estado().ab,at=Math.random()<a/(a+b);X.met={x:at?35+Math.random()*55:10+Math.random()*55,y:10+Math.random()*80};X.prox=.6+Math.random()*.8}}
  const k=X.quieto?1:Math.min(1,d*4);X.pel.x+=(X.met.x-X.pel.x)*k;X.pel.y+=(X.met.y-X.pel.y)*k;if(X.g>0)X.g-=d;
  for(let i=0;i<10;i++){c.fillStyle=i%2?'#4c9a41':'#57a84a';c.fillRect(i*w/10,0,w/10+1,H)}
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.5;c.strokeRect(8,8,w-16,H-16);c.beginPath();c.moveTo(w/2,8);c.lineTo(w/2,H-8);c.moveTo(w/2+H*.14,H/2);c.arc(w/2,H/2,H*.14,0,7);c.stroke();
  for(const s of[0,1]){c.strokeRect(s?w-8-w*.14:8,H*.24,w*.14,H*.52);c.fillStyle='#fff';c.fillRect(s?w-8:3,H*.4,5,H*.2)}
  const eq=(f,yo)=>{const col=T[yo?L().eq:q.ri].colores,ps=yo?pos(f):M.puestos(f),mi=yo?yoI(f,L().j.pos):-1;ps.forEach((p,i)=>{let x=(100-p.y)*.72,y=p.x;if(!yo){x=100-x;y=100-y}if(p.r!=='arq'){x+=(X.pel.x-50)*.38;const dx=X.pel.x-x,dy=X.pel.y-y,ds=Math.hypot(dx,dy);if(ds<22){x+=dx*.45;y+=dy*.45}}else y=50+(X.pel.y-50)*.2;
    const R=i===mi?7:5.4;c.beginPath();c.arc(px(Math.max(1,Math.min(99,x))),py(y),R,0,7);c.fillStyle=p.r==='arq'?'#ffd23f':col[0];c.fill();c.lineWidth=2;c.strokeStyle=i===mi?'#ff5a1f':col[1]==='#ffffff'&&col[0]!=='#ffffff'?'#fff':col[1];c.stroke();if(i===mi){c.fillStyle='#fff';c.font='800 11px system-ui';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';c.strokeText(L().j.n,px(x),py(y)-10);c.fillText(L().j.n,px(x),py(y)-10)}})};
  eq(q.rf,false);eq(q.h[q.h.length-1][0],true);
  c.beginPath();c.arc(px(X.pel.x),py(X.pel.y),3.8,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=1;c.strokeStyle='#222';c.stroke();
  if(X.g>0){c.font='900 30px system-ui';c.textAlign='center';c.lineWidth=6;c.strokeStyle='rgba(0,0,0,.65)';c.strokeText('¡GOL!',w/2,H/2+10);c.fillStyle=X.gy?'#ffe066':'#fff';c.fillText('¡GOL!',w/2,H/2+10)}
}
function penal(){
  const l=L(),q=l.pm,r=M.tanda(q.k,q.pen);
  if(!r.falta){const[a,b]=goles(200);return cierra(a,b,[r.a,r.b])}
  const u=r.L.slice(-2),N=['a la izquierda','al centro','a la derecha'],pun=y=>h('span',{className:'pun'},r.L.filter(x=>x.yo===y).map(x=>h('i',{className:x.g?'si':'no'},x.g?'●':'✕')));
  const el=e=>()=>{q.pen.push(e);guardar();A.snd.kick();penal();const z=box.querySelector('.men button');if(z)z.focus()};
  pinta('pena',h3('Penales'),h('div',{className:'sc'},h('span',{},nom(l.eq),pun(true)),h('b',{className:'mk'},r.a+' – '+r.b),h('span',{},nom(q.ri),pun(false))),
    h('p',{'aria-live':'polite'},u.length?(()=>{const y=u.find(x=>x.yo),z=u.find(x=>!x.yo);return (y?'Pateaste '+N[y.e]+': '+(y.g?'¡gol!':y.q===y.e?'lo atajó.':'afuera.'):'')+(z?' El rival '+(z.g?'convirtió.':'falló.'):'')})():'Empate después del alargue. Elige dónde patear cada penal.'),
    h('div',{className:'arcoP','aria-hidden':'true'}),h('div',{className:'men tres'},['Izquierda','Centro','Derecha'].map((t,i)=>bt(t,el(i)))),bt('Cerrar y seguir después',A.cerrar,'ghost plain'));
}
// deja el resultado, el premio pendiente y el paso siguiente guardados de una sola vez
function cierra(a,b,pe){
  const l=L(),q=l.pm;parar();l.pm=null;eC='';
  const gano=pe?pe[0]>pe[1]:a>b,emp=!pe&&a===b,V=PREMIOS.liga,deb=(t,k,m)=>l.deb.push({t,k,m}),av=[];
  l.cans=Math.min(1,l.cans+Math.max(.04,.16-(l.j.hab.resistencia-50)*.0024));if(gano)l.pick=1;
  if(q.c)finCopa(gano,deb,av);
  else{
    const f=l.res.length;let s='';
    for(const[x,y] of calen()[f]){if(x===l.eq)s+=hex(a,b);else if(y===l.eq)s+=hex(b,a);else{const e=i=>({...T[i],...M.planRival(i,l.s,f),forma:M.forma(i,l.s,f)});s+=hex(...M.simple(e(x),e(y),l.s+f+x+y))}}
    l.res.push(s);deb('liga','liga:'+l.s+':'+f,gano?V.ganar:emp?V.empatar:V.perder);
    if(l.res.length>=M.FECHAS){
      const t=tabla(),p=t.findIndex(x=>x.id===l.eq)+1,m=t[p-1];l.fin=p;
      if(p===1){l.tro.push({t:'liga',n:l.n,e:l.eq,c:m.g+' ganados, '+m.e+' empatados, '+m.p+' perdidos, '+m.pts+' puntos',f:Date.now()});deb('titulo','tit:liga:'+l.s,PREMIOS.titulo.liga);av.push('¡Campeones! La copa ya está en tu living.')}
      if(p<=8){const s2=A.nuevoId();l.copa={t:p<=4?'continental':'sur',s:s2,at:A.ahora()+M.ESPERA,o:M.sorteoCopa(['yo',...E.copa.map(x=>x.id)],s2),w:[],r:0,fin:'',g:[0,0,0]};av.push('Clasificaron a la '+COPA[l.copa.t]+'. Empieza en 12 horas.')}
    }
  }
  A.animo(gano,'La Liga: '+nom(l.eq)+' '+a+' a '+b+' '+nom(q.ri));guardar();A.copas();
  const pago=h('p',{className:'glm','aria-live':'polite'});
  pinta('res',h3(gano?'¡Ganaron!':emp?'Empate':'Derrota'),h('div',{className:'sc'},h('span',{},kit('yo'),nom(l.eq)),h('b',{className:'mk'},a+' – '+b),h('span',{},nom(q.ri),kit(q.ri))),pe&&h('p',{},'Penales: '+pe[0]+' a '+pe[1]),av.map(t=>h('p',{},h('b',{},t))),pago,h('p',{},l.fin&&!q.c?'Terminaron '+l.fin+'.º.':q.c?'':'Van '+(tabla().findIndex(x=>x.id===l.eq)+1)+'.º en la tabla.'),bt('Continuar',()=>{inicio();foco()},'primary'));
  foco();cobra(pago);
}
let cob=false;
async function cobra(e){
  if(cob)return;cob=true;
  try{const l=L();while(l&&l===L()&&l.deb.length){const x=l.deb[0],t=await A.cobrar(x.t,x.k,x.m);if(!t)break;l.deb=l.deb.filter(y=>y.k!==x.k);guardar();if(e&&e.isConnected)e.append(h('span',{},t))}}finally{cob=false}
}

/* ---------- copas ---------- */
function vivos(){const c=L().copa;return c.r?c.w[c.r-1]:c.o}
function parCopa(){const v=vivos();for(let i=0;i<v.length;i+=2)if(v[i]==='yo'||v[i+1]==='yo')return [v[i],v[i+1]];return ['yo',v[0]]}
function finCopa(gano,deb,av){
  const l=L(),c=l.copa,v=vivos(),w=[];
  for(let i=0;i<v.length;i+=2){const[a,b]=[v[i],v[i+1]];if(a==='yo'||b==='yo'){w.push(gano?'yo':a==='yo'?b:a);continue}const e=(x)=>({...T[x],...M.planRival(x,c.s,100+c.r,T[x].estilo)}),s=c.s+c.r+a+b,r=M.simple(e(a),e(b),s,true),p=r[0]===r[1]?M.penales(s):r;w.push(p[0]>p[1]?a:b)}
  c.w.push(w);
  if(!gano){c.fin='eliminado';av.push('Quedaron eliminados en '+M.RONDAS[c.r].toLowerCase()+'.');return}
  if(c.r===3){c.fin='campeon';l.tro.push({t:c.t,n:l.n,e:l.eq,c:'Cuatro partidos ganados en la fase final',f:Date.now()});deb('titulo','tit:'+c.t+':'+c.s,PREMIOS.titulo[c.t]);av.push('¡Campeones de la '+COPA[c.t]+'! La copa ya está en tu living.');return}
  deb('titulo','avz:'+c.s+':'+c.r,PREMIOS.titulo.avanzar);c.r++;av.push('¡A la '+M.RONDAS[c.r].toLowerCase()+'!');
}
function copaHub(){
  const l=L(),c=l.copa,falta=c.at-A.ahora(),ab=falta<=0,[a,b]=parCopa(),ri=a==='yo'?b:a,pr=M.planRival(ri,c.s,100+c.r,T[ri].estilo);
  return h('div',{className:'caja'},h('small',{},COPA[c.t]+' · temporada '+l.n),
    ab?[h('div',{className:'vs'},h('span',{},kit('yo'),nom(l.eq)),h('em',{},'vs'),h('span',{},kit(ri),nom(ri))),h('p',{},h('b',{},M.RONDAS[c.r]+'. '),'Rival de '+T[ri].ciudad+'. Suele jugar '+pr.f+'. '+M.consejo(pr.f)),h('p',{className:'note'},'Tu plan: '+l.f+', '+M.PLAN[l.p].toLowerCase()+'. '+ventT(l.f,pr.f)+' Si empatan hay alargue y penales.'),bt('Jugar '+M.RONDAS[c.r].toLowerCase(),()=>empezar(),'primary')]
    :[h('b',{className:'cd',id:'lgCd'},reloj(falta)),h('p',{},'para que empiece la copa. Si llegas tarde no pierdes nada: te espera.'),avisoB()],
    c.r>0&&h('details',{},h('summary',{},'Resultados de la copa'),h('ul',{className:'rs'},c.w.map((w,i)=>h('li',{},h('b',{},M.RONDAS[i]+': '),'pasaron '+w.map(nom).join(', ')+'.')))));
}
function avisoB(){
  if(!('Notification' in window))return null;
  if(L().copa.av&&Notification.permission==='granted')return h('p',{className:'note'},'Te avisaremos si el juego sigue abierto o en segundo plano.');
  const n=h('p',{className:'note','aria-live':'polite'},'Opcional: un aviso cuando empiece, si el juego sigue abierto o en segundo plano.');
  return [bt('Avísame',async()=>{let p='denied';try{p=await Notification.requestPermission()}catch(e){}if(p==='granted'){L().copa.av=1;guardar();A.copas();n.textContent='Listo. Te avisaremos si el juego sigue abierto o en segundo plano.'}else n.textContent='No hay permiso para avisos. La cuenta regresiva sigue aquí y en tu living.'}),n];
}
function cuenta(){clearInterval(tm);tm=setInterval(()=>{const e=$('lgCd'),c=L()&&L().copa;if(!e||!c||!$('mLiga').classList.contains('on')){clearInterval(tm);return}const f=c.at-A.ahora();if(f<=0){clearInterval(tm);hub()}else e.textContent=reloj(f)},1000)}
/* ---------- vitrina ---------- */
let ord='nuevas';
function vitrina(){
  const l=L(),O={nuevas:(a,b)=>b.f-a.f,antiguas:(a,b)=>a.f-b.f,torneo:(a,b)=>['continental','sur','liga'].indexOf(a.t)-['continental','sur','liga'].indexOf(b.t)||b.f-a.f};
  pinta('vit',h3('Vitrina de trofeos'),l.tro.length?[h('div',{className:'ops',role:'group','aria-label':'Ordenar'},Object.entries({nuevas:'Más nuevas',antiguas:'Más antiguas',torneo:'Por torneo'}).map(([k,t])=>h('button',{type:'button','aria-pressed':String(ord===k),on:()=>{ord=k;vitrina()}},t))),h('ul',{className:'tro'},l.tro.slice().sort(O[ord]).map(x=>h('li',{},A.trofeo(x.t),h('span',{},h('b',{},COPA[x.t]),h('small',{},'Temporada '+x.n+' · '+nom(x.e)),h('small',{},x.c+'.')))))]:h('p',{},'Aún no hay copas. Gana la liga, la Copa Continental o la Copa del Sur y aparecerán aquí y en tu living.'),bt('Volver',()=>{inicio();foco()},'primary'));
}
export const _prueba={get X(){return X},A:()=>A,estado,M,goles,E:()=>E,vel:v=>{vel=v}};
