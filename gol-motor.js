// Gol de Michi: reglas y física del partido, sin dibujo. Así se puede simular miles de veces para medir la dificultad.
export const W=440,SUELO=214,ARCO=30,ALTO=72,R=8,DUR=60;
const G=560,ALC=30;
// pun: puntería (parte de los remates que van al arco) · fue: fuerza de sus remates
// desc: cuánto se repliega después de rematar (s)
// lag: cuánto tarda el rival en ver lo que pasa (s) · err: cuánto se equivoca (px) · vel: velocidad · pate: ganas de rematar
export const DIF={
  barrio: {n:'Barrio', lag:.42,err:30,vel:.74,pate:.26,arq:.45,pun:.20,fue:.58,desc:2.6},
  estadio:{n:'Estadio',lag:.30,err:19,vel:.88,pate:.40,arq:.57,pun:.30,fue:.68,desc:1.9},
  clasico:{n:'Clásico',lag:.20,err:11,vel:1.0,pate:.55,arq:.70,pun:.42,fue:.80,desc:1.2}
};
export const PUNTOS={patada:100,cabeza:130,palomita:220,chilena:260};
const lim=(v,a,b)=>v<a?a:v>b?b:v;
export function crearPartido({dif='barrio',azar=Math.random,energia=100}={}){
  const D=DIF[dif]||DIF.barrio,ene=.93+.07*lim(energia,0,100)/100;
  const jug=(x,d)=>({x,y:SUELO,vx:0,vy:0,d,carga:0,cd:0,toco:0,anim:0,tipo:'',lento:0,rapido:0});
  const P={t:DUR,p:jug(120,1),r:jug(320,-1),a:jug(W-ARCO-12,-1),b:{x:W/2,y:90,vx:0,vy:0,s:0},goles:[0,0],pts:0,combo:0,mejor:0,pausa:.9,fin:false,ev:[],items:[],prox:9+azar()*6,ult:'',est:'presionar',tipos:{}};
  const mem=[];let ruido=0,rt=0,pens=0,meta=P.r.x,quiere=false,salta=false,repl=0;
  const suelo=j=>j.y>=SUELO-.5;
  const saque=q=>{Object.assign(P.b,{x:W/2,y:80,vx:q*30,vy:0,s:0});P.p.x=120;P.r.x=320;for(const j of[P.p,P.r]){j.vx=j.vy=0;j.y=SUELO;j.carga=0}P.pausa=.9;mem.length=0};
  // la dificultad sube si vas ganando y baja un poco si vas perdiendo
  const extra=()=>lim((P.goles[0]-P.goles[1])*.055,-.12,.2);

  const seEscapa=()=>{P.a.toco=1.1};

  function golpe(j,yo){
    const b=P.b,dx=(b.x-j.x)*j.d,alt=j.y-b.y,dist=Math.hypot(b.x-(j.x+j.d*13),b.y-(j.y-30));
    j.anim=.28;j.cd=.45;j.tipo='patada';
    const fuerza=.45+.55*j.carga;j.carga=0;
    if(dist>ALC+14) return '';
    const aire=j.y<SUELO-7;
    let tipo='patada';
    if(aire&&dx<4&&alt>38) tipo='chilena';
    else if(aire&&Math.abs(j.vx)>70&&alt>14&&alt<=42&&dx>6) tipo='palomita';
    else if(aire&&alt>34) tipo='cabeza';
    j.tipo=tipo;j.toco=.3;
    const otro=yo?P.r:P.p;
    // el momento del golpe: qué tan cerca estaba la pelota del punto justo
    const c=dist<15?2:dist<28?1:0,desv=[.34,.14,.03][c]*(azar()*2-1);
    const meta=j.d>0?W-6:6,lejos=Math.abs(meta-b.x),v=(190+380*fuerza)*(c===2?1.12:c===1?1:.8)*(tipo==='cabeza'?.86:1)*(yo?1:D.fue+extra()*.4),bien=yo||azar()<D.pun+extra();
    const altura=!bien?ALTO*(1.35+azar()*.8):tipo==='patada'?ALTO*(.25+.55*azar()):ALTO*(.2+.6*azar());
    const T=lejos/(v*.92),vy=((SUELO-altura-b.y)-.5*G*T*T)/T;
    b.vx=j.d*v*Math.cos(desv);b.vy=lim(vy,-430,160)+desv*260;b.s=j.d*(azar()-.5)*(c===2?3:2);
    // un golpe preciso pasa entre las patas del otro
    if(yo?c===2||(c===1&&azar()<.6):bien&&azar()<.5) otro.toco=.45;
    // al arquero se le puede escapar: más si el golpe fue preciso, menos en las dificultades altas
    if(yo&&azar()<[.05,.3,.6][c]*(1.45-D.arq-extra())*(fuerza-.4)*1.7*(lejos<190?1:.55)) seEscapa();
    P.ult=yo?tipo:'r';
    P.ev.push({k:'golpe',yo,tipo,c});
    return tipo;
  }
  function mover(j,ax,vmax,dt){
    const v=vmax*(j.lento>0?.5:1)*(j.rapido>0?1.35:1);
    j.vx+=lim(ax*v-j.vx,-900*dt,900*dt);j.x=lim(j.x+j.vx*dt,14,W-14);
    j.vy+=G*1.5*dt;j.y+=j.vy*dt;if(j.y>=SUELO){j.y=SUELO;j.vy=0}
    for(const k of['cd','toco','anim','lento','rapido']) j[k]=Math.max(0,j[k]-dt);
  }
  const brinco=j=>{if(suelo(j)){j.vy=-330;return true}return false};
  function cuerpo(j,alto){
    if(j.toco>0) return; // recién pateó: su cuerpo no estorba
    // el cuerpo empuja la pelota si no hay golpe
    const b=P.b,cx=j.x,cy=lim(b.y,j.y-alto,j.y-8),dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy)||1,m=R+13;
    if(d<m){const nx=dx/d,ny=dy/d,vn=(b.vx-j.vx)*nx+(b.vy-j.vy)*ny;b.x=cx+nx*m;b.y=cy+ny*m;if(vn<0){const f=vn<-150?1.12:1.35;b.vx-=f*vn*nx;b.vy-=f*vn*ny;if(vn<-150){b.vx*=.55;b.vy=b.vy*.55-60}}if(j!==P.p)P.ult='r'}
  }
  // adónde va a caer la pelota, con lo que el rival alcanzó a ver
  function caida(m){let{x,y,vx,vy}=m,t=0;while(t<1.2&&y<SUELO-26){vy+=G*.02;x+=vx*.02;y+=vy*.02;t+=.02;if(x<0||x>W)vx=-vx}return x}
  function pensar(dt){
    const lag=Math.max(.13,D.lag-extra()*.5);
    mem.push({t:P.t,x:P.b.x,y:P.b.y,vx:P.b.vx,vy:P.b.vy,px:P.p.x});
    while(mem.length>2&&mem[1].t>=P.t+lag) mem.shift();
    const m=mem[0];rt-=dt;pens-=dt;repl-=dt;
    if(rt<=0){ruido=(azar()*2-1)*D.err*(1-extra());rt=.35+azar()*.3}
    if(pens<=0){
      pens=.09;const x=caida(m)+ruido,r=P.r;
      P.est=m.x>W-120&&m.x>r.x-10?'despejar':m.x>r.x+18?'volver':m.px>m.x-46&&m.px<m.x&&m.x>W*.48?'bloquear':m.x<W*.42&&m.px>m.x-20?'contraatacar':'presionar';
      meta=P.est==='volver'?m.x+34:P.est==='bloquear'?Math.min(W-70,m.x+38):P.est==='despejar'?x+16:x+14;
      if(repl>0&&m.x<W*.6){P.est='volver';meta=W*.68}
      const cerca=Math.hypot(m.x-(r.x-13),m.y-(r.y-30))<ALC+10+Math.abs(ruido)*.25;
      quiere=cerca&&m.x<r.x+6&&azar()<D.pate+extra();
      salta=m.y<SUELO-58&&Math.abs(m.x-r.x)<46&&m.vy>-60&&azar()<D.pate*.55;
    }
  }
  function gol(yo){
    P.goles[yo?0:1]++;
    if(yo){
      const t=PUNTOS[P.ult]?P.ult:'patada';P.combo++;P.mejor=Math.max(P.mejor,P.combo);P.tipos[t]=(P.tipos[t]||0)+1;
      const pts=Math.round(PUNTOS[t]*(1+.5*(P.combo-1)));P.pts+=pts;P.ev.push({k:'gol',yo:true,tipo:t,pts,combo:P.combo});
    }else{P.combo=0;P.ev.push({k:'gol',yo:false})}
    if(P.t>0) saque(yo?1:-1);
  }
  // i: {izq,der,salto,golpe} · golpe es true mientras se mantiene el botón
  P.paso=(dt,i)=>{
    if(P.fin) return;
    if(P.pausa>0){P.pausa-=dt;return}
    P.t-=dt;if(P.t<=0){P.t=0;P.fin=true;P.ev.push({k:'fin'});return}
    const p=P.p,r=P.r,a=P.a,b=P.b,vj=165*ene;
    if(i.salto&&brinco(p)) P.ev.push({k:'salto'});
    if(i.golpe&&p.cd<=0) p.carga=Math.min(1,p.carga+dt/.55);
    else if(!i.golpe&&p.carga>0) golpe(p,true);
    mover(p,(i.der?1:0)-(i.izq?1:0),vj*(i.golpe?.8:1),dt);
    pensar(dt);
    const dx=meta-r.x;mover(r,Math.abs(dx)<5?0:Math.sign(dx),165*(D.vel+extra()*.5),dt);
    if(salta){brinco(r);salta=false}
    if(quiere&&r.cd<=0){quiere=false;r.carga=.2+azar()*.5;golpe(r,false);r.cd=.5+azar()*.4;repl=D.desc*(1-extra()*2)}
    // arquero: sigue la pelota tarde y salta a veces
    const m=mem[0]||b,arq=D.arq+extra();
    mover(a,m.x>W-150?lim((lim(m.x+20,W-ARCO-34,W-ARCO+2)-a.x)/8,-1,1):lim((W-ARCO-8-a.x)/8,-1,1),105*arq,dt);
    if(m.vx>150&&m.x>W-150&&m.y<SUELO-40&&azar()<arq*dt*7) if(suelo(a)) a.vy=-250*arq-40;
    // pelota
    b.vy+=G*dt;b.vx+=-b.vx*.12*dt;b.vy+=b.s*Math.abs(b.vx)*.012*dt*10;b.s*=1-.8*dt;
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    cuerpo(p,42);cuerpo(r,42);cuerpo(a,26);
    if(b.y>SUELO-R){b.y=SUELO-R;if(b.vy>40)P.ev.push({k:'bote',v:b.vy});b.vy=-b.vy*.68;if(Math.abs(b.vy)<26)b.vy=0;b.vx*=1-1.5*dt-(b.vy?.1:0);b.s=b.vx*.02}
    if(b.y<R){b.y=R;b.vy=Math.abs(b.vy)*.6}
    const sp=Math.hypot(b.vx,b.vy);if(sp>640){b.vx*=640/sp;b.vy*=640/sp}
    // arcos: por debajo del travesaño es gol; el travesaño y el techo del arco rebotan
    const dentro=b.y>SUELO-ALTO+R*.4;
    if(b.x>W-ARCO+R&&dentro){gol(true);return}
    if(b.x<ARCO-R&&dentro){gol(false);return}
    for(const px of[ARCO,W-ARCO]){const ex=b.x-px,ey=b.y-(SUELO-ALTO),d=Math.hypot(ex,ey)||1;if(d<R+3){const nx=ex/d,ny=ey/d,vn=b.vx*nx+b.vy*ny;b.x=px+nx*(R+3);b.y=SUELO-ALTO+ny*(R+3);if(vn<0){b.vx-=1.7*vn*nx;b.vy-=1.7*vn*ny;P.ev.push({k:'palo'})}}}
    if((b.x<ARCO||b.x>W-ARCO)&&b.y>SUELO-ALTO-R&&b.y<=SUELO-ALTO+R*.4&&b.vy>0){b.y=SUELO-ALTO-R;b.vy*=-.6;b.vx+=b.x<W/2?60:-60}
    if(b.x<R){b.x=R;b.vx=Math.abs(b.vx)*.45}if(b.x>W-R){b.x=W-R;b.vx=-Math.abs(b.vx)*.45}
    // objetos: el ovillo frena al otro y el pescado da velocidad
    P.prox-=dt;
    if(P.prox<=0&&P.items.length<1){P.prox=11+azar()*7;P.items.push({k:azar()<.5?'ovillo':'pescado',x:90+azar()*(W-200),y:-10,t:7})}
    for(const o of P.items){o.y=Math.min(SUELO-9,o.y+90*dt);o.t-=dt;for(const[j,yo] of[[p,true],[r,false]])if(o.t>0&&Math.abs(j.x-o.x)<20&&j.y-o.y<52&&o.y<j.y+6){o.t=0;if(o.k==='pescado')j.rapido=5;else(yo?r:p).lento=5;P.ev.push({k:'item',yo,item:o.k})}}
    P.items=P.items.filter(o=>o.t>0);
  };
  return P;
}
