// Bruise after a blood test, own design, XRAY LAB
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
const skinTex=tex(512,512,(x,w,h)=>{x.fillStyle='#D89D78'; x.fillRect(0,0,w,h); for(let i=0;i<5000;i++){x.fillStyle=rnd(i,2)>.5?'rgba(120,60,45,.10)':'rgba(255,215,190,.12)'; x.beginPath(); x.arc(rnd(i,3)*w,rnd(i,5)*h,1+rnd(i,7)*3,0,7); x.fill()}});
const skin=(extra={})=>new THREE.MeshPhysicalMaterial({map:skinTex,bumpMap:skinTex,bumpScale:1.2,roughness:.55,clearcoat:.12,sheen:.4,sheenColor:new THREE.Color(0xff8a70),envMapIntensity:.45,...extra});
BG.teal=tex(512,912,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,'#08202c'); g.addColorStop(1,'#0e3a44'); x.fillStyle=g; x.fillRect(0,0,w,h)});

const fat=std(0xE9B44C,.45,{clearcoat:.5}), redC=std(0xC4142C,.35,{emissive:0x6a0010,emissiveIntensity:.5}), metal=std(0xDfe6f2,.2,{metalness:.95});
const capsule=(a,b,r,mat,par)=>{const d=b.clone().sub(a); const m=M(new THREE.CapsuleGeometry(r,d.length(),10,28),mat,par); m.position.copy(a).addScaledVector(d,.5); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return m};
// ---- arm, inner side, with a paintable bruise
const RAD=[[-2.8,.3],[-1.9,.36],[-1.0,.47],[-.35,.46],[0,.43],[.35,.47],[1.0,.53],[1.9,.6],[2.6,.64]];
const radAt=y=>{let i=1; while(i<RAD.length-1&&RAD[i][0]<y) i++; const [a,ra]=RAD[i-1],[b,rb]=RAD[i]; return lp(ra,rb,io((y-a)/(b-a)))};
const front=(x,y,lift=0)=>V(x,y,.85*Math.sqrt(Math.max(0,radAt(y)**2-x*x))+lift);
const AR=grp(0); const ag=(()=>{const pts=[]; for(let i=0;i<=260;i++){const y=-2.8+5.4*i/260; pts.push(new THREE.Vector2(radAt(y),y))} const g=new THREE.LatheGeometry(pts,200); g.scale(1,1,.85); g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3)); return g})();
M(ag,skin({vertexColors:true}),AR);
{const vm=std(0x6F7FB8,.6,{transparent:true,opacity:.34,depthWrite:false}); for(const pts of [[[-.16,-1.9],[-.08,-1],[0,-.2],[.02,.3],[.12,1],[.2,1.8]],[[.2,-1.5],[.14,-.8],[0,-.2]],[[.02,.3],[-.14,.9],[-.2,1.7]]]) tube(pts.map(([x,y])=>front(x,y,-.012)),.028,vm,AR,60,8)}
for(const dy of [.06,-.05]) tube([...Array(11)].map((_,i)=>{const x=-.36+i*.072; return front(x,dy-.07*Math.cos(x*3.5)+.07,.001)}),.006,std(0xB0745A,.7),AR,60,6);
const dot=M(new THREE.SphereGeometry(.028,16,12),std(0x8a0a14,.2,{clearcoat:1}),AR,0,.02,front(0,.02).z);
let bKey=''; const bruise=(size,age=0)=>{const key=size.toFixed(2)+'/'+age.toFixed(2); if(key===bKey) return; bKey=key; const p=ag.attributes.position, c=ag.attributes.color, purple=new THREE.Color(0x8a4aa0), dark=new THREE.Color(0x5a2a6a), yel=new THREE.Color(0x9c9a28), one=new THREE.Color(1,1,1), q=new THREE.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i), y=p.getY(i), z=p.getZ(i); q.copy(one); if(z>0&&size>0){const n=.08*Math.sin(x*9+y*4)+.05*Math.sin(x*13-y*11); const d=Math.hypot(x/.34,(y-.02)/.62)/Math.max(.05,size)+n; if(d<1.15){const s=io((1.15-d)/.75); const col=purple.clone().lerp(dark,cl(1-d*1.4)).lerp(yel,age); q.lerp(col,s*(1-age*.2))}} c.setXYZ(i,q.r,q.g,q.b)} c.needsUpdate=true};
const cotton=grp(0,AR); {const m=std(0xF6F7FA,.95,{emissive:0x404450,emissiveIntensity:.25}); for(let i=0;i<40;i++){const a=i*2.4, r=.018*Math.sqrt(i); M(new THREE.SphereGeometry(.055,14,10),m,cotton,Math.cos(a)*r*1.6,Math.sin(a)*r,rnd(i,2)*.03)}} cotton.position.copy(front(0,.02,.04));
// hand whose longest fingertip can be put exactly on a point
const presser=(par,s,mat,mir=false)=>{const o=grp(0,par); const h=makeHand(o,mir); h.rotation.x=Math.PI/2; o.scale.setScalar(s); const mesh=h.children[0].children[0], p=mesh.geometry.attributes.position; let bi=0; for(let i=1;i<p.count;i++) if(p.getZ(i)<p.getZ(bi)) bi=i; const tip=V(p.getX(bi),p.getY(bi),p.getZ(bi)); if(mat) h.traverse(m=>{if(m.isMesh) m.material=mat});
 o.touch=(target,rz)=>{o.position.set(0,0,0); o.rotation.z=rz; o.updateMatrixWorld(true); const w=mesh.localToWorld(tip.clone()); if(o.parent) o.parent.worldToLocal(w); o.position.copy(target).sub(w)}; return o};
const finger=presser(AR,.52,null,true); finger.rotation.x=-.42;
const glove=std(0x2F7BE0,.3,{clearcoat:1}); const NU=grp(0,AR); const g1=presser(NU,.55,glove), g2=presser(NU,.55,glove);
const syr=grp(0,AR); {capsule(V(0,0,0),V(.42,.36,.18),.075,new THREE.MeshPhysicalMaterial({color:0xcfe8ff,transparent:true,opacity:.45,roughness:.05,clearcoat:1}),syr); capsule(V(.06,.05,.026),V(.32,.274,.137),.055,redC,syr); capsule(V(.42,.36,.18),V(.62,.53,.265),.028,metal,syr); capsule(V(.62,.53,.265),V(.66,.565,.283),.085,std(0xF4F6FB,.3),syr); capsule(V(-.22,-.19,-.095),V(0,0,0),.009,metal,syr)}
const ice=grp(0,AR); {const gel=new THREE.MeshPhysicalMaterial({color:0x35b6ff,roughness:.12,transparent:true,opacity:.82,clearcoat:1,envMapIntensity:1.8,emissive:0x0a4a80,emissiveIntensity:.35}); const pk=M(new THREE.SphereGeometry(1,64,48),gel,ice); {const p=pk.geometry.attributes.position; for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i); p.setXYZ(i,Math.sign(x)*Math.pow(Math.abs(x),.55)*.4,Math.sign(y)*Math.pow(Math.abs(y),.55)*.5,z*.13)} pk.geometry.computeVertexNormals()} for(let i=0;i<22;i++) M(new THREE.SphereGeometry(.035+rnd(i,2)*.03,14,10),std(0xeaf8ff,.05,{transparent:true,opacity:.85}),ice,(rnd(i,3)-.5)*.55,(rnd(i,5)-.5)*.7,.11)}
// ---- bent arm, side view
const BE=grp(20); const sk=skin();
const limb=(par,len,rads,axis)=>{const pts=[new THREE.Vector2(.001,-rads[0]*.8)]; for(let i=0;i<=40;i++){const u=i/40, j=Math.min(rads.length-2,Math.floor(u*(rads.length-1))), f=u*(rads.length-1)-j; pts.push(new THREE.Vector2(lp(rads[j],rads[j+1],io(f)),u*len))} pts.push(new THREE.Vector2(.001,len+rads[rads.length-1]*.6)); const m=M(new THREE.LatheGeometry(pts,56),sk,par); m.quaternion.setFromUnitVectors(V(0,1,0),axis.clone().normalize()); return m};
{const m=limb(BE,3.9,[.34,.43,.38,.4,.42],V(-.4,2.25,0)); m.position.set(-.35,-.75,0)} const fore=grp(0,BE); fore.position.set(-.35,-.75,0); M(new THREE.SphereGeometry(.34,40,30),sk,fore); const bHand=presser(fore,.6); bHand.rotation.set(0,0,-Math.PI/2); {bHand.updateMatrixWorld(true); const h=bHand.children[0].children[0].children[0], p=h.geometry.attributes.position, pts=[]; h.material=sk; for(let i=0;i<p.count;i++) pts.push(fore.worldToLocal(h.localToWorld(V(p.getX(i),p.getY(i),p.getZ(i))))); const x0=Math.min(...pts.map(q=>q.x)), end=pts.filter(q=>q.x<x0+.08), c=end.reduce((a,q)=>a.add(q),V(0,0,0)).multiplyScalar(1/end.length); bHand.position.set(1.3-x0,-c.y,-c.z); const ry=Math.max(...end.map(q=>Math.abs(q.y-c.y))), rz=Math.max(...end.map(q=>Math.abs(q.z-c.z))); const m=limb(fore,1.42,[.34,.34,.3,(ry+rz)/2*1.01],V(1,0,0)); m.scale.z=rz/ry>1?1:Math.max(.7,rz/ry)}
const bCot=grp(0,BE); cotton.children.forEach(m=>bCot.add(m.clone())); bCot.scale.setScalar(1.5);
// ---- cross-section with leaking vein
const XS=grp(40); {const layer=(y,h,col,z=0)=>box(4.6,h,.5,std(col,.6),XS,0,y,z-.35);
 layer(1.18,.14,0xF0C2A4); layer(.98,.28,0xDD9A86); layer(.2,1.3,0xB9743C,-.1);
 for(let i=0;i<150;i++){const x=(i%15-7)*.31+(rnd(i,2)-.5)*.12+(Math.floor(i/15)%2)*.15, y=-.35+Math.floor(i/15)*.125+(rnd(i,3)-.5)*.06; if(Math.abs(x)<.2&&y<.25) continue; M(new THREE.SphereGeometry(.11+rnd(i,5)*.05,18,12),fat,XS,x,y,-.12+rnd(i,7)*.08)}
 box(4.6,.9,.3,std(0x5a0a14,.7),XS,0,-1.0,-.35); const wall=std(0x7a3a8a,.4,{clearcoat:.6}); for(const s of [-1,1]) capsule(V(s*.17,-.52,.1),V(s*2.6,-.52,.1),.075,wall,XS); capsule(V(-2.6,-1.5,.1),V(2.6,-1.5,.1),.075,wall,XS);
 box(4.6,.6,.5,std(0xB9743C,.6),XS,0,-1.9,-.35); for(let i=0;i<60;i++) M(new THREE.SphereGeometry(.13,18,12),fat,XS,(i%20-10)*.24,-1.75-Math.floor(i/20)*.18,-.1)}
const cellG=new THREE.SphereGeometry(.09,20,14); cellG.scale(1,1,.45);
const flow=[...Array(70)].map(()=>M(cellG,redC,XS)), leak=[...Array(90)].map(()=>M(cellG,redC,XS));
const pool=M(new THREE.SphereGeometry(1,48,32),std(0x7a1030,.3,{transparent:true,opacity:.75,emissive:0x3a0018,emissiveIntensity:.6}),XS,0,0,.08,false);
const needleHole=capsule(V(0,-.45,.12),V(0,1.25,.12),.018,std(0x7a0a18,.4),XS);
// ---- numb hand and nerve
const NV=grp(60); const nHand=presser(NV,1.05); const sparks=[...Array(40)].map(()=>spr(0x9fe8ff,.14,NV,1));
const X=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,x=>{x.lineCap='round';const L=(s,w)=>{x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(55,55);x.lineTo(201,201);x.moveTo(201,55);x.lineTo(55,201);x.stroke()};L('#fff',58);L('#ff2740',36)}),depthTest:false,toneMapped:false})); sc.add(X);
const key=new THREE.DirectionalLight(0xFFE6C8,2); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; const rim=new THREE.DirectionalLight(0x7fa8ff,1.3), hemi=new THREE.HemisphereLight(0xfff2e0,0x2a2448,.65); sc.add(key,key.target,rim,hemi); rim.position.set(3,2,-2);
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))), w=(s,p)=>{const a=raw[s].find(q=>q.c.startsWith(p)); if(!a) throw Error('word '+s+p); return a.t}, s0=i=>raw[i][0].t-.08;
 const K=['A','B','C','D','E','F','G','H','I','J','K','N']; const t=K.map((k,i)=>i?s0(i):0);
 SH=K.map((k,i)=>({k,t0:t[i],t1:i<K.length-1?t[i+1]:d.dur})); SH.w=w;
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={B:[{t:w(1,'nurse'),kind:'stamp'}],D:[{t:w(3,'worse'),kind:'stamp'}],F:[{t:w(5,'straight'),kind:'stamp'}],H:[{t:w(7,'longer'),kind:'stamp'}],J:[{t:w(9,'doctor'),kind:'stamp'}],N:[{t:w(11,'like'),kind:'btn'},{t:w(11,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x-2.2,3,3.2); key.target.position.set(x,0,0); key.target.updateMatrixWorld(); bg.position.set(x,t[1],-4.5); bg.lookAt(cam.position)};
let capKey='';
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 [AR,BE,XS,NV].forEach(g=>g.visible=false); $('step').style.display='none'; $('timer').style.display='none'; $('chip').innerHTML=''; ['lk','sb'].forEach(i=>$(i).style.visibility='hidden'); X.visible=false;
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 const chips=list=>{const c=$('chip'); for(const [at,s] of list){if(t>at){const e=document.createElement('span'); e.textContent=s; e.style.display='inline-block'; e.style.transform=`scale(${eb((t-at)/.22)})`; c.appendChild(e)}}};
 const armOn=(size,age=0,o={})=>{AR.visible=true; bruise(size,age); cotton.visible=!!o.cot; finger.visible=!!o.press; NU.visible=!!o.nurse; syr.visible=!!o.syr; ice.visible=!!o.ice; dot.visible=!o.cot; cotton.position.copy(front(0,.02,.04)); if(o.press){finger.touch(cotton.position.clone().add(V(.0,0,.07+(o.lift||0))),1.05)}};
 const cam0=(z0,z1,y=.05)=>look(0,[lp(.5,.15,u),lp(.3,.1,u),lp(z0,z1,io(u))],[0,y,0],36);
 let back='dark';
 if(K==='A'){armOn(lp(.6,1,io(k/1.2))); cam0(6,4.6); tag('bruise after a blood test?','#E8172F',.5)}
 else if(K==='B'){armOn(0,0,{nurse:true,syr:true}); const q=io(k/.8); g1.touch(V(.62,.55,.75),-2.2); g2.touch(V(-.5,-.15,.72),-.7); g1.position.x+=(1-q)*1.2; g2.position.x-=(1-q)*1.2; syr.position.copy(front(0,.02)); cam0(7,6.2); tag('often not the nurse','#5661A8',w(1,'nurse'))}
 else if(K==='C'){XS.visible=true; needleHole.visible=true; look(40,[lp(.5,.1,u),lp(.2,0,u),lp(6.6,6,u)],[0,-.2,0],36); tag('blood leaks into the tissue','#E8172F',w(2,'leaking')-.1)}
 else if(K==='D'){BE.visible=true; back='teal'; const q=io((t-w(3,'bending'))/.9); fore.rotation.z=lp(.1,1.05,q); const dir=V(-.4,2.25,0).normalize(), f=V(Math.cos(fore.rotation.z),Math.sin(fore.rotation.z),0); const mid=dir.clone().add(f).normalize(); const a=V(0,1,0); bCot.position.set(-.35,-.75,0).addScaledVector(mid,lp(.48,.62,q)).add(V(0,0,.25)); bCot.position.x=lp(.1,bCot.position.x,q); bCot.position.y=lp(-.44,bCot.position.y,q); look(20,[0,0,lp(8.6,8,u)],[.05,.25,0],36); const at=w(3,'worse'); if(t>at){X.visible=true; X.position.set(20.75,.95,.8); X.scale.setScalar(.7*Math.max(.001,eb((t-at)/.22)))} tag("don't bend it",'#E8172F',w(3,'bending'))}
 else if(K==='E'){const at=w(4,'long')-.3; const lift=io((t-at)/.4)*.7; armOn(lp(0,.55,io((t-at)/1)),0,{cot:true,press:true,lift}); cam0(5.4,5); tag('let go too soon','#E8172F',at)}
 else if(K==='F'){armOn(0,0,{cot:true}); look(0,[lp(-1.2,0,io(u)),0,lp(7,6.4,u)],[0,0,0],36); tag('arm straight','#5CFF9B',w(5,'straight'))}
 else if(K==='G'){armOn(0,0,{cot:true,press:true,lift:.03*Math.sin(t*5)*.2}); look(0,[.05,0,lp(4.9,4.6,u)],[0,0,0],36); $('timer').style.display='block'; $('ring').setAttribute('stroke-dashoffset',779*(1-cl(k/(L-.2)))); tag(t<w(6,'peeking')?'press firmly, a few minutes':'no peeking!','#5CFF9B',w(6,'press'))}
 else if(K==='H'){armOn(0,0,{cot:true,press:true}); cam0(6,5.4); chips([[w(7,'thinners')-.2,'BLOOD THINNERS?'],[w(7,'longer'),'PRESS LONGER']]); tag('tell the nurse first','#FFC233',w(7,'tell'))}
 else if(K==='I'){armOn(.6,0,{ice:true}); const q=eb(k/.5); ice.position.copy(front(0,.02,.16)).x+=(1-q)*1.6; cam0(6,5.2); tag('ice may reduce swelling','#5661A8',w(8,'reduce'))}
 else if(K==='J'){NV.visible=true; back='teal'; nHand.touch(V(60,.75,0).sub(V(60,0,0)),.12); look(60,[0,0,lp(6.4,5.8,u)],[0,-.1,0],36); sparks.forEach((s,i)=>{s.position.set((rnd(i,2)-.5)*1.3,-.1+rnd(i,3)*1.1,.5); s.visible=Math.sin(t*14+i*3)>.35}); chips([[w(9,'bigger')-.1,'BIGGER?'],[w(9,'numb'),'NUMB?']]); tag('call your doctor','#E8172F',w(9,'call'))}
 else if(K==='K'){const q=io(k/(L*.9)); armOn(lp(1,.55,q),q); cam0(5.4,5); tag(q<.45?'day 1':q<.8?'a few days later':'fading','#FFC233',S.t0+.2)}
 else if(K==='N'){armOn(0,0,{cot:true,press:true}); cam0(6.6,6); for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(11,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 if(XS.visible){const leakQ=cl(k/1.6); flow.forEach((c,i)=>{const p=(rnd(i,2)+t*.18)%1; c.position.set(-2.4+p*4.8,-1.01+(rnd(i,3)-.5)*.75,(rnd(i,5)-.5)*.2+.05); c.rotation.set(rnd(i,7)*3+t,rnd(i,8)*3,0)}); leak.forEach((c,i)=>{const p=(rnd(i,2)+t*.45)%1; c.visible=i<90*leakQ; const a=rnd(i,3)*6.283, r=Math.sqrt(p); c.position.set(Math.cos(a)*r*1.15*leakQ*(.3+rnd(i,5)*.7),-.6+p*.2+Math.max(0,Math.sin(a))*r*1.05*leakQ,.2+rnd(i,6)*.08); c.rotation.set(t+i,i,0); c.scale.setScalar(.75)}); pool.scale.set(.15+.95*leakQ,.08+.4*leakQ,.14); pool.position.set(0,-.42+.22*leakQ,.05)}
 bg.material.map=BG[back]; ren.render(sc,cam);
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
