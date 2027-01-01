// Cleaning sprays and lungs, own design, XRAY LAB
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
const rbox=(w,h,d,r,mat,par,x=0,y=0,z=0)=>{const s=new THREE.Shape(), a=w/2, b=h/2; s.moveTo(-a+r,-b); s.lineTo(a-r,-b); s.quadraticCurveTo(a,-b,a,-b+r); s.lineTo(a,b-r); s.quadraticCurveTo(a,b,a-r,b); s.lineTo(-a+r,b); s.quadraticCurveTo(-a,b,-a,b-r); s.lineTo(-a,-b+r); s.quadraticCurveTo(-a,-b,-a+r,-b); const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3}); g.translate(0,0,-d/2); return M(g,mat,par,x,y,z)};
const dustMat=(col,e=.35)=>std(col,.7,{emissive:col,emissiveIntensity:e});
const cloud=(n,col,r,par,e)=>{const im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),dustMat(col,e),n); im.frustumCulled=false; par.add(im); const o=new THREE.Object3D(); im.upd=fn=>{for(let i=0;i<n;i++){const q=fn(i); o.position.set(q[0],q[1],q[2]); o.scale.setScalar(Math.max(1e-4,r*(q[3]??1)*(.5+rnd(i,11)))); o.updateMatrix(); im.setMatrixAt(i,o.matrix)} im.instanceMatrix.needsUpdate=true}; return im};

const graph=std(0x2b3040,.35,{metalness:.5}), white=std(0xf2f4fa,.3,{clearcoat:.6}), teal=std(0x17b0b8,.3,{clearcoat:1});
const clear=(c,o)=>new THREE.MeshPhysicalMaterial({color:c,transparent:true,opacity:o,roughness:.08,clearcoat:1,depthWrite:false});
const label=(text,w,h,bgc,fg,par,x,y,z)=>{const t=tex(512,Math.round(512*h/w),(c,W,H)=>{c.fillStyle=bgc; c.beginPath(); c.roundRect(4,4,W-8,H-8,H*.22); c.fill(); c.fillStyle=fg; c.font=`italic 900 ${Math.min(H*.58,W*1.28/text.length)}px MS`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(text,W/2,H/2+H*.03)}); return M(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}),par,x,y,z,false)};
const bottle=(par,col,h=.7,r=.17,name)=>{const g=grp(0,par); cyl(r*.9,r*.9,h*.72,std(col,.3,{emissive:col,emissiveIntensity:.15}),g,0,h*.37,0); cyl(r,r,h,clear(0xbfe6ff,.25),g,0,h*.5,0); cyl(r*.4,r*.75,h*.16,clear(0xbfe6ff,.35),g,0,h*1.08,0); cyl(r*.42,r*.42,h*.12,white,g,0,h*1.2,0); if(name) label(name,r*2.1,r*.8,'#ffffff','#10142a',g,0,h*.45,r+.02); return g};
// own trigger spray bottle, nozzle toward -x
const sprayer=par=>{const g=bottle(par,0xff8a3d,.85,.24); const hd=grp(0,g); hd.position.y=1.14; rbox(.46,.19,.2,.06,teal,hd,-.06,.06,0); cyl(.05,.05,.07,graph,hd,-.33,.08,0).rotation.z=Math.PI/2; const tr=rbox(.07,.26,.09,.025,teal,hd,-.16,-.14,0); tr.rotation.z=-.32; g.nozzle=V(-.38,1.22,0); return g};
// ---- bathroom
const BA=grp(0); {const wt=tex(512,912,(c,w,h)=>{c.fillStyle='#24406a'; c.fillRect(0,0,w,h); c.strokeStyle='#33558a'; c.lineWidth=4; for(let y=0;y<h;y+=64) for(let x=(y/64%2)*32-64;x<w;x+=128) c.strokeRect(x,y,128,64)}); box(9,14,.1,new THREE.MeshStandardMaterial({map:wt,roughness:.6}),BA,0,1,-.8,false);
 rbox(3.4,.14,1.1,.04,white,BA,0,-.62,-.2); rbox(3.2,1.5,.95,.04,std(0x1b2c4e,.5),BA,0,-1.46,-.28); for(const x of [-.12,.12]) rbox(.05,.4,.04,.015,white,BA,x,-1.25,.24);
 rbox(2.7,.08,.38,.02,white,BA,0,.98,-.56); [[0x4dc3ff,.5,.13],[0xb07cff,.62,.11],[0x5ce6a0,.4,.16],[0xffd24d,.55,.12],[0x4dc3ff,.45,.13]].forEach(([c,h,r],i)=>bottle(BA,c,h,r).position.set(-.96+i*.48,1.02,-.55));
 tube([V(-1.05,-.56,-.35),V(-1.05,-.22,-.35),V(-.82,-.14,-.25),V(-.68,-.24,-.2)],.04,std(0xcfd6e2,.15,{metalness:1}),BA,40,16)}
const sp=sprayer(BA); sp.position.set(.5,-.55,.15);
const mist=cloud(520,0x9fe8ff,.011,BA,.9);
const spurt=(t,amt,s=sp)=>{const n=s.nozzle; mist.upd(i=>{const p=(rnd(i,2)+t*(.35+rnd(i,4)*.25))%1; return [s.position.x+n.x-p*1.5+(rnd(i,3)-.5)*p*.5, s.position.y+n.y+(rnd(i,5)-.5)*p*1.1+p*p*.35, s.position.z+(rnd(i,7)-.5)*p*.9, i<520*amt?1-p*.3:0]})};
// ---- people
const PP=grp(20); const np=60; const bodyI=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.04,.05,8,14),std(0x6fc8ff,.35,{emissive:0x1a5a9a,emissiveIntensity:.6}),np), headI=new THREE.InstancedMesh(new THREE.SphereGeometry(.036,16,12),bodyI.material,np); PP.add(bodyI,headI); bodyI.frustumCulled=headI.frustumCulled=false;
const people=q=>{const o=new THREE.Object3D(); for(let i=0;i<np;i++){const x=(i%10-4.5)*.22, y=.55-Math.floor(i/10)*.37, s=cl((q*np-i)/10); o.scale.setScalar(Math.max(1e-4,s*1.5)); o.position.set(x,y,0); o.updateMatrix(); bodyI.setMatrixAt(i,o.matrix); o.position.y+=.175; o.updateMatrix(); headI.setMatrixAt(i,o.matrix)} bodyI.instanceMatrix.needsUpdate=headI.instanceMatrix.needsUpdate=true};
// ---- lungs
const LG=grp(40);
const lungGeo=side=>{const s=side, C=(a,b,ra,rb)=>cap(V(a[0]*s,a[1],0),V(b[0]*s,b[1],0),ra,rb); const g=mesh([{caps:[C([.34,.55],[.42,.05],.17,.33),C([.42,.05],[.5,-.5],.33,.3),C([.5,-.5],[.24,-.58],.3,.15),C([.42,.05],[.28,-.3],.28,.22)],k:.22}],.026); g.scale(1,1,.72); g.computeVertexNormals(); return g};
const lungG=[lungGeo(-1),lungGeo(1)];
const lungs=par=>{const g=grp(0,par); const m=new THREE.MeshPhysicalMaterial({color:0x6fd0ff,transparent:true,opacity:.34,roughness:.15,clearcoat:1,emissive:0x1a78c0,emissiveIntensity:.5,depthWrite:false}); lungG.forEach(q=>M(q,m,g,0,0,0,false));
 const br=std(0xeaf8ff,.3,{emissive:0x8fd8ff,emissiveIntensity:.5}); const limb=(a,b,r)=>capsule(V(a[0],a[1],0),V(b[0],b[1],0),r,br,g); for(let i=0;i<7;i++){const t=M(new THREE.TorusGeometry(.065,.018,8,24),br,g,0,.5+i*.075,0); t.rotation.x=Math.PI/2}
 for(const s of [-1,1]){limb([0,.5],[s*.25,.22],.045); limb([s*.25,.22],[s*.42,.3],.022); limb([s*.25,.22],[s*.4,-.05],.03); limb([s*.4,-.05],[s*.58,.02],.017); limb([s*.4,-.05],[s*.45,-.38],.022); limb([s*.45,-.38],[s*.62,-.48],.012); limb([s*.45,-.38],[s*.3,-.5],.012)}
 g.mat=m; g.br=br; g.tint=q=>{m.color.setHex(0x6fd0ff).lerp(new THREE.Color(0xff3b55),q); m.emissive.setHex(0x1a78c0).lerp(new THREE.Color(0x9a0a22),q); br.color.setHex(0xeaf8ff).lerp(new THREE.Color(0xffc0c8),q); br.emissive.setHex(0x8fd8ff).lerp(new THREE.Color(0xd04a60),q)}; return g};
const lA=lungs(LG), lB=lungs(LG); const lbA=label('NO CLEANING',.9,.22,'#2B6BFF','#ffffff',LG,0,0,.5), lbB=label('CLEANED',.8,.24,'#E8172F','#ffffff',LG,0,0,.5);
const barBg=[-1,1].map(s=>box(.2,.72,.06,clear(0xffffff,.16),LG,s*.63,-.92,0,false)), barF=[0x49d6ff,0xff4560].map((c,i)=>box(.16,1,.08,glow(c),LG,i?.63:-.63,-.92,.02,false));
const inhale=cloud(260,0x9fe8ff,.014,LG,.9);
// ---- cigarette pack, no brand
const PK=grp(0,LG); {rbox(.66,.9,.24,.05,std(0xd8323f,.35,{clearcoat:.5}),PK,0,0,0); box(.68,.18,.27,white,PK,0,.08,0); for(let i=0;i<7;i++){const x=-.24+i*.08, y=.52+rnd(i,3)*.12; cyl(.036,.036,.3,white,PK,x,y,0); cyl(.037,.037,.1,std(0xe8a24a,.6),PK,x,y+.17,0)}}
// ---- fixes
const WN=grp(60); box(9,14,.1,std(0x22375e,.8),WN,0,0,-.7,false); const sky=tex(256,384,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#5fb6ff'); g.addColorStop(1,'#dff3ff'); c.fillStyle=g; c.fillRect(0,0,w,h); c.fillStyle='#ffffffdd'; for(const [x,y,r] of [[60,80,26],[90,72,32],[124,84,22],[180,200,20],[205,192,28]]){c.beginPath(); c.arc(x,y,r,0,7); c.fill()}});
M(new THREE.PlaneGeometry(1.5,1.9),new THREE.MeshBasicMaterial({map:sky,toneMapped:false}),WN,0,.05,-.6,false); for(const [w_,h_,x,y] of [[1.66,.09,0,1.03],[1.66,.09,0,-.93],[.09,2.05,-.79,.05],[.09,2.05,.79,.05]]) rbox(w_,h_,.16,.02,white,WN,x,y,-.55);
const panes=[-1,1].map(s=>{const p=grp(0,WN); p.position.set(s*.75,.05,-.48); const q=grp(0,p); q.position.x=-s*.375; for(const [w_,h_,x,y] of [[.75,.07,0,.915],[.75,.07,0,-.915],[.07,1.9,-.34,0],[.07,1.9,.34,0]]) box(w_,h_,.07,white,q,x,y,0); box(.64,1.78,.02,clear(0xbfe6ff,.22),q,0,0,0,false); p.s=s; return p});
const wind=[...Array(9)].map((_,i)=>tube([V(-.6,0,0),V(-.2,.09,.3),V(.2,-.05,.6),V(.65,.06,.9)],.012,glow(0xdff6ff),WN,40,8));
const CL=grp(80); {const g=new THREE.BoxGeometry(1.15,.95,.16,44,36,3), p=g.attributes.position; for(let i=0;i<p.count;i++) p.setZ(i,p.getZ(i)+.06*Math.sin(p.getX(i)*13)*Math.cos(p.getY(i)*7)+.008*Math.sin(p.getX(i)*90)*Math.sin(p.getY(i)*90)); g.computeVertexNormals(); CL.cl=M(g,std(0x35c98a,.95),CL,0,0,0)} const drops=cloud(40,0x8fdcff,.045,CL,.4);
const MX=grp(100); const b1=bottle(MX,0xf2f2c0,.95,.27,'BLEACH'), b2=bottle(MX,0x4a8cff,.95,.27,'AMMONIA'); const gas=cloud(420,0xb8e03a,.032,MX,.7);
const X=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,x=>{x.lineCap='round';const L=(s,w)=>{x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(55,55);x.lineTo(201,201);x.moveTo(201,55);x.lineTo(55,201);x.stroke()};L('#fff',58);L('#ff2740',36)}),depthTest:false,toneMapped:false})); MX.add(X);
const key=new THREE.DirectionalLight(0xFFE6C8,1.8); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; const rim=new THREE.DirectionalLight(0x7fa8ff,1.2), hemi=new THREE.HemisphereLight(0xfff2e0,0x303860,.7); sc.add(key,key.target,rim,hemi); rim.position.set(3,2,-2);
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))), w=(s,p)=>{const a=raw[s].find(q=>q.c.startsWith(p)); if(!a) throw Error('word '+s+p); return a.t}, s0=i=>raw[i][0].t-.08;
 const K=['A','B','C','D','E','F','G','H','I','J','N']; const t=K.map((k,i)=>i?s0(i):0);
 SH=K.map((k,i)=>({k,t0:t[i],t1:i<K.length-1?t[i+1]:d.dur})); SH.w=w;
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={C:[{t:w(2,'faster'),kind:'stamp'}],D:[{t:w(3,'smoking'),kind:'stamp'}],E:[{t:w(4,'proof'),kind:'stamp'}],J:[{t:w(9,'never'),kind:'stamp'}],N:[{t:w(10,'like'),kind:'btn'},{t:w(10,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x-2.2,3,3.4); key.target.position.set(x,0,0); key.target.updateMatrixWorld(); bg.position.set(x,t[1],-4.5); bg.lookAt(cam.position)};
let capKey='';
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 [BA,PP,LG,WN,CL,MX].forEach(g=>g.visible=false); $('step').style.display='none'; $('timer').style.display='none'; $('num').style.display='none'; $('chip').innerHTML=''; ['lk','sb'].forEach(i=>$(i).style.visibility='hidden');
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 const step=(n,s)=>{const e=$('step'); e.style.display='flex'; e.firstChild.textContent=n; e.lastChild.textContent=s; e.style.transform=`scale(${eb(k/.3)})`};
 const bath=(amt)=>{BA.visible=true; mist.visible=amt>0; if(amt>0) spurt(t,amt)};
 const pair=(o={})=>{LG.visible=true; const two=!!o.two; lA.visible=two; lA.position.set(-.63,.15,0); lA.scale.setScalar(.72); lB.position.set(two?.63:0,.15,0); lB.scale.setScalar(two?.72:o.s||1.2); lA.tint(0); lB.tint(o.red||0); lbA.visible=lbB.visible=two&&!o.pack; lbA.position.set(-.62,1.12,.4); lbB.position.set(.62,1.12,.4); barBg.concat(barF).forEach(b=>b.visible=!!o.bars); inhale.visible=!!o.inh; PK.visible=!!o.pack};
 let back='dark';
 if(K==='A'){bath(cl(k/.5)); look(0,[lp(.3,0,u),.25,lp(6.6,7.4,io(u))],[0,.1,0],36); tag('under your sink?','#FFC233',w(0,'sink'))}
 else if(K==='B'){PP.visible=true; const q=io(k/(L*.8)); people(q); $('num').style.display='block'; $('num').textContent=Math.round(6235*q).toLocaleString('en-US'); look(20,[0,0,lp(7,6.4,u)],[0,0,0],36); tag(t<w(1,'twenty')?'people':'followed 20+ years','#5661A8',w(1,'thousand'))}
 else if(K==='C'){const q=io((t-w(2,'lost'))/1.5); pair({two:true,bars:true,red:q*.85}); barF.forEach((b,i)=>{const h=.68*(1-(i?.5:.22)*q); b.scale.y=h; b.position.y=-1.26+h/2}); look(40,[0,0,lp(7.4,6.8,u)],[0,0,0],36); tag('faster decline','#E8172F',w(2,'faster'))}
 else if(K==='D'){pair({two:true,pack:true,red:.9}); lA.visible=false; lbA.visible=lbB.visible=false; lB.position.set(-.55,.25,0); lB.scale.setScalar(.78); PK.position.set(.66,lp(-2.2,.2,eb(k/.5)),0); PK.rotation.y=lp(-.7,.35,io(u)); look(40,[0,0,lp(7.4,6.6,u)],[0,.15,0],36); tag('like a pack a day, ~20 years','#E8172F',w(3,'smoking'))}
 else if(K==='E'){pair({s:1.35,red:.35}); lB.rotation.y=Math.sin(k*1.6)*.35; look(40,[0,0,lp(6.4,6,u)],[0,.05,0],36); tag(t<w(4,'proof')?'women in this study':'a link, not proof','#FFC233',.2)}
 else if(K==='F'){const at=w(5,'breathe')-.35; if(t<at){bath(1); look(0,[lp(.2,-.3,u),.6,lp(5.6,5,u)],[-.25,.4,0],36); tag('droplets hang in the air','#5661A8',w(5,'hang')-.1)} else{const q=cl((t-at)/1.2); pair({s:1.25,red:q*.7,inh:true}); lB.rotation.y=0; inhale.upd(i=>{const p=(rnd(i,2)+t*.7)%1; const s=i%2?1:-1; const m=cl(p*2.2), n=cl((p-.45)*1.8); return [lp((rnd(i,3)-.5)*1.2,0,m)+s*n*rnd(i,5)*.65, lp(1.9,.75,m)-n*rnd(i,7)*1.2, .35+(rnd(i,9)-.5)*.2, 1-n*.4]}); look(40,[0,0,6.4],[0,.15,0],36); tag('and into your lungs','#E8172F',at)}}
 else if(K==='G'){PP.visible=false; back='dark'; $('num').style.display='block'; $('num').style.top='265px'; const a=w(6,'three'); $('num').textContent=['1','2','3'].filter((_,i)=>t>a+i*.25-.1).join('  '); look(100,[0,0,7],[0,0,0],36); tag('3 easy fixes','#5CFF9B',a)}
 else if(K==='H'){WN.visible=true; const q=io((t-w(7,'open'))/.9); panes.forEach(p=>p.rotation.y=p.s*q*1.25); wind.forEach((m,i)=>{const p=((t*.9+i*.37)%1.4); m.visible=q>.5&&p<1.1; m.position.set(-.35+rnd(i,3)*.7,-.75+i*.19,-.5+p*1.1); m.scale.setScalar(.5+p*.4)}); look(60,[lp(.6,0,u),.1,lp(7,6.4,u)],[0,0,0],36); step('FIX 1','open a window or door')}
 else if(K==='I'){CL.visible=true; CL.cl.rotation.set(-.25,Math.sin(k*2.2)*.35,Math.sin(k*1.4)*.08); CL.cl.position.y=.15; drops.upd(i=>{const p=(rnd(i,2)+t*.7)%1; return [(rnd(i,3)-.5)*1.3,1.7-p*1.5,.25+(rnd(i,7)-.5)*.3,p<.9?1:0]}); look(80,[0,.1,lp(6.8,6.2,u)],[0,0,0],36); step('FIX 2','microfiber cloth + water')}
 else if(K==='J'){MX.visible=true; const q=io((t-w(9,'bleach'))/.8); b1.position.set(lp(-.95,-.62,q),-.8,0); b2.position.set(lp(.95,.62,q),-.8,0); b1.rotation.z=-.22*q; b2.rotation.z=.22*q; const g=cl((t-w(9,'other'))/1.6); gas.upd(i=>{const p=(rnd(i,2)+t*.4)%1; return [(rnd(i,3)-.5)*(.25+p*1.9), .45+p*.85, .1+(rnd(i,7)-.5)*.6, i<420*g?.6+p:0]}); const at=w(9,'never'); X.visible=t>at; X.position.set(0,.05,.9); X.scale.setScalar(.85*Math.max(.001,eb((t-at)/.25))); look(100,[0,0,lp(7.2,6.6,u)],[0,0,0],36); tag(t<w(9,'gas')?'never mix':'toxic gas','#E8172F',at); back='warm'}
 else if(K==='N'){bath(0); look(0,[0,.2,lp(7.6,7,u)],[0,-.05,0],36); for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(10,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 if(K!=='G') $('num').style.top='150px';
 bg.material.map=BG[back]; ren.render(sc,cam);
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
