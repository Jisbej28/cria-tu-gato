{
const $=i=>document.getElementById(i);
const SVGNS='http://www.w3.org/2000/svg';
const KEY='criaGato.v1';
const SITX=190,CATY=262,FOODX=62,WATERX=112,BEDX=284;
const COATS={
 naranja:{n:'Naranja atigrado',fur:'#d98330',st:'#a3531a',stO:1,bel:'#f7e6cf',eye:'#d4a72c',nose:'#e7958f',pt:'#d98330',paw:'#f7e6cf',muz:'#f7e6cf',tail:'#d98330',wh:'#ffffff'},
 gris:{n:'Gris atigrado',fur:'#8e8d8a',st:'#4f5154',stO:1,bel:'#e6e2da',eye:'#86b04e',nose:'#c98c8c',pt:'#8e8d8a',paw:'#e6e2da',muz:'#e6e2da',tail:'#8e8d8a',wh:'#ffffff'},
 negro:{n:'Negro',fur:'#2a2422',st:'#2a2422',stO:0,bel:'#342c29',eye:'#e0b52c',nose:'#4a3a3a',pt:'#2a2422',paw:'#2a2422',muz:'#383029',tail:'#2a2422',wh:'#e6e1dc'},
 tuxedo:{n:'Blanco y negro',fur:'#232020',st:'#232020',stO:0,bel:'#f5f2ec',eye:'#8fc25c',nose:'#e5a3a9',pt:'#232020',paw:'#f5f2ec',muz:'#f5f2ec',tail:'#232020',wh:'#ffffff'},
 siames:{n:'Siamés',fur:'#eee0c8',st:'#5b4134',stO:0,bel:'#f7efe2',eye:'#58a8e6',nose:'#6b4a40',pt:'#5b4134',paw:'#5b4134',muz:'#5b4134',tail:'#5b4134',wh:'#f3efe8'}
};
const STATS=[['food','Comida'],['water','Agua'],['mood','Ánimo'],['energy','Energía'],['clean','Higiene'],['health','Salud']];

let S=null,pickCoat='naranja';
const cat=$('cat');

/* ---------- guardar ---------- */
/* Todo se guarda solo en el navegador de cada persona (localStorage).
   No hay servidor, cuentas ni envío de datos. */
function save(){
  if(!S) return;
  S.saved=Date.now();
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
}
function loadLocal(){
  try{const t=localStorage.getItem(KEY);return t&&t.length<200000?JSON.parse(t):null}catch(e){return null}
}
/* Lo guardado puede venir alterado: se reconstruye campo por campo con tipos y rangos válidos. */
const num=(v,d,lo,hi)=>(typeof v==='number'&&isFinite(v))?Math.min(hi,Math.max(lo,v)):d;
const cleanName=v=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,18):'';
function fix(s){
  if(!s||typeof s!=='object'||Array.isArray(s)) return null;
  const name=cleanName(s.name); if(!name) return null;
  const t=Date.now(),d=fresh(name,COATS.hasOwnProperty(s.coat)?s.coat:'naranja');
  for(const k of['food','water','mood','energy','health','litter','bowlF','bowlW']) d[k]=num(s[k],d[k],0,100);
  d.born=num(s.born,t,0,t); d.saved=num(s.saved,t,0,t);
  d.sleepFrom=Math.round(num(s.sleepFrom,22,0,23)); d.sleepTo=Math.round(num(s.sleepTo,7,0,23));
  d.offset=num(s.offset,0,-864e6,864e6);
  d.nap=s.nap===true; d.sound=s.sound!==false; d.fast=s.fast===true;
  d.log=(Array.isArray(s.log)?s.log:[]).slice(-30)
    .filter(e=>e&&typeof e.m==='string')
    .map(e=>({t:num(e.t,t,0,t+864e6),m:e.m.slice(0,120)}));
  return d;
}
function fresh(name,coat){
  return {v:1,name,coat,born:Date.now(),saved:Date.now(),food:75,water:75,mood:80,energy:70,health:100,litter:5,bowlF:60,bowlW:80,nap:false,sleepFrom:22,sleepTo:7,sound:true,fast:false,offset:0,log:[]};
}

/* ---------- tiempo ---------- */
const now=()=>Date.now()+(S?S.offset:0);
const hourOf=t=>{const d=new Date(t);return d.getHours()+d.getMinutes()/60};
function isNight(t){const h=hourOf(t),a=S.sleepFrom,b=S.sleepTo;return a>b?(h>=a||h<b):(h>=a&&h<b)}
function phase(t){
  if(isNight(t)) return 'night';
  const h=hourOf(t),a=S.sleepFrom,b=S.sleepTo;
  const before=((a-h)+24)%24, after=((h-b)+24)%24;
  return (before<2.5||after<1)?'dusk':'day';
}
const fmt=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const hh=h=>String(h).padStart(2,'0')+':00';
const clamp=v=>Math.max(0,Math.min(100,v));

/* ---------- simulación ---------- */
function sim(h,t,live){
  const night=isNight(t), asleep=night||S.nap, k=asleep?.4:1;
  S.food-=7*k*h; S.water-=9*k*h;
  S.bowlW-=1.2*h;
  S.energy+=asleep?(night?11:24)*h:-5*h;
  S.mood-=(3*k+(S.litter>65?5:0)+((S.food<20||S.water<20)?5:0))*h;
  if(S.food<8||S.water<8) S.health-=6*h;
  else if(S.food>35&&S.water>35&&S.litter<85) S.health+=2*h;
  if(!night&&!S.nap&&S.energy<18){S.nap=true; if(live) note(S.name+' se acurrucó para una siesta')}
  if(S.nap&&(S.energy>=92||night)) S.nap=false;
  if(!asleep&&!live){
    if(S.food<70&&S.bowlF>0){const a=Math.min(S.bowlF,100-S.food);S.bowlF-=a;S.food+=a;S.litter+=a*.25}
    if(S.water<70&&S.bowlW>0){const a=Math.min(S.bowlW,100-S.water);S.bowlW-=a;S.water+=a;S.litter+=a*.12}
  }
  for(const x of['food','water','mood','energy','health','litter','bowlF','bowlW']) S[x]=clamp(S[x]);
}
function catchUp(){
  let hrs=(Date.now()-S.saved)/36e5;
  if(!(hrs>0.02)) return;
  const away=hrs; hrs=Math.min(hrs,24*14);
  let t=now()-hrs*36e5; const step=1/60;
  const f0=S.food,w0=S.water;
  for(let h=0;h<hrs;h+=step){sim(Math.min(step,hrs-h),t,false);t+=step*36e5}
  if(away>=1){
    const H=Math.floor(away);
    let m='Estuviste fuera '+(H>=48?Math.floor(H/24)+' días':H+' h');
    if(S.food<25&&S.bowlF<5) m+='. Su plato de comida quedó vacío';
    else if(S.water<25&&S.bowlW<5) m+='. Se quedó sin agua';
    else if(S.food>=f0-5&&S.water>=w0-5) m+='. Comió y bebió de sus platos';
    note(m);
  }
}

/* ---------- sonido ---------- */
let AC=null;
function ac(){
  if(!S||!S.sound) return null;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){AC=null}
  return AC;
}
function meow(sad){
  const a=ac(); if(!a) return;
  try{
    const t=a.currentTime+.02,p=sad?.8:1+Math.random()*.25,L=sad?.95:.6;
    const o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain();
    o.type='sawtooth';
    o.frequency.setValueAtTime(480*p,t);o.frequency.linearRampToValueAtTime(760*p,t+L*.28);o.frequency.linearRampToValueAtTime(430*p,t+L);
    f.type='bandpass';f.Q.value=3.5;
    f.frequency.setValueAtTime(800,t);f.frequency.linearRampToValueAtTime(1900,t+L*.3);f.frequency.linearRampToValueAtTime(650,t+L);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.06);g.gain.linearRampToValueAtTime(.16,t+L*.7);g.gain.linearRampToValueAtTime(0,t+L+.05);
    o.connect(f).connect(g).connect(a.destination);o.start(t);o.stop(t+L+.1);
  }catch(e){}
}
function purr(dur){
  const a=ac(); if(!a) return;
  try{
    dur=dur||2.6;const r=a.sampleRate,n=Math.floor(r*dur),b=a.createBuffer(1,n,r),d=b.getChannelData(0);
    for(let i=0;i<n;i++){const s=i/r,pulse=Math.abs(Math.sin(Math.PI*26*s))**3,br=.55+.45*Math.sin(Math.PI*2*.45*s);d[i]=(Math.random()*2-1)*pulse*br}
    const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;
    src.buffer=b;f.type='lowpass';f.frequency.value=220;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.9,t+.3);g.gain.linearRampToValueAtTime(.9,t+dur-.4);g.gain.linearRampToValueAtTime(0,t+dur);
    src.connect(f).connect(g).connect(a.destination);src.start();
  }catch(e){}
}
function hiss(){
  const a=ac(); if(!a) return;
  try{
    const r=a.sampleRate,n=Math.floor(r*.6),b=a.createBuffer(1,n,r),d=b.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
    const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();
    s.buffer=b;f.type='highpass';f.frequency.value=2500;g.gain.value=.12;
    s.connect(f).connect(g).connect(a.destination);s.start();
  }catch(e){}
}

/* ---------- gato: poses y movimiento ---------- */
let B='idle',busyUntil=0,catX=SITX,mt=0,nextIdle=0,nextMeow=0,pets=[],flash='',flashUntil=0;
function place(){cat.style.transform='translate('+catX+'px,'+CATY+'px)'}
function pose(p){cat.classList.remove('sleep','eat','drink','groom','play','happy','annoyed','tilt','twitch');if(p)cat.classList.add(p)}
function busy(ms){B='busy';busyUntil=performance.now()+ms}
function moveTo(x,cb,st){
  clearTimeout(mt);
  if(Math.abs(x-catX)<2){cat.classList.remove('walk');cb&&cb();return}
  busy(1800);if(st)B=st;cat.classList.add('walk');catX=x;place();
  mt=setTimeout(()=>{cat.classList.remove('walk');cb&&cb()},1600);
}
function say(t,ms){
  $('bubt').textContent=t;
  const w=Math.max(54,t.length*8.5+22);$('bubr').setAttribute('x',-w/2);$('bubr').setAttribute('width',w);
  $('bub').classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>$('bub').classList.remove('on'),ms||2200);
}
function msg(t,ms){flash=t;flashUntil=Date.now()+(ms||3500);renderStatus()}
function hearts(n){
  for(let i=0;i<(n||3);i++){
    const g=document.createElementNS(SVGNS,'g');
    g.setAttribute('transform','translate('+(catX-14+Math.random()*28)+','+(CATY-120-Math.random()*12)+')');
    const p=document.createElementNS(SVGNS,'path');
    p.setAttribute('d','M0 4 C-6 -2 -8 -7 -4 -9 C-2 -10 0 -8 0 -6 C0 -8 2 -10 4 -9 C8 -7 6 -2 0 4Z');
    p.setAttribute('fill','#e84f6a');p.setAttribute('class','heart');
    p.style.setProperty('--dx',(Math.random()*24-12)+'px');p.style.animationDelay=(i*.18)+'s';
    g.appendChild(p);$('fx').appendChild(g);setTimeout(()=>g.remove(),2200);
  }
}
function applyCoat(){
  const c=COATS[S?S.coat:pickCoat];
  for(const k in c) if(k!=='n') cat.style.setProperty('--'+k,c[k]);
}
function blink(){
  if(!cat.classList.contains('sleep')){cat.classList.add('blink');setTimeout(()=>cat.classList.remove('blink'),140)}
  setTimeout(blink,2500+Math.random()*5000);
}
function earTwitch(){
  cat.classList.add('twitch');setTimeout(()=>cat.classList.remove('twitch'),260);
  setTimeout(earTwitch,6000+Math.random()*9000);
}

/* ---------- acciones ---------- */
const asleepNow=()=>S&&(isNight(now())||S.nap);
function needs(){
  if(S.health<40) return 'sad';
  if(S.food<30||S.water<30||S.litter>70||S.mood<30) return 'need';
  return '';
}
function pet(){
  if(!S) return;
  const t=performance.now();ac();
  if(B==='sleep'){
    cat.classList.add('twitch');setTimeout(()=>cat.classList.remove('twitch'),300);
    S.mood=clamp(S.mood-1);msg('Shh… '+S.name+' está durmiendo. Mueve una oreja y sigue soñando.');return;
  }
  if(B==='eat'||B==='drink'){msg(S.name+' está ocupado '+(B==='eat'?'comiendo':'bebiendo')+'.');return}
  if(B==='busy'&&cat.classList.contains('play')) return;
  pets=pets.filter(x=>t-x<20000);pets.push(t);
  if(pets.length>6){
    pose('annoyed');busy(2600);hiss();say('¡Fff!',1500);S.mood=clamp(S.mood-3);pets=[];
    note(S.name+' se cansó de los mimos');msg('Demasiados mimos: '+S.name+' necesita su espacio.');
    setTimeout(()=>{pose('');moveTo(SITX+(catX>SITX?-30:30),()=>{B='idle'})},1300);
    return;
  }
  pose('happy');busy(2200);purr(2.4);hearts(3);
  S.mood=clamp(S.mood+Math.max(2,9-pets.length));
  if(pets.length===1) note('Acariciaste a '+S.name+'. Ronroneó');
  setTimeout(()=>{if(cat.classList.contains('happy')){pose('');B='idle'}},2200);
  save();render();
}
function play(){
  if(!S) return; ac();
  if(asleepNow()){msg(S.name+(S.nap?' está tomando una siesta':' duerme de noche')+'. Déjalo descansar.');return}
  if(S.energy<15){msg(S.name+' está muy cansado para jugar.');return}
  if(B==='eat'||B==='drink'){msg('Espera a que termine de '+(B==='eat'?'comer':'beber')+'.');return}
  clearTimeout(mt);cat.classList.remove('walk');
  const x=SITX;catX=x;place();
  $('toyg').setAttribute('transform','translate('+(x+38)+',0)');
  $('toy').classList.add('on');pose('play');busy(6500);
  setTimeout(()=>meow(),900);
  setTimeout(()=>{
    $('toy').classList.remove('on');pose('');B='idle';
    S.mood=clamp(S.mood+16);S.energy=clamp(S.energy-9);S.food=clamp(S.food-3);S.water=clamp(S.water-3);
    hearts(2);note('Jugaste con '+S.name+' con la pluma');save(true);render();
  },6200);
}
function feed(){
  if(!S) return;
  const was=S.bowlF;S.bowlF=100;
  note(was>60?'Rellenaste el plato de comida':'Serviste comida');
  if(!asleepNow()&&B==='idle'&&S.food<85) setTimeout(()=>{if(B==='idle'&&!asleepNow())goEat()},700);
  if(asleepNow()) msg('Plato lleno. '+S.name+' comerá cuando despierte.');
  save(true);render();
}
function water(){
  if(!S) return;
  S.bowlW=100;note('Pusiste agua fresca');
  if(asleepNow()) msg('Agua fresca lista para cuando despierte.');
  save(true);render();
}
function clean(){
  if(!S) return;
  const dirty=S.litter;S.litter=0;S.mood=clamp(S.mood+(dirty>50?6:2));
  note(dirty>8?'Limpiaste el arenero':'Revisaste el arenero: estaba limpio');
  save(true);render();
}
function vet(){
  if(!S) return;
  S.health=clamp(S.health+50);S.mood=clamp(S.mood-12);
  note('Llevaste a '+S.name+' al veterinario. Volvió algo enojado, pero mejor');
  msg(S.name+' volvió del veterinario. Revisa que tenga comida y agua.');
  save(true);render();
}
function goEat(){
  if(B!=='idle') return;
  moveTo(FOODX,()=>{pose('eat');B='eat'});
}
function goDrink(){
  if(B!=='idle') return;
  moveTo(WATERX,()=>{pose('drink');B='drink'});
}
function idleAct(){
  const r=Math.random(),n=needs();
  if(n&&performance.now()>nextMeow){meow(n==='sad');say(n==='sad'?'miau…':'¡Miau!');nextMeow=performance.now()+30000+Math.random()*30000;return}
  if(r<.32){pose('groom');busy(4200);setTimeout(()=>{if(cat.classList.contains('groom')){pose('');B='idle'}},4200)}
  else if(r<.5){pose('tilt');busy(1600);setTimeout(()=>{if(cat.classList.contains('tilt')){pose('');B='idle'}},1600)}
  else if(r<.72){moveTo(150+Math.random()*90,()=>{B='idle'})}
  else if(r<.8&&S.mood>70){meow();say('Mrrp')}
}

/* ---------- bucle ---------- */
let last=performance.now(),saveT=0;
function tick(){
  const t=performance.now(),dt=(t-last)/1000;last=t;
  if(!S){renderClock();return}
  if(dt>120){S.saved=Date.now()-dt*1000;catchUp();}
  else{
    const f=S.fast?60:1;
    if(S.fast) S.offset+=dt*1000*(f-1);
    sim(dt*f/3600,now(),true);
  }
  const asleep=asleepNow();
  if(B==='busy'&&t>busyUntil+3000){pose('');B='idle'}
  if(asleep&&B!=='sleep'&&B!=='going'){
    $('toy').classList.remove('on');pose('');B='going';
    moveTo(BEDX,()=>{pose('sleep');B='sleep'},'going');
    setTimeout(()=>{if(B==='going'){cat.classList.remove('walk');pose('sleep');B='sleep'}},2400);
  } else if(!asleep&&B==='sleep'){
    pose('');cat.classList.add('stretch');busy(1500);
    note(S.name+' se despertó y se estiró');
    setTimeout(()=>{cat.classList.remove('stretch');moveTo(SITX,()=>{B='idle';meow();say('¡Miau!')})},1400);
  } else if(B==='eat'||B==='drink'){
    const eat=B==='eat',rate=eat?5:7;
    const a=Math.min(eat?S.bowlF:S.bowlW,100-(eat?S.food:S.water),rate*dt);
    if(eat){S.bowlF-=a;S.food+=a;S.litter=clamp(S.litter+a*.25)}else{S.bowlW-=a;S.water+=a;S.litter=clamp(S.litter+a*.12)}
    if((eat?S.food:S.water)>=98||(eat?S.bowlF:S.bowlW)<=.5){
      pose('');note(S.name+(eat?' comió':' bebió agua'));B='idle';
      moveTo(SITX,()=>{B='idle'});save(true);
    }
  } else if(B==='idle'&&!asleep){
    if(S.food<70&&S.bowlF>1) goEat();
    else if(S.water<70&&S.bowlW>1) goDrink();
    else if(t>nextIdle){nextIdle=t+7000+Math.random()*9000;idleAct()}
  }
  saveT+=dt;if(saveT>5){saveT=0;save()}
  render();
}

/* ---------- pintar ---------- */
const statVal=k=>k==='clean'?100-S.litter:S[k];
function buildStats(){
  $('stats').innerHTML=STATS.map(([k,l])=>'<div class="stat" id="s_'+k+'"><div class="top"><span>'+l+'</span><b>0%</b></div><div class="bar"><i></i></div></div>').join('');
}
function renderClock(){
  const t=now();$('clk').textContent=fmt(t);
  const ph=S?phase(t):(hourOf(t)>=22||hourOf(t)<7?'night':'day');
  $('phase').textContent=ph==='night'?'Noche':ph==='dusk'?'Atardecer':'Día';
  $('sky').setAttribute('fill','url(#sky'+(ph==='night'?'N':ph==='dusk'?'K':'D')+')');
  $('sun').style.display=ph==='day'?'':'none';$('moon').style.display=ph==='night'?'':'none';
  $('night').style.opacity=ph==='night'?.5:0;$('dusk').style.opacity=ph==='dusk'?.14:0;$('glow').style.opacity=ph==='night'?1:0;
  const rx=ph==='night'?4.3:ph==='dusk'?3:1.8;
  for(const p of document.querySelectorAll('.pup')) p.setAttribute('rx',rx);
}
function renderStatus(){
  if(!S) return;
  let m;
  if(Date.now()<flashUntil) m=flash;
  else if(B==='sleep'||B==='going') m=S.nap?S.name+' toma una siesta. Los gatos duermen muchas horas al día.':S.name+' duerme. Despertará a las '+hh(S.sleepTo)+'.';
  else if(B==='eat') m=S.name+' está comiendo.';
  else if(B==='drink') m=S.name+' está bebiendo agua.';
  else if(S.health<40) m=S.name+' se ve decaído. Llévalo al veterinario y dale comida y agua.';
  else if(S.food<30&&S.bowlF<2) m='Tiene hambre y el plato está vacío.';
  else if(S.water<30&&S.bowlW<2) m='Tiene sed y no queda agua.';
  else if(S.litter>70) m='El arenero está sucio: '+S.name+' no está contento.';
  else if(S.mood<30) m=S.name+' se siente solo. Acarícialo o juega con él.';
  else if(cat.classList.contains('groom')) m=S.name+' se está lamiendo la pata.';
  else if(cat.classList.contains('happy')) m=S.name+' ronronea.';
  else if(cat.classList.contains('play')) m=S.name+' caza la pluma.';
  else if(S.mood>75&&S.health>80) m=S.name+' está feliz y tranquilo.';
  else m=S.name+' anda por la casa.';
  $('status').textContent=m;
}
function render(full){
  renderClock();
  if(!S) return;
  $('title').textContent=S.name;
  const days=Math.floor((Date.now()-S.born)/864e5);
  $('age').textContent=COATS[S.coat].n+' · '+(days<1?'llegó hoy':days===1?'1 día contigo':days+' días contigo');
  for(const[k] of STATS){
    const v=Math.round(statVal(k)),el=$('s_'+k);
    el.querySelector('b').textContent=v+'%';el.querySelector('i').style.width=v+'%';
    el.classList.toggle('low',v<25);
  }
  const kn=Math.ceil(S.bowlF/10);[...$('kib').children].forEach((c,i)=>c.style.display=i<kn?'':'none');
  $('wat').setAttribute('opacity',S.bowlW>1?(.35+.65*S.bowlW/100).toFixed(2):0);
  $('wat').setAttribute('ry',(1.5+2.3*S.bowlW/100).toFixed(2));
  const cn=Math.round(S.litter/100*6);[...$('clumps').children].forEach((c,i)=>c.style.display=i<cn?'':'none');
  $('flies').setAttribute('display',S.litter>70?'inline':'none');
  $('aVet').disabled=S.health>=70;
  renderStatus();
  if(full) renderLog();
}
function renderLog(){
  const ul=$('log');ul.textContent='';
  if(!S) return;
  for(const e of S.log.slice(-6).reverse()){
    const li=document.createElement('li'),tm=document.createElement('time'),sp=document.createElement('span');
    tm.textContent=fmt(e.t);sp.textContent=e.m;li.append(tm,sp);ul.appendChild(li);
  }
}
function note(m){if(!S)return;S.log.push({t:now(),m});if(S.log.length>30)S.log=S.log.slice(-30);renderLog()}

/* ---------- ventanas ---------- */
function coatPicker(id,cur,onPick){
  const box=$(id);box.textContent='';
  for(const k in COATS){
    const b=document.createElement('button'),i=document.createElement('i');
    b.type='button';b.setAttribute('aria-pressed',k===cur);
    i.style.background='linear-gradient(135deg,'+COATS[k].fur+' 55%,'+(COATS[k].stO?COATS[k].st:k==='siames'?COATS[k].pt:COATS[k].bel)+' 55%)';
    b.append(i,document.createTextNode(COATS[k].n));
    b.onclick=()=>{[...box.children].forEach(c=>c.setAttribute('aria-pressed',c===b));onPick(k)};
    box.appendChild(b);
  }
}
function closeAll(){$('mAdopt').classList.remove('on');$('mSet').classList.remove('on')}
function openAdopt(){
  coatPicker('coats1',pickCoat,k=>{pickCoat=k;applyCoat()});
  $('mAdopt').classList.add('on');
}
let setCoat='naranja';
function openSet(){
  if(!S){openAdopt();return}
  $('nm2').value=S.name;setCoat=S.coat;
  coatPicker('coats2',S.coat,k=>{setCoat=k;S.coat=k;applyCoat()});
  const opts=sel=>Array.from({length:24},(_,h)=>'<option value="'+h+'"'+(h===sel?' selected':'')+'>'+hh(h)+'</option>').join('');
  $('sf').innerHTML=opts(S.sleepFrom);$('sw').innerHTML=opts(S.sleepTo);
  $('snd').checked=!!S.sound;$('fast').checked=!!S.fast;
  $('rc').classList.remove('on');
  $('mSet').classList.add('on');
}
$('adopt').onclick=()=>{
  const n=cleanName($('nm').value)||'Michi';
  S=fresh(n,pickCoat);ac();
  note(n+' llegó a casa');applyCoat();closeAll();save(true);render(true);
  setTimeout(()=>{meow();say('¡Miau!')},500);
};
$('saveSet').onclick=()=>{
  const n=cleanName($('nm2').value);
  if(n&&n!==S.name){note('Ahora se llama '+n);S.name=n}
  S.coat=setCoat;
  const a=+$('sf').value,b=+$('sw').value;
  if(a!==b){S.sleepFrom=a;S.sleepTo=b}
  S.sound=$('snd').checked;
  const f=$('fast').checked;
  if(f!==S.fast){S.fast=f;if(!f){S.offset=0;msg('El reloj volvió a la hora real.')}else msg('Modo rápido: cada minuto real pasa una hora.')}
  applyCoat();closeAll();save(true);render(true);
};
$('reset').onclick=()=>$('rc').classList.add('on');
$('resetYes').onclick=()=>{
  S=null;try{localStorage.removeItem(KEY)}catch(e){}
  pose('');B='idle';catX=SITX;place();
  $('title').textContent='Tu gato';$('age').textContent='Esperando adopción';$('status').textContent='Adopta a tu gato para empezar.';
  renderLog();closeAll();$('nm').value='';openAdopt();
};
for(const m of['mAdopt','mSet']) $(m).addEventListener('keydown',e=>{if(e.key==='Escape'&&S)closeAll()});
$('mSet').addEventListener('click',e=>{if(e.target===$('mSet'))closeAll()});
$('gear').onclick=openSet;
$('aFood').onclick=feed;$('aWater').onclick=water;$('aPet').onclick=pet;$('aPlay').onclick=play;$('aClean').onclick=clean;$('aVet').onclick=vet;
cat.addEventListener('pointerdown',e=>{e.preventDefault();pet()});

/* mirada que sigue el dedo */
const svg=$('scene');
svg.addEventListener('pointermove',e=>{
  if(cat.classList.contains('sleep')) return;
  const m=svg.getScreenCTM();if(!m) return;
  const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(m.inverse());
  const dx=Math.max(-2.4,Math.min(2.4,(q.x-catX)/35)),dy=Math.max(-1.6,Math.min(1.6,(q.y-(CATY-87))/35));
  $('look').setAttribute('transform','translate('+dx.toFixed(2)+','+dy.toFixed(2)+')');
});
svg.addEventListener('pointerleave',()=>$('look').setAttribute('transform',''));
document.addEventListener('visibilitychange',()=>{if(document.hidden)save(true)});
addEventListener('pagehide',()=>save(true));

/* ---------- arranque ---------- */
function start(){
  buildStats();
  S=fix(loadLocal());
  if(S){catchUp();}
  applyCoat();
  if(S&&asleepNow()){catX=BEDX;cat.classList.add('quick');place();pose('sleep');B='sleep';setTimeout(()=>cat.classList.remove('quick'),50)}
  else place();
  render(true);
  if(!S) openAdopt();
  setInterval(tick,1000);
  setTimeout(blink,2000);setTimeout(earTwitch,5000);
}
start();
}
