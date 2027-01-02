// Very hot tea, own design, XRAY LAB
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


const cyl=(r1,r2,h,mat,par,x=0,y=0,z=0)=>M(new THREE.CylinderGeometry(r1,r2,h,56),mat,par,x,y,z);
const key=new THREE.DirectionalLight(0xFFF0DC,1.7); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; const rim=new THREE.DirectionalLight(0x9fc0ff,1), hemi=new THREE.HemisphereLight(0xdfe8ff,0x4a3a5a,.75); sc.add(key,key.target,rim,hemi); rim.position.set(3,2,-2);
// ---- mug
const MG=grp(0); const china=std(0x2fb8a6,.22,{clearcoat:1}), inner=std(0xf6efe4,.3,{clearcoat:.8}), teaM=std(0xb4531c,.12,{clearcoat:1,emissive:0x3a1400,emissiveIntensity:.35});
const prof=[[0,-.85],[.6,-.85],[.72,-.78],[.78,.7]].map(a=>new THREE.Vector2(...a)); M(new THREE.LatheGeometry(prof,72),china,MG);
M(new THREE.LatheGeometry([[.78,.7],[.75,.74],[.71,.7],[.67,-.7],[0,-.72]].map(a=>new THREE.Vector2(...a)),72),inner,MG).material.side=THREE.DoubleSide;
const handle=M(new THREE.TorusGeometry(.43,.11,20,48,Math.PI*1.15),china,MG,.72,-.02,0); handle.rotation.z=-Math.PI*.575;
const liquid=M(new THREE.CircleGeometry(.705,64),teaM,MG,0,.56,0); liquid.rotation.x=-Math.PI/2;
cyl(1.35,1.4,.09,std(0xf6efe4,.35,{clearcoat:.6}),MG,0,-.91,0); cyl(2.4,2.4,.12,std(0x6a4a3a,.55),MG,0,-1.03,0);
const steam=[...Array(70)].map(()=>spr(0xffffff,.32,MG,.3));
// thermometer
const TH=grp(0,MG); const glass=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.05,transparent:true,opacity:.5,clearcoat:1,depthWrite:false}); const red=std(0xff3048,.25,{emissive:0x8a0010,emissiveIntensity:.7});
M(new THREE.CapsuleGeometry(.075,1.6,8,24),glass,TH,0,.55,0); M(new THREE.SphereGeometry(.12,24,18),red,TH,0,-.25,0); const merc=cyl(.036,.036,1,red,TH,0,0,0); for(let i=0;i<9;i++) box(.07,.012,.012,std(0x22304f,.5),TH,.06,-.05+i*.16,.06); TH.position.set(-.28,.12,.18); TH.rotation.z=.22;
// ice / milk splash
const drops=[...Array(40)].map(()=>{const d=M(new THREE.SphereGeometry(.05,16,12),std(0xdff4ff,.1,{clearcoat:1,emissive:0x335577,emissiveIntensity:.3}),MG); d.scale.y=1.5; return d});
// ---- food pipe (cut open)
const EP=grp(20); const wallM=std(0xd9707e,.55,{side:THREE.DoubleSide}), lineM=std(0xf2a0a6,.4,{side:THREE.DoubleSide,clearcoat:.6,emissive:0xff1020,emissiveIntensity:0});
const half=(r,mat)=>{const g=new THREE.CylinderGeometry(r,r,6,64,60,true,Math.PI*.5,Math.PI), p=g.attributes.position; for(let i=0;i<p.count;i++){const y=p.getY(i), s=1+.05*Math.sin(y*5); p.setX(i,p.getX(i)*s); p.setZ(i,p.getZ(i)*s)} g.computeVertexNormals(); return M(g,mat,EP)};
half(.72,wallM); half(.6,lineM);
for(const s of [-1,1]) box(.13,6,.1,std(0xb04a5c,.6),EP,s*.665,0,0,false);
const flow=tube([V(0,3.2,-.2),V(.1,1,-.12),V(-.1,-1,-.12),V(0,-3.2,-.2)],.27,new THREE.MeshPhysicalMaterial({color:0xd9741f,roughness:.08,transparent:true,opacity:.88,clearcoat:1,emissive:0x7a2a00,emissiveIntensity:.55}),EP,90,24);
const blobs=[...Array(14)].map(()=>M(new THREE.SphereGeometry(.05,16,12),std(0xffd9a0,.15,{emissive:0xffa030,emissiveIntensity:.5}),EP));
const burns=[...Array(22)].map(()=>spr(0xff2233,.34,EP,.8));
// ---- lining cells
const CL=grp(40); box(6,8,.2,std(0x7a2f45,.7),CL,0,0,-.35);
const cells=[]; for(let r=-8;r<=8;r++) for(let i=-4;i<=4;i++){const x=i*.42+(r&1)*.21, y=r*.36; const g=grp(0,CL); g.position.set(x,y,0); const m=std(0xf2a0a6,.35,{clearcoat:.7}); const c=M(new THREE.SphereGeometry(.22,28,20),m,g); c.scale.set(1,.92,.5); const nu=M(new THREE.SphereGeometry(.07,20,14),std(0x8a3d8f,.4),g,0,0,.11); cells.push({g,m,nu,d:Math.hypot(x,y*1.1),k:cells.length})}
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9'-]/g,'')}))), w=(s,p)=>{const a=raw[s].find(q=>q.c.startsWith(p)); if(!a) throw Error('word '+s+p); return a.t}, s0=i=>raw[i][0].t-.08;
 const K=['A','B','C','D','E','F','G','H','I','N']; const t=K.map((k,i)=>i?s0(i):0);
 SH=K.map((k,i)=>({k,t0:t[i],t1:i<K.length-1?t[i+1]:d.dur})); SH.w=w;
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={A:[{t:w(0,'scalding'),kind:'stamp'}],C:[{t:w(2,'probably'),kind:'stamp'}],E:[{t:w(4,'ninety'),kind:'stamp'}],F:[{t:w(5,'heat'),kind:'stamp'}],N:[{t:w(9,'like'),kind:'btn'},{t:w(9,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x-2.2,3,3.4); key.target.position.set(x,0,0); key.target.updateMatrixWorld(); bg.position.set(x,t[1],-4.5); bg.lookAt(cam.position)};
let capKey='';
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 MG.visible=EP.visible=CL.visible=false; $('step').style.display='none'; $('timer').style.display='none'; $('num').style.display='none'; $('chip').innerHTML=''; ['lk','sb'].forEach(i=>$(i).style.visibility='hidden');
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 const step=(n,s)=>{const e=$('step'); e.style.display='flex'; e.firstChild.textContent=n; e.lastChild.textContent=s; e.style.transform=`scale(${eb(k/.3)})`};
 const num=(s,at,top,size)=>{if(t<at)return; const e=$('num'); e.style.display='block'; e.style.whiteSpace='nowrap'; e.style.top=top+'px'; e.style.fontSize=size?size+'px':''; e.textContent=s};
 const mug=o=>{MG.visible=true; const h=o.hot??1; steam.forEach((s,i)=>{const p=(rnd(i,2)+t*.4)%1; s.visible=h>0; s.position.set((rnd(i,3)-.5)*.95+Math.sin(p*6+i)*.13*p,.65+p*1.5,(rnd(i,5)-.5)*.5); s.material.opacity=.22*h*Math.sin(p*Math.PI); s.scale.setScalar(.25+p*.35)}); TH.visible=o.temp!=null; if(o.temp!=null){const hh=lp(.15,1.25,cl(o.temp)); merc.scale.y=hh; merc.position.y=-.25+hh/2} drops.forEach((d,i)=>{const p=(rnd(i,2)+t*1.4)%1; d.visible=!!o.pour; d.position.set(.15+(rnd(i,3)-.5)*.16,2.1-p*1.5,.1+(rnd(i,7)-.5)*.14)})};
 const cm=(d0,d1,y,h=1.6)=>look(0,[lp(.35,-.1,u),h+y,lp(d0,d1,io(u))],[0,y,0],36);
 const pipe=o=>{EP.visible=true; flow.visible=!!o.flow; lineM.emissiveIntensity=.5*(o.burn||0); lineM.color.setHex(0xf2a0a6).lerp(new THREE.Color(0xe0343c),o.burn||0); blobs.forEach((b,i)=>{const p=(i/8+t*.55)%1; b.visible=!!o.flow; b.position.set(Math.sin(i*3)*.15,3-p*6,.18); b.scale.set(1,1.8,1)}); burns.forEach((s,i)=>{s.visible=(o.burn||0)>0; const a=(i%2?1:-1)*(.38+rnd(i,2)*.15); s.position.set(a,(rnd(i,5)-.5)*4,-.15+rnd(i,7)*.2); s.material.opacity=(o.burn||0)*(.45+.3*Math.sin(t*5+i))})};
 const cell=o=>{CL.visible=true; cells.forEach(c=>{const h=cl((o.r||0)-c.d+ (rnd(c.k,3)-.5)*.5); const bad=o.bad?cl((o.bad-c.d)*2):0; c.m.color.setHex(0xf2a0a6).lerp(new THREE.Color(0xe0343c),h).lerp(new THREE.Color(0x7a1230),bad); c.m.emissive.setHex(0xff1020); c.m.emissiveIntensity=.25*h*(1-bad); c.g.scale.setScalar(1+.06*Math.sin(t*4+c.k)*h+bad*.14)})};
 let back='dark';
 if(K==='A'){mug({temp:lp(.2,.97,io(k/1.4))}); cm(8.6,7.6,.35); tag('scalding hot tea?','#E8172F',w(0,'scalding'))}
 else if(K==='B'){const b=io((t-w(1,'burn')+.2)/.6); pipe({flow:true,burn:b}); look(20,[lp(.5,0,u),.2,lp(10.5,8.8,io(u))],[0,0,0],36); tag(b>.5?'it can burn the lining':'your food pipe',b>.5?'#E8172F':'#5661A8',w(1,'food'))}
 else if(K==='C'){const hi=t>w(2,'sixty-five')-.2; mug({temp:lp(.55,.9,io((t-w(2,'sixty-five')+.4)/.7))}); cm(8,7.6,.35); num('65 °C = 149 °F',w(2,'sixty-five'),145,40); tag(t<w(2,'probably')-.1?'WHO cancer agency (IARC), 2016':'very hot drinks: probably cause cancer',t<w(2,'probably')-.1?'#5661A8':'#E8172F',w(2,'agency'))}
 else if(K==='D'){cell({r:lp(.2,1.3,u)}); look(40,[0,0,lp(8,7,io(u))],[0,0,0],36); num('50,000 people',w(3,'fifty'),150,46); tag('a large study in Iran','#5661A8',w(3,'study'))}
 else if(K==='E'){cell({r:lp(1,2.6,u)}); look(40,[0,0,lp(6.6,7.4,u)],[0,0,0],36); const a=w(4,'ninety'); if(t<a-.05) num('☕☕☕',w(4,'three'),150,56); else num('+90%',a,150,90); tag(t<a?'about 3 big cups a day, 60 °C+':'linked to higher risk',t<a?'#FFC233':'#E8172F',w(4,'three'))}
 else if(K==='F'){mug({temp:.95}); const q=t>w(5,'not')-.1; cm(7.4,7,.3); tag(q?'not the tea itself':'it is the heat','#FFC233',w(5,'heat'))}
 else if(K==='G'){const q=io((k-.4)/1.4); mug({temp:lp(.92,.45,q),hot:1-.8*q}); cm(8.2,7.8,.25); step('1','let it cool a few minutes'); num(['⏳','⌛'][Math.floor(t*3)%2],S.t0,145,66)}
 else if(K==='H'){const a=w(7,'add'); const q=io((t-a)/1.6); mug({temp:lp(.9,.4,q),hot:1-.75*q,pour:t>a&&t<a+1.8}); teaM.color.setHex(0xb4531c).lerp(new THREE.Color(0xc98a5a),q); cm(8.4,8,.35); step('2','add cold water or milk')}
 else if(K==='I'){pipe({burn:.25}); look(20,[0,.2,lp(10,9,u)],[0,0,0],36); step('3','trouble swallowing? see a doctor')}
 else if(K==='N'){mug({hot:.45}); cm(8.6,8.2,.15); for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(9,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 if(K!=='H'&&K!=='N') teaM.color.setHex(0xb4531c);
 bg.material.map=BG[back]; ren.render(sc,cam);
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
