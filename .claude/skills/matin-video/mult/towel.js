// Smelly towel after washing, own design, XRAY LAB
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


const cyl=(r1,r2,h,mat,par,x=0,y=0,z=0)=>M(new THREE.CylinderGeometry(r1,r2,h,48),mat,par,x,y,z);
const capsule=(a,b,r,mat,par)=>{const d=b.clone().sub(a); const m=M(new THREE.CapsuleGeometry(r,d.length(),10,24),mat,par); m.position.copy(a).addScaledVector(d,.5); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return m};
const rbox=(w,h,d,r,mat,par,x=0,y=0,z=0)=>{const s=new THREE.Shape(), a=w/2, b=h/2; s.moveTo(-a+r,-b); s.lineTo(a-r,-b); s.quadraticCurveTo(a,-b,a,-b+r); s.lineTo(a,b-r); s.quadraticCurveTo(a,b,a-r,b); s.lineTo(-a+r,b); s.quadraticCurveTo(-a,b,-a,b-r); s.lineTo(-a,-b+r); s.quadraticCurveTo(-a,-b,-a+r,-b); const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3}); g.translate(0,0,-d/2); return M(g,mat,par,x,y,z)};
const white=std(0xf4f6fa,.3,{clearcoat:.7}), chrome=std(0xd5dbe6,.15,{metalness:1}), graph=std(0x2b3040,.35,{metalness:.5});
const tiles=tex(512,912,(x,w,h)=>{x.fillStyle='#d8e8e4'; x.fillRect(0,0,w,h); x.strokeStyle='#b7cfca'; x.lineWidth=5; for(let i=0;i<=w;i+=72){x.beginPath(); x.moveTo(i,0); x.lineTo(i,h); x.stroke()} for(let j=0;j<=h;j+=72){x.beginPath(); x.moveTo(0,j); x.lineTo(w,j); x.stroke()}});
const terry=tex(256,256,(x,w,h)=>{x.fillStyle='#ff8a70'; x.fillRect(0,0,w,h); for(let i=0;i<5200;i++){x.fillStyle=i%2?'rgba(255,205,190,.75)':'rgba(200,80,60,.45)'; x.beginPath(); x.arc(rnd(i,3)*w,rnd(i,5)*h,1.7,0,7); x.fill()} x.fillStyle='#fff3e6'; for(const y of [200,222]) x.fillRect(0,y,w,9)});
const towelMat=new THREE.MeshPhysicalMaterial({map:terry,roughness:.95,side:THREE.DoubleSide,sheen:.6,sheenColor:new THREE.Color(0xffd0c0),envMapIntensity:.35});
// hung: gathered at the top (hook) ; spread: flat over a rail
const towel=(par,spread)=>{const g=new THREE.PlaneGeometry(1.5,2.1,90,90), p=g.attributes.position; for(let i=0;i<p.count;i++){const x=p.getX(i), y=p.getY(i), v=(1.05-y)/2.1; if(spread){p.setZ(i,.035*Math.sin(x*11)*v)} else {const wd=lp(.12,1,Math.pow(cl(v),.55)); p.setX(i,x*wd); p.setZ(i,.17*Math.sin(x*15)*wd+.05*Math.sin(x*29+y*2)*v); p.setY(i,y-.12*Math.abs(x)*(1-v))}} g.computeVertexNormals(); return M(g,towelMat,par)};
const BA=grp(0); box(9,14,.1,new THREE.MeshStandardMaterial({map:tiles,roughness:.55}),BA,0,1,-.8,false); box(9,.1,2.6,std(0x9a7b62,.6),BA,0,-1.72,.4);
const hung=grp(0,BA); towel(hung,false).position.y=-.1; const hook=M(new THREE.TorusGeometry(.11,.035,12,40),chrome,hung,0,1.02,-.05); rbox(.18,.18,.08,.03,chrome,hung,0,1.17,-.62); capsule(V(0,1.14,-.6),V(0,1.04,-.06),.035,chrome,hung);
const rail=grp(0,BA); for(const x of [-.98,.98]) capsule(V(x,-1.65,0),V(x,1.0,0),.045,chrome,rail); for(const y of [.98,.2,-.6]) capsule(V(-.98,y,-.06),V(.98,y,-.06),.035,chrome,rail); const flat=towel(rail,true); flat.position.set(0,-.06,.03);
const wm=grp(0,BA); {rbox(1.55,1.75,.8,.08,white,wm,0,0,0); rbox(1.4,.3,.05,.05,std(0xe2e7f0,.4),wm,0,.64,.42); cyl(.11,.11,.08,chrome,wm,.48,.64,.47).rotation.x=Math.PI/2; rbox(.42,.15,.03,.03,graph,wm,-.15,.64,.46);
 M(new THREE.TorusGeometry(.53,.09,20,64),chrome,wm,0,-.14,.43); M(new THREE.CircleGeometry(.5,64),std(0x151c33,.2,{metalness:.6}),wm,0,-.14,.42)}
const drumT=towelMat, drum=grp(0,wm); drum.position.set(0,-.14,.46); {const g=new THREE.SphereGeometry(.34,96,72), p=g.attributes.position; for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)), n=v.clone().normalize(); const f=1+.09*Math.sin(n.x*4+n.y*3)*Math.sin(n.y*5-n.x*2)+.035*Math.sin(n.x*11-n.y*7+n.z*5); v.multiplyScalar(f); p.setXYZ(i,v.x*1.15,v.y*.92,v.z*.4)} g.computeVertexNormals(); M(g,drumT,drum)} const water=M(new THREE.CircleGeometry(.49,64),new THREE.MeshBasicMaterial({color:0x6fd0ff,transparent:true,opacity:.28,depthWrite:false}),wm,0,-.14,.56,false);
const lamp=rbox(.09,.09,.02,.02,glow(0x5CFF9B),wm,.2,.64,.47);
// stink wisps
const wisps=[...Array(5)].map((_,i)=>{const pts=[...Array(9)].map((_,j)=>V(Math.sin(j*1.3+i)*.09,j*.09,0)); return tube(pts,.022,new THREE.MeshBasicMaterial({color:0x8fbf2a,transparent:true,opacity:.85,toneMapped:false,depthWrite:false}),BA,60,8)});
const spark=[...Array(14)].map(()=>spr(0xffffff,.22,BA,1));
// ---- inside the fibres
const FB=grp(20); const loopM=std(0xff9b85,.8,{sheen:.5,sheenColor:new THREE.Color(0xffd0c0)}); box(5,1.6,.9,std(0xe86a52,.9),FB,0,-1.95,-.2);
for(let r=0;r<3;r++) for(let i=0;i<13;i++){const x=(i-6)*.3+(r%2)*.15, h=.38+rnd(i+r*13,3)*.28; tube([V(x-.07,-1.2,-.5+r*.32),V(x-.12,-1.2+h*.8,-.5+r*.32),V(x,-1.2+h,-.5+r*.32),V(x+.12,-1.2+h*.8,-.5+r*.32),V(x+.07,-1.2,-.5+r*.32)],.055,loopM,FB,30,10)}
const bugM=std(0x8d5cf6,.28,{clearcoat:1,emissive:0x2a0a70,emissiveIntensity:.35}), eyeW=std(0xffffff,.2), eyeB=std(0x10142a,.2);
const bug=()=>{const g=grp(0,FB); const body=M(new THREE.CapsuleGeometry(.27,.22,12,32),bugM,g); body.rotation.z=Math.PI/2; for(const s of [-1,1]){M(new THREE.SphereGeometry(.085,24,18),eyeW,g,s*.13,.06,.25); M(new THREE.SphereGeometry(.042,18,12),eyeB,g,s*.12,.055,.325); const br=capsule(V(s*.07,.19,.3),V(s*.22,.15,.3),.016,eyeB,g)} tube([V(-.1,-.1,.28),V(0,-.14,.29),V(.1,-.1,.28)],.017,eyeB,g,20,8); return g};
const bugs=[...Array(9)].map(bug);
const POS=[[0,-.35,1.25],[-.7,-.65,.8],[.72,-.6,.8],[-.42,.25,.7],[.48,.3,.65],[-.85,.05,.55],[.88,.15,.55],[0,.72,.6],[-.1,-.95,.7]];
const fume=[...Array(60)].map(()=>spr(0xb6e04a,.34,FB,.55));
const drops=[...Array(26)].map(()=>{const d=M(new THREE.SphereGeometry(.045,16,12),new THREE.MeshPhysicalMaterial({color:0x9fe0ff,roughness:.05,transparent:true,opacity:.85,clearcoat:1}),FB); d.scale.y=1.4; return d});
const key=new THREE.DirectionalLight(0xFFF0DC,1.7); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; const rim=new THREE.DirectionalLight(0x9fc0ff,.9), hemi=new THREE.HemisphereLight(0xffffff,0x8a7a70,.7); sc.add(key,key.target,rim,hemi); rim.position.set(3,2,-2);
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))), w=(s,p)=>{const a=raw[s].find(q=>q.c.startsWith(p)); if(!a) throw Error('word '+s+p); return a.t}, s0=i=>raw[i][0].t-.08;
 const K=['A','B','C','D','E','F','G','H','I','N']; const t=K.map((k,i)=>i?s0(i):0);
 SH=K.map((k,i)=>({k,t0:t[i],t1:i<K.length-1?t[i+1]:d.dur})); SH.w=w;
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={A:[{t:w(0,'stinks'),kind:'stamp'}],C:[{t:w(2,'moraxella'),kind:'stamp'}],G:[{t:w(6,'right'),kind:'stamp'}],I:[{t:w(8,'completely'),kind:'stamp'}],N:[{t:w(9,'like'),kind:'btn'},{t:w(9,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x-2.2,3,3.4); key.target.position.set(x,0,0); key.target.updateMatrixWorld(); bg.position.set(x,t[1],-4.5); bg.lookAt(cam.position)};
let capKey='';
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 BA.visible=FB.visible=false; $('step').style.display='none'; $('timer').style.display='none'; $('num').style.display='none'; $('chip').innerHTML=''; ['lk','sb'].forEach(i=>$(i).style.visibility='hidden');
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 const step=(n,s)=>{const e=$('step'); e.style.display='flex'; e.firstChild.textContent=n; e.lastChild.textContent=s; e.style.transform=`scale(${eb(k/.3)})`};
 const room=o=>{BA.visible=true; hung.visible=!!o.hung; rail.visible=!!o.rail; wm.visible=!!o.wm; const n=o.stink||0; wisps.forEach((m,i)=>{const p=(t*.45+i/5)%1; m.visible=n>0; m.position.set(-.5+i*.25+(o.sx||0),-.2+p*1.1,.35); m.material.opacity=.85*n*Math.sin(p*Math.PI); m.scale.setScalar(.8)}); spark.forEach((s,i)=>{s.visible=!!o.clean&&Math.sin(t*6+i*2.3)>.2; s.position.set((rnd(i,3)-.5)*1.5,(rnd(i,5)-.5)*1.7,.4)})};
 const fibres=(n,o={})=>{FB.visible=true; bugs.forEach((g,i)=>{const p=POS[i], s=cl(n-i); g.visible=s>0; g.position.set(p[0],p[1]+Math.sin(t*3+i)*.04,p[2]*.4); g.scale.setScalar(p[2]*eb(s)*.95); g.rotation.z=Math.sin(t*2+i*1.7)*.12}); fume.forEach((f,i)=>{const p=(rnd(i,2)+t*.3)%1; f.visible=!!o.fume; f.position.set((rnd(i,3)-.5)*2.2+Math.sin(t+i)*.05,-.9+p*2.2,.4); f.material.opacity=.5*Math.sin(p*Math.PI)*(o.fume||0)}); drops.forEach((d,i)=>{const p=(rnd(i,2)+t*.5)%1; d.visible=!!o.wet; d.position.set((rnd(i,3)-.5)*2.4,1.6-p*2.5,.35+rnd(i,7)*.3)})};
 const cam0=(a,b,y)=>look(0,[lp(.3,0,u),y+.12,lp(a,b,io(u))],[0,y,0],36);
 let back='dark';
 if(K==='A'){room({hung:true,stink:cl(k/.6)}); cam0(8,6.8,.1); tag('washed... still stinks?','#E8172F',w(0,'stinks'))}
 else if(K==='B'){fibres(1+cl((k-.6)*1.5)*2); look(20,[0,0,lp(7.6,5.8,io(u))],[0,-.2,0],36); tag('bacteria in the fibers','#5661A8',w(1,'bacteria'))}
 else if(K==='C'){fibres(3); look(20,[lp(.4,0,u),-.2,lp(5,4.2,io(u))],[0,-.38,0],36); tag('moraxella osloensis','#FFC233',w(2,'moraxella'))}
 else if(K==='D'){fibres(5,{fume:cl(k/.8)}); look(20,[0,0,lp(6.4,7,u)],[0,0,0],36); tag(t<w(3,'rag')-.3?'sour smell':'like a damp rag','#E8172F',w(3,'sour'))}
 else if(K==='E'){fibres(3+6*cl(k/(L*.8)),{wet:true}); look(20,[0,0,lp(6.6,7,u)],[0,0,0],36); tag('warm + wet = comfy','#FFC233',w(4,'wet'))}
 else if(K==='F'){$('num').style.display='block'; $('num').style.top='265px'; room({}); const a=w(5,'three'); $('num').textContent=['1','2','3'].filter((_,i)=>t>a+i*.22-.1).join('  '); cam0(7.4,7,0); tag('3 easy fixes','#5CFF9B',a)}
 else if(K==='G'){room({wm:true}); const q=io((t-w(6,'right')+.3)/.8); wm.position.set(0,-.6,0); drum.rotation.z=(1-q)*t*5; drum.position.y=lp(-.14,1.35,q); drum.position.z=lp(.46,.75,q); water.visible=q<.1; drum.scale.setScalar(1+.25*q); cam0(8.6,8,.05); step('FIX 1','take it out right away')}
 else if(K==='H'){room({wm:true}); wm.position.set(0,-.6,0); drum.position.set(0,-.14,.46); drum.scale.setScalar(1); drum.rotation.z=t*5; water.visible=true; cam0(8.2,7.4,0); const q=io((t-w(7,'warmest')+.2)/1.1); $('num').style.display='block'; $('num').style.top='168px'; $('num').textContent=q<.34?'💧':q<.67?'💧🔥':'🔥🔥🔥'; step('FIX 2','warmest setting on the care label')}
 else if(K==='I'){const a=w(8,'spread')-.25; if(t<a){room({rail:true}); flat.scale.y=lp(.55,1,io(k/1)); flat.position.y=.98-1.05*flat.scale.y; cam0(8.4,8,-.2)} else {const bad=t>w(8,'not'); if(bad){room({hung:true,stink:1}); hung.position.y=0; cam0(7.8,7.4,.1)} else {room({rail:true,clean:true}); flat.scale.y=1; flat.position.y=-.06; cam0(8.4,8,-.2)}} step('FIX 3',t>w(8,'not')?'not bunched on a hook':'dry it fully, spread out')}
 else if(K==='N'){room({rail:true,clean:true}); flat.scale.y=1; flat.position.y=-.06; cam0(9,8.4,-.35); for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(9,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 bg.material.map=BG[back]; ren.render(sc,cam);
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
