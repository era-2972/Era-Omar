// Why dust comes back, own design, XRAY LAB
var D; const V=(x,y,z)=>new THREE.Vector3(x,y,z), cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lp=(a,b,k)=>a+(b-a)*k, io=k=>{k=cl(k);return k*k*(3-2*k)}, eb=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const $=i=>document.getElementById(i), rnd=(i,k)=>{const v=Math.sin(i*k+k)*43758.5453; return v-Math.floor(v)};
const ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,preserveDrawingBuffer:true}); ren.setPixelRatio(3); ren.setSize(360,640,false); ren.shadowMap.enabled=true; ren.shadowMap.type=THREE.PCFSoftShadowMap; ren.toneMapping=THREE.ACESFilmicToneMapping;
const sc=new THREE.Scene(), cam=new THREE.PerspectiveCamera(36,360/640,.1,60);
{const e=new THREE.Scene(); e.background=new THREE.Color(0x343a55); const p=(w,h,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide})); m.position.set(x,y,z); m.lookAt(0,0,0); e.add(m)}; p(6,3,0,6,2,0xffffff,3); p(2,6,-6,2,1,0xbfd4ff,2); p(2,6,6,3,-1,0xffd2a8,1.8); p(8,2,0,1,7,0xffffff,.8); const g=new THREE.PMREMGenerator(ren); sc.environment=g.fromScene(e,.03).texture}
const std=(c,r=.45,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,envMapIntensity:.55,...o});
const M=(g,m,par,x=0,y=0,z=0,sh=true)=>{const a=new THREE.Mesh(g,m); a.position.set(x,y,z); a.castShadow=sh; a.receiveShadow=true; par.add(a); return a};
const grp=(x=0,par=sc)=>{const g=new THREE.Group(); g.position.x=x; par.add(g); return g};
const box=(w,h,d,m,par,x,y,z,sh=true)=>M(new THREE.BoxGeometry(w,h,d),m,par,x,y,z,sh);
const tube=(pts,r,m,par,seg=80,rs=20)=>M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),seg,r,rs),m,par);
const glow=(c)=>new THREE.MeshBasicMaterial({color:c,toneMapped:false});
function spriteTex(stops){const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); const g=x.createRadialGradient(64,64,2,64,64,63); stops.forEach(s=>g.addColorStop(...s)); x.fillStyle=g; x.fillRect(0,0,128,128); return new THREE.CanvasTexture(c)}
const halo=spriteTex([[0,'rgba(255,255,255,1)'],[.35,'rgba(255,255,255,.45)'],[1,'rgba(255,255,255,0)']]);
const spr=(col,s,par,op=1)=>{const a=new THREE.Sprite(new THREE.SpriteMaterial({map:halo,color:col,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false})); a.scale.setScalar(s); par.add(a); return a};
const tex=(w,h,fn)=>{const c=document.createElement('canvas'); c.width=w; c.height=h; fn(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t};
// ---- backdrop: festive bokeh
const bok=(a,b)=>tex(512,912,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,a); g.addColorStop(1,b); x.fillStyle=g; x.fillRect(0,0,w,h); const cols=['255,196,90','255,140,60','255,230,170','120,190,255']; for(let i=0;i<70;i++){const px=rnd(i,3)*w, py=80+rnd(i,5)*h*.55, r=8+rnd(i,7)*30; const q=x.createRadialGradient(px,py,r*.6,px,py,r); const c=cols[i%4]; q.addColorStop(0,`rgba(${c},${.12+.3*rnd(i,9)})`); q.addColorStop(1,`rgba(${c},0)`); x.fillStyle=q; x.beginPath(); x.arc(px,py,r,0,7); x.fill()}});
const BG={fest:bok('#0d0a1c','#2a1408'),dark:bok('#070a1e','#10163a'),warm:bok('#2a1206','#4a2408')};
const bg=M(new THREE.PlaneGeometry(10.5,18.7),new THREE.MeshBasicMaterial({map:BG.fest,toneMapped:false}),sc,0,0,-4,false);


const wallT=tex(512,912,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,'#e9ddd2'); g.addColorStop(1,'#cdbbab'); x.fillStyle=g; x.fillRect(0,0,w,h); for(let i=0;i<2600;i++){x.fillStyle=`rgba(120,90,70,${.04+.05*rnd(i,3)})`; x.fillRect(rnd(i,5)*w,rnd(i,7)*h,2,2)}}); BG.room=wallT;
const cyl=(r1,r2,h,mat,par,x=0,y=0,z=0)=>M(new THREE.CylinderGeometry(r1,r2,h,48),mat,par,x,y,z);
const capsule=(a,b,r,mat,par)=>{const d=b.clone().sub(a); const m=M(new THREE.CapsuleGeometry(r,d.length(),10,24),mat,par); m.position.copy(a).addScaledVector(d,.5); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return m};
const rbox=(w,h,d,r,mat,par,x=0,y=0,z=0)=>{const s=new THREE.Shape(), a=w/2, b=h/2; s.moveTo(-a+r,-b); s.lineTo(a-r,-b); s.quadraticCurveTo(a,-b,a,-b+r); s.lineTo(a,b-r); s.quadraticCurveTo(a,b,a-r,b); s.lineTo(-a+r,b); s.quadraticCurveTo(-a,b,-a,b-r); s.lineTo(-a,-b+r); s.quadraticCurveTo(-a,-b,-a+r,-b); const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3}); g.translate(0,0,-d/2); return M(g,mat,par,x,y,z)};
const paint=std(0x16a5a0,.25,{metalness:.35,clearcoat:1}), graph=std(0x2b3040,.35,{metalness:.5}), silver=std(0xcfd6e2,.22,{metalness:.9}), glass=new THREE.MeshPhysicalMaterial({color:0x9fd8ff,transparent:true,opacity:.22,roughness:.05,clearcoat:1,depthWrite:false});
// own stick vacuum: floor head at origin, body up-right; exhaust at top back
const vac=(par,xray)=>{const g=grp(0,par); const body=xray?glass:paint, pipe=xray?glass:silver;
 rbox(.9,.18,.34,.07,xray?glass:graph,g,0,.09,0); rbox(.8,.05,.36,.02,paint,g,0,.2,0);
 capsule(V(0,.22,0),V(.52,1.75,0),.065,pipe,g);
 const u=grp(0,g); u.position.set(.52,1.75,0); u.rotation.z=-.33;
 cyl(.23,.2,.62,body,u,0,.31,0); cyl(.215,.215,.06,graph,u,0,0,0); cyl(.24,.24,.07,graph,u,0,.65,0);
 cyl(.2,.23,.26,xray?glass:graph,u,0,.81,0); for(let i=0;i<4;i++){const t=M(new THREE.TorusGeometry(.19-i*.035,.014,8,40),silver,u,0,.945+i*.012,0); t.rotation.x=Math.PI/2}
 const h=M(new THREE.TorusGeometry(.27,.055,16,48,Math.PI*1.25),graph,u,.24,.4,0); h.rotation.z=-Math.PI*.62;
 g.u=u; return g};
const dustMat=(col,e=.35)=>std(col,.7,{emissive:col,emissiveIntensity:e});
const cloud=(n,col,r,par,e)=>{const im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),dustMat(col,e),n); im.frustumCulled=false; par.add(im); const o=new THREE.Object3D(); im.upd=fn=>{for(let i=0;i<n;i++){const q=fn(i); o.position.set(q[0],q[1],q[2]); o.scale.setScalar(Math.max(1e-4,r*(q[3]??1)*(.5+rnd(i,11)))); o.updateMatrix(); im.setMatrixAt(i,o.matrix)} im.instanceMatrix.needsUpdate=true}; return im};
// ---- room
const RM=grp(0); box(9,14,.1,new THREE.MeshStandardMaterial({map:wallT,roughness:.9}),RM,0,1,-.75,false);
box(9,.1,2.4,std(0xb98a5e,.6),RM,0,-1.55,.4); for(let i=0;i<12;i++) box(.012,.105,2.4,std(0x8a6340,.7),RM,-3+i*.55,-1.548,.4);
const tv=grp(0,RM); tv.position.set(0,.72,-.62); rbox(2.05,1.18,.08,.05,graph,tv);
const scr=document.createElement('canvas'); scr.width=1024; scr.height=580; const sx=scr.getContext('2d'); const scrT=new THREE.CanvasTexture(scr); scrT.colorSpace=THREE.SRGBColorSpace;
M(new THREE.PlaneGeometry(1.95,1.08),new THREE.MeshBasicMaterial({map:scrT,toneMapped:false}),tv,0,0,.08,false);
let scrKey=''; const screen=(dust,write,wipe=0)=>{const key=[dust,write,wipe].map(v=>v.toFixed(2)).join(); if(key===scrKey) return; scrKey=key; const x=sx; const g=x.createLinearGradient(0,0,1024,580); g.addColorStop(0,'#1b2030'); g.addColorStop(1,'#0a0d16'); x.fillStyle=g; x.fillRect(0,0,1024,580);
 x.save(); x.beginPath(); x.rect(1024*wipe,0,1024,580); x.clip(); for(let i=0;i<2600*dust;i++){x.fillStyle=`rgba(214,190,150,${.15+.35*rnd(i,3)})`; x.beginPath(); x.arc(rnd(i,5)*1024,rnd(i,7)*580,1.5+3*rnd(i,9),0,7); x.fill()}
 if(write>0){x.fillStyle=`rgba(205,180,140,${.25*dust})`; x.fillRect(0,0,1024,580); x.beginPath(); x.rect(0,0,1024*write,580); x.clip(); x.font='italic 900 190px MS'; x.textAlign='center'; x.textBaseline='middle'; x.fillStyle='#05070d'; x.fillText("I'M BACK",512,290); x.lineWidth=5; x.strokeStyle='rgba(230,205,165,.8)'; x.strokeText("I'M BACK",512,290)} x.restore(); scrT.needsUpdate=true};
rbox(2.5,.09,.42,.02,std(0x3a2c26,.4),RM,0,-.02,-.5);
{const v=grp(0,RM); v.position.set(.86,.21,-.42); cyl(.08,.12,.34,std(0xf4efe6,.25),v); for(let i=0;i<5;i++){const a=(i-2)*.28; capsule(V(0,.15,0),V(Math.sin(a)*.3,.5-Math.abs(a)*.15,0),.008,std(0x4c7a45,.6),v); M(new THREE.SphereGeometry(.05,16,12),std(0x5b9650,.5),v,Math.sin(a)*.3,.52-Math.abs(a)*.15,0).scale.set(.7,1.2,.4)}
 [0xc8452f,0x2f5c9e,0xe2b13c].forEach((c,i)=>rbox(.5-i*.04,.065,.26,.01,std(c,.5),RM,-.72,.07+i*.072,-.45))}
const shelfDust=cloud(260,0xcdb48a,.011,RM);
const rv=vac(RM); rv.scale.setScalar(.82);
const puff=cloud(420,0xe0a24a,.017,RM,.5), air=cloud(380,0xe8ad52,.015,RM,.6);
const cloth=grp(0,RM); {const g=new THREE.BoxGeometry(.48,.4,.09,30,24,2), p=g.attributes.position; for(let i=0;i<p.count;i++) p.setZ(i,p.getZ(i)+.035*Math.sin(p.getX(i)*26)*Math.cos(p.getY(i)*9)); g.computeVertexNormals(); M(g,std(0x2fa8e8,.85),cloth)}
// ---- x-ray vacuum
const XV=grp(20); const xv=vac(XV,true); xv.position.set(-.34,-1.5,0); xv.scale.setScalar(1.15);
const crumbs=cloud(60,0xd9a14e,.04,xv.u,.4), fine=cloud(260,0xffd27a,.009,xv.u,.9);
const mot=grp(0,xv.u); mot.position.y=.8; for(let i=0;i<7;i++){const b=box(.15,.06,.02,glow(0x7fe9ff),mot,0,0,0,false); b.position.set(Math.cos(i*.9)*.09,0,Math.sin(i*.9)*.09); b.rotation.y=-i*.9}
// ---- filter close-up
const FL=grp(40); const pleats=(par,col)=>{const g=grp(0,par); box(.56,2.45,.05,std(0xb9c2d4,.7),g,0,0,-.2); for(let i=0;i<34;i++){const q=box(.5,.04,.4,std(i%2?col:0xcfd6e4,.6),g,0,-1.18+i*.072,0); q.rotation.x=(i%2?1:-1)*.5} for(const x of [-.31,.31]) box(.1,2.5,.5,graph,g,x,0,0); for(const y of [-1.28,1.28]) rbox(.72,.12,.6,.03,graph,g,0,y,0); return g};
const flt=pleats(FL,0xe9edf5); const big=cloud(70,0xc98f3e,.065,FL,.25), tiny=cloud(320,0xffd27a,.014,FL,.9);
// ---- 21 vacuums
const GR=grp(60); const mini=[...Array(21)].map((_,i)=>{const v=vac(GR); v.scale.setScalar(.27); v.position.set((i%7-3)*.37-.08,.15-Math.floor(i/7)*.76,0); return v}); const mp=cloud(21*22,0xffc45e,.014,GR,1);
const storm=cloud(1300,0xffc45e,.011,GR,.9);
// ---- HEPA + filter wash
const HP=grp(80); const hf=grp(0,HP); const hfp=pleats(hf,0xe9edf5); hf.scale.set(1.5,.75,1); const hl=tex(384,192,(x,w,h)=>{x.fillStyle='#35e58a'; x.beginPath(); x.roundRect(6,6,w-12,h-12,40); x.fill(); x.fillStyle='#0b1020'; x.font='italic 900 108px MS'; x.textAlign='center'; x.textBaseline='middle'; x.fillText('HEPA',w/2,h/2+6)});
const badge=M(new THREE.PlaneGeometry(.72,.36),new THREE.MeshBasicMaterial({map:hl,transparent:true,toneMapped:false}),HP,0,0,.5,false);
const key=new THREE.DirectionalLight(0xFFE6C8,1.9); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; const rim=new THREE.DirectionalLight(0x7fa8ff,1), hemi=new THREE.HemisphereLight(0xfff2e0,0x403850,.75); sc.add(key,key.target,rim,hemi); rim.position.set(3,2,-2);
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))), w=(s,p)=>{const a=raw[s].find(q=>q.c.startsWith(p)); if(!a) throw Error('word '+s+p); return a.t}, s0=i=>raw[i][0].t-.08;
 const K=['A','B','C','D','E','F','G','H','I','J','K','N']; const t=K.map((k,i)=>i?s0(i):0);
 SH=K.map((k,i)=>({k,t0:t[i],t1:i<K.length-1?t[i+1]:d.dur})); SH.w=w;
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={A:[{t:w(0,'back'),kind:'stamp'}],C:[{t:w(2,'stay'),kind:'stamp'}],F:[{t:w(5,'billion'),kind:'stamp'}],I:[{t:w(8,'hepa'),kind:'stamp'}],N:[{t:w(11,'like'),kind:'btn'},{t:w(11,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x-2.2,3,3.4); key.target.position.set(x,0,0); key.target.updateMatrixWorld(); bg.position.set(x,t[1],-4.5); bg.lookAt(cam.position)};
let capKey='';
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 [RM,XV,FL,GR,HP].forEach(g=>g.visible=false); $('step').style.display='none'; $('timer').style.display='none'; $('num').style.display='none'; $('chip').innerHTML=''; ['lk','sb'].forEach(i=>$(i).style.visibility='hidden');
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 const chips=list=>{const c=$('chip'); for(const [at,s] of list){if(t>at){const e=document.createElement('span'); e.textContent=s; e.style.display='inline-block'; e.style.transform=`scale(${eb((t-at)/.22)})`; c.appendChild(e)}}};
 const step=(n,s)=>{const e=$('step'); e.style.display='flex'; e.firstChild.textContent=n; e.lastChild.textContent=s; e.style.transform=`scale(${eb(k/.3)})`};
 const room=(o={})=>{RM.visible=true; rv.visible=!!o.vac; cloth.visible=!!o.cloth; puff.visible=!!o.puff; air.visible=o.air>0; screen(o.dust??1,o.write??0,o.wipe??0);
  shelfDust.upd(i=>{const x=-1.2+rnd(i,3)*2.4; return [x,.04+rnd(i,5)*.02,-.5+(rnd(i,7)-.5)*.34,(o.dust??1)>i/260&&x>-1.25+2.5*(o.wipe??0)?1:0]});
  if(o.air>0) air.upd(i=>[(rnd(i,3)-.5)*3+Math.sin(t*.6+i)*.07,-1.3+((rnd(i,5)*3.4-t*.05*(.5+rnd(i,9)))%3.4+3.4)%3.4,-.4+rnd(i,7)*1.5,i<380*o.air?1:0])};
 // exhaust of the room vacuum
 const blow=amt=>{rv.updateMatrixWorld(true); const e=RM.worldToLocal(rv.u.localToWorld(V(0,1.0,0))), dir=V(.32,.95,0).normalize(); puff.upd(i=>{const p=(rnd(i,2)+t*(.5+rnd(i,4)*.4))%1, s=p*.85; return [e.x+dir.x*s+(rnd(i,3)-.5)*p*1.1-p*p*.5, e.y+dir.y*s*.8+(rnd(i,5)-.5)*p*.5, e.z+(rnd(i,7)-.5)*p*.8, i<420*amt?1-p*.4:0]})};
 const cam0=(a,b,y)=>look(0,[lp(.25,0,u),y+.15,lp(a,b,io(u))],[0,y,0],36);
 let back='dark';
 if(K==='A'){room({dust:1,write:cl((t-w(0,'dust')+.2)/1.1),air:.25}); back='room'; cam0(8.2,7.2,.2); tag('cleaned yesterday','#E8172F',w(0,'yesterday'))}
 else if(K==='B'){room({vac:true,puff:true,dust:.5}); back='room'; const q=Math.sin(k*3)*.18; rv.position.set(-.5+q,-1.5,.35); blow(cl(k/.8)); cam0(8.4,7.8,-.1); tag('look behind it','#FFC233',w(1,'helping'))}
 else if(K==='C'||K==='D'){XV.visible=true; const C=K==='C'; const a=C?0:io(k/.8);
   crumbs.upd(i=>{const p=cl((k*(C?1:9)-rnd(i,3)*.9)/.6); return [(rnd(i,5)-.5)*.3*p,lp(-.3,.06+rnd(i,7)*.22,p),(rnd(i,9)-.5)*.3*p,p>0?1:0]});
   fine.visible=!C; fine.upd(i=>{const p=(rnd(i,2)+t*.45)%1, out=Math.max(0,p-.62); return [(rnd(i,3)-.5)*(.3+out*2.2),.1+p*1.55,(rnd(i,5)-.5)*(.3+out), k>.3?1:0]});
   mot.rotation.y=t*14; look(20,[.25,lp(.9,1.15,a),C?lp(5,4.4,u):lp(4.8,5.2,u)],[.2,lp(.85,1.25,a),0],36);
   if(C) tag('big crumbs stay in','#5CFF9B',w(2,'stay')); else tag('tiny ones can fly out','#E8172F',w(3,'slip'))}
 else if(K==='E'){GR.visible=true; storm.visible=false; const n=Math.min(21,Math.floor(cl(k/(L*.75))*22)); mini.forEach((v,i)=>{v.visible=i<n}); mp.upd(i=>[0,0,0,0]); $('num').style.display='block'; $('num').textContent=n; look(60,[0,0,8.6],[0,.05,0],36); tag('vacuums tested','#5661A8',w(4,'vacuums'))}
 else if(K==='F'){GR.visible=true; storm.visible=true; const b=w(5,'billion'); const g=io((t-w(5,'some'))/1.2); mini.forEach(v=>v.visible=true);
   mp.upd(i=>{const v=i%21, p=(rnd(i,2)+t*.8)%1, m=mini[v].position; return [m.x+.14+(rnd(i,3)-.5)*p*.3, m.y+.72+p*.35, .1, cl(k/.5)*(1-p*.5)]});
   storm.upd(i=>[(rnd(i,3)-.5)*3.2+Math.sin(t+i)*.04,-2.2+((rnd(i,5)*4.4+t*.25*rnd(i,9))%4.4),.2+rnd(i,7)*1.4,i<1300*g?1:0]); look(60,[0,0,lp(8.6,8,u)],[0,.05,0],36); tag(t<b-.5?'all 21 released particles':'up to 100 billion a minute',t<b-.5?'#E8172F':'#FFC233',w(5,'released'))}
 else if(K==='G'){room({vac:false,dust:lp(.3,1,u),air:1}); back='room'; cam0(7.4,6,.25); tag('you breathe this','#E8172F',w(6,'breathe'))}
 else if(K==='H'){HP.visible=true; hf.visible=false; badge.visible=false; $('num').style.display='block'; $('num').style.top='265px'; const n=[w(7,'three')-.5,w(7,'three'),w(7,'three')+.35]; $('num').textContent=['1','2','3'].filter((_,i)=>t>n[i]).join('  '); look(80,[0,0,7],[0,0,0],36); tag('3 easy fixes','#5CFF9B',w(7,'fixes'))}
 else if(K==='I'){HP.visible=true; hf.visible=true; badge.visible=t>w(8,'hepa')-.1; badge.scale.setScalar(Math.max(.001,eb((t-w(8,'hepa')+.1)/.25))); hf.rotation.y=lp(-.5,.15,io(u)); look(80,[0,0,lp(8,7,u)],[0,-.05,0],36); step('FIX 1','sealed HEPA filter')}
 else if(K==='J'){FL.visible=true; const clean=io((t-w(9,'replace')+.2)/1.2); big.upd(i=>[(rnd(i,3)-.5)*.6-.05*clean,-1.1+rnd(i,5)*2.2-clean*rnd(i,7)*3,.3,clean<.95?1-clean:0]); tiny.upd(i=>{const p=(rnd(i,2)+t*.3)%1; const x=-1.6+p*3.2; return [x<-.3||clean>.6?x:-.3-rnd(i,4)*.15,-1+rnd(i,3)*2,.28,x>.3&&clean<.6?0:1]}); look(40,[0,0,lp(8,7,u)],[0,0,0],36); step('FIX 2','clean or replace the filter')}
 else if(K==='K'){const a=w(10,'wipe')-.15; const q=cl((t-a)/1.9); room({cloth:t>a-.25,dust:1,write:1,wipe:io(q),air:lp(.3,0,u)}); back='room'; cloth.position.set(-1.05+2.1*io(q),.72+Math.sin(q*22)*.28,-.4); cloth.rotation.z=Math.sin(q*22)*.2; cam0(8,7.2,.25); step('FIX 3',t<a?'vacuum first':'then wipe with a damp cloth')}
 else if(K==='N'){room({vac:true,dust:0,write:0}); back='room'; rv.position.set(-.55,-1.5,.35); cam0(8,7.6,-.25); for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(11,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 if(K!=='H') $('num').style.top='150px';
 bg.material.map=BG[back]; ren.render(sc,cam);
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
