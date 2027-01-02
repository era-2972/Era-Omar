// Night calf cramp, own design, XRAY LAB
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
// ---- SDF mesher (surface nets)
const cap=(a,b,ra,rb=ra)=>({a:[a.x,a.y,a.z],b:[b.x,b.y,b.z],ra,rb});
function sd(c,x,y,z){const ax=c.a[0],ay=c.a[1],az=c.a[2],bx=c.b[0]-ax,by=c.b[1]-ay,bz=c.b[2]-az; const px=x-ax,py=y-ay,pz=z-az; let h=(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz||1); h=h<0?0:h>1?1:h; const dx=px-bx*h,dy=py-by*h,dz=pz-bz*h; return Math.sqrt(dx*dx+dy*dy+dz*dz)-(c.ra+(c.rb-c.ra)*h)}
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k; return Math.min(a,b)-h*h*k*.25};
// parts: [{caps:[...],k,join}] ; each part smooth inside, then joined
function mesh(parts,h){let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9]; for(const p of parts)for(const c of p.caps){const r=Math.max(c.ra,c.rb)+.08; for(let a=0;a<3;a++){lo[a]=Math.min(lo[a],c.a[a]-r,c.b[a]-r); hi[a]=Math.max(hi[a],c.a[a]+r,c.b[a]+r)}}
 const [x0,y0,z0]=lo, nx=Math.ceil((hi[0]-x0)/h)+2, ny=Math.ceil((hi[1]-y0)/h)+2, nz=Math.ceil((hi[2]-z0)/h)+2; const F=new Float32Array(nx*ny*nz).fill(1); const id=(i,j,k)=>i+nx*(j+ny*k);
 const BB=parts.map(p=>p.caps.map(c=>{const r=Math.max(c.ra,c.rb)+.16; return [0,1,2].map(a=>[Math.min(c.a[a],c.b[a])-r,Math.max(c.a[a],c.b[a])+r])}));
 for(let k=0;k<nz;k++){const z=z0+k*h; for(let j=0;j<ny;j++){const y=y0+j*h; for(let i=0;i<nx;i++){const x=x0+i*h; let d=1; for(let q=0;q<parts.length;q++){const p=parts[q]; let e=1; for(let c=0;c<p.caps.length;c++){const b=BB[q][c]; if(x<b[0][0]||x>b[0][1]||y<b[1][0]||y>b[1][1]||z<b[2][0]||z>b[2][1])continue; e=smin(e,sd(p.caps[c],x,y,z),p.k)} d=smin(d,e,p.join||.001)} F[id(i,j,k)]=d}}}
 const vi=new Int32Array(nx*ny*nz).fill(-1), pos=[]; const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]; const v=new Float64Array(8);
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let m=0; for(let c=0;c<8;c++){const f=F[id(i+(c&1),j+((c>>1)&1),k+(c>>2))]; v[c]=f; if(f<0)m|=1<<c} if(m===0||m===255)continue; let sx=0,sy=0,sz=0,n=0; for(const [a,b] of E){if((v[a]<0)!==(v[b]<0)){const t=v[a]/(v[a]-v[b]); sx+=(a&1)+t*((b&1)-(a&1)); sy+=((a>>1)&1)+t*(((b>>1)&1)-((a>>1)&1)); sz+=(a>>2)+t*((b>>2)-(a>>2)); n++}} vi[id(i,j,k)]=pos.length/3; pos.push(x0+(i+sx/n)*h,y0+(j+sy/n)*h,z0+(k+sz/n)*h)}
 const ind=[]; const quad=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return; if(f)ind.push(a,c,b,a,d,c); else ind.push(a,b,c,a,c,d)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const f=F[id(i,j,k)]<0;
  if(f!==(F[id(i+1,j,k)]<0)) quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],!f);
  if(f!==(F[id(i,j+1,k)]<0)) quad(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],!f);
  if(f!==(F[id(i,j,k+1)]<0)) quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],!f)}
 const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(ind); g.computeVertexNormals(); return g}
const tex=(w,h,fn)=>{const c=document.createElement('canvas'); c.width=w; c.height=h; fn(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t};
// ---- backdrop: festive bokeh
const bok=(a,b)=>tex(512,912,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,a); g.addColorStop(1,b); x.fillStyle=g; x.fillRect(0,0,w,h); const cols=['255,196,90','255,140,60','255,230,170','120,190,255']; for(let i=0;i<70;i++){const px=rnd(i,3)*w, py=80+rnd(i,5)*h*.55, r=8+rnd(i,7)*30; const q=x.createRadialGradient(px,py,r*.6,px,py,r); const c=cols[i%4]; q.addColorStop(0,`rgba(${c},${.12+.3*rnd(i,9)})`); q.addColorStop(1,`rgba(${c},0)`); x.fillStyle=q; x.beginPath(); x.arc(px,py,r,0,7); x.fill()}});
const BG={fest:bok('#0d0a1c','#2a1408'),dark:bok('#070a1e','#10163a'),warm:bok('#2a1206','#4a2408')};
const bg=M(new THREE.PlaneGeometry(10.5,18.7),new THREE.MeshBasicMaterial({map:BG.fest,toneMapped:false}),sc,0,0,-4,false);


const cyl=(r1,r2,h,mat,par,x=0,y=0,z=0)=>M(new THREE.CylinderGeometry(r1,r2,h,48),mat,par,x,y,z);
const capsule=(a,b,r,mat,par)=>{const d=b.clone().sub(a); const m=M(new THREE.CapsuleGeometry(r,d.length(),10,24),mat,par); m.position.copy(a).addScaledVector(d,.5); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return m};
const night=tex(512,912,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,'#0b1236'); g.addColorStop(1,'#26205a'); x.fillStyle=g; x.fillRect(0,0,w,h);
 x.fillStyle='#31468f'; x.fillRect(300,150,180,300); x.fillStyle='#0d1a4a'; x.fillRect(310,160,160,280); x.fillStyle='#31468f'; x.fillRect(386,160,8,280); x.fillRect(310,296,160,8);
 x.fillStyle='#fff3c4'; x.beginPath(); x.arc(430,215,26,0,7); x.fill(); x.fillStyle='#0d1a4a'; x.beginPath(); x.arc(443,206,24,0,7); x.fill(); for(let i=0;i<40;i++){x.fillStyle=`rgba(255,255,255,${.25+.6*rnd(i,3)})`; x.fillRect(314+rnd(i,5)*150,164+rnd(i,7)*270,2.5,2.5)}
 const s=x.createLinearGradient(0,700,0,h); s.addColorStop(0,'#5a62b8'); s.addColorStop(1,'#2b2e6a'); x.fillStyle=s; x.beginPath(); x.moveTo(0,735); x.bezierCurveTo(140,700,300,765,w,715); x.lineTo(w,h); x.lineTo(0,h); x.fill()}); BG.night=night;
// ---- leg (side view: toes toward +x, calf at -x)
const LG=grp(0); const AY=-1.25;
const C=(ax,ay,bx,by,ra,rb=ra)=>cap(V(ax,ay,0),V(bx,by,0),ra,rb);
const legG=mesh([{caps:[C(.12,2.7,.02,1.65,.46,.3),C(.02,1.65,-.16,.85,.28,.46),C(-.16,.85,-.04,-.15,.46,.22),C(-.04,-.15,0,AY,.22,.165),C(.08,1.6,.06,.3,.22,.18),C(.06,.3,.02,AY,.18,.14)],k:.28}],.03); legG.scale(1,1,.8); legG.computeVertexNormals();
const footG=mesh([{caps:[C(0,.02,-.02,-.08,.17,.18),C(-.14,-.2,.06,-.2,.18,.17),C(0,-.1,.58,-.24,.19,.15),C(.5,-.25,.8,-.27,.15,.12),C(.8,-.27,1.02,-.25,.11,.085)],k:.14}],.022); footG.scale(1,1,.85); footG.computeVertexNormals();
const skinMat=new THREE.MeshPhysicalMaterial({color:0xd79c78,roughness:.5,sheen:.5,sheenColor:new THREE.Color(0xffa080),envMapIntensity:.5}), xMat=new THREE.MeshPhysicalMaterial({color:0x7fc4ff,transparent:true,opacity:.2,roughness:.15,clearcoat:1,emissive:0x2a6ab0,emissiveIntensity:.5,depthWrite:false});
const legM=M(legG,skinMat,LG); const foot=grp(0,LG); foot.position.y=AY; const footM=M(footG,skinMat,foot);
const joint=M(new THREE.SphereGeometry(.172,40,30),skinMat,LG,0,AY,0); joint.scale.z=.8; const inner=grp(0,LG), footIn=grp(0,foot);
const bone=std(0xefe6d2,.5,{emissive:0x554a38,emissiveIntensity:.25});
capsule(V(.1,1.55,0),V(.05,AY+.06,0),.085,bone,inner); M(new THREE.SphereGeometry(.17,30,20),bone,inner,.08,1.64,0); capsule(V(.1,1.9,0),V(.16,2.7,0),.12,bone,inner); capsule(V(-.08,1.4,-.1),V(-.04,AY,-.1),.035,bone,inner);
for(const [a,c,r] of [[[-.17,-.2],[.02,-.08],.095],[[.04,-.06],[.28,-.15],.075],[[.3,-.17],[.62,-.23],.05],[[.66,-.25],[.82,-.27],.038],[[.86,-.27],[.99,-.25],.03]]) capsule(V(a[0],a[1],0),V(c[0],c[1],0),r,bone,footIn);
// calf muscle with fibres
const musG=mesh([{caps:[C(-.14,1.42,-.25,.95,.12,.3),C(-.25,.95,-.22,.5,.3,.25),C(-.22,.5,-.14,.1,.25,.07)],k:.2}],.022); musG.translate(.2,-.8,0);
{const p=musG.attributes.position, col=new Float32Array(p.count*3), a=new THREE.Color(0xd2283c), b=new THREE.Color(0xff8079), c=new THREE.Color(); for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i); const s=Math.sin((Math.atan2(z,x+.02)*16)+y*3); c.copy(a).lerp(b,cl(s*2.2-.6)); col.set([c.r,c.g,c.b],i*3)} musG.setAttribute('color',new THREE.BufferAttribute(col,3))}
const musMat=std(0xffffff,.42,{vertexColors:true,clearcoat:.2,emissive:0x50000c,emissiveIntensity:.35}); const mus=M(musG,musMat,inner,-.2,.8,0);
const tendon=cyl(.05,.065,1,std(0xf4efe2,.4),inner);
const nervePts=[V(-.02,2.7,.3),V(-.1,1.9,.32),V(-.24,1.3,.34),V(-.28,.9,.33),V(-.24,.5,.3)];
const nerveM=std(0xffd75a,.4,{emissive:0xc88a00,emissiveIntensity:.6}); const curve=new THREE.CatmullRomCurve3(nervePts); tube(nervePts,.022,nerveM,inner,60,10); for(const [a,c] of [[[-.24,1.3],[-.42,1.0]],[[-.28,.9],[-.1,.66]],[[-.28,.9],[-.44,.62]]]) tube([V(a[0],a[1],.33),V((a[0]+c[0])/2,(a[1]+c[1])/2,.35),V(c[0],c[1],.31)],.012,nerveM,inner,20,8);
const sparks=[...Array(7)].map(()=>spr(0xfff2a0,.28,inner,1));
const pain=spr(0xff3048,1.7,LG,.7);
const rings=[...Array(3)].map(()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.5,.014,8,60),new THREE.MeshBasicMaterial({color:0x9fffd0,transparent:true,toneMapped:false,depthTest:false})); LG.add(m); return m});
const arrow=col=>{const g=grp(0,LG); const m=new THREE.MeshBasicMaterial({color:col,toneMapped:false,depthTest:false}); const t=new THREE.Mesh(new THREE.TorusGeometry(1.05,.035,10,60,.75),m); g.add(t); const h=new THREE.Mesh(new THREE.ConeGeometry(.11,.24,20),m); h.position.set(Math.cos(.75)*1.05,Math.sin(.75)*1.05,0); h.rotation.z=.75; g.add(h); g.position.set(0,AY,.45); return {g,t,h}};
const up=arrow(0x5CFF9B), down=arrow(0xff3b55); down.g.scale.y=-1;
const X=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,x=>{x.lineCap='round';const L=(s,w)=>{x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(55,55);x.lineTo(201,201);x.moveTo(201,55);x.lineTo(55,201);x.stroke()};L('#fff',58);L('#ff2740',36)}),depthTest:false,toneMapped:false})); sc.add(X);
const key=new THREE.DirectionalLight(0xFFE6C8,1.9); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; const rim=new THREE.DirectionalLight(0x7fa8ff,1.7), hemi=new THREE.HemisphereLight(0xfff2e0,0x303070,.7); sc.add(key,key.target,rim,hemi); rim.position.set(-3,1,-1);
// mode: 0 skin, 1 x-ray ; toe angle; cramp 0..1
const pose=(xr,ang,c,o={})=>{legM.material=footM.material=xr?xMat:skinMat; joint.visible=!xr; legM.castShadow=footM.castShadow=!xr; inner.visible=footIn.visible=xr; foot.rotation.z=ang;
 const sx=1+.24*c, sy=1-.2*c; mus.scale.set(sx,sy,1+.18*c); mus.position.y=.8+.12*c;
 const bottom=V(-.2+.07,mus.position.y-.66*sy,0), heel=V(-.2,-.1,0).applyAxisAngle(V(0,0,1),ang).add(V(0,AY,0)); const d=heel.clone().sub(bottom); tendon.position.copy(bottom).addScaledVector(d,.5); tendon.scale.y=d.length(); tendon.quaternion.setFromUnitVectors(V(0,1,0),d.clone().negate().normalize());
 skinMat.color.setHex(0xd79c78).lerp(new THREE.Color(0xd8384a),o.red||0); legM.scale.set(1+.12*(o.swell||0),1,1+.12*(o.swell||0));
 pain.visible=(o.pain||0)>0; pain.position.set(-.45,.75,xr?.6:.55); pain.material.opacity=(o.pain||0)*(.55+.2*Math.sin(o.t*10)); };
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))), w=(s,p)=>{const a=raw[s].find(q=>q.c.startsWith(p)); if(!a) throw Error('word '+s+p); return a.t}, s0=i=>raw[i][0].t-.08;
 const K=['A','B','C','D','E','F','G','H','I','J','N']; const t=K.map((k,i)=>i?s0(i):0);
 SH=K.map((k,i)=>({k,t0:t[i],t1:i<K.length-1?t[i+1]:d.dur})); SH.w=w;
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={B:[{t:w(1,'clenches'),kind:'stamp'}],D:[{t:w(3,'shortens'),kind:'stamp'}],E:[{t:w(4,'pull'),kind:'stamp'}],J:[{t:w(9,'clot'),kind:'stamp'}],N:[{t:w(10,'like'),kind:'btn'},{t:w(10,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x+2,2.5,3.4); key.target.position.set(x,0,0); key.target.updateMatrixWorld(); bg.position.set(x,t[1],-4.5); bg.lookAt(cam.position)};
let capKey='';
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 $('step').style.display='none'; $('timer').style.display='none'; $('num').style.display='none'; $('chip').innerHTML=''; ['lk','sb'].forEach(i=>$(i).style.visibility='hidden'); X.visible=false; up.g.visible=down.g.visible=false; rings.forEach(r=>r.visible=false); sparks.forEach(s=>s.visible=false);
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 const step=(n,s)=>{const e=$('step'); e.style.display='flex'; e.firstChild.textContent=n; e.lastChild.textContent=s; e.style.transform=`scale(${eb(k/.3)})`};
 const chips=list=>{const c=$('chip'); for(const [at,s] of list){if(t>at){const e=document.createElement('span'); e.textContent=s; e.style.display='inline-block'; e.style.transform=`scale(${eb((t-at)/.22)})`; c.appendChild(e)}}};
 const full=(a,b,y=.25)=>look(0,[lp(.6,.2,u),y+.15,lp(a,b,io(u))],[.15,y,0],36), calf=(a,b)=>look(0,[lp(.3,0,u),.85,lp(a,b,io(u))],[-.1,.65,0],36);
 const spark=()=>sparks.forEach((s,i)=>{const p=(t*1.1+i/7)%1; s.visible=true; s.position.copy(curve.getPoint(p)); s.position.z+=.05});
 const ring=()=>rings.forEach((r,i)=>{const p=(t*.9+i/3)%1; r.visible=true; r.position.set(-.35,.7,.6); r.scale.setScalar(.35+p*.9); r.material.opacity=1-p});
 const bend=(a,at,ang)=>{a.g.visible=t>at; const q=io((t-at)/.6); a.g.rotation.z=-.35; a.t.scale.setScalar(1)};
 let back='night';
 if(K==='A'){pose(false,-.35-.5*io(k/1),io(k/1),{pain:cl(k/.5),t}); full(9,8.4,-.3); tag('3 a.m. calf cramp','#E8172F',w(0,'three')-.1)}
 else if(K==='B'){const c=io((t-w(1,'clenches')+.3)/.5); pose(true,-.35-.65*c,c*(1+.06*Math.sin(t*40)),{pain:c,t}); calf(6,5); tag('the muscle clenches','#E8172F',w(1,'clenches'))}
 else if(K==='C'){pose(true,-1,1+.1*Math.max(0,Math.sin(t*14)),{pain:.6,t}); spark(); calf(5,4.3); tag('a nerve keeps firing','#FFC233',w(2,'firing'))}
 else if(K==='D'){const q=io((t-w(3,'pointing'))/.7); pose(true,lp(-.25,-1.15,q),q,{pain:q,t}); down.g.visible=t>w(3,'pointing'); down.g.rotation.z=.12; const at=w(3,'shortens'); if(t>at){X.visible=true; X.position.set(.9,0,.9); X.scale.setScalar(.65*Math.max(.001,eb((t-at)/.25)))} full(9,8.6,-.4); tag("don't point your toes",'#E8172F',w(3,'pointing'))}
 else if(K==='E'){const a=w(4,'pull'); const q=io((t-a+.15)/.9); pose(true,lp(-1.05,.42,q),1-q*.7,{pain:1-q,t}); up.g.visible=t>a-.2; up.g.rotation.z=-.45; full(9,8.4,-.4); tag(t<a?'straighten your leg':'toes toward your shin','#5CFF9B',w(4,'straighten'))}
 else if(K==='F'){const q=io(k/1.4); pose(true,.42,.3*(1-q),{t}); full(8.6,8,-.4); tag('stretched, it can ease','#5CFF9B',w(5,'stretches'))}
 else if(K==='G'){pose(false,0,0,{t}); ring(); full(8.2,7.8,-.2); chips([[w(6,'rub'),'GENTLY RUB'],[w(6,'standing'),'STAND ON IT']])}
 else if(K==='H'){const q=.5-.5*Math.cos(k*2.6); pose(true,.05+.38*q,0,{t}); up.g.visible=true; up.g.rotation.z=-.45; full(9.4,9,-.65); step('PREVENT','stretch your calves before bed')}
 else if(K==='I'){pose(false,-.7,.6,{pain:.6,t}); full(9,8.6,-.3); $('num').style.display='block'; $('num').style.top='150px'; $('num').textContent=Math.round(lp(1,10,io(k/1.4)))+' min'+(k>1.4?'+':''); tag(t<w(8,'see')?'over 10 min, or waking you':'see a doctor','#FFC233',w(8,'ten'))}
 else if(K==='J'){const q=io(k/1); pose(false,-.2,0,{red:.65*q,swell:q,t}); pain.visible=true; pain.position.set(-.3,.6,.6); pain.material.opacity=.4*q; full(9,8.4,-.4); chips([[w(9,'swollen'),'SWOLLEN'],[w(9,'red'),'RED'],[w(9,'painful'),'PAINFUL']]); tag(t<w(9,'get')?'could be a clot':'get medical help fast','#E8172F',w(9,'clot'))}
 else if(K==='N'){pose(false,0,0,{t}); full(9,8.4,-.4); for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(10,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 bg.material.map=BG[back]; ren.render(sc,cam);
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
