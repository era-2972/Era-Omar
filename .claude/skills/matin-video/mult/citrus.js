// Unwashed mandarins (own design, XRAY LAB)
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
// ---- mandarin
const bump=(()=>{const t=tex(512,256,(x,w,h)=>{x.fillStyle='#999'; x.fillRect(0,0,w,h); for(let i=0;i<2600;i++){x.fillStyle=rnd(i,2)>.35?'rgba(40,40,40,.5)':'rgba(230,230,230,.35)'; x.beginPath(); x.arc(rnd(i,3)*w,rnd(i,5)*h,1.2+rnd(i,7)*2,0,7); x.fill()}}); t.colorSpace=THREE.NoColorSpace; return t})();
const peelC=tex(512,256,(x,w,h)=>{x.fillStyle='#F57A0E'; x.fillRect(0,0,w,h); for(let i=0;i<260;i++){const g=x.createRadialGradient(0,0,1,0,0,30); g.addColorStop(0,rnd(i,2)>.5?'rgba(255,160,30,.28)':'rgba(220,80,0,.22)'); g.addColorStop(1,'rgba(0,0,0,0)'); x.save(); x.translate(rnd(i,3)*w,rnd(i,5)*h); x.fillStyle=g; x.fillRect(-30,-30,60,60); x.restore()}});
const peelM=new THREE.MeshPhysicalMaterial({map:peelC,bumpMap:bump,bumpScale:2.2,roughness:.34,clearcoat:.55,clearcoatRoughness:.12,envMapIntensity:.8});
const manG=new THREE.SphereGeometry(1,96,64); {const p=manG.attributes.position, v=V(0,0,0); for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i); const a=Math.atan2(v.z,v.x), top=Math.exp(-(1-v.y)*9); v.multiplyScalar(1+.012*Math.sin(a*11)*top-.07*Math.exp(-(1-Math.abs(v.y))*14)); v.y*=.82; p.setXYZ(i,v.x,v.y,v.z)} manG.computeVertexNormals()}
const leafM=std(0x2f7d2a,.45,{side:THREE.DoubleSide,clearcoat:.4});
function mandarin(par,r,leaf=true){const g=grp(0,par); M(manG,peelM,g).scale.setScalar(r); M(new THREE.CylinderGeometry(r*.09,r*.13,r*.14,8),std(0x56601f,.7),g,0,r*.77,0); if(leaf){const s=new THREE.Shape(); s.moveTo(0,0); s.quadraticCurveTo(.35,.3,.95,0); s.quadraticCurveTo(.35,-.3,0,0); const l=M(new THREE.ShapeGeometry(s,20),leafM,g,0,r*.82,0); l.scale.setScalar(r*.95); l.rotation.set(-1.25,0,.25)} return g}
// ---- backdrop: festive bokeh
const bok=(a,b)=>tex(512,912,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h); g.addColorStop(0,a); g.addColorStop(1,b); x.fillStyle=g; x.fillRect(0,0,w,h); const cols=['255,196,90','255,140,60','255,230,170','120,190,255']; for(let i=0;i<70;i++){const px=rnd(i,3)*w, py=80+rnd(i,5)*h*.55, r=8+rnd(i,7)*30; const q=x.createRadialGradient(px,py,r*.6,px,py,r); const c=cols[i%4]; q.addColorStop(0,`rgba(${c},${.12+.3*rnd(i,9)})`); q.addColorStop(1,`rgba(${c},0)`); x.fillStyle=q; x.beginPath(); x.arc(px,py,r,0,7); x.fill()}});
const BG={fest:bok('#0d0a1c','#2a1408'),dark:bok('#070a1e','#10163a'),warm:bok('#2a1206','#4a2408')};
const bg=M(new THREE.PlaneGeometry(10.5,18.7),new THREE.MeshBasicMaterial({map:BG.fest,toneMapped:false}),sc,0,0,-4,false);
const wood=tex(512,512,(x,w,h)=>{x.fillStyle='#8a5530'; x.fillRect(0,0,w,h); for(let i=0;i<420;i++){x.strokeStyle=`rgba(${60+rnd(i,2)*90},${30+rnd(i,3)*40},15,.3)`; x.lineWidth=1+rnd(i,4)*2.5; x.beginPath(); const y=rnd(i,5)*h; x.moveTo(0,y); x.bezierCurveTo(170,y+rnd(i,6)*14-7,340,y+rnd(i,7)*14-7,w,y); x.stroke()}});
const woodM=std(0xffffff,.5,{map:wood});
const table=(par,y)=>{const t=M(new THREE.PlaneGeometry(9,6),woodM,par,0,y,-.5,false); t.rotation.x=-Math.PI/2; return t};
// ---- S1: hand holding a mandarin (palm up)
const H=grp(0); const palmHand=makeHand(H); const heroM=mandarin(H,.46);
const extra=[[-.95,.55,-1.5,.45],[.1,.75,-1.8,.5],[.95,.45,-1.4,.42]].map(([x,y,z,r])=>{const m=mandarin(H,r,false); m.position.set(x,y,z); return m});
table(H,-.95);
// ---- S2: crate, banana, apple
const CR=grp(20); table(CR,-.6); {const w=std(0xC89456,.6); for(const y of [-.45,-.17,.11]){box(1.9,.2,.07,w,CR,0,y,.55); box(1.9,.2,.07,w,CR,0,y,-.55); box(.07,.2,1.1,w,CR,-.95,y,0); box(.07,.2,1.1,w,CR,.95,y,0)} for(const x of [-.95,.95]) for(const z of [-.55,.55]) box(.1,.95,.1,w,CR,x,-.15,z); box(1.8,.06,1.05,w,CR,0,-.55,0)}
for(let i=0;i<34;i++){const lay=i<15?0:i<28?1:2; const col=i%5; const m=mandarin(CR,.2,i%6===0); m.position.set(-.68+col*.34+(rnd(i,2)-.5)*.07,-.3+lay*.25,(lay===2?0:-.34+(Math.floor(i/5)%3)*.32)+(rnd(i,4)-.5)*.07); m.rotation.set(rnd(i,6)-.5,rnd(i,8)*6,rnd(i,9)-.5)}
const fr=grp(0,CR); {const ban=std(0xD9B437,.5); const curve=new THREE.CatmullRomCurve3([V(-.45,.12,0),V(-.2,-.02,.02),V(.15,-.03,.02),V(.45,.14,0)]); const bt=M(new THREE.TubeGeometry(curve,40,.11,20),ban,fr); M(new THREE.SphereGeometry(.11,16,12),ban,fr,-.45,.12,0); M(new THREE.SphereGeometry(.11,16,12),ban,fr,.45,.14,0); for(let i=0;i<40;i++){const u=rnd(i,3), a=rnd(i,5)*2.2-.6; const p=curve.getPoint(u); M(new THREE.SphereGeometry(.014+rnd(i,7)*.022,8,6),std(0x4a2c10,.7),fr,p.x,p.y+Math.sin(a)*.1,p.z+Math.cos(a)*.1,false)}}
fr.position.set(.35,-.46,1.25); const apple=M(new THREE.SphereGeometry(.24,32,24),std(0x8e2b1c,.6),CR,-.75,-.37,1.15); apple.scale.y=.92; M(new THREE.CylinderGeometry(.012,.012,.12,8),std(0x3a2a10,.8),CR,-.75,-.12,1.15);
// ---- S3: wax line
const LN=grp(40); {const belt=std(0x2b2f3a,.6); box(1.9,.12,8,belt,LN,0,-.62,-2); for(let i=0;i<22;i++){const r=M(new THREE.CylinderGeometry(.05,.05,1.9,16),std(0x9aa3b5,.25,{metalness:.9}),LN,0,-.545,1.4-i*.32); r.rotation.z=Math.PI/2} for(const s of [-1,1]) box(.12,.34,8,std(0xc07a1e,.4,{metalness:.5}),LN,s*1.02,-.5,-2); const pipe=std(0x9aa3b5,.25,{metalness:.9}); box(2.3,.1,.1,pipe,LN,0,1.15,0); for(const s of [-1,1]) box(.09,1.9,.09,pipe,LN,s*1.1,.2,0); for(const x of [-.45,0,.45]) M(new THREE.ConeGeometry(.09,.16,20),pipe,LN,x,1.04,0)}
const line=[...Array(5)].map(()=>mandarin(LN,.42)); const mist=[...Array(150)].map(()=>spr(0xbfe8ff,.05,LN,.8));
// ---- S4: imazalil molecule (C14H14Cl2N2O)
const ML=grp(60); const mol=grp(0,ML); {const atom=(p,c,r)=>M(new THREE.SphereGeometry(r,24,18),std(c,.25,{emissive:c,emissiveIntensity:.45,clearcoat:.6}),mol,p.x,p.y,0,false); const bond=(a,b,d)=>{const dir=b.clone().sub(a); const off=V(-dir.y,dir.x,0).normalize().multiplyScalar(.035); for(const s of d?[-1,1]:[0]){const m=M(new THREE.CylinderGeometry(.022,.022,dir.length(),10),std(0xd8ffe0,.3,{emissive:0x3a7a40,emissiveIntensity:.5}),mol,0,0,0,false); m.position.copy(a).addScaledVector(dir,.5).addScaledVector(off,s); m.quaternion.setFromUnitVectors(V(0,1,0),dir.clone().normalize())}};
 const C=0x9CF23C, N=0x33C8FF, O=0xFF5a5a, CL=0x3CF29C; const P=(x,y)=>V(x,y,0), B=.3;
 const ring=[...Array(6)].map((_,i)=>{const a=i*Math.PI/3; return P(-.55+B*Math.cos(a),-.05+B*Math.sin(a))}); ring.forEach((p,i)=>{atom(p,C,.075); bond(p,ring[(i+1)%6],i%2===0)});
 // ring[0] joins the chain; chlorines at ortho (ring[1]) and para (ring[3])
 const cl1=P(ring[1].x+B*.5,ring[1].y+B*.87), cl2=P(ring[3].x-B,ring[3].y); bond(ring[1],cl1); atom(cl1,CL,.11); bond(ring[3],cl2); atom(cl2,CL,.11);
 const ch=P(ring[0].x+B*.87,ring[0].y-B*.5); bond(ring[0],ch); atom(ch,C,.075);
 const o=P(ch.x,ch.y-B), a1=P(o.x+B*.87,o.y-B*.5), a2=P(a1.x+B*.87,a1.y+B*.5), a3=P(a2.x+B*.87,a2.y-B*.5); bond(ch,o); atom(o,O,.085); bond(o,a1); atom(a1,C,.075); bond(a1,a2); atom(a2,C,.075); bond(a2,a3,true); atom(a3,C,.075);
 const ch2=P(ch.x+B*.87,ch.y+B*.5); bond(ch,ch2); atom(ch2,C,.075); const n1=P(ch2.x+B*.87,ch2.y-B*.5); bond(ch2,n1);
 const R=.255, cx=n1.x+R, cy=n1.y; const im=[...Array(5)].map((_,i)=>{const a=Math.PI+i*Math.PI*.4; return P(cx+R*Math.cos(a),cy+R*Math.sin(a))}); im.forEach((p,i)=>{atom(p,i===0||i===2?N:C,i===0||i===2?.085:.075); bond(p,im[(i+1)%5],i===1||i===3)})}
mol.position.set(-.12,.1,0);
// ---- S5: dog bath, glove, bottle
const DG=grp(80); table(DG,-1.05); {const tub=std(0xF2F5FA,.15,{clearcoat:1}); const t=M(new THREE.CylinderGeometry(.82,.6,.62,48,1,true),std(0xF2F5FA,.15,{clearcoat:1,side:THREE.DoubleSide}),DG,-.2,-.72,0); t.scale.z=.75; const rim=M(new THREE.TorusGeometry(.82,.05,14,64),tub,DG,-.2,-.41,0); rim.rotation.x=Math.PI/2; rim.scale.y=.75}
const dog=grp(0,DG); {const fur=std(0xC8862E,.8,{sheen:1,sheenColor:new THREE.Color(0xffd9a0)}), light=std(0xF4E2C4,.8), dk=std(0x7a4a1a,.8), blk=std(0x14100e,.2,{clearcoat:1}); const S=(r,m,x,y,z,sx=1,sy=1,sz=1)=>{const a=M(new THREE.SphereGeometry(r,40,30),m,dog,x,y,z); a.scale.set(sx,sy,sz); return a}; S(.4,fur,0,-.35,-.05,1,1,.85); S(.36,fur,0,.18,.08); S(.2,light,0,.06,.36,1.15,.85,1); S(.07,blk,0,.14,.56,1.3,.9,1); for(const s of [-1,1]){S(.055,blk,s*.14,.27,.39); S(.015,std(0xffffff,.1,{emissive:0xffffff}),s*.14+.02,.29,.44); const e=S(.16,dk,s*.34,.2,.04,.6,1.5,.5); e.rotation.z=s*.35; S(.11,light,s*.22,-.36,.45,1,.8,1.2)} const tg=S(.06,std(0xE86A7A,.5),0,-.04,.5,1,1.3,.5)}
dog.position.set(-.2,-.25,0);
const foam=[...Array(70)].map((_,i)=>{const b=M(new THREE.SphereGeometry(.07+rnd(i,2)*.08,20,14),std(0xffffff,.25,{clearcoat:1,emissive:0x555f70,emissiveIntensity:.3}),DG); const a=rnd(i,3)*6.283, r=Math.sqrt(rnd(i,5)); b.position.set(-.2+Math.cos(a)*r*.7,-.48+rnd(i,7)*.1,Math.sin(a)*r*.48); return b});
const bottle=grp(0,DG); {const blue=std(0x2458d8,.2,{clearcoat:1}); M(new THREE.LatheGeometry([[0,0],[.2,0],[.22,.05],[.22,.5],[.17,.6],[.08,.66],[.08,.74],[0,.74]].map(a=>new THREE.Vector2(...a)),40),blue,bottle); M(new THREE.CylinderGeometry(.095,.095,.1,24),std(0xffffff,.3),bottle,0,.78,0); M(new THREE.CylinderGeometry(.224,.224,.3,40,1,true),std(0xffffff,.4,{map:tex(512,256,(x,w,h)=>{x.fillStyle='#fff'; x.fillRect(0,0,w,h); x.fillStyle='#1d3f9e'; x.textAlign='center'; x.font='900 54px sans-serif'; for(const u of [0,w/2,w]){x.fillText('DOG',u,105); x.fillText('WASH',u,170)}})}),bottle,0,.28,0)} bottle.position.set(.85,-1.05,.35);
const glove=makeHand(DG); const gloveM=std(0x2F7BFF,.25,{clearcoat:1,envMapIntensity:.9});
// ---- S6: plate with segments and peel
const PT=grp(100); table(PT,-.55); M(new THREE.LatheGeometry([[0,0],[.95,0],[1.15,.05],[1.45,.17],[1.47,.19],[1.4,.2],[1.1,.09],[.95,.07],[0,.07]].map(a=>new THREE.Vector2(...a)),80),std(0xF7F3EA,.15,{clearcoat:1,side:THREE.DoubleSide}),PT,0,-.54,0);
const fleshM=new THREE.MeshPhysicalMaterial({color:0xFF9A1E,roughness:.25,clearcoat:.8,transparent:true,opacity:.95,emissive:0x7a2d00,emissiveIntensity:.35,bumpMap:bump,bumpScale:3});
function segment(par){const g=grp(0,par); const curve=new THREE.CatmullRomCurve3([V(-.42,.16,0),V(-.2,-.02,0),V(.2,-.02,0),V(.42,.16,0)]); const tg=new THREE.TubeGeometry(curve,48,1,24); const p=tg.attributes.position, c=V(0,0,0), v=V(0,0,0); for(let i=0;i<p.count;i++){const u=Math.floor(i/25)/48; c.copy(curve.getPointAt(Math.min(u,1))); v.fromBufferAttribute(p,i).sub(c); const r=.17*Math.pow(Math.sin(Math.PI*cl(u,.015,.985)),.45); v.multiplyScalar(r); v.z*=.72; v.add(c); p.setXYZ(i,v.x,v.y,v.z)} tg.computeVertexNormals(); M(tg,fleshM,g); tube([V(-.38,.19,.02),V(-.18,.1,.05),V(.18,.1,.05),V(.38,.19,.02)],.012,std(0xFFF2D0,.5),g,30,8); return g}
const segs=[[-.45,-.22,.35,.2],[.4,-.22,.2,-.35],[-.05,-.22,-.45,1.2],[.05,-.2,.55,-.1]].map(([x,y,z,r])=>{const s=segment(PT); s.position.set(x,y-.12,z); s.rotation.y=r; return s});
const peelP=grp(0,PT); for(let i=0;i<3;i++){const a=M(new THREE.SphereGeometry(.4,48,24,i*2.1,1.5,.2,1.0),new THREE.MeshPhysicalMaterial({map:peelC,bumpMap:bump,bumpScale:2,roughness:.35,clearcoat:.5,side:THREE.DoubleSide}),peelP,-.7+i*.62,-.5,-.75+(i%2)*.2); a.rotation.set(Math.PI,i*2,.2); const b=M(new THREE.SphereGeometry(.375,48,24,i*2.1,1.5,.2,1.0),std(0xFFEBC4,.8,{side:THREE.DoubleSide}),peelP,a.position.x,a.position.y,a.position.z); b.rotation.copy(a.rotation)}
// ---- S7: sink and two hands
const SK=grp(120); {const steel=std(0xAEB6C6,.22,{metalness:.95,envMapIntensity:1.1}); box(5,.12,3.2,std(0x39415a,.6,{metalness:.5}),SK,0,-1.15,-.2); box(5,3,.1,std(0x1a2150,.8),SK,0,.3,-1.9,false); tube([V(0,-1.1,-1.15),V(0,.9,-1.15),V(0,1.3,-.8),V(0,1.25,-.25),V(0,1.0,-.1)],.09,steel,SK,60,18); box(.5,.09,.09,steel,SK,.35,.15,-1.15); const dr=M(new THREE.CylinderGeometry(.3,.3,.02,40),std(0x0d101c,.3,{metalness:.8}),SK,0,-1.08,.2)}
const waterM=new THREE.MeshPhysicalMaterial({color:0xCDEBFF,roughness:.03,transparent:true,opacity:.42,clearcoat:1,envMapIntensity:2.4,depthWrite:false});
const stream=M(new THREE.CylinderGeometry(.075,.055,1,24,30,true),waterM,SK,0,0,-.1,false); const sp0=stream.geometry.attributes.position.array.slice();
const drops=[...Array(70)].map(()=>M(new THREE.SphereGeometry(.026,10,8),waterM,SK,0,0,0,false));
const hL=makeHand(SK), hR=makeHand(SK,true); const sinkM=mandarin(SK,.4);
const foamH=[...Array(36)].map((_,i)=>M(new THREE.SphereGeometry(.03+rnd(i,2)*.045,16,12),std(0xffffff,.2,{transparent:true,opacity:.85,clearcoat:1}),SK,0,0,0,false));
// ---- S8: tea and bin
const TE=grp(140); table(TE,-.8); {const cup=std(0xF7F3EA,.12,{clearcoat:1,side:THREE.DoubleSide}); M(new THREE.LatheGeometry([[0,0],[.3,0],[.34,.04],[.46,.28],[.5,.55],[.47,.55],[.43,.3],[.3,.08],[0,.07]].map(a=>new THREE.Vector2(...a)),64),cup,TE,-.45,-.73,.2); M(new THREE.TorusGeometry(.17,.035,12,32),cup,TE,-.98,-.42,.2); M(new THREE.CylinderGeometry(.62,.55,.06,64),cup,TE,-.45,-.77,.2); M(new THREE.CircleGeometry(.45,48),std(0x7a2e08,.05,{clearcoat:1}),TE,-.45,-.28,.2,false).rotation.x=-Math.PI/2; const bin=std(0x9AA3B5,.3,{metalness:.85}); M(new THREE.CylinderGeometry(.42,.38,1.0,40,1,true),std(0x9AA3B5,.3,{metalness:.85,side:THREE.DoubleSide}),TE,.62,-.3,-.2); M(new THREE.TorusGeometry(.42,.03,10,48),bin,TE,.62,.2,-.2).rotation.x=Math.PI/2; const lid=M(new THREE.CylinderGeometry(.43,.43,.06,40),bin,TE,.62,.55,-.62); lid.rotation.x=1.25}
const peel1=M(new THREE.SphereGeometry(.28,40,20,0,1.8,.3,.9),new THREE.MeshPhysicalMaterial({map:peelC,bumpMap:bump,bumpScale:2,roughness:.35,side:THREE.DoubleSide}),TE);
const steam=[...Array(16)].map(()=>spr(0xffffff,.3,TE,.2));
const X=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,x=>{x.lineCap='round';const L=(s,w)=>{x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(55,55);x.lineTo(201,201);x.moveTo(201,55);x.lineTo(55,201);x.stroke()};L('#fff',58);L('#ff2740',36)}),depthTest:false,toneMapped:false})); sc.add(X);
const uv=spr(0x9dff4a,1.4,H,.55); const uvLight=new THREE.PointLight(0x8a4bff,0,6,1.2); H.add(uvLight); uvLight.position.set(1,1.2,1.2);
const key=new THREE.DirectionalLight(0xFFE6C8,2.1); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.015; const rim=new THREE.DirectionalLight(0x9fbaff,1), hemi=new THREE.HemisphereLight(0xfff2e0,0x3a2418,.6); sc.add(key,key.target,rim,hemi); rim.position.set(3,2,-2);
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))), w=(s,p,k=0)=>{const a=raw[s].filter(q=>q.c.startsWith(p)); if(!a.length) throw Error('word '+s+p); return (a[k]||a[0]).t}, s0=i=>raw[i][0].t-.08;
 const t={A:0,B:s0(1),C:w(1,'before')-.15,D:s0(2),E:s0(3),F:s0(4),G:s0(5),G2:w(5,'most')-.1,H:s0(6),I:s0(7),J:s0(8),K:s0(9),N:s0(10)};
 const K=Object.keys(t); SH=K.map((k,i)=>({k,t0:t[k],t1:i<K.length-1?t[K[i+1]]:d.dur})); SH.w=w; SH.raw=raw;
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={D:[{t:w(2,'imazalil'),kind:'stamp'}],E:[{t:w(3,'gloves'),kind:'stamp'}],F:[{t:w(4,'likely'),kind:'stamp'}],H:[{t:w(6,'three'),kind:'stamp'}],N:[{t:w(10,'like'),kind:'btn'},{t:w(10,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x-2,3.5,3); key.target.position.set(x,0,0); key.target.updateMatrixWorld(); bg.position.set(x,t[1],-4.5); bg.lookAt(cam.position)};
let capKey='';
const lab=(id,s,x,y,col)=>{const e=$(id); e.style.display='block'; e.textContent=s; e.style.left=x+'px'; e.style.top=y+'px'; e.style.borderColor=col||'#fff6'};
// palm-up hand: rotate half a turn around its own length, fingers away from the viewer
const holdHero=(x,y,z,s)=>{palmHand.position.set(x,y,z); palmHand.rotation.set(.32,-.25,Math.PI); palmHand.scale.setScalar(s)};
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 [H,CR,LN,ML,DG,PT,SK,TE].forEach(g=>g.visible=false); ['l1','l2','doc','bars','step'].forEach(i=>$(i).style.display='none'); ['lk','sb'].forEach(i=>$(i).style.visibility='hidden'); X.visible=false; uv.visible=false; uvLight.intensity=0;
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 const step=(n,s,at)=>{if(t<at)return; const e=$('step'); e.style.display='flex'; e.children[0].textContent='STEP '+n; e.children[1].textContent=s; e.style.transform=`translateY(${(1-eb((t-at)/.3))*120}px)`};
 key.intensity=2.1; hemi.intensity=.6; let back='fest';
 const hero=()=>{H.visible=true; holdHero(.02,-.52,.5,1.25); heroM.position.set(.04,-.02,.02+0); heroM.rotation.set(.1,t*.25,0); extra.forEach(e=>e.visible=true)};
 if(K==='A'){hero(); look(0,[lp(.5,.15,u),lp(2.6,2.2,u),lp(6.6,5.8,io(u))],[.05,-.05,0],34); tag('unwashed?','#E8172F',.5)}
 else if(K==='B'){CR.visible=true; look(20,[lp(.9,.3,u),lp(1.8,1.5,u),lp(6.2,5.7,u)],[0,-.2,0],36); tag('weeks in the box','#FFC233',S.t0+.4)}
 else if(K==='C'){LN.visible=true; back='warm'; line.forEach((m,i)=>{const z=((i*1.25+t*1.1)%6.25)-4.6; m.position.set(0,-.14,z); m.rotation.set(t*1.6+i,i,0)}); mist.forEach((s,i)=>{const p=(t*1.8+rnd(i,3))%1; const x=[-.45,0,.45][i%3]+(rnd(i,5)-.5)*.5*p; s.position.set(x,1-p*1.25,(rnd(i,7)-.5)*.5*p)}); look(40,[lp(.5,.2,u),lp(1.9,1.7,u),lp(4.8,4.3,u)],[0,0,-.2],36); tag('wax coat','#5661A8',S.t0+.15)}
 else if(K==='D'){ML.visible=true; back='dark'; mol.scale.setScalar(.72*Math.max(.001,eb(k/.45))); mol.rotation.y=.35*Math.sin(t*1.4); look(60,[0,0,6],[0,0,0],36); tag('imazalil: a fungicide','#5CFF9B',w(2,'imazalil'))}
 else if(K==='E'){DG.visible=true; back='dark'; dog.rotation.y=.18*Math.sin(t*2.2); dog.position.y=-.25+.02*Math.sin(t*7); glove.position.set(.6,.42,.55); glove.rotation.set(.9,.5,-.4); glove.scale.setScalar(.5); glove.children[0].children[0].material=gloveM; glove.visible=true; look(80,[lp(.5,.1,u),lp(1,.8,u),lp(6,5.4,u)],[0,-.2,0],36); tag(t<w(3,'gloves')?'vet skin wash for dogs':'label says: wear gloves','#5661A8',S.t0+.3)}
 else if(K==='F'){back='dark'; look(0,[0,0,8],[0,0,0],36); const e=$('doc'); e.style.display='block'; e.style.transform=`translateY(${(1-eb(k/.35))*420}px)`; const at=w(4,'likely'); const st=$('stamp'); st.style.visibility=t>=at?'visible':'hidden'; st.style.transform=`rotate(-8deg) scale(${1+1.2*(1-io((t-at)/.18))})`}
 else if(K==='G'||K==='G2'){PT.visible=true; const G2=K==='G2'; look(100,[lp(.5,.1,u),lp(3,2.7,u),lp(4.6,4.1,u)],[0,-.3,0],36); if(!G2){tag('traces are small and limited','#5CFF9B',S.t0+.3)} else {const e=$('bars'); e.style.display='block'; const q=io(k/.8); $('b1').style.width=(170*q)+'px'; $('b2').style.width=(170*6/58*q)+'px'; lab('l1','peel',40,470,'#F57A0E')}}
 else if(K==='H'){H.visible=false; CR.visible=true; back='dark'; look(20,[0,2.6,lp(7,6.2,u)],[0,-.2,0],36); tag('3 easy steps','#5CFF9B',w(6,'three'))}
 else if(K==='I'){SK.visible=true; back='dark'; const rub=Math.sin(t*5)*.05; sinkM.visible=true; hR.visible=false; hL.visible=true; hL.position.set(.05+rub,-.55,.55); hL.rotation.set(.32,-.2,Math.PI); hL.scale.setScalar(1.05); sinkM.position.set(.06+rub,-.14,.56); sinkM.rotation.set(t*2.2,t*.8,0); foamH.forEach(f=>f.visible=false); look(120,[0,lp(2.8,2.6,u),lp(8,7.4,u)],[0,-.15,0],36); step(1,'Rinse and rub it before you peel',S.t0+.2)}
 else if(K==='J'){SK.visible=true; back='dark'; const rub=Math.sin(t*8)*.07; sinkM.visible=false; hL.visible=hR.visible=true; hR.position.set(-.72+rub*.4,-.28+rub,.6); hL.position.set(.72-rub*.4,-.28-rub,.6); hR.rotation.set(.22,.28,Math.PI); hL.rotation.set(.22,-.28,Math.PI); hL.scale.setScalar(.72); hR.scale.setScalar(.72); foamH.forEach((f,i)=>{f.visible=true; const s=i%2?1:-1; f.position.set(s*(.6+(rnd(i,3)-.5)*.35),-.1+(rnd(i,5)-.5)*.18-s*rub,.4+(rnd(i,7)-.5)*.6)}); look(120,[0,lp(3.4,3.2,u),lp(8.6,8,u)],[0,-.2,0],36); step(2,'Wash your hands after peeling',S.t0+.2)}
 if(SK.visible){const top=1.0, bot=K==='I'?.05:-.3, len=top-bot; stream.position.y=(top+bot)/2; stream.scale.y=len; const p=stream.geometry.attributes.position; for(let i=0;i<p.count;i++){const y=sp0[3*i+1], a=1+.16*Math.sin(y*22+t*26)+.08*Math.sin(y*47+t*41); p.setXYZ(i,sp0[3*i]*a,y,sp0[3*i+2]*a)} p.needsUpdate=true; drops.forEach((d,i)=>{const q=(t*2.2+rnd(i,3))%1, a=rnd(i,5)*6.283, r=.1+q*(.35+rnd(i,7)*.4); d.position.set(Math.cos(a)*r,bot+.05+q*.5-q*q*1.5,-.1+Math.sin(a)*r*.6)})}
 if(K==='K'){TE.visible=true; const at=w(9,'tea'); const q=io((t-S.t0-.3)/1); peel1.position.set(lp(.0,.62,q),lp(.9,.3,q)+Math.sin(q*Math.PI)*.5,lp(.6,-.2,q)); peel1.rotation.set(t*3*(1-q)+1,t*2*(1-q),.4); steam.forEach((s,i)=>{const p=(t*.45+rnd(i,3))%1; s.position.set(-.45+(rnd(i,5)-.5)*.4,-.25+p*.9,.2); s.material.opacity=.22*Math.sin(Math.PI*p)}); if(t>at){X.visible=true; X.position.set(139.55,.15,.6); X.scale.setScalar(.55*Math.max(.001,eb((t-at)/.22)))} look(140,[lp(.3,0,u),lp(1.5,1.3,u),lp(6.4,5.9,u)],[0,-.2,0],36); step(3,'No peel in tea unless the fruit is untreated',S.t0+.2)}
 if(K==='N'){hero(); look(0,[0,1.7,lp(5.2,4.8,u)],[0,-.1,0],34); for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(10,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 bg.material.map=BG[back]; ren.render(sc,cam);
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
