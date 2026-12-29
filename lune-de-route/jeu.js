// Le mini-jeu : on conduit d'etape en etape, chaque arrivee ouvre une fiche.
const JEU=(()=>{
const $=i=>document.getElementById(i),PI2=Math.PI*2,EL=Math.sin(.838),CE=Math.cos(.838),MU=CARTE.MU,N=36,clamp=(v,a,b)=>v<a?a:v>b?b:v,doux=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('piste'),cx=cv.getContext('2d');let S=null,W=1,H=1,D=1,Z=8,joy=null,boucleId=0,av=0;const touches=new Set();
// ---- son
let ac,fx,mus,joueur=null,ticket=0,station=0,radio=true;const bandes={};
try{const r=JSON.parse(localStorage.getItem('ldr-radio')||'null');if(r)radio=r.on}catch{}
function audio(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext)();fx=ac.createGain();fx.connect(ac.destination);mus=ac.createGain();mus.gain.value=.5;mus.connect(ac.destination);ac.resume()}catch{}}
function coupe(){if(!joueur)return;const j=joueur;joueur=null;j.g.gain.setTargetAtTime(0,ac.currentTime,.08);j.s.stop(ac.currentTime+.5)}
async function capte(){if(!ac)return;const n=++ticket,[f,,,a,b]=RADIOS[station];coupe();if(!radio)return;try{if(!bandes[f]){const r=await fetch('r/'+f+'.mp3');const d=await ac.decodeAudioData(await r.arrayBuffer());for(const k in bandes)delete bandes[k];bandes[f]=d}if(n!==ticket||!S)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=bandes[f];s.loop=true;s.loopStart=a;s.loopEnd=b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.4);s.connect(g).connect(mus);s.start();joueur={s,g}}catch{}}
function note(f,t=0,d=.25,v=.12,type='sine'){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),q=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(v,q+.012);g.gain.exponentialRampToValueAtTime(.0005,q+d);o.connect(g).connect(fx);o.start(q);o.stop(q+d+.05)}
const fanfare=()=>[587,740,880,1175].forEach((f,i)=>{note(f,i*.1,.6,.13,'triangle');note(f*2,i*.1,.4,.04)}),vibre=n=>{try{navigator.vibrate?.(n)}catch{}};
// ---- images fabriquees au chargement
const coeur=(()=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.translate(48,52);const p=new Path2D('M0 34C-44 4-40-34-18-34-6-34 0-24 0-18 0-24 6-34 18-34 40-34 44 4 0 34Z');x.fillStyle='#a31f45';x.translate(0,5);x.fill(p);x.translate(0,-5);const g=x.createLinearGradient(0,-34,0,34);g.addColorStop(0,'#ff8aa2');g.addColorStop(1,'#f0436b');x.fillStyle=g;x.fill(p);x.fillStyle='#ffffffb0';x.beginPath();x.ellipse(-17,-17,8,5,-.6,0,7);x.fill();return c})();
const copie=c=>{const o=document.createElement('canvas');o.width=o.height=c.width;o.getContext('2d').drawImage(c,0,0);return o};
const pause=()=>new Promise(r=>setTimeout(r,0));
function taille(){W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,2.5);cv.width=W*D;cv.height=H*D;Z=clamp(Math.min(W,H)/47,7.4,12.5)}
addEventListener('resize',()=>S&&taille());
/** ouvre un voyage ; fini(resultat) est appele a la derniere etape */
async function ouvre(v,o={}){
 $('jeu').hidden=false;document.body.classList.add('joue');$('charge').hidden=false;$('hud').hidden=true;$('ctitre').textContent=v.titre;const jauge=p=>$('barre').style.width=p+'%';jauge(4);audio();taille();await pause();await pause();
 const jeton={};S={jeton};const img=o.planche;const m=CARTE.genere(v);jauge(14);await pause();
 const veh={...v.veh,txt:v.veh.txt||'',a:v.a,b:v.b},R=v.veh.v===3?5.2:4.4,vues=[];
 for(let i=0;i<N;i++){let c=null;try{c=D3.vehicule(veh,{size:340,yaw:i/N*PI2,R,el:.838})}catch(e){console.warn(e)}vues.push(c?copie(c):null);if(i%3===2){jauge(14+i/N*78);await pause();if(S?.jeton!==jeton)return}}
 let duo=null;try{const c=D3.couple(v.a,v.b,v.pet,{size:340,el:.7});duo=c&&copie(c)}catch{}
 const p=m.R[3],q=m.R[8];S={jeton,v,m,img,vues,duo,RV:R,o,x:p[0],y:p[1],a:Math.atan2(q[1]-p[1],q[0]-p[0]),vit:0,vus:new Set(),h:new Set(),auto:false,mode:'route',cam:{x:p[0],y:p[1],z:doux?1:.6},conf:[],pouss:[],bul:[],aide:true,t:0,act:-1};
 station=(AMB[v.amb]||{}).radio||0;majradio();capte();jauge(100);$('charge').hidden=true;$('hud').hidden=false;$('aide').style.opacity=1;hud();pilote(false);cv.focus();cancelAnimationFrame(boucleId);av=0;boucleId=requestAnimationFrame(boucle)}
function ferme(){S=null;cancelAnimationFrame(boucleId);coupe();ticket++;joy=null;touches.clear();$('jeu').hidden=true;document.body.classList.remove('joue');document.querySelectorAll('#jeu dialog[open]').forEach(d=>d.close())}
const suivante=()=>S.v.etapes.findIndex((e,i)=>!S.vus.has(i));
function hud(){const i=suivante();$('p1').textContent=i<0?'Voyage terminé':'Prochaine étape';$('p2').textContent=i<0?'Roulez librement':S.v.etapes[i].n;$('cpt').textContent=S.vus.size+'/'+S.m.n;$('cc').textContent=S.h.size}
function pilote(b){if(!S)return;S.auto=b;$('auto').setAttribute('aria-pressed',b);if(b)finaide()}
const finaide=()=>{if(S?.aide){S.aide=false;$('aide').style.opacity=0}};
function fete(x,y,n){if(doux)n=6;for(let i=0;i<n;i++){const a=Math.random()*PI2,v=6+Math.random()*13;S.conf.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-9,t:0,l:.9+Math.random()*.8,r:.8+Math.random()*1.1})}}
function klaxon(){if(!S)return;audio();for(const[t,d]of[[0,.13],[.18,.24]])for(const f of[440,554])note(f,t,d,.07,'sawtooth');vibre(30);S.bul.push({x:S.x,y:S.y-6,t:0});S.m.moutons.forEach(m=>Math.hypot(m.x-S.x,m.y-S.y)<17&&saute(m))}
function saute(m){const a=Math.atan2(m.y-S.y,m.x-S.x)+Math.sin(m.t*9)*.5;m.vx=Math.cos(a)*7;m.vy=Math.sin(a)*7;m.s=.9+Math.random()*.6;m.d=((Math.round(Math.atan2(-m.vy/EL,m.vx)/(Math.PI/4))%8)+8)%8}
function arrive(i){const j=S.jeton,neuf=!S.vus.has(i);S.act=i;S.vit=0;S.mode='arrive';if(neuf){S.vus.add(i);fanfare();vibre([40,60,40]);fete(S.x,S.y,34);hud()}setTimeout(()=>{if(S?.jeton!==j)return;S.o.fiche(S.v,i,()=>{if(S?.jeton!==j)return;S.mode='route';S.sorti=false;if(neuf&&S.vus.size===S.m.n&&!S.fini){S.fini=true;fanfare();S.o.fini?.({coeurs:S.h.size,total:S.m.coeurs.length,etapes:S.m.n})}})},neuf&&!doux?1150:150)}
// ---- commandes
cv.addEventListener('pointerdown',e=>{panneau(false);if(S?.mode!=='route')return;try{cv.setPointerCapture(e.pointerId)}catch{}joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};e.preventDefault()});
cv.addEventListener('pointermove',e=>{if(!joy||e.pointerId!==joy.id)return;let dx=e.clientX-joy.x,dy=e.clientY-joy.y;const l=Math.hypot(dx,dy);if(l>64){joy.x+=dx*(1-64/l);joy.y+=dy*(1-64/l);dx*=64/l;dy*=64/l}joy.dx=dx;joy.dy=dy;if(l>12){pilote(false);finaide()}});
const lache=e=>{if(joy&&e.pointerId===joy.id)joy=null};cv.addEventListener('pointerup',lache);cv.addEventListener('pointercancel',lache);
const DIR={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
addEventListener('keydown',e=>{if(!S||document.querySelector('dialog[open]'))return;if(DIR[e.code]){touches.add(e.code);pilote(false);finaide();e.preventDefault()}else if(e.code==='Space'&&e.target===cv){klaxon();e.preventDefault()}});
addEventListener('keyup',e=>touches.delete(e.code));addEventListener('blur',()=>{touches.clear();joy=null});
$('auto').onclick=()=>pilote(!S.auto);$('klaxon').onclick=klaxon;$('quitte').onclick=()=>{const o=S?.o;ferme();o?.quitte?.()};
$('revoir').onclick=()=>arrive(S.pres);
// ---- radio
const panneau=b=>{$('radio').hidden=!b;$('bradio').setAttribute('aria-expanded',b)};
$('touches').innerHTML=RADIOS.map((r,i)=>`<button data-i="${i}" aria-label="${r[1]}">${i+1}</button>`).join('');
const majradio=()=>{$('rn').textContent=radio?RADIOS[station][1]:'Radio éteinte';$('rg').textContent=radio?RADIOS[station][2]:'Le bruit de la route';[...$('touches').children].forEach((b,i)=>b.setAttribute('aria-pressed',radio&&i===station));$('rp').textContent=radio?'Éteindre la radio':'Allumer la radio';try{localStorage.setItem('ldr-radio',JSON.stringify({on:radio}))}catch{}};
$('bradio').onclick=()=>panneau($('radio').hidden);$('touches').onclick=e=>{const b=e.target.closest('button');if(!b)return;station=+b.dataset.i;radio=true;majradio();capte()};$('rp').onclick=()=>{radio=!radio;majradio();capte()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)ac?.suspend();else if(S)ac?.resume()});
// ---- boucle
function pas(dt){const m=S.m;S.t+=dt;
 if(S.mode==='route'&&!document.querySelector('dialog[open]')){let tx=0,ty=0,g=0;if(joy){const l=Math.hypot(joy.dx,joy.dy);if(l>10){tx=joy.dx/l;ty=joy.dy/l;g=clamp((l-6)/42,.25,1)}}for(const k of touches){tx+=DIR[k][0];ty+=DIR[k][1];g=1}
  let pr=0,md=1e9;m.R.forEach((p,i)=>{const d=Math.hypot(p[0]-S.x,p[1]-S.y);if(d<md){md=d;pr=i}});S.pr=pr;const c=suivante(),but=c<0?m.R.length-1:m.idx[c];
  if(S.auto&&!g&&Math.abs(but-pr)>0){const n=m.R[clamp(pr+(but>pr?1:-1)*Math.min(3,Math.abs(but-pr)),0,m.R.length-1)];tx=n[0]-S.x;ty=n[1]-S.y;g=1}
  const vole=S.v.veh.v===3,hors=!vole&&md>3.4,vmax=hors?9.5:14.5;if(g){const w=Math.atan2(ty,tx),d=((w-S.a+Math.PI*3)%PI2)-Math.PI,r=(S.auto?5.5:4.4)*dt;S.a+=clamp(d,-r,r);S.vit+=(vmax*g*(Math.abs(d)>1.6?.35:1)-S.vit)*Math.min(1,dt*3)}else S.vit*=Math.exp(-dt*4);
  if(S.vit>.05){const c=Math.cos(S.a),s=Math.sin(S.a),nx=clamp(S.x+c*S.vit*dt,4,m.L-4),ny=clamp(S.y+s*S.vit*dt,4,m.H-4),ok=(a,b)=>vole||m.terre(a,b);if(ok(nx+c*1.2,ny+s*1.2)){S.x=nx;S.y=ny}else if(ok(nx+Math.sign(c),S.y)){S.x=nx;S.vit*=.97}else if(ok(S.x,ny+Math.sign(s))){S.y=ny;S.vit*=.97}else S.vit*=.5;
   if(!vole&&!doux&&S.vit>5&&Math.random()<dt*(hors?30:13)){const q=(Math.random()-.5)*2;S.pouss.push({x:S.x-c*3.6+s*q,y:S.y-s*3.6-c*q,t:0,r:.5+Math.random()*.5,c:hors?'#e4cfa0':'#f4efe2'})}}
  m.coeurs.forEach((h,i)=>{if(!S.h.has(i)&&Math.hypot(h[0]-S.x,h[1]-S.y)<3.1){S.h.add(i);hud();const f=660*Math.pow(2,(S.h.size%8)/8);note(f,0,.3,.12);note(f*2,.07,.3,.07);vibre(12);fete(h[0],h[1],5)}});
  m.moutons.forEach(b=>{if(b.s<=0&&Math.hypot(b.x-S.x,b.y-S.y)<4.6)saute(b)});
  let pres=-1;m.E.forEach((p,i)=>{const r=m.R[m.idx[i]];if(Math.hypot(r[0]-S.x,r[1]-S.y)<4.3)pres=i});if(pres<0)S.sorti=true;S.pres=pres;if(pres>=0&&!S.vus.has(pres))arrive(pres);$('revoir').hidden=!(pres>=0&&S.vus.has(pres)&&S.mode==='route')}
 for(const b of m.moutons){b.t+=dt;if(b.s>0){b.s-=dt;const x=b.x+b.vx*dt,y=b.y+b.vy*dt;if(m.terre(x,y)){b.x=x;b.y=y}}}
 for(const[a,l]of[[S.conf,0],[S.pouss,.8],[S.bul,1]])for(let i=a.length;i--;){const p=a[i];p.t+=dt;if(p.vx!==undefined){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=24*dt}if(p.t>(p.l||l))a.splice(i,1)}
 const z=S.mode==='arrive'?1.2:1.03-S.vit*.0075,e=1-Math.exp(-dt*4),C=S.cam;let cx_=S.x+Math.cos(S.a)*S.vit*.28,cy_=S.y+Math.sin(S.a)*S.vit*.28;if(S.mode==='arrive'){cx_=(S.x+m.D[S.act][0])/2;cy_=S.y+2}C.x+=(cx_-C.x)*e;C.y+=(cy_-C.y)*e;C.z+=(z-C.z)*(1-Math.exp(-dt*2.5))}
const txt=(t,x,y,px,f='600')=>{cx.font=`${f} ${px}px Fredoka,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(t,x,y)};
function pancarte(t,x,y){t=t.length>24?t.slice(0,23)+'…':t;cx.save();cx.translate(x,y);cx.scale(1/Z,1/Z);cx.font='600 15px Fredoka,sans-serif';const w=cx.measureText(t).width+24;cx.fillStyle='#063d2766';cx.beginPath();cx.roundRect(-w/2,-12,w,30,8);cx.fill();cx.fillStyle='#0a5c3a';cx.beginPath();cx.roundRect(-w/2,-15,w,30,8);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=1.6;cx.beginPath();cx.roundRect(-w/2+3,-12,w-6,24,6);cx.stroke();cx.fillStyle='#fff';txt(t,0,1,15);cx.restore()}
const COUL={lieu:'#5a2a8c',hotel:'#2f7fc4',resto:'#e2452f'};
function bulle(x,y,type,t){cx.save();cx.translate(x,y+(doux?0:Math.sin(t*3.2)*.6));cx.scale(1/Z,1/Z);cx.fillStyle=COUL[type];cx.beginPath();cx.arc(0,0,24,0,7);cx.moveTo(-9,20);cx.lineTo(0,35);cx.lineTo(9,20);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,22.5,0,7);cx.stroke();cx.lineWidth=2.6;cx.lineCap=cx.lineJoin='round';cx.beginPath();if(type==='hotel'){cx.moveTo(-11,8);cx.lineTo(-11,-7);cx.moveTo(-11,3);cx.lineTo(11,3);cx.lineTo(11,8);cx.moveTo(-3,3);cx.lineTo(-3,-3);cx.lineTo(7,-3);cx.quadraticCurveTo(11,-3,11,3)}else if(type==='resto'){cx.moveTo(-6,-10);cx.lineTo(-6,10);cx.moveTo(-10,-10);cx.lineTo(-10,-4);cx.quadraticCurveTo(-6,0,-2,-4);cx.lineTo(-2,-10);cx.moveTo(6,10);cx.lineTo(6,-10);cx.quadraticCurveTo(12,-5,6,2)}else{cx.roundRect(-11,-7,22,15,4);cx.moveTo(4,0);cx.arc(0,0,4,0,7)}cx.stroke();cx.restore()}
function dessine(){const m=S.m,t=S.t,zz=Z*S.cam.z,k=zz*D,ox=W*D/2-S.cam.x*k,oy=H*D/2-S.cam.y*k,x0=-ox/k,y0=-oy/k,x1=x0+W/zz,y1=y0+H/zz;cx.setTransform(1,0,0,1,0,0);cx.fillStyle=m.mer;cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(m.sol,ox,oy,m.L*k,m.H*k);cx.setTransform(k,0,0,k,ox,oy);cx.lineJoin=cx.lineCap='round';const vis=(x,y,g=10)=>x>x0-g&&x<x1+g&&y>y0-g&&y<y1+g+8;
 const c=suivante();if(c>=0&&S.pr!==undefined&&S.mode==='route'){const but=m.idx[c],s=but>S.pr?1:-1,ph=doux?0:(t*3)%4;cx.fillStyle='#ffd257';for(let i=3;i<Math.min(Math.abs(but-S.pr),28);i++){if((i+4-Math.floor(ph))%4)continue;const a=m.R[S.pr+s*i],b=m.R[S.pr+s*(i+1)]||a,f=ph%1;cx.save();cx.translate(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f);cx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));cx.beginPath();cx.moveTo(1.1,0);cx.lineTo(-.7,-1.25);cx.lineTo(-.2,0);cx.lineTo(-.7,1.25);cx.fill();cx.restore()}}
 m.idx.forEach((q,i)=>{const p=m.R[q];if(!vis(p[0],p[1]))return;const v=S.vus.has(i);cx.save();cx.translate(p[0],p[1]);cx.scale(1,EL);cx.lineWidth=.7;cx.strokeStyle=v?'#ffffff80':'#fff';cx.setLineDash([2.2,1.7]);cx.lineDashOffset=doux||v?0:-t*3;cx.beginPath();cx.arc(0,0,4.3,0,7);cx.stroke();cx.setLineDash([]);if(!v){cx.fillStyle='#ffd25740';cx.fill()}cx.restore()});
 for(const p of S.pouss){const f=p.t/.8;cx.globalAlpha=(1-f)*.75;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y-f*1.4,p.r*(1+f*1.8),0,7);cx.fill()}cx.globalAlpha=1;
 const vole=S.v.veh.v===3,L=m.deco.filter(d=>vis(d.x,d.y,17));m.moutons.forEach(b=>vis(b.x,b.y)&&L.push({b,x:b.x,y:b.y}));m.coeurs.forEach((h,i)=>!S.h.has(i)&&vis(h[0],h[1])&&L.push({h:1,i,x:h[0],y:h[1]}));L.push({veh:1,x:S.x,y:S.y+(vole?60:.6)});if(S.mode==='arrive'&&S.duo){const p=m.D[S.act],s=Math.sign(p[0]-S.x)||1;L.push({duo:1,x:S.x+s*6.4,y:p[1]+4.5})}
 L.sort((a,b)=>a.y-b.y);for(const d of L){if(d.veh){const c=S.vues[((Math.round(Math.atan2(-Math.sin(S.a)/EL,Math.cos(S.a))/PI2*N)%N)+N)%N],w=S.RV*2*MU;if(c){const dy=vole?2.4*CE*MU+1.2+(doux?0:Math.sin(t*1.6)*.7):(S.vit>2&&!doux?Math.abs(Math.sin(t*17))*.12:0);cx.drawImage(c,S.x-w/2,S.y-w/2-dy,w,w)}else{cx.fillStyle=S.v.veh.c1;cx.beginPath();cx.arc(S.x,S.y,3,0,7);cx.fill()}}
  else if(d.duo){const w=1.95*2*MU*1.25,j=doux?0:Math.abs(Math.sin(t*6))*.7;cx.drawImage(S.duo,d.x-w/2,d.y-w*.82-j,w,w)}
  else if(d.b){const h=d.b.s>0?Math.abs(Math.sin(d.b.t*11))*1.3:0;CARTE.pose(cx,S.img,'sheep'+d.b.d,d.x,d.y-h,.92)}
  else if(d.h){const b=doux?0:Math.sin(t*3+d.i)*.35,w=3.1;cx.fillStyle='#0003';cx.beginPath();cx.ellipse(d.x,d.y+.3,.9,.45,0,0,7);cx.fill();cx.drawImage(coeur,d.x-w/2,d.y-w-.4+b,w,w)}
  else CARTE.pose(cx,S.img,d.k,d.x,d.y,d.e===undefined?.95:1.1)}
 m.D.forEach((p,i)=>{if(!vis(p[0],p[1],14))return;const e=S.v.etapes[i],q=PLANCHE[e.decor]||PLANCHE.hotel;pancarte(e.n,p[0],p[1]+(q[3]-q[5])*MU/46*.8+1.6);if(!S.vus.has(i))bulle(p[0],p[1]-q[5]*MU/46*1.1-4.6,e.type,t+p[0])});
 for(const c of S.conf){cx.globalAlpha=clamp((c.l-c.t)*3,0,1);cx.drawImage(coeur,c.x-c.r,c.y-c.r,c.r*2,c.r*2)}cx.globalAlpha=1;for(const b of S.bul){cx.globalAlpha=1-b.t;cx.fillStyle='#fff';txt('Pouet !',b.x+3,b.y-4-b.t*3,3.1)}cx.globalAlpha=1;
 cx.setTransform(D,0,0,D,0,0);if(joy){cx.fillStyle='#ffffff2e';cx.strokeStyle='#ffffffb0';cx.lineWidth=2;cx.beginPath();cx.arc(joy.x,joy.y,58,0,7);cx.fill();cx.stroke();cx.fillStyle='#fffdf7';cx.beginPath();cx.arc(joy.x+joy.dx*.8,joy.y+joy.dy*.8,25,0,7);cx.fill()}}
function boucle(ms){if(!S?.m)return;const dt=Math.min(.05,(ms-av)/1000||0);av=ms;if(!document.hidden){pas(dt);dessine()}boucleId=requestAnimationFrame(boucle)}
return{ouvre,ferme,fanfare,get S(){return S},pas:d=>pas(d)}})();
