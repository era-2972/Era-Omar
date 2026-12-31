// Rough bumps on arms (keratosis pilaris), own design, XRAY LAB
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

// ---- skin
const skinTex=tex(512,512,(x,w,h)=>{x.fillStyle='#D89D78'; x.fillRect(0,0,w,h); for(let i=0;i<5000;i++){x.fillStyle=rnd(i,2)>.5?'rgba(120,60,45,.10)':'rgba(255,215,190,.12)'; x.beginPath(); x.arc(rnd(i,3)*w,rnd(i,5)*h,1+rnd(i,7)*3,0,7); x.fill()}});
const skin=(extra={})=>new THREE.MeshPhysicalMaterial({map:skinTex,bumpMap:skinTex,bumpScale:1.2,roughness:.55,clearcoat:.12,sheen:.4,sheenColor:new THREE.Color(0xff8a70),envMapIntensity:.45,...extra});
const plugM=std(0xE8C27A,.45,{flatShading:true,clearcoat:.4}), redM=std(0xC0503F,.5);
const rock=(r,i)=>{const g=new THREE.IcosahedronGeometry(r,1); const p=g.attributes.position, v=V(0,0,0); for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k); const s=.75+.5*rnd(Math.round(v.x*97+v.y*53+v.z*31)+i,4); v.multiplyScalar(s); p.setXYZ(k,v.x,v.y,v.z)} g.computeVertexNormals(); return g};
// ---- upper arm seen from behind
const RAD=[[-2.6,.27],[-1.9,.33],[-1.35,.36],[-1.05,.33],[-.85,.355],[-.55,.39],[0,.47],[.55,.5],[1.1,.54],[1.7,.6]];
const radAt=y=>{let i=1; while(i<RAD.length-1&&RAD[i][0]<y) i++; const [a,ra]=RAD[i-1],[b,rb]=RAD[i]; return lp(ra,rb,io((y-a)/(b-a)))};
const bumpM=std(0xC9705A,.45,{clearcoat:.3});
function arm(par){const g=grp(0,par); const pts=[]; for(let i=0;i<=120;i++){const y=-2.6+4.3*i/120; pts.push(new THREE.Vector2(radAt(y),y))} const m=M(new THREE.LatheGeometry(pts,96),skin(),g); m.scale.z=.85; const el=M(new THREE.SphereGeometry(.17,32,24),skin(),g,0,-1.02,.2); el.scale.set(1.2,.9,.6); for(let k=-1;k<2;k++){const w=M(new THREE.TorusGeometry(.13,.008,8,32,2),std(0xA8664A,.7),g,0,-1.02+k*.06,.305); w.rotation.z=.57}
 const n=190; for(let i=0;i<n;i++){const y=-.55+1.45*rnd(i,3), a=(rnd(i,5)-.5)*2.3, r=radAt(y); const x=Math.sin(a)*r, z=Math.cos(a)*r*.85; const b=M(new THREE.SphereGeometry(.016+.013*rnd(i,7),12,8),bumpM,g,x,y,z); if(i%3===0) M(new THREE.SphereGeometry(.008,8,6),plugM,g,x*1.05,y,z*1.05,false)}
 const sl=std(0x14806B,.8,{side:THREE.DoubleSide,sheen:1}); M(new THREE.CylinderGeometry(.66,.575,1.1,64,1,true),sl,g,0,1.45,0).scale.z=.87; M(new THREE.TorusGeometry(.575,.035,12,64),sl,g,0,.9,0).rotation.x=Math.PI/2; g.children[g.children.length-1].scale.y=.87; return g}
// hand laid on a surface facing the camera, fingers up
const flatHand=(par,s=1)=>{const o=grp(0,par); const h=makeHand(o); h.rotation.x=Math.PI/2; o.scale.setScalar(s); return o};
// ---- S: macro skin
const MC=grp(20); const BUMPS=[]; for(let i=0;i<7;i++) for(let j=0;j<9;j++){BUMPS.push([-2.1+i*.7+(rnd(i*11+j,2)-.5)*.42+(j%2)*.33, -2.9+j*.68+(rnd(i*11+j,3)-.5)*.36, .15+.09*rnd(i*11+j,5)])}
const mg=new THREE.PlaneGeometry(6,7.6,260,320); const hAt=(x,y)=>{let h=0,red=0; for(const [a,b,r] of BUMPS){const d=Math.hypot(x-a,y-b)/r; if(d<2){h+=r*.62*Math.exp(-d*d*1.5); red=Math.max(red,Math.exp(-(d-.8)*(d-.8)*3))}} return [h,red]};
const mcol=new Float32Array(mg.attributes.position.count*3), mred=[]; {const p=mg.attributes.position; for(let k=0;k<p.count;k++){const [h,red]=hAt(p.getX(k),p.getY(k)); p.setZ(k,h); mred.push(red)} mg.computeVertexNormals(); mg.setAttribute('color',new THREE.BufferAttribute(mcol,3))}
const macroM=skin({vertexColors:true}); macroM.map.wrapS=macroM.map.wrapT=THREE.RepeatWrapping; const macro=M(mg,macroM,MC);
let lastRed=-1; const tint=(q,cold=0)=>{const key=q.toFixed(2)+cold; if(key===lastRed) return; lastRed=key; const base=new THREE.Color(cold?0xD8D4E2:0xffffff), r1=new THREE.Color(0xD9705F), hot=new THREE.Color(0xF0705A), c=new THREE.Color(); mred.forEach((v,k)=>{c.copy(base).lerp(r1,v*.7).lerp(hot,q*.75); mcol.set([c.r,c.g,c.b],3*k)}); mg.attributes.color.needsUpdate=true};
BUMPS.forEach(([a,b,r],i)=>{const m=M(rock(r*.55,i),plugM,MC,a,b,hAt(a,b)[0]+r*.05); m.scale.z=.7; m.rotation.z=rnd(i,9)*6});
const mHand=flatHand(MC,1.25);
const loofah=grp(0,MC); {const lm=std(0x2FA8C9,.5,{clearcoat:.3}); for(let i=0;i<150;i++){const u=rnd(i,2)*2-1, a=rnd(i,3)*6.283, r=Math.sqrt(1-u*u); const t_=M(new THREE.TorusGeometry(.14,.035,8,18),lm,loofah,r*Math.cos(a)*.55,r*Math.sin(a)*.55,u*.28); t_.rotation.set(rnd(i,5)*6,rnd(i,7)*6,0)}}
const snow=[...Array(80)].map(()=>spr(0xdff2ff,.08,MC,.9));
const flakes=[...Array(40)].map((_,i)=>M(rock(.04+rnd(i,2)*.04,i),std(0xF2D9B0,.7,{flatShading:true}),MC,0,0,0,false));
// ---- cross-section
const XS=grp(40); const slab=(shape,depth,mat,z=0)=>{const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:40}); return M(g,mat,XS,0,0,z-depth/2)};
const layer=(top,bot,w=.34,dp=-1.55,surf=0)=>{const s=new THREE.Shape(); s.moveTo(-2.2,bot); s.lineTo(-2.2,top); for(let i=0;i<=30;i++){const x=lp(-2.2,-w-.12,i/30); s.lineTo(x,top+surf*Math.sin(x*9))} s.bezierCurveTo(-w,top,-w,top-.1,-w,top-.3); s.lineTo(-w*.85,dp+.3); s.bezierCurveTo(-w*.9,dp-.15,w*.9,dp-.15,w*.85,dp+.3); s.lineTo(w,top-.3); s.bezierCurveTo(w,top-.1,w,top,w+.12,top); for(let i=0;i<=30;i++){const x=lp(w+.12,2.2,i/30); s.lineTo(x,top+surf*Math.sin(x*9))} s.lineTo(2.2,bot); s.closePath(); return s};
slab(layer(.75,-2.6,.46,-1.65,.035),.6,std(0xD8887E,.65)); for(const [top,bot,x0,d,col] of [[.8,.4,.4,.66,0xE7A98C],[.86,.72,.36,.7,0xF0C6A4]]) for(const sd of [-1,1]){const h=new THREE.Shape(); h.moveTo(sd*2.2,bot); h.lineTo(sd*2.2,top); for(let i=30;i>=0;i--){const x=lp(x0+.12,2.2,i/30); h.lineTo(sd*x,top+.035*Math.sin(x*9))} h.bezierCurveTo(sd*x0,top,sd*x0,top-.04,sd*x0,bot); h.closePath(); slab(h,d,std(col,.6))}
{const lining=std(0xB9545C,.55); tube([V(-.4,.6,.2),V(-.37,-.6,.2),V(-.34,-1.4,.2),V(0,-1.68,.2),V(.34,-1.4,.2),V(.37,-.6,.2),V(.4,.6,.2)],.06,lining,XS,80,12); const back=M(new THREE.PlaneGeometry(.86,2.5),std(0x6a1f2c,.8),XS,0,-.45,-.27,false)}
for(let i=0;i<260;i++){const x=(rnd(i,2)-.5)*4.2, y=-2.5+rnd(i,3)*2.9; if(Math.abs(x)<.56&&y>-1.85) continue; const d=M(new THREE.SphereGeometry(.03+rnd(i,5)*.03,8,6),std(y>.1?0xC9707A:0xB96A70,.6),XS,x,y,.34,false); d.scale.set(1.5,.8,.4)}
for(let i=0;i<60;i++){const s=i%2?1:-1; const x=s*(.75+rnd(i,3)*1.2), y=-2.55+rnd(i,5)*.65; M(new THREE.SphereGeometry(.13+rnd(i,7)*.07,20,14),std(0xF2C54E,.35,{clearcoat:.6}),XS,x,y,.28)}
for(const [y,col] of [[-1.15,0xC22F45],[-1.42,0x5968C9]]) for(const s of [-1,1]) tube([V(s*.5,y-.25,.36),V(s*.9,y+.05,.36),V(s*1.4,y-.15,.36),V(s*2.2,y+.05,.36)],.035,std(col,.4),XS,40,8);
const hairM=std(0x5A2E12,.35,{clearcoat:.6});
M(new THREE.SphereGeometry(.14,24,18),hairM,XS,0,-1.48,.15).scale.y=1.3;
const straight=tube([V(0,-1.45,.15),V(.02,-1.0,.16),V(-.02,-.55,.16),V(0,-.3,.16)],.04,hairM,XS,40,10);
const coil=tube([...Array(70)].map((_,i)=>{const u=i/69, a=u*Math.PI*9, r=.2*Math.min(1,u*8); return V(Math.sin(a)*r,-.3+u*.82,.16+Math.cos(a)*r*.6)}),.035,hairM,XS,420,10);
const rising=tube([V(0,-1.45,.15),V(.03,-.6,.18),V(-.04,.3,.18),V(.05,1.25,.18)],.04,hairM,XS,60,10);
const chunks=[...Array(46)].map((_,i)=>M(rock(.075+rnd(i,2)*.04,i),plugM,XS));
const plug=M(rock(.42,77),plugM,XS,0,.72,.18); plug.scale.set(1,.85,.62);
const creamM=std(0xFDFBF6,.2,{clearcoat:1});
const cream=grp(0,XS); [[-.5,.98,.24],[-.18,1.08,.3],[.2,1.06,.28],[.52,.97,.22],[0,1.2,.2]].forEach(([x,y,r])=>{const s=M(new THREE.SphereGeometry(r,28,20),creamM,cream,x,y,.18); s.scale.y=.6});
const water=[...Array(26)].map(()=>M(new THREE.SphereGeometry(.035,10,8),std(0x9fd8ff,.05,{transparent:true,opacity:.8}),XS,0,0,0,false));
// ---- keratin / nails
const NL=grp(60); const nHand=makeHand(NL); const big=M(rock(.34,5),plugM,NL);
// ---- people and family
const PP=grp(80); PP.scale.setScalar(.74); PP.position.x=80; const people=[...Array(10)].map((_,i)=>{const g=grp(0,PP); const m=std(0x6d77a8,.5,{clearcoat:.4}); M(new THREE.SphereGeometry(.17,28,20),m,g,0,.5,0); M(new THREE.CapsuleGeometry(.2,.42,10,24),m,g,0,0,0); g.position.set((i%5-2)*.55,i<5?.55:-.6,0); g.userData.m=m; return g});
const FM=grp(100); const fam=[[-.72,.75],[.72,.75],[0,-.85]].map(([x,y])=>{const g=grp(0,FM); const a=arm(g); a.scale.setScalar(.42); g.position.set(x,y,0); return g});
// ---- arm scenes
const AR=grp(0); arm(AR); const aHand=flatHand(AR,.62);
const smear=grp(0,AR); for(let i=0;i<16;i++){const y=-.25+i*.058, a=.25*Math.sin(i*.9); const r=radAt(y); const s=M(new THREE.SphereGeometry(.075,20,14),creamM,smear,Math.sin(a)*r,y,Math.cos(a)*r*.85+.012); s.scale.set(1.25,.8,.35)}
const jar=grp(0,AR); M(new THREE.CylinderGeometry(.28,.26,.34,40),std(0xF4F6FB,.2,{clearcoat:1}),jar); M(new THREE.CylinderGeometry(.295,.295,.09,40),std(0x2458d8,.25,{clearcoat:1}),jar,0,.22,0);
const X=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,x=>{x.lineCap='round';const L=(s,w)=>{x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(55,55);x.lineTo(201,201);x.moveTo(201,55);x.lineTo(55,201);x.stroke()};L('#fff',58);L('#ff2740',36)}),depthTest:false,toneMapped:false})); sc.add(X);
const key=new THREE.DirectionalLight(0xFFE6C8,2); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; const rim=new THREE.DirectionalLight(0x9fbaff,1.1), hemi=new THREE.HemisphereLight(0xfff2e0,0x3a2418,.65); sc.add(key,key.target,rim,hemi); rim.position.set(3,2,-2);
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))), w=(s,p,k=0)=>{const a=raw[s].filter(q=>q.c.startsWith(p)); if(!a.length) throw Error('word '+s+p); return (a[k]||a[0]).t}, s0=i=>raw[i][0].t-.08;
 const t={A:0,A2:w(0,"they're")-.1,B:s0(1),C:s0(2),C2:w(2,'protein')-.1,D:s0(3),E:s0(4),E2:w(4,'runs')-.3,F:s0(5),G:s0(6),H:s0(7),I:s0(8),J:s0(9),N:s0(10)};
 const K=Object.keys(t); SH=K.map((k,i)=>({k,t0:t[k],t1:i<K.length-1?t[K[i+1]]:d.dur})); SH.w=w;
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={C:[{t:w(2,'keratin'),kind:'stamp'}],D:[{t:w(3,'spring'),kind:'stamp'}],E:[{t:w(4,'keratosis'),kind:'stamp'}],G:[{t:w(6,'scrub'),kind:'stamp'}],H:[{t:w(7,'urea'),kind:'stamp'},{t:w(7,'lactic'),kind:'stamp'}],J:[{t:w(9,'dermatologist'),kind:'stamp'}],N:[{t:w(10,'like'),kind:'btn'},{t:w(10,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x-2.2,3,3.2); key.target.position.set(x,0,0); key.target.updateMatrixWorld(); bg.position.set(x,t[1],-4.5); bg.lookAt(cam.position)};
let capKey='';
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 [MC,XS,NL,PP,FM,AR].forEach(g=>g.visible=false); ['temp','cal','step'].forEach(i=>$(i).style.display='none'); $('chip').innerHTML=''; ['lk','sb'].forEach(i=>$(i).style.visibility='hidden'); X.visible=false;
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 let back='dark';
 const macroScene=(redQ,cold)=>{MC.visible=true; back='warm'; tint(redQ,cold); mHand.visible=false; loofah.visible=false; snow.forEach(s=>s.visible=false); flakes.forEach(s=>s.visible=false)};
 const armScene=()=>{AR.visible=true; aHand.visible=false; smear.visible=false; jar.visible=false};
 const xs=(o={})=>{XS.visible=true; const {plugS=1,plugY=.72,nChunk=0,hair='coil',creamS=0}=o; plug.visible=plugS>0; plug.scale.set(plugS,.85*plugS,.62*plugS); plug.position.y=plugY; straight.visible=coil.visible=hair==='coil'; rising.visible=hair==='rise'; cream.visible=creamS>0; cream.scale.set(1,creamS,1); cream.position.y=1-creamS; water.forEach(d=>d.visible=false); chunks.forEach((c,i)=>{c.visible=i<nChunk; const y=-1.1+((rnd(i,3)*1.7+t*.25)%1.7); c.position.set((rnd(i,5)-.5)*.52,y,.14+rnd(i,7)*.16); c.rotation.set(t+i,t*.7+i,0)})};
 if(K==='A'){macroScene(0); mHand.visible=true; mHand.position.set(lp(1.6,.5,io(u)),lp(-2.4,-1.25,io(u))+Math.sin(t*4)*.12,1.0); mHand.rotation.z=.55; look(20,[lp(.3,-.2,u),lp(-1.3,-1,u),lp(6.4,5.2,u)],[0,0,0],36); tag('rough bumps?','#E8172F',.4)}
 else if(K==='A2'){macroScene(0); look(20,[0,lp(-2.2,-1.6,u),lp(4.6,4,u)],[0,0,0],36); const at=w(0,'dirt'); tag(t<at?'not acne':'not dirt','#5661A8',S.t0+.15)}
 else if(K==='B'){armScene(); aHand.visible=true; const q=Math.sin(k*3.4); aHand.position.set(.36+q*.05,-.3+q*.22,.62); aHand.rotation.z=.85; look(0,[lp(.4,.1,u),lp(.1,0,u),lp(6.2,5.4,u)],[0,-.12,0],36); tag('feel like sandpaper?','#FFC233',w(1,'sandpaper'))}
 else if(K==='C'){xs({nChunk:30,plugS:0,hair:'none'}); look(40,[lp(.6,.2,u),lp(.5,.2,u),lp(8,7,io(u))],[0,-.45,0],36); tag('inside a hair follicle','#5661A8',S.t0+.4)}
 else if(K==='C2'){const at=w(2,'nails'); if(t<at-.25){xs({nChunk:46,plugS:io(k/1.2),hair:'none'}); look(40,[0,.4,lp(6,5.4,u)],[0,0,0],36); tag('keratin plug','#FFC233',S.t0+.1)} else {NL.visible=true; back='warm'; nHand.position.set(0,-.25,.2); nHand.rotation.set(.75,.2,0); nHand.scale.setScalar(1.15); big.position.set(.85,.95,.3); big.rotation.set(t,t*1.3,0); look(60,[0,2.3,4.6],[0,0,0],36); tag('same protein as your nails','#FFC233',at-.2)}}
 else if(K==='D'){xs(); coil.visible=true; const at=w(3,'spring'); look(40,[lp(.5,-.3,u),lp(.4,.2,u),lp(5.6,4.6,io(u))],[0,-.1,0],36); tag('sometimes: a curled-up hair','#5661A8',S.t0+.3)}
 else if(K==='E'){PP.visible=true; const q=cl((t-w(4,'forty')+.2)/.8); people.forEach((p,i)=>{const on=[1,3,5,8].indexOf(i); const lit=on>=0&&q>on/4; p.userData.m.color.set(lit?0xFF8A2A:0x6d77a8); p.scale.setScalar(.001+eb((k-i*.05)/.35)*(lit?1.08:1))}); look(80,[0,0,lp(6.4,6,u)],[0,0,0],36); tag(t<w(4,'forty')?'keratosis pilaris':'about 40% of adults','#FFC233',w(4,'keratosis'))}
 else if(K==='E2'){FM.visible=true; fam.forEach((g,i)=>g.scale.setScalar(.001+eb((k-i*.35)/.4))); look(100,[0,0,6.4],[0,-.05,0],36); tag('often runs in families','#5661A8',S.t0+.4)}
 else if(K==='F'){macroScene(0,1); snow.forEach((s,i)=>{s.visible=true; const p=(t*.25+rnd(i,3))%1; s.position.set((rnd(i,5)-.5)*4+p*.6,2.8-p*5.6,.9+rnd(i,7))}); key.color.set(0xCFE2FF); look(20,[0,lp(-1.4,-1,u),lp(6,5.2,u)],[0,0,0],36); const e=$('temp'); e.style.display='block'; e.textContent=Math.round(lp(50,14,io(u*1.6)))+'°F'; tag('dry winter air','#5661A8',S.t0+.3)}
 else if(K==='G'){const q=io((t-w(6,'irritates')+.6)/1.2); macroScene(q); loofah.visible=true; loofah.position.set(Math.sin(t*9)*.8,-.6+Math.cos(t*7)*.4,.75); loofah.rotation.z=t*3; loofah.scale.setScalar(1); flakes.forEach((f,i)=>{f.visible=true; const p=(t*1.2+rnd(i,3))%1; const a=rnd(i,5)*6.283; f.position.set(loofah.position.x+Math.cos(a)*(.5+p),loofah.position.y+Math.sin(a)*(.5+p)-p*p,.6)}); look(20,[0,-1.2,lp(5.8,5.2,u)],[0,0,0],36); const at=w(6,'scrub'); if(t>at){X.visible=true; X.position.set(20.35,.1,1.6); X.scale.setScalar(.7*Math.max(.001,eb((t-at)/.22)))} tag("don't scrub hard",'#E8172F',at)}
 else if(K==='H'){const at=w(7,'right')-.2; if(t<at){armScene(); smear.visible=true; const q=cl(k/1.6); smear.children.forEach((s,i)=>s.visible=i/16<q); aHand.visible=true; aHand.position.set(.34,lp(-.55,.35,q)-.12,.62); aHand.rotation.z=.85; jar.visible=true; jar.position.set(-.6,-1.0,.5); jar.rotation.set(.35,0,0); jar.scale.setScalar(.72); look(0,[0,0,5.6],[0,-.15,0],36)} else {xs({creamS:eb((t-at)/.5),plugS:lp(1,.62,io((t-at)/2.5)),plugY:.68}); water.forEach((d,i)=>{d.visible=true; const p=(t*.9+rnd(i,3))%1; d.position.set((rnd(i,5)-.5)*3,2.3-p*1.4,.3)}); look(40,[0,.6,lp(6,5.4,u)],[0,.05,0],36)}
   const c=$('chip'); for(const [q,s] of [['urea','UREA'],['lactic','LACTIC ACID']]){const a=w(7,q); if(t>a){const e=document.createElement('span'); e.textContent='✓ '+s; e.style.display='inline-block'; e.style.transform=`scale(${eb((t-a)/.22)})`; c.appendChild(e)}} tag('on damp skin','#5CFF9B',w(7,'damp'))}
 else if(K==='I'){const q=io((t-w(8,'stop'))/1.6); xs({plugS:lp(.001,1,q),nChunk:Math.floor(30*cl(q*1.2)),hair:'none'}); look(40,[lp(-.4,.2,u),.4,lp(6.2,5.6,u)],[0,0,0],36); tag(t<w(8,'harmless')?'no cure: keep it up':'harmless, often fades with age','#FFC233',w(8,'cure'))}
 else if(K==='J'){macroScene(0); look(20,[0,-1,7],[0,0,0],36); const e=$('cal'); e.style.display='block'; e.style.transform=`translateY(${(1-eb(k/.35))*430}px)`}
 else if(K==='N'){armScene(); look(0,[lp(-.3,.1,u),0,lp(6,5.4,u)],[0,-.12,0],36); for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(10,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 if(K!=='F') key.color.set(0xFFE6C8);
 bg.material.map=BG[back]; ren.render(sc,cam);
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
