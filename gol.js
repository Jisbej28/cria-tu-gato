// Gol de Michi: pantalla y controles. Las reglas y la física están en gol-motor.js
import {crearPartido,DIF,W,SUELO,ARCO,ALTO,R} from './gol-motor.js';
import {PREMIOS} from './premios.js';
const $=id=>document.getElementById(id);
const NOM={patada:'¡Gol!',cabeza:'¡Gol de cabeza!',palomita:'¡Gol de palomita!',chilena:'¡GOL DE CHILENA!'},AJ=['Mal','Bien','¡Perfecto!'];
const RIV={barrio:{fur:'#9a8f86',pt:'#7d7269',bel:'#e9e2d8',a:'#6c5ce7',b:'#fff'},estadio:{fur:'#3b3634',pt:'#2a2624',bel:'#c9c2bc',a:'#1f8f5f',b:'#fff'},clasico:{fur:'#d9d2c8',pt:'#8c5f3c',bel:'#fff',a:'#c0392b',b:'#111'}};
let A=null,P=null,dif='barrio',raf=0,t0=0,acum=0,cam=W/2,txt=null,avisoT=0,id='',reto=null,quieto=false,chispas=[];
const K={izq:false,der:false,salto:false,golpe:false};
const suelta=()=>{for(const k in K)K[k]=false;document.querySelectorAll('#glCtl button').forEach(b=>b.classList.remove('on'))};

/* ---------- dibujo ---------- */
const cv=$('glCv'),x=cv.getContext('2d');
let vw=W,vh=250,esc=1;
function medir(){
  const w=cv.clientWidth||320,d=Math.min(2.5,window.devicePixelRatio||1);
  vw=w<430?300:w<560?370:W;esc=w/vw;const h=Math.round(vh*esc);
  if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.height=h+'px'}
  x.setTransform(esc*d,0,0,esc*d,0,0);
}
const el=(cx,cy,rx,ry,c,g)=>{x.fillStyle=c;x.beginPath();x.ellipse(cx,cy,rx,ry,g||0,0,7);x.fill()};
function mascota(j,c,t,arq){
  const aire=j.y<SUELO-2,corre=!aire&&Math.abs(j.vx)>20,f=corre?Math.sin(t*22):0,an=j.anim>0?j.anim/.28:0;
  el(j.x,SUELO+3,17-Math.min(9,(SUELO-j.y)/8),3.4,'rgba(0,0,0,.2)');
  x.save();x.translate(j.x,j.y);x.scale(j.d,1);
  let giro=0;if(j.anim>0)giro=j.tipo==='chilena'?-3.4*(1-an)-1.2:j.tipo==='palomita'?1.05:j.tipo==='cabeza'?.3:-.22;
  x.translate(0,-20);x.rotate(giro);x.translate(0,20);
  if(j.rapido>0){x.globalAlpha=.35;el(-20,-20,12,3,'#ffd76a');el(-22,-12,9,2.5,'#ffd76a');x.globalAlpha=1}
  // cola
  x.strokeStyle=c.pt;x.lineWidth=c.dog?5:4.4;x.lineCap='round';x.beginPath();x.moveTo(-10,-12);x.quadraticCurveTo(-24,-12+f*3,c.dog?-19:-22,-30+f*3);x.stroke();
  // patas de atrás, cuerpo con camiseta y pata que golpea
  el(-6-f*5,-3,5,4,c.fur);el(5+f*5,-3,5,4,c.fur);
  x.save();x.beginPath();x.ellipse(0,-15,12,12,0,0,7);x.fillStyle=c.a||c.fur;x.fill();
  if(c.a){x.clip();x.fillStyle=c.b;if(c.s==='stripes')for(let i=-10;i<12;i+=8)x.fillRect(i,-28,4,28);else x.fillRect(-13,-15,26,5)}x.restore();
  if(j.carga>0||an>0){const g=an>0?1:-.8*j.carga;el(12+g*8,-9-(an>0?6:0),7,4.4,c.fur,an>0?-.5:.6)}
  if(arq){el(13,-22,4.5,4.5,'#ffd23f');el(13,-10,4.5,4.5,'#ffd23f')}
  // cabeza
  const hy=-33;
  if(c.dog&&c.ear!=='up'){el(4,hy,12.5,11.5,c.fur);el(-5,hy+2,4.5,9,c.pt,.25)}
  else{x.fillStyle=c.pt;for(const[a,b] of[[-6,-1],[5,11]]){x.beginPath();x.moveTo(a-1,hy-7);x.lineTo(a+1,hy-19);x.lineTo(b+4,hy-8);x.fill()}el(4,hy,12.5,11.5,c.fur)}
  el(11,hy+4,5.5,4.4,c.bel);el(14.5,hy+2,1.8,1.4,'#2b1d16');
  el(8,hy-2.5,2.6,j.lento>0?1.2:3,'#fff');el(8.8,hy-2.3,1.4,j.lento>0?1:2,'#1d1512');
  if(j.lento>0){x.strokeStyle='#e0567a';x.lineWidth=1.6;x.beginPath();for(let i=0;i<22;i++){const a=i*.9+t*3;x.lineTo(Math.cos(a)*14,-8+Math.sin(a*1.3)*6)}x.stroke()}
  x.restore();
  if(j.carga>0){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(j.x-15,j.y-64,30,5);x.fillStyle=j.carga>.85?'#e8483b':'#ffb52e';x.fillRect(j.x-15,j.y-64,30*j.carga,5)}
}
function arco(cx,dir){
  x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=.8;x.beginPath();
  for(let i=0;i<=ARCO;i+=7.5){x.moveTo(cx+dir*i,SUELO-ALTO);x.lineTo(cx+dir*i,SUELO)}
  for(let i=0;i<=ALTO;i+=9){x.moveTo(cx,SUELO-i);x.lineTo(cx+dir*ARCO,SUELO-i)}x.stroke();
  x.strokeStyle='#fff';x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(cx,SUELO);x.lineTo(cx,SUELO-ALTO);x.lineTo(cx+dir*ARCO,SUELO-ALTO);x.stroke();
}
function pintar(t){
  const meta=Math.max(vw/2,Math.min(W-vw/2,(P.b.x*.6+P.p.x*.4)));cam+=(meta-cam)*(vw>=W?1:.09);if(vw>=W)cam=W/2;
  const sky=x.createLinearGradient(0,0,0,170);
  const [c1,c2]=dif==='barrio'?['#8fd0f2','#e4f4fb']:dif==='estadio'?['#3d4f8f','#f0a879']:['#101733','#2c3a72'];
  sky.addColorStop(0,c1);sky.addColorStop(1,c2);x.fillStyle=sky;x.fillRect(0,0,vw,vh);
  x.save();x.translate(vw/2-cam,0);
  // fondo según el lugar
  if(dif==='barrio'){for(let i=0;i<7;i++){x.fillStyle=['#e9b48a','#d98f7a','#c9cfa0','#9fc3c9'][i%4];x.fillRect(i*66-8,104-(i%3)*14,58,90);x.fillStyle='#b5523f';x.beginPath();x.moveTo(i*66-13,104-(i%3)*14);x.lineTo(i*66+21,84-(i%3)*14);x.lineTo(i*66+55,104-(i%3)*14);x.fill()}}
  else{x.fillStyle=dif==='estadio'?'#5b5f86':'#232c55';x.fillRect(-20,78,W+40,100);for(let r=0;r<5;r++)for(let i=0;i<42;i++){x.fillStyle=['#ffd76a','#ff8f7a','#8fd0f2','#fff','#b9e28c'][(i*7+r*3)%5];const s=!quieto&&P.ev.fiesta>0?Math.sin(t*14+i)*2:0;x.fillRect(i*11-6+(r%2)*5,86+r*16+s,5,6)}
    for(const lx of[40,W-40]){x.fillStyle='#777';x.fillRect(lx-2,16,4,70);x.fillStyle='#fffbe0';x.fillRect(lx-16,10,32,10)}}
  x.fillStyle='#7a5a3a';x.fillRect(-20,166,W+40,14);
  x.fillStyle='#57a84a';x.fillRect(-20,178,W+40,90);x.fillStyle='#4c9a41';for(let i=0;i<W;i+=88)x.fillRect(i,178,44,90);
  x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;x.beginPath();x.moveTo(W/2,178);x.lineTo(W/2,250);x.moveTo(-20,SUELO+5);x.lineTo(W+20,SUELO+5);x.stroke();
  arco(ARCO,-1);arco(W-ARCO,1);
  for(const o of P.items){if(o.k==='ovillo'){el(o.x,o.y,8,8,'#e0567a');x.strokeStyle='#fff';x.lineWidth=1;x.beginPath();x.arc(o.x,o.y,5,0,4);x.moveTo(o.x-6,o.y-3);x.lineTo(o.x+6,o.y+3);x.stroke()}else{el(o.x,o.y,9,5,'#5aa9d6');x.fillStyle='#5aa9d6';x.beginPath();x.moveTo(o.x-7,o.y);x.lineTo(o.x-15,o.y-5);x.lineTo(o.x-15,o.y+5);x.fill();el(o.x+5,o.y-1,1.3,1.3,'#111')}}
  const riv=RIV[dif];
  mascota(P.a,{...riv,a:'#ffb52e',b:'#5b3b00'},t,true);mascota(P.r,riv,t);mascota(P.p,yo,t);
  const b=P.b;el(b.x,SUELO+3,Math.max(3,9-(SUELO-b.y)/28),2.4,'rgba(0,0,0,.25)');
  x.save();x.translate(b.x,b.y);x.rotate(b.x/R*.9);el(0,0,R,R,'#fff');x.fillStyle='#222';x.beginPath();for(let i=0;i<5;i++)x.lineTo(Math.cos(i*1.257)*3.3,Math.sin(i*1.257)*3.3);x.fill();
  for(let i=0;i<5;i++)el(Math.cos(i*1.257)*6.8,Math.sin(i*1.257)*6.8,1.5,1.5,'#222');x.strokeStyle='#333';x.lineWidth=.8;x.beginPath();x.arc(0,0,R,0,7);x.stroke();x.restore();
  for(const c of chispas){x.globalAlpha=Math.max(0,c.t);x.fillStyle=c.c;x.fillRect(c.x,c.y,4,4)}x.globalAlpha=1;
  x.restore();
  // flecha si el rival queda fuera de la pantalla
  const rx=P.r.x-cam+vw/2;if(rx>vw+4||rx<-4){const d=rx<0;x.fillStyle=riv.a;x.beginPath();x.moveTo(d?4:vw-4,150);x.lineTo(d?14:vw-14,143);x.lineTo(d?14:vw-14,157);x.fill()}
  if(txt&&txt.t>0){x.textAlign='center';x.font='800 '+(txt.g?22:14)+'px system-ui,sans-serif';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.6)';x.strokeText(txt.s,vw/2,txt.g?62:44);x.fillStyle=txt.c||'#fff';x.fillText(txt.s,vw/2,txt.g?62:44)}
}
let yo=null;
const decir=(s,g,c)=>{txt={s,g,c,t:g?1.3:.6}};
const vivo=s=>{$('glLive').textContent=s};

/* ---------- partido ---------- */
function marcador(){$('glS').textContent=P.goles[0]+' – '+P.goles[1];$('glT').textContent=Math.ceil(P.t)+' s';$('glPt').textContent=P.pts+' pts'+(P.combo>1?' · combo x'+P.combo:'')}
function eventos(){
  const ev=P.ev.splice(0);
  for(const e of ev){
    if(e.k==='golpe'){A.snd.kick();if(e.yo&&e.tipo)decir(AJ[e.c],false,['#ffb3a6','#fff','#ffe066'][e.c])}
    else if(e.k==='palo'){A.snd.clang();decir('¡Palo!')}
    else if(e.k==='item'){A.snd.pop();const t=e.item==='pescado'?(e.yo?'¡Más rápido!':'El rival corre más'):e.yo?'¡Rival enredado!':'¡Te enredaste!';decir(t);vivo(t)}
    else if(e.k==='gol'){
      if(e.yo){A.snd.goal();decir(NOM[e.tipo]+' +'+e.pts,true,'#ffe066');P.ev.fiesta=1.2;if(!quieto)for(let i=0;i<26;i++)chispas.push({x:W-ARCO,y:SUELO-40,vx:-Math.random()*190,vy:-Math.random()*190,t:1.2,c:['#ffe066','#ff8f7a','#8fd0f2','#fff'][i%4]})}
      else{A.snd.ooh();decir('Gol del rival',true)}
      vivo((e.yo?NOM[e.tipo]:'Gol del rival.')+' '+P.goles[0]+' a '+P.goles[1]);
    }else if(e.k==='fin'){A.snd.whistle(3);fin()}
  }
}
function cuadro(t){
  raf=0;
  if(!P||!$('mGol').classList.contains('on')){parar();return}
  const d=Math.min(.05,(t-t0)/1000||0);t0=t;acum+=d;
  while(acum>=1/120&&!P.fin){acum-=1/120;P.paso(1/120,K);K.salto=false}
  if(P.ev.length)eventos();
  if(!P)return;
  if(txt)txt.t-=d;if(P.ev.fiesta>0)P.ev.fiesta-=d;
  for(const c of chispas){c.t-=d;c.x+=c.vx*d;c.y+=c.vy*d;c.vy+=300*d}chispas=chispas.filter(c=>c.t>0);
  medir();pintar(t/1000);marcador();
  if(!P.fin)raf=requestAnimationFrame(cuadro);
}
function ver(q){for(const p of['Menu','Juego','Fin'])$('gl'+p).hidden=p!==q}
export function parar(){cancelAnimationFrame(raf);raf=0;P=null;suelta()}
function menu(){
  parar();const g=A.G().gol;ver('Menu');
  $('glR').textContent=(g.b?'Tu récord: '+g.b+' puntos.':'Aún no tienes récord.')+' Hoy te quedan '+A.quedan('gol')+' premios en monedas.';
  $('glReto').hidden=!reto;if(reto)$('glReto').textContent=reto.n+' te desafía: supera sus '+reto.g+' puntos en '+DIF[reto.gd].n+'.';
  for(const b of document.querySelectorAll('#glDif button')){const k=b.dataset.d;b.setAttribute('aria-pressed',String(k===dif));b.querySelector('small').textContent=b.dataset.t+' · '+PREMIOS.gol.ganar[k]+' monedas'}
}
function jugar(){
  const no=A.puede();if(no){$('glR').textContent=no;return}
  const C=A.C();yo=A.traje(C);id=A.nuevoId();quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
  P=crearPartido({dif,energia:C.energy});chispas=[];txt=null;cam=vw/2;acum=0;suelta();ver('Juego');medir();
  A.snd.whistle(1);decir('¡A jugar!',true);vivo('Empieza el partido. 60 segundos.');t0=performance.now();raf=requestAnimationFrame(cuadro);$('glHit').focus({preventScroll:true});
}
async function fin(){
  const q=P,G=A.G(),g=G.gol,[a,b]=q.goles,gano=a>b,rec=q.pts>g.b,mid=id,d=dif,V=PREMIOS.gol;suelta();
  if(rec)g.b=q.pts;if(gano)g.w[d]=Math.min(9999,g.w[d]+1);
  A.jugado(q,gano);
  $('glFh').textContent=gano?'¡Ganaste!':a===b?'Empate':'Ganó el rival';
  $('glFs').textContent=a+' a '+b+' en '+DIF[d].n+' · '+q.pts+' puntos'+(rec?' · ¡récord nuevo!':' · récord: '+g.b);
  const et={patada:'de patada',cabeza:'de cabeza',palomita:'de palomita',chilena:'de chilena'},l=Object.keys(et).filter(k=>q.tipos[k]).map(k=>q.tipos[k]+' '+et[k]);
  $('glFd').textContent=(l.length?'Goles: '+l.join(', ')+'. Mejor combo: '+q.mejor+'.':'Mantén el botón de golpe y suelta justo cuando llega la pelota.');
  let r=reto&&reto.gd===d?q.pts>reto.g?'¡Superaste a '+reto.n+'!':'Te faltaron '+(reto.g-q.pts+1)+' puntos para superar a '+reto.n+'.':'';
  if(r&&q.pts>reto.g)reto=null;
  $('glFr').textContent=r;$('glCod').hidden=true;$('glCodB').hidden=q.pts<1;$('glCodB').onclick=()=>{const t=$('glCod');t.hidden=false;t.value=A.codigoGol(q.pts,d);A.compartir(t,$('glCodB'))};
  ver('Fin');$('glFh').focus();
  const m=Math.min(V.max,(gano?V.ganar[d]:a===b?V.empatar:0)+(rec&&q.pts>=300?V.record:0));
  $('glFm').textContent=m?'Cobrando…':'';
  if(m)$('glFm').textContent=await A.cobrar('gol','gol:'+mid,m);
  A.guardar();
}
/* ---------- controles ---------- */
for(const[b,k] of[['glL','izq'],['glD','der'],['glJ','salto'],['glHit','golpe']]){
  const e=$(b),on=v=>{K[k]=v;e.classList.toggle('on',v)};
  e.addEventListener('pointerdown',ev=>{ev.preventDefault();try{e.setPointerCapture(ev.pointerId)}catch(x){}on(true)});
  for(const n of['pointerup','pointercancel','lostpointercapture'])e.addEventListener(n,()=>on(false));
  e.addEventListener('contextmenu',ev=>ev.preventDefault());
}
const TEC={ArrowLeft:'izq',ArrowRight:'der',ArrowUp:'salto',' ':'golpe',a:'izq',d:'der',w:'salto'};
const activo=()=>P&&!P.fin&&$('mGol').classList.contains('on');
addEventListener('keydown',e=>{const k=TEC[e.key];if(!k||!activo())return;e.preventDefault();if(k==='salto'&&e.repeat)return;K[k]=true});
addEventListener('keyup',e=>{const k=TEC[e.key];if(!k||!activo())return;e.preventDefault();K[k]=false});
addEventListener('blur',suelta);document.addEventListener('visibilitychange',()=>{if(document.hidden)suelta()});
for(const b of document.querySelectorAll('#glDif button'))b.onclick=()=>{dif=b.dataset.d;menu()};
$('glGo').onclick=jugar;$('glOtra').onclick=jugar;$('glVol').onclick=menu;
export function abrir(api,f){A=api;reto=f&&f.g&&DIF[f.gd]?f:null;if(reto)dif=reto.gd;A.abrirHoja('mGol');menu()}
// para las pruebas automáticas
export const _prueba={get P(){return P},K};
