// Carte d'un voyage : une ile dessinee autour de la route qui relie les etapes. Toujours la meme pour un meme voyage.
const CARTE=(()=>{
const L=124,PX=10,HR=46;                     // largeur du monde, pixels par unite, hauteur d'une etape
const graine=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
function courbe(P){const o=[];const g=i=>P[Math.max(0,Math.min(P.length-1,i))];for(let i=0;i<P.length-1;i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<24;k++){const t=k/24,q=t*t,r=q*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*q+(3*b[j]-a[j]-3*c[j]+d[j])*r)))}}o.push(P[P.length-1]);
 const s=[0];for(let i=1;i<o.length;i++)s.push(s[i-1]+Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));const T=s[s.length-1],n=Math.max(2,Math.round(T/1.4)),R=[];let j=0;for(let i=0;i<=n;i++){const u=T*i/n;while(j<s.length-2&&s[j+1]<u)j++;const f=(u-s[j])/(s[j+1]-s[j]||1);R.push([o[j][0]+(o[j+1][0]-o[j][0])*f,o[j][1]+(o[j+1][1]-o[j][1])*f])}return R}
function bruit(rn,w,h,c){const W=Math.ceil(w/c)+3,H=Math.ceil(h/c)+3,g=new Float32Array(W*H).map(()=>rn()*2-1);return(x,y)=>{x/=c;y/=c;const i=x|0,j=y|0;let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=g[j*W+i],b=g[j*W+i+1],d=g[(j+1)*W+i],e=g[(j+1)*W+i+1];return(a+(b-a)*u)*(1-v)+(d+(e-d)*u)*v}}
function genere(v){
 const n=v.etapes.length,rn=graine(v.id+n),A=AMB[v.amb]||AMB.montagne,H=n*HR+62,cx=L/2,ph=rn()*6.28,sens=rn()<.5?1:-1,P=[];
 P.push([cx+sens*4,16]);const E=v.etapes.map((e,i)=>[cx+Math.sin(i*1.9+ph)*17+(rn()-.5)*7,46+i*HR+(rn()-.5)*8]);const R=courbe([...P,...E]);
 // indice de chaque etape sur la route, et place du decor du cote ou il y a de l'espace
 const idx=E.map(p=>{let b=0,m=1e9;R.forEach((q,i)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<m){m=d;b=i}});return b});
 const D=E.map((p,i)=>{const s=p[0]>cx?-1:1;return[p[0]+s*13.5,p[1]+1.5]});
 const cel=1.5,W=Math.ceil(L/cel)+1,Hh=Math.ceil(H/cel)+1,F=new Float32Array(W*Hh),N1=bruit(rn,L+9,H+9,17),N2=bruit(rn,L+9,H+9,7.5);
 for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){const x=i*cel,y=j*cel;let d=1e9;for(let k=0;k<R.length;k+=2){const q=R[k],a=(q[0]-x)*(q[0]-x)+(q[1]-y)*(q[1]-y);if(a<d)d=a}d=Math.sqrt(d);let f=A.large-d+N1(x,y)*(A.large*.42)+N2(x,y)*2.6;for(const q of D)f=Math.max(f,11.5-Math.hypot(q[0]-x,(q[1]-3-y)*1.15)+N2(x,y)*1.4);
  if(d<4.6)f=Math.max(f,4.6-d+1);const b=Math.min(x,L-x,y,H-y);F[j*W+i]=Math.min(f,b*.9-3)}
 const val=(x,y)=>{x/=cel;y/=cel;if(x<0||y<0||x>=W-1||y>=Hh-1)return-9;const i=x|0,j=y|0,u=x-i,w=y-j;return(F[j*W+i]*(1-u)+F[j*W+i+1]*u)*(1-w)+(F[(j+1)*W+i]*(1-u)+F[(j+1)*W+i+1]*u)*w};
 // contours lisses d'un niveau
 const contour=s=>{const S=new Map(),K=(i,j,h)=>i+','+j+(h?'h':'v'),pt=(i,j,h)=>{const a=F[j*W+i]-s,b=(h?F[j*W+i+1]:F[(j+1)*W+i])-s,t=a/(a-b);return h?[(i+t)*cel,j*cel]:[i*cel,(j+t)*cel]};const seg=(a,b)=>{S.has(a[0])?S.get(a[0]).push(b):S.set(a[0],[b]);S.has(b[0])?S.get(b[0]).push(a):S.set(b[0],[a])};
  for(let j=0;j<Hh-1;j++)for(let i=0;i<W-1;i++){const a=F[j*W+i]>s,b=F[j*W+i+1]>s,c=F[(j+1)*W+i+1]>s,d=F[(j+1)*W+i]>s,q=a|b<<1|c<<2|d<<3;if(!q||q===15)continue;const t=()=>[K(i,j,1),pt(i,j,1)],r=()=>[K(i+1,j,0),pt(i+1,j,0)],m=()=>[K(i,j+1,1),pt(i,j+1,1)],l=()=>[K(i,j,0),pt(i,j,0)];
   ({1:[[l,t]],2:[[t,r]],3:[[l,r]],4:[[r,m]],5:[[l,t],[r,m]],6:[[t,m]],7:[[l,m]],8:[[m,l]],9:[[t,m]],10:[[t,r],[m,l]],11:[[r,m]],12:[[r,l]],13:[[t,r]],14:[[l,t]]})[q].forEach(([u,w])=>seg(u(),w()))}
  const p=new Path2D,vu=new Set;for(const[k]of S){if(vu.has(k))continue;const l=[];let c=k;while(c!==undefined&&!vu.has(c)){vu.add(c);const q=S.get(c);const nx=q.find(e=>!vu.has(e[0]));const me=S.get(q[0][0]).find(e=>e[0]===c);l.push(me[1]);c=nx&&nx[0]}if(l.length<4)continue;const M=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],m0=M(l[l.length-1],l[0]);p.moveTo(...m0);l.forEach((q,i)=>p.quadraticCurveTo(q[0],q[1],...M(q,l[(i+1)%l.length])));p.closePath()}return p};
 // sol
 const sol=document.createElement('canvas');sol.width=L*PX;sol.height=Math.round(H*PX);const x=sol.getContext('2d');x.fillStyle=A.mer;x.fillRect(0,0,sol.width,sol.height);x.scale(PX,PX);x.lineJoin='round';
 x.globalAlpha=.3;x.fillStyle=A.bas;x.fill(contour(-8.5),'evenodd');x.globalAlpha=.55;x.fill(contour(-4.5),'evenodd');x.globalAlpha=1;x.strokeStyle='#ffffff38';x.lineWidth=.32;for(const s of[-11.5,-8.5,-5.6])x.stroke(contour(s));x.strokeStyle='#ffffffa0';x.lineWidth=.45;x.stroke(contour(-.6));
 x.fillStyle=A.sable;x.fill(contour(0),'evenodd');const terre=contour(1.7);
 const q=3,tw=L*q,th=Math.round(H*q),tx=document.createElement('canvas');tx.width=tw;tx.height=th;const c2=tx.getContext('2d'),im=c2.createImageData(tw,th),a=hx(A.a),b=hx(A.b),n3=bruit(rn,L+9,H+9,26),n4=bruit(rn,L+9,H+9,3.2),n5=bruit(rn,L+9,H+9,9),ht=(u,w)=>n5(u,w)*2.4+n4(u,w)*.5;
 for(let j=0;j<th;j++)for(let i=0;i<tw;i++){const u=i/q,w=j/q,m=Math.max(0,Math.min(1,.5+n3(u,w)*.75+n4(u,w)*.12)),s=1+(ht(u+.6,w+.6)-ht(u,w))*.17;const k=(j*tw+i)*4;for(let c=0;c<3;c++)im.data[k+c]=Math.max(0,Math.min(255,(a[c]*(1-m)+b[c]*m)*s));im.data[k+3]=255}c2.putImageData(im,0,0);
 x.save();x.clip(terre,'evenodd');x.imageSmoothingQuality='high';x.drawImage(tx,0,0,L,H);x.restore();x.strokeStyle='#00000018';x.lineWidth=.35;x.stroke(terre);
 // route
 const chem=new Path2D;R.forEach((p,i)=>i?chem.lineTo(p[0],p[1]):chem.moveTo(p[0],p[1]));x.lineCap='round';for(const[c,w]of[['#5a4a2a40',6.2],['#f3ead3',5.3],['#5c6268',4.5]]){x.strokeStyle=c;x.lineWidth=w;x.stroke(chem)}x.lineCap='butt';x.strokeStyle='#ffffffd0';x.lineWidth=.28;x.setLineDash([1.5,1.7]);x.stroke(chem);x.setLineDash([]);
 // vegetation, montagnes, moutons, coeurs
 const deco=[],dr=(u,w)=>Math.min(...R.map(p=>Math.hypot(p[0]-u,p[1]-w))),dd=(u,w)=>Math.min(...D.map(p=>Math.hypot(p[0]-u,p[1]-w))),pris=[];const loin=(u,w,r)=>pris.every(p=>Math.hypot(p[0]-u,p[1]-w)>r);
 if(A.loin.length)for(let t=0;t<260&&deco.length<n*1.4;t++){const u=rn()*L,w=rn()*H;if(val(u,w)>5&&dr(u,w)>12&&dd(u,w)>14&&loin(u,w,12)){pris.push([u,w]);deco.push({k:A.loin[rn()*A.loin.length|0],x:u,y:w})}}
 for(let t=0,c=0;t<3000&&c<n*17;t++){const u=rn()*L,w=rn()*H;if(val(u,w)>2.6&&dr(u,w)>5&&dd(u,w)>8.5&&loin(u,w,4.6)){pris.push([u,w]);deco.push({k:A.veg[rn()*A.veg.length|0],x:u,y:w});c++}}
 v.etapes.forEach((e,i)=>deco.push({k:PLANCHE[e.decor]?e.decor:'hotel',x:D[i][0],y:D[i][1],e:i}));
 const coeurs=[];for(let i=9;i<R.length-3;i+=8)if(idx.every(k=>Math.abs(k-i)>4))coeurs.push(R[i]);
 const moutons=[];if(v.amb==='montagne')for(let t=0;t<400&&moutons.length<n*2;t++){const u=rn()*L,w=rn()*H,d=dr(u,w);if(val(u,w)>2.5&&d>3.4&&d<10&&dd(u,w)>9)moutons.push({x:u,y:w,d:rn()*8|0,t:rn()*9,s:0})}
 return{L,H,PX,R,E,D,idx,sol,deco,coeurs,moutons,terre:(u,w)=>val(u,w)>-.4||dr(u,w)<3,mer:A.mer,n}}
/** apercu fixe : la carte entiere avec ses decors */
function apercu(cv,m,img,larg){const k=larg/m.L;cv.width=Math.round(m.L*k);cv.height=Math.round(m.H*k);const x=cv.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(m.sol,0,0,cv.width,cv.height);x.scale(k,k);[...m.deco].sort((a,b)=>a.y-b.y).forEach(d=>pose(x,img,d.k,d.x,d.y,d.e===undefined?.95:1.1));m.E.forEach((p,i)=>{x.fillStyle='#5a2a8c';x.strokeStyle='#fff';x.lineWidth=.8;x.beginPath();x.arc(p[0],p[1],3.5,0,7);x.fill();x.stroke();x.fillStyle='#fff';x.font='700 4.4px Fredoka,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(i+1,p[0],p[1]+.3)})}
const MU=2.17;function pose(x,img,k,u,w,s=1){const q=PLANCHE[k];if(!q)return;const f=MU/46*s;x.drawImage(img,q[0],q[1],q[2],q[3],u-q[4]*f,w-q[5]*f,q[2]*f,q[3]*f)}
return{genere,apercu,pose,MU}})();
