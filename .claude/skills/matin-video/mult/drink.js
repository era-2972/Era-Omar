// Bedtime drink myth check, own glass buddy design, XRAY LAB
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
const makeHand=(()=>{
const cap=(a,b,ra,rb)=>({a,b,ra,rb}), P=(x,y,z)=>[x,y,z];
const K=[P(-.27,.02,-.1),P(-.07,.04,-.19),P(.13,.03,-.15),P(.31,0,-.03)];
const FG=[[K[0],P(-.32,.01,-.52),P(-.355,-.03,-.8),P(-.375,-.08,-1.01),[.118,.103,.09,.078]],
 [K[1],P(-.08,.02,-.66),P(-.085,-.02,-.97),P(-.09,-.08,-1.19),[.122,.106,.093,.08]],
 [K[2],P(.165,.01,-.59),P(.19,-.03,-.88),P(.205,-.09,-1.09),[.117,.102,.09,.077]],
 [K[3],P(.42,-.02,-.32),P(.48,-.05,-.53),P(.52,-.1,-.71),[.103,.089,.079,.069]]];
const TH=[P(-.19,-.04,.52),P(-.55,-.09,.24),P(-.76,-.13,-.09),P(-.88,-.18,-.43)];
const fing=FG.map(f=>[0,1,2].map(i=>cap(f[i],f[i+1],f[4][i],f[4][i+1])));
const thumb=[cap(TH[1],TH[2],.135,.108),cap(TH[2],TH[3],.11,.088)];
const palm=[cap(TH[0],TH[1],.2,.14)].concat(K.map((k,i)=>cap(P(-.17+i*.115,0,.6),k,.175,.132)));
const arm=[cap(P(0,-.01,.68),P(.03,0,1.35),.3,.35),cap(P(.03,0,1.35),P(.09,0,2.7),.35,.47)];
const tendon=K.map((k,i)=>cap(P(-.07+i*.045,.075,.7),P(k[0],k[1]+.085,k[2]+.06),.032,.042));
function sd(c,x,y,z){const ax=c.a[0],ay=c.a[1],az=c.a[2],bx=c.b[0]-ax,by=c.b[1]-ay,bz=c.b[2]-az; const px=x-ax,py=y-ay,pz=z-az; let h=(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz); h=h<0?0:h>1?1:h; const dx=px-bx*h,dy=py-by*h,dz=pz-bz*h; return Math.sqrt(dx*dx+dy*dy+dz*dz)-(c.ra+(c.rb-c.ra)*h)}
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k; return Math.min(a,b)-h*h*k*.25};
function field(x,y,z){let p=1e9; for(const c of palm) p=smin(p,sd(c,x,y*1.22,z),.13); for(const c of arm) p=smin(p,sd(c,x*.95,y*1.28,z),.22); for(const c of tendon) p=smin(p,sd(c,x,y,z),.075);
 let f=1e9; for(const fg of fing){let d=1e9; for(const c of fg) d=smin(d,sd(c,x,y*1.07,z),.025); f=Math.min(f,d)} let t=1e9; for(const c of thumb) t=smin(t,sd(c,x,y,z),.04);
 let d=smin(p,f,.085); d=smin(d,t,.11);
 // knuckles and joint folds
 for(let i=0;i<4;i++){const k=FG[i][0]; const q=Math.hypot(x-k[0],(y-k[1]-.085)*1.5,z-k[2])-.072; d=smin(d,q,.055); for(const j of [1,2]){const m=FG[i][j]; const r=Math.hypot(x-m[0],z-m[2]); if(r<.14&&y>m[1]){const g=Math.exp(-Math.pow((z-m[2]+.0)/.012,2))+.7*Math.exp(-Math.pow((z-m[2]-.045)/.01,2))+.7*Math.exp(-Math.pow((z-m[2]+.045)/.01,2)); d+=.0065*g*(1-r/.14)}}}
 return d}
const nz=(x,y,z)=>{const s=Math.sin; return (s(x*9.1+s(z*7.3))*s(z*8.7+s(y*11))+.5*s(x*21+z*3)*s(z*19-y*9)+.25*s(x*47)*s(z*43))/1.75};
function surface(){const x0=-1.08,y0=-.45,z0=-1.34,h=.017; const nx=112,ny=50,nzz=240; const F=new Float32Array(nx*ny*nzz); const id=(i,j,k)=>i+nx*(j+ny*k);
 for(let k=0;k<nzz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)F[id(i,j,k)]=field(x0+i*h,y0+j*h,z0+k*h);
 const vi=new Int32Array(nx*ny*nzz).fill(-1), pos=[]; const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(let k=0;k<nzz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const v=[]; let m=0; for(let c=0;c<8;c++){const f=F[id(i+(c&1),j+((c>>1)&1),k+(c>>2))]; v.push(f); if(f<0)m|=1<<c} if(m===0||m===255)continue; let sx=0,sy=0,sz=0,n=0; for(const [a,b] of E){if((v[a]<0)!==(v[b]<0)){const t=v[a]/(v[a]-v[b]); sx+=(a&1)+t*((b&1)-(a&1)); sy+=((a>>1)&1)+t*(((b>>1)&1)-((a>>1)&1)); sz+=(a>>2)+t*((b>>2)-(a>>2)); n++}} vi[id(i,j,k)]=pos.length/3; pos.push(x0+(i+sx/n)*h,y0+(j+sy/n)*h,z0+(k+sz/n)*h)}
 const ind=[]; const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return; if(flip)ind.push(a,c,b,a,d,c); else ind.push(a,b,c,a,c,d)};
 for(let k=1;k<nzz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const f=F[id(i,j,k)]<0;
  if(f!==(F[id(i+1,j,k)]<0)) quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],!f);
  if(f!==(F[id(i,j+1,k)]<0)) quad(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],!f);
  if(f!==(F[id(i,j,k+1)]<0)) quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],!f)}
 const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(ind); g.computeVertexNormals();
 const n=pos.length/3, col=new Float32Array(n*3), c=new THREE.Color(), skin=new THREE.Color(0xC4835F), light=new THREE.Color(0xDBA080), dark=new THREE.Color(0xA2614A), pink=new THREE.Color(0xCF6E5C);
 for(let i=0;i<n;i++){const x=pos[3*i],y=pos[3*i+1],z=pos[3*i+2]; const a=nz(x*1.3,y*1.3,z*1.3), q2=nz(x*3.1+2,y*3.1,z*3.1); c.copy(skin); c.lerp(a>0?light:dark,Math.abs(a)*.5); if(y<-.02) c.lerp(light,cl((-.02-y)/.16)*.8); c.lerp(pink,Math.max(0,q2)*.3); col.set([c.r,c.g,c.b],3*i)}
 g.setAttribute('color',new THREE.BufferAttribute(col,3)); return g}
 const HG=surface(), skinM=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.55,clearcoat:.1,sheen:.4,sheenColor:new THREE.Color(0xff8a70),envMapIntensity:.45});
 const nm=new THREE.MeshPhysicalMaterial({color:0xD79385,roughness:.22,clearcoat:.8,envMapIntensity:.7}); const nails=[];
 const add=(a,b,r)=>{const A=V(...a),B=V(...b), d=B.clone().sub(A).normalize(), up=V(0,1,0).sub(d.clone().multiplyScalar(d.y)).normalize(), side=up.clone().cross(d).normalize(); const c=A.clone().lerp(B,.68); let s=0; while(field(c.x+up.x*s,c.y+up.y*s,c.z+up.z*s)<0&&s<.3) s+=.002; nails.push([c.addScaledVector(up,s-r*.13),new THREE.Matrix4().makeBasis(side,up,d),r])};
 FG.forEach(f=>add(f[2],f[3],f[4][3]*1.05)); add(TH[2],TH[3],.098);
 return (par,mirror=false)=>{const h=new THREE.Group(), in_=new THREE.Group(); h.add(in_); par.add(h); if(mirror) in_.scale.x=-1; const m=new THREE.Mesh(HG,skinM); m.castShadow=m.receiveShadow=true; in_.add(m); for(const [p,M4,r] of nails){const q=new THREE.Mesh(new THREE.SphereGeometry(1,28,20),nm); q.scale.set(r*.66,r*.22,r*1.05); q.quaternion.setFromRotationMatrix(M4); q.position.copy(p); in_.add(q)} return h};
})();

const tex=(w,h,fn)=>{const c=document.createElement('canvas'); c.width=w; c.height=h; fn(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t};
// ---- backdrop: festive bokeh
const bok=(a,b)=>tex(512,912,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,a); g.addColorStop(1,b); x.fillStyle=g; x.fillRect(0,0,w,h); const cols=['255,196,90','255,140,60','255,230,170','120,190,255']; for(let i=0;i<70;i++){const px=rnd(i,3)*w, py=80+rnd(i,5)*h*.55, r=8+rnd(i,7)*30; const q=x.createRadialGradient(px,py,r*.6,px,py,r); const c=cols[i%4]; q.addColorStop(0,`rgba(${c},${.12+.3*rnd(i,9)})`); q.addColorStop(1,`rgba(${c},0)`); x.fillStyle=q; x.beginPath(); x.arc(px,py,r,0,7); x.fill()}});
const BG={fest:bok('#0d0a1c','#2a1408'),dark:bok('#070a1e','#10163a'),warm:bok('#2a1206','#4a2408')};
const bg=M(new THREE.PlaneGeometry(10.5,18.7),new THREE.MeshBasicMaterial({map:BG.fest,toneMapped:false}),sc,0,0,-4,false);

const rock=(r,i)=>{const g=new THREE.IcosahedronGeometry(r,1); const p=g.attributes.position, v=V(0,0,0); for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k); const s=.75+.5*rnd(Math.round(v.x*97+v.y*53+v.z*31)+i,4); v.multiplyScalar(s); p.setXYZ(k,v.x,v.y,v.z)} g.computeVertexNormals(); return g};

// ---- rooms
const room=(a,b,lamp,win)=>tex(512,912,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,a); g.addColorStop(1,b); x.fillStyle=g; x.fillRect(0,0,w,h); x.filter='blur(5px)'; if(win){x.fillStyle=win; x.fillRect(40,170,150,230); x.strokeStyle='#ffffff55'; x.lineWidth=10; x.strokeRect(40,170,150,230); x.beginPath(); x.moveTo(115,170); x.lineTo(115,400); x.stroke()} for(const [px,py] of lamp){const q=x.createRadialGradient(px,py,0,px,py,170); q.addColorStop(0,'rgba(255,200,120,.85)'); q.addColorStop(1,'rgba(255,200,120,0)'); x.fillStyle=q; x.fillRect(px-170,py-170,340,340); x.fillStyle='#ffd9a0'; x.beginPath(); x.moveTo(px-45,py+25); x.lineTo(px-28,py-35); x.lineTo(px+28,py-35); x.lineTo(px+45,py+25); x.fill(); x.fillStyle='#3a2a20'; x.fillRect(px-5,py+25,10,110)}});
BG.bed=room('#241a2e','#3a2418',[[430,330]],'#14244a'); BG.kit=room('#5a4030','#2a1c14',[[90,240],[420,230]]); BG.teal=room('#08202c','#0e3a44',[]);
// ---- glass-blue x-ray material
const fres=(col,base=.12,edge=.95)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new THREE.Color(col)},b:{value:base},e:{value:edge}},
 vertexShader:'varying vec3 n; varying vec3 v; void main(){vec4 mv=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=-mv.xyz; gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform vec3 c; uniform float b; uniform float e; varying vec3 n; varying vec3 v; void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.); float s=pow(max(dot(normalize(n),normalize(vec3(.4,.6,.7))),0.),30.); gl_FragColor=vec4(c*(.55+.8*f)+vec3(s),clamp(b+e*f+s,0.,1.)); \n#include <colorspace_fragment>\n}'});
const glassSkin=fres(0x2f9bff,.2,.85), boneM=std(0xBDE6FF,.35,{emissive:0x2a7fb8,emissiveIntensity:.55});
const capsule=(a,b,r,mat,par)=>{const d=b.clone().sub(a); const m=M(new THREE.CapsuleGeometry(r,d.length(),8,20),mat,par,0,0,0,false); m.position.copy(a).addScaledVector(d,.5); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return m};
// ---- buddy: glass body with visible skeleton
const BD=grp(0); const head=grp(0,BD); head.position.set(0,1.02,0);
{const hg=M(new THREE.SphereGeometry(.46,64,48),glassSkin,head,0,0,0,false); hg.scale.set(.93,1.05,.92); M(new THREE.SphereGeometry(.29,40,30),fres(0xBDE6FF,.1,.5),head,0,.06,-.06,false).scale.set(1,1.05,1)}
const eyes=[-1,1].map(s=>{const g=grp(0,head); g.position.set(s*.16,.04,.38); M(new THREE.SphereGeometry(.095,32,24),std(0xffffff,.15,{clearcoat:1,emissive:0x333333}),g,0,0,0,false); M(new THREE.SphereGeometry(.052,24,18),std(0x0a2350,.1,{clearcoat:1}),g,0,0,.072,false); M(new THREE.SphereGeometry(.014,10,8),std(0xffffff,.1,{emissive:0xffffff}),g,.022,.025,.118,false); return g});
const brows=[-1,1].map(s=>tube([V(s*.07,.18,.42),V(s*.16,.205,.415),V(s*.25,.175,.39)],.014,std(0x1c5fa8,.4),head,16,8));
const mouthS=tube([V(-.12,-.2,.405),V(0,-.26,.43),V(.12,-.2,.405)],.017,std(0x0d3f7a,.3),head,24,8), mouthF=tube([V(-.1,-.25,.41),V(0,-.2,.43),V(.1,-.25,.41)],.017,std(0x0d3f7a,.3),head,24,8), mouthO=M(new THREE.TorusGeometry(.055,.018,10,28),std(0x0d3f7a,.3),head,0,-.22,.42,false);
const TOR=[[-1.35,.5],[-1.1,.54],[-.75,.4],[-.45,.38],[-.05,.5],[.3,.6],[.48,.5],[.58,.2],[.7,.14]];
{const t_=M(new THREE.LatheGeometry(TOR.map(([y,r])=>new THREE.Vector2(r,y)),72),glassSkin,BD,0,0,0,false); t_.scale.z=.6}
for(let i=0;i<17;i++){const v=M(new THREE.CylinderGeometry(.06,.06,.07,16),boneM,BD,0,.66-i*.11,-.14,false); M(new THREE.BoxGeometry(.19,.028,.05),boneM,v)}
for(let i=0;i<6;i++){const y=.34-i*.11, r=.3+.12*Math.sin((i+1)*.42); for(const s of [-1,1]) tube([V(s*.04,y+.06,-.16),V(s*r*.85,y+.03,-.1),V(s*r,y-.04,.06),V(s*r*.62,y-.11,.2),V(s*.06,y-.09,.23)],.022,boneM,BD,30,8)}
capsule(V(0,.4,.24),V(0,-.14,.24),.035,boneM,BD);
for(const s of [-1,1]){capsule(V(s*.04,.5,.14),V(s*.5,.42,0),.03,boneM,BD); const p=M(new THREE.TorusGeometry(.19,.05,10,28,3.6),boneM,BD,s*.19,-1.08,-.02,false); p.rotation.z=s>0?-.6:2.3}
// organs
const organ=(col,e=.4)=>std(col,.35,{emissive:col,emissiveIntensity:e,transparent:true,opacity:.92,clearcoat:.6});
const stom=grp(0,BD); tube([V(.02,-.02,.04),V(.12,-.2,.06),V(.17,-.38,.08),V(.07,-.5,.08),V(-.07,-.47,.08)],.085,organ(0xFF7A8A),stom,40,20); M(new THREE.SphereGeometry(.14,32,24),organ(0xFF7A8A),stom,.14,-.34,.07,false).scale.set(1,1.25,.8);
const gut=tube([...Array(60)].map((_,i)=>{const u=i/59; return V(Math.sin(u*38)*.24*(1-u*.2),-.6-u*.42,.06+Math.cos(u*29)*.06)}),.05,organ(0xE89AB0,.25),BD,240,12);
const liver=M(new THREE.SphereGeometry(.2,40,28),organ(0xB4432F),BD,-.19,-.2,.08,false); liver.scale.set(1.35,.7,.75); liver.rotation.z=.28; const liverM=liver.material;
const kid=[-1,1].map(s=>{const k_=M(new THREE.SphereGeometry(.09,28,20),organ(0xC23F55),BD,s*.27,-.55,.04,false); k_.scale.set(.75,1.2,.7); return k_});
const liq=tube([V(0,.82,.32),V(0,.55,.12),V(0,.2,.08),V(.02,-.02,.06),V(.13,-.25,.09)],.03,std(0xFFB21E,.2,{emissive:0xD98200,emissiveIntensity:.8}),BD,60,10);
// arms: glass sleeve with bones, hands share one anatomical mesh
const arms=[-1,1].map(s=>{const g=grp(0,BD); const make=(el,hd)=>{const a=grp(0,g); const sh=V(s*.56,.36,0); capsule(sh,el,.12,glassSkin,a); capsule(el,hd,.095,glassSkin,a); capsule(sh,el,.035,boneM,a); capsule(el,hd,.028,boneM,a); M(new THREE.SphereGeometry(.05,16,12),boneM,a,el.x,el.y,el.z,false); return a};
 const up=grp(0,g); capsule(V(s*.56,.36,0),V(s*.9,-.68,.5),.12,glassSkin,up); capsule(V(s*.56,.36,0),V(s*.9,-.68,.5),.035,boneM,up); return {down:make(V(s*.74,-.3,0),V(s*.7,-.95,.18)), hold:up, side:s}});
const bHand=(x,y,z,s,rz,rx=.3)=>{const o=grp(0,BD); o.position.set(x,y,z); const h=makeHand(o); o.scale.setScalar(s); o.rotation.x=rx; h.rotation.set(0,rz,Math.PI); const hm=std(0x3F9BF2,.22,{emissive:0x0e3f8a,emissiveIntensity:.6,clearcoat:1}); h.traverse(m=>{if(m.isMesh){m.material=hm; m.castShadow=false}}); return o};
const palm=bHand(.42,-.58,.66,.4,1.2,.42);
const spots=[[-.22,-.08,.36],[-.27,.02,.33],[.24,-.1,.36],[.19,-.19,.37],[.05,.28,.39],[-.14,.25,.38]].map(([x,y,z])=>M(new THREE.SphereGeometry(.03,14,10),std(0xFF4D6A,.4,{emissive:0xaa1030,emissiveIntensity:.7}),head,x,y,z,false));
// ---- drink glass
const glassM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.02,transparent:true,opacity:.22,clearcoat:1,envMapIntensity:2.5,side:THREE.DoubleSide,depthWrite:false});
function cup(par){const g=grp(0,par); M(new THREE.CylinderGeometry(.3,.24,.72,48,1,true),glassM,g,0,.36,0,false); M(new THREE.CylinderGeometry(.24,.24,.05,48),glassM,g,0,.025,0,false); const rim=M(new THREE.TorusGeometry(.3,.012,8,56),std(0xffffff,.05,{transparent:true,opacity:.7}),g,0,.72,0,false); rim.rotation.x=Math.PI/2;
 const tea=M(new THREE.CylinderGeometry(.28,.232,.54,48),std(0xE79A14,.1,{transparent:true,opacity:.9,emissive:0x8a5200,emissiveIntensity:.5,clearcoat:1}),g,0,.32,0,false); return g}
const held=cup(BD); held.scale.setScalar(.52); held.position.set(.36,-.55,.68);
// ---- ingredients
const table=(par,y)=>{const t=M(new THREE.PlaneGeometry(9,6),std(0xffffff,.45,{map:tex(512,512,(x,w,h)=>{x.fillStyle='#8a5530'; x.fillRect(0,0,w,h); for(let i=0;i<420;i++){x.strokeStyle=`rgba(${60+rnd(i,2)*90},${30+rnd(i,3)*40},15,.3)`; x.lineWidth=1+rnd(i,4)*2.5; x.beginPath(); const y_=rnd(i,5)*h; x.moveTo(0,y_); x.bezierCurveTo(170,y_+rnd(i,6)*14-7,340,y_+rnd(i,7)*14-7,w,y_); x.stroke()}})}),par,0,y,-.5,false); t.rotation.x=-Math.PI/2; return t};
function root(par,col,flesh){const g=grp(0,par); const m=std(col,.7); const seg=[[V(-.55,0,0),V(.05,.02,.02),.17],[V(.05,.02,.02),V(.5,-.02,.05),.14],[V(-.3,0,0),V(-.42,.04,-.32),.11],[V(0,0,0),V(.2,.03,.34),.12],[V(.3,0,0),V(.52,.02,-.26),.09]]; for(const [a,b,r] of seg){capsule(a,b,r,m,g); for(let i=1;i<3;i++){const p=a.clone().lerp(b,i/3); const t_=M(new THREE.TorusGeometry(r*1.02,.008,8,30),std(0x7a5a2a,.8),g,p.x,p.y,p.z,false); t_.quaternion.setFromUnitVectors(V(0,0,1),b.clone().sub(a).normalize())}}
 for(let i=0;i<3;i++){const s=grp(0,g); s.position.set(-.35+i*.34,-.1,.55+(i%2)*.12); M(new THREE.CylinderGeometry(.13,.13,.05,32),m,s); M(new THREE.CylinderGeometry(.11,.11,.055,32),std(flesh,.5,{emissive:flesh,emissiveIntensity:.15}),s)} return g}
const bowl=(par,col,x,y,z)=>{const g=grp(0,par); g.position.set(x,y,z); M(new THREE.LatheGeometry([[0,0],[.18,0],[.33,.1],[.37,.2],[.33,.2],[.28,.11],[.15,.05],[0,.05]].map(a=>new THREE.Vector2(...a)),48),std(0xF7F3EA,.15,{clearcoat:1,side:THREE.DoubleSide}),g); const p=M(new THREE.SphereGeometry(.28,32,16,0,6.283,0,1.57),std(col,.95),g,0,.08,0); p.scale.y=.45; return g};
const GI=grp(20); table(GI,-.55); root(GI,0xD9B277,0xF2DC8A).position.set(0,-.34,0); bowl(GI,0xD9B66A,.75,-.55,-.7);
const TU=grp(40); table(TU,-.55); root(TU,0xB97A34,0xFF8A00).position.set(-.2,-.34,.1); bowl(TU,0xF29D00,.7,-.55,-.55);
const skinB=tex(128,128,(x,w,h)=>{x.fillStyle='#888'; x.fillRect(0,0,w,h); for(let i=0;i<500;i++){x.fillStyle=rnd(i,2)>.5?'#333':'#ddd'; x.beginPath(); x.arc(rnd(i,3)*w,rnd(i,5)*h,2+rnd(i,7)*3,0,7); x.fill()}}); skinB.colorSpace=THREE.NoColorSpace; const PE=grp(60); table(PE,-.55); bowl(PE,0x35302c,0,-.55,0).scale.setScalar(1.5); const corns=[...Array(60)].map((_,i)=>M(new THREE.SphereGeometry(.052+rnd(i,2)*.012,20,14),std([0x4a3a2c,0x5d4a38,0x35302c][i%3],.55,{bumpMap:skinB,bumpScale:5}),PE,Math.cos(i*2.4)*.055*Math.sqrt(i),-.24+.2*(1-i/60)+rnd(i,5)*.03,Math.sin(i*2.4)*.055*Math.sqrt(i)));
const HO=grp(80); table(HO,-.75); const honeyM=std(0xF5A30A,.05,{transparent:true,opacity:.93,emissive:0x9a5600,emissiveIntensity:.55,clearcoat:1,envMapIntensity:1.8});
{const jar=grp(0,HO); jar.position.set(-.55,-.75,-.3); M(new THREE.CylinderGeometry(.38,.36,.62,40),honeyM,jar,0,.33,0); M(new THREE.CylinderGeometry(.4,.4,.72,40,1,true),glassM,jar,0,.37,0,false); M(new THREE.CylinderGeometry(.42,.42,.1,40),std(0xD3163A,.3,{metalness:.4}),jar,0,.78,0)}
const spoon=grp(0,HO); {const sm=std(0xDfe6f2,.2,{metalness:.95,envMapIntensity:1.3}); const bowlS=M(new THREE.SphereGeometry(.22,32,20),sm,spoon,0,0,0); bowlS.scale.set(1,.35,.75); M(new THREE.SphereGeometry(.17,32,20),honeyM,spoon,0,.04,0,false).scale.set(1,.45,.75); capsule(V(.18,.02,0),V(.95,.32,0),.035,sm,spoon)}
const drip=M(new THREE.CylinderGeometry(.035,.02,1,16),honeyM,HO,0,0,0,false); const pool=M(new THREE.SphereGeometry(.26,32,20),honeyM,HO,.3,-.75,.1,false);
const WA=grp(100); table(WA,-.75); const big=cup(WA); big.scale.setScalar(1.35); big.position.set(0,-.75,0); const steam=[...Array(18)].map(()=>spr(0xffffff,.34,WA,.2));
const BB=grp(120); table(BB,-.75); {const g=grp(0,BB); g.position.set(-.45,-.75,0); M(new THREE.LatheGeometry([[0,0],[.27,0],[.29,.06],[.29,.75],[.22,.86],[.2,.9],[0,.9]].map(a=>new THREE.Vector2(...a)),48),new THREE.MeshPhysicalMaterial({color:0xdff1ff,roughness:.05,transparent:true,opacity:.5,clearcoat:1}),g,0,0,0,false); M(new THREE.CylinderGeometry(.26,.26,.5,40),std(0xffffff,.4),g,0,.3,0); M(new THREE.CylinderGeometry(.23,.23,.14,40),std(0x2F7BFF,.3),g,0,.96,0); M(new THREE.LatheGeometry([[0,0],[.14,0],[.13,.05],[.07,.1],[.055,.2],[.075,.25],[.06,.3],[0,.31]].map(a=>new THREE.Vector2(...a)),32),std(0xD9A36A,.3,{transparent:true,opacity:.92,clearcoat:.6}),g,0,1.02,0);
 const jar=grp(0,BB); jar.position.set(.5,-.75,0); M(new THREE.CylinderGeometry(.34,.32,.55,40),honeyM,jar,0,.3,0); M(new THREE.CylinderGeometry(.36,.36,.1,40),std(0xD3163A,.3),jar,0,.63,0)}
const X=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,x=>{x.lineCap='round';const L=(s,w)=>{x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(55,55);x.lineTo(201,201);x.moveTo(201,55);x.lineTo(55,201);x.stroke()};L('#fff',58);L('#ff2740',36)}),depthTest:false,toneMapped:false})); sc.add(X);
const key=new THREE.DirectionalLight(0xFFE6C8,2); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; const rim=new THREE.DirectionalLight(0x6fc4ff,1.4), hemi=new THREE.HemisphereLight(0xfff2e0,0x26314a,.75); sc.add(key,key.target,rim,hemi); rim.position.set(3,2,-2);
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))), w=(s,p)=>{const a=raw[s].find(q=>q.c.startsWith(p)); if(!a) throw Error('word '+s+p); return a.t}, s0=i=>raw[i][0].t-.08;
 const K=['A','B','C','D','D2','E','F','G','H','I','J','K','N']; const t=[0,s0(1),s0(2),s0(3),w(3,'strong')-.3,s0(4),s0(5),s0(6),s0(7),s0(8),s0(9),s0(10),s0(11)];
 SH=K.map((k,i)=>({k,t0:t[i],t1:i<K.length-1?t[i+1]:d.dur})); SH.w=w;
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={B:[{t:w(1,'no'),kind:'stamp'}],C:[{t:w(2,'nausea'),kind:'stamp'}],D2:[{t:w(3,'liver'),kind:'stamp'}],F:[{t:w(5,'sugar'),kind:'stamp'}],J:[{t:w(9,'babies'),kind:'stamp'}],N:[{t:w(11,'like'),kind:'btn'},{t:w(11,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x-2.2,3,3.2); key.target.position.set(x,0,0); key.target.updateMatrixWorld(); bg.position.set(x,t[1],-4.5); bg.lookAt(cam.position)};
let capKey='';
const face=m=>{mouthS.visible=m==='smile'; mouthF.visible=m==='sad'; mouthO.visible=m==='o'};
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 [BD,GI,TU,PE,HO,WA,BB].forEach(g=>g.visible=false); $('step').style.display='none'; $('chip').innerHTML=''; ['lk','sb'].forEach(i=>$(i).style.visibility='hidden'); X.visible=false;
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 let back='bed';
 const buddy=(o={})=>{const {mouth='smile',drink=false,organs=true,sp=false,arm=true}=o; BD.visible=true; head.visible=true; face(mouth); head.rotation.set(.02*Math.sin(t*1.7),.08*Math.sin(t*.9),.025*Math.sin(t*1.2)); head.position.y=1.02+.012*Math.sin(t*2.4); const bl=(t%3.1)<.12?.12:1; eyes.forEach(e=>e.scale.y=bl); spots.forEach(s=>s.visible=sp); arms.forEach(a=>{const hold=drink&&a.side>0; a.hold.visible=arm&&hold; a.down.visible=arm&&!hold}); palm.visible=held.visible=arm&&drink; liq.visible=false; stom.visible=gut.visible=liver.visible=organs; kid.forEach(q=>q.visible=organs); liverM.color.set(0xB4432F); liverM.emissive.set(0xB4432F); liverM.emissiveIntensity=.4; liver.scale.set(1.35,.7,.75); kid.forEach(q=>q.scale.set(.75,1.2,.7))};
 const bust=(o,z=[6.6,5.8])=>{buddy(o); look(0,[lp(.5,.1,u),lp(.7,.4,u),lp(z[0],z[1],io(u))],[0,.2,0],34)};
 if(K==='A'){bust({drink:true}); tag('flat belly overnight?','#E8172F',.5)}
 else if(K==='B'){bust({drink:true,mouth:'sad'},[5.8,5.4]); const at=w(1,'no'); if(t>at){X.visible=true; X.position.set(.55,-.3,1.1); X.scale.setScalar(.8*Math.max(.001,eb((t-at)/.22)))} tag('no drink can do that','#E8172F',at)}
 else if(K==='C'){GI.visible=true; back='kit'; look(20,[lp(.7,.2,u),lp(2.1,1.8,u),lp(4.8,4.2,io(u))],[0,-.3,0],36); tag(t<w(2,'nausea')?'ginger':'may help some nausea','#5CFF9B',S.t0+.3)}
 else if(K==='D'){TU.visible=true; back='kit'; look(40,[lp(-.6,-.2,u),lp(2.1,1.8,u),lp(4.8,4.2,io(u))],[0,-.3,0],36); tag(t<w(3,'evidence')?'turmeric':'evidence not clear yet','#FFC233',S.t0+.3)}
 else if(K==='D2'){buddy({mouth:'o',arm:false}); head.visible=false; back='teal'; const p=.5+.5*Math.sin(t*9); liverM.color.set(0xFF3B30); liverM.emissive.set(0xFF2010); liverM.emissiveIntensity=.4+p*.8; liver.scale.set(1.35,.7,.75).multiplyScalar(1+p*.08); look(0,[0,0,lp(3.8,3.3,u)],[-.05,-.15,0],36); tag('strong supplements: liver risk','#E8172F',w(3,'strong'))}
 else if(K==='E'){PE.visible=true; back='kit'; look(60,[lp(.5,0,u),lp(2.6,2.2,u),lp(4.6,4,io(u))],[0,-.3,0],36); tag('pepper boosts absorption','#5661A8',w(4,'absorb')-.2)}
 else if(K==='F'){HO.visible=true; back='kit'; const q=io(k/1); spoon.position.set(.3,.45,.1); spoon.rotation.z=-.35*q; const len=1.15*cl(k/.8); drip.position.set(.14,.42-len/2,.1); drip.scale.set(1+.15*Math.sin(t*11),len,1); pool.scale.set(.4+.8*cl(k/2.5),.16,.4+.8*cl(k/2.5)); look(80,[0,lp(1.2,1,u),lp(5.6,5,u)],[-.05,-.15,0],36); tag(t<w(5,'sixty')?'still sugar':'about 60 calories per spoon','#FFC233',w(5,'sugar'))}
 else if(K==='G'){buddy({arm:true}); back='teal'; const p=1+.1*Math.max(0,Math.sin(t*6)); liverM.emissiveIntensity=.9; liver.scale.set(1.35,.7,.75).multiplyScalar(p); kid.forEach(q=>q.scale.set(.75,1.2,.7).multiplyScalar(p*1.15)); look(0,[0,.4,lp(6.4,5.8,u)],[0,.2,0],34); tag(t<w(6,'liver')?'no "detox" needed':'liver + kidneys do that','#5CFF9B',S.t0+.4)}
 else if(K==='H'){buddy({mouth:'sad',sp:true,arm:false}); back='teal'; look(0,[lp(.3,-.1,u),1.05,lp(3.6,3.1,io(u))],[0,.95,0],34); tag('clear skin? not proven','#5661A8',w(7,'proven')-.3)}
 else if(K==='I'){WA.visible=true; back='bed'; steam.forEach((s,i)=>{const p=(t*.4+rnd(i,3))%1; s.position.set((rnd(i,5)-.5)*.45,.1+p*1.1,0); s.material.opacity=.22*Math.sin(Math.PI*p)}); look(100,[lp(.4,0,u),lp(1.3,1,u),lp(5.6,5,u)],[0,0,0],36); tag('enjoy it, in small amounts','#5CFF9B',w(8,'small')-.3)}
 else if(K==='J'){BB.visible=true; back='kit'; const at=w(9,'honey'); look(120,[0,lp(1.4,1.2,u),lp(5.8,5.2,u)],[0,-.05,0],36); if(t>at){X.visible=true; X.position.set(120.5,.4,.8); X.scale.setScalar(.75*Math.max(.001,eb((t-at)/.22)))} tag('no honey under age 1','#E8172F',w(9,'babies')-.2)}
 else if(K==='K'){bust({mouth:'smile'},[5.6,5.2]); back='teal'; const c=$('chip'); for(const [q,s] of [['medicine','ON MEDICINE?'],['pregnant','PREGNANT?']]){const a=w(10,q); if(t>a){const e=document.createElement('span'); e.textContent=s; e.style.display='inline-block'; e.style.transform=`scale(${eb((t-a)/.22)})`; c.appendChild(e)}} tag('ask your doctor first','#FFC233',w(10,'ask'))}
 else if(K==='N'){bust({drink:true},[6.2,5.6]); for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(11,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 bg.material.map=BG[back]; ren.render(sc,cam);
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
