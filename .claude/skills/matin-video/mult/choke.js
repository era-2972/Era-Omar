// Choking-alone video (own design, XRAY LAB)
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
// ---- x-ray materials
const fres=(col,base,pow,str)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new THREE.Color(col)}},vertexShader:'varying vec3 n,v; void main(){vec4 p=modelViewMatrix*vec4(position,1.); v=-p.xyz; n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p;}',
 fragmentShader:`uniform vec3 c; varying vec3 n,v; void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),${pow.toFixed(2)}); gl_FragColor=vec4(mix(c,vec3(.85,1.,1.),f*.7),${base.toFixed(2)}+f*${str.toFixed(2)});}`});
const skinX=fres(0x36c9e8,.13,1.7,.85), boneM=std(0xDDF6FF,.35,{emissive:0x2a7f99,emissiveIntensity:.6}), airM=std(0xF0445A,.3,{emissive:0x8a1020,emissiveIntensity:.55,clearcoat:.6}), lungM=std(0xF48397,.4,{transparent:true,opacity:.72,emissive:0x6a2030,emissiveIntensity:.5});
const tomatoM=std(0xE5231B,.16,{clearcoat:1,envMapIntensity:1,emissive:0x4a0500,emissiveIntensity:.5});
function tomato(par,r){const g=grp(0,par); const b=M(new THREE.SphereGeometry(r,48,32),tomatoM,g); b.scale.y=.93; const leaf=std(0x3f8f2a,.5); for(let i=0;i<5;i++){const a=i/5*6.283; const l=M(new THREE.ConeGeometry(r*.13,r*.75,8),leaf,g,Math.cos(a)*r*.3,r*.92,Math.sin(a)*r*.3); l.rotation.z=-Math.cos(a)*1.35; l.rotation.x=Math.sin(a)*1.35} M(new THREE.CylinderGeometry(r*.06,r*.08,r*.3,8),leaf,g,0,r*1.05,0); return g}
// ---- transparent person (side view, faces +x). lean = trunk bend angle; hand = wrist target
function ik(S,T,l1,l2,back){const d=Math.min(S.distanceTo(T),l1+l2-.001); const dir=T.clone().sub(S).normalize(); const a=(l1*l1-l2*l2+d*d)/(2*d), h=Math.sqrt(Math.max(l1*l1-a*a,0)); let p=V(-dir.y,dir.x,0).normalize(); if(p.dot(back)<0)p.negate(); return [S.clone().addScaledVector(dir,a).addScaledVector(p,h), S.clone().addScaledVector(dir,d)]}
const cache={};
function person(lean,hx,hy,key){const k=key||[lean.toFixed(2),hx.toFixed(2),hy.toFixed(2)].join(); if(cache[k]) return cache[k];
 const hip=V(-.12,1.55,0), up=a=>V(Math.sin(a),Math.cos(a),0), fw=a=>V(Math.cos(a),-Math.sin(a),0);
 const at=(base,a,u,f,z=0)=>base.clone().addScaledVector(up(a),u).addScaledVector(fw(a),f).add(V(0,0,z));
 const waist=at(hip,lean*.6,.32,0), chest=at(waist,lean,.55,.03), neck=at(chest,lean,.36,-.02), na=lean*1.05+.12, head=at(neck,na,.34,.07);
 const parts=[], g=new THREE.Group();
 parts.push({k:.16,caps:[cap(hip,waist,.24,.2),cap(waist,at(waist,lean,.3,.03),.2,.27),cap(at(waist,lean,.3,.03),chest,.27,.25),cap(at(chest,lean,.05,-.02,-.22),at(chest,lean,.05,-.02,.22),.15)]});
 parts.push({k:.07,join:.09,caps:[cap(at(chest,lean,.2,-.02),at(neck,na,.14,0),.105,.095),cap(at(head,na,.03,-.01),at(head,na,.0,.02),.24),cap(at(head,na,-.1,.08),at(head,na,-.17,.12),.12,.07),cap(at(head,na,-.02,.22),at(head,na,-.04,.27),.035,.025)]});
 for(const s of [-1,1]){const hp=hip.clone().add(V(0,-.02,s*.15)), kn=V(-.08+s*.06,.83,s*.17), an=V(-.14+s*.1,.12,s*.17);
  parts.push({k:.05,join:.05,caps:[cap(hp,kn,.17,.105),cap(kn,an,.11,.065),cap(an,an.clone().add(V(.24,-.05,0)),.07,.06)]});
  const sh=at(chest,lean,.08,-.02,s*.32), T=V(hx+(s<0?.03:0),hy+s*.02,s*.1); const [el,wr]=ik(sh,T,.56,.52,V(-1,-.4,0).add(V(0,0,0)));
  el.z=s*.36; const dir=wr.clone().sub(el).normalize(), tip=wr.clone().addScaledVector(dir,.1); const arm=[cap(sh,el,.105,.075),cap(el,wr,.078,.05),cap(wr,tip,.055,.06)];
  for(let f=0;f<4;f++){const o=V(-dir.y,dir.x,0).normalize().multiplyScalar((f-1.5)*.036); arm.push(cap(tip.clone().add(o),tip.clone().addScaledVector(dir,.09).add(o).add(V(0,-.02,-s*.03)),.022,.018))}
  parts.push({k:.035,join:.03,caps:arm});
  // arm and leg bones
  for(const [a,b,r] of [[sh,el,.026],[el,wr,.02],[hp,kn,.038],[kn,an,.028]]){tube([a,a.clone().lerp(b,.5),b],r,boneM,g,8,10); M(new THREE.SphereGeometry(r*1.7,12,10),boneM,g,b.x,b.y,b.z,false)}}
 // skeleton and airway
 const spine=[hip,waist,at(waist,lean,.3,-.05),chest,neck,at(head,na,-.08,-.07)].map(p=>p.clone().add(V(-.07,0,0))); tube(spine,.028,boneM,g,60,8); new THREE.CatmullRomCurve3(spine).getSpacedPoints(26).forEach(p=>M(new THREE.SphereGeometry(.043,10,8),boneM,g,p.x,p.y,p.z,false));
 for(let i=0;i<6;i++){const c=at(waist,lean,.22+i*.085,0); const rx=.2-.012*Math.abs(i-2.5); const pts=[]; for(let a=0;a<=20;a++){const t=a/20*6.283; const p=c.clone().addScaledVector(fw(lean),Math.cos(t)*rx-.0).addScaledVector(up(lean),-.05*Math.cos(t)).add(V(0,0,Math.sin(t)*.25)); pts.push(p)} tube(pts,.011,boneM,g,40,6)}
 M(new THREE.TorusGeometry(.14,.035,10,30),boneM,g,hip.x,hip.y,0,false).rotation.x=1.2;
 M(new THREE.SphereGeometry(.17,24,18),std(0xBFE9F5,.4,{transparent:true,opacity:.35,depthWrite:false}),g,...at(head,na,.04,-.02).toArray(),false);
 const mouth=at(head,na,-.11,.17), throat=at(neck,na,.02,.04), mid=at(chest,lean,.1,.02);
 tube([mouth,at(head,na,-.1,.04),at(neck,na,.14,.03),throat,at(chest,lean,.24,.03),mid],.04,airM,g,60,14);
 for(let i=0;i<7;i++){const p=throat.clone().lerp(mid,i/7); const r=M(new THREE.TorusGeometry(.046,.01,8,20),std(0xffb3bd,.4),g,p.x,p.y,p.z,false); r.quaternion.setFromUnitVectors(V(0,0,1),mid.clone().sub(throat).normalize())}
 g.lungs=[]; for(const s of [-1,1]){tube([mid,at(chest,lean,.0,.02,s*.1)],.022,airM,g,12,10); const l=M(new THREE.SphereGeometry(1,28,20),lungM,g,...at(chest,lean,-.12,.0,s*.13).toArray(),false); l.scale.set(.11,.23,.095); l.rotation.z=-lean; g.lungs.push(l)}
 const t=tomato(g,.075); t.position.copy(throat); g.tom=t; const gl=spr(0xffd23f,.42,g,.8); gl.position.copy(throat); g.gl=gl;
 const skin=new THREE.Mesh(mesh(parts,.022),skinX); skin.renderOrder=3; g.add(skin);
 g.mouth=mouth; g.throat=throat; g.belly=at(waist,lean,.1,.2); g.head=head; return cache[k]=g}
// ---- SET A: night kitchen
const KN=grp(0); {const wall=std(0x2c3a8c,.9), floor=std(0x3a2a55,.7); box(9,6,.1,wall,KN,0,2.6,-1.6,false); box(9,.1,6,floor,KN,0,-.06,1,false);
 for(let r=0;r<12;r++)for(let i=0;i<14;i++){box(.44,.14,.03,std(rnd(r*14+i,3)>.5?0x4b4690:0x403b80,.85),KN,-3.2+i*.48+(r%2)*.24,.09+r*.17,-1.54,false)}
 box(1.3,1.7,.05,glow(0x2f5bd6),KN,.85,2.85,-1.52,false); box(1.42,.07,.1,std(0x9aa6e0,.5),KN,.85,3.72,-1.48); box(1.42,.07,.1,std(0x9aa6e0,.5),KN,.85,1.98,-1.48); for(const x of [.17,.85,1.53]) box(.06,1.75,.1,std(0x9aa6e0,.5),KN,x,2.85,-1.48); box(1.35,.05,.1,std(0x9aa6e0,.5),KN,.85,2.85,-1.48);
 M(new THREE.CircleGeometry(.14,32),glow(0xfff4c4),KN,1.25,3.45,-1.485,false); spr(0xfff0b0,.7,KN,.5).position.set(1.25,3.45,-1.45); for(let i=0;i<6;i++){const h=.25+rnd(i,7)*.45; box(.2,h,.02,glow(0x0c1446),KN,.3+i*.22,2.02+h/2,-1.49,false); for(let j=0;j<5;j++) if(rnd(i*5+j,9)>.45) box(.035,.035,.01,glow(0xffc85a),KN,.25+i*.22+(j%2)*.08,2.1+j*.08,-1.475,false)}
 // counter with tomatoes
 box(1.05,.08,.6,std(0x9a5a2e,.5),KN,-.95,1.12,-.85); box(.98,1.1,.55,std(0x1f5560,.6),KN,-.95,.55,-.87); box(.3,.03,.03,std(0xd8b46a,.3,{metalness:.8}),KN,-.95,.9,-.58);
 M(new THREE.LatheGeometry([[0,0],[.14,0],[.26,.12],[.28,.15],[.25,.14],[.13,.03],[0,.03]].map(a=>new THREE.Vector2(...a)),48),std(0xeef2ff,.15,{side:THREE.DoubleSide}),KN,-.8,1.16,-.8); for(const [x,y,z] of [[-.9,1.26,-.82],[-.74,1.26,-.76],[-.78,1.26,-.9],[-.82,1.35,-.8]]) tomato(KN,.07).position.set(x,y,z);
 // lamp
 M(new THREE.CylinderGeometry(.008,.008,1.4,8),std(0x111118,.5),KN,-1,4.1,-.7); M(new THREE.ConeGeometry(.28,.24,32,1,true),std(0xE8662A,.4,{side:THREE.DoubleSide,emissive:0x5a1c00}),KN,-1,3.32,-.7); M(new THREE.SphereGeometry(.07,16,12),glow(0xffe2a0),KN,-1,3.2,-.7,false); spr(0xffb060,1.3,KN,.45).position.set(-1,3.18,-.65)}
const chair=grp(0,KN); {const w=std(0xB4743C,.5); const b=(x,y,z,sx,sy,sz)=>box(sx,sy,sz,w,chair,x,y,z); for(const z of [-.27,.27]){b(0,.75,z,.07,1.5,.07); b(.55,.42,z,.07,.84,.07)} b(.275,.86,0,.68,.08,.66); b(0,1.5,0,.1,.13,.66); b(0,1.22,0,.05,.08,.56); b(.275,.35,-.27,.55,.04,.04); b(.275,.35,.27,.55,.04,.04); chair.position.set(.5,0,0)}
let guy=null; const show=p=>{if(guy&&guy!==p) KN.remove(guy); guy=p; KN.add(p)};
const waves=[0,1,2].map(i=>{const m=M(new THREE.TorusGeometry(.1+i*.07,.008,8,30,1.6),glow(0xcfe4ff),KN,0,0,0,false); m.rotation.z=-.8; return m});
const air=new THREE.InstancedMesh(new THREE.SphereGeometry(.016,8,6),glow(0xe8fbff),160); air.frustumCulled=false; KN.add(air);
// ---- SET B: airway section (vertical), tomato stuck
const TB=grp(20); {const wallM=std(0xC9465A,.35,{clearcoat:.7,side:THREE.DoubleSide,envMapIntensity:.8}), deep=std(0x8E1F35,.4,{side:THREE.DoubleSide,clearcoat:.5}), cart=std(0xE9E4F2,.35,{clearcoat:.5});
 M(new THREE.CylinderGeometry(.82,.82,7,64,1,true,Math.PI*.5,Math.PI),deep,TB,0,0,0,false);
 for(let i=-11;i<12;i++){const r=M(new THREE.TorusGeometry(.8,.075,16,64,Math.PI),wallM,TB,0,i*.27,0,false); r.rotation.x=-Math.PI/2; r.rotation.z=0}
 for(const s of [-1,1]){ for(const [dx,rad,m] of [[.9,.1,wallM],[1.08,.085,deep],[1.25,.11,std(0xE58A8F,.4)],[1.45,.1,wallM],[1.66,.12,deep]]){const pts=[]; for(let i=0;i<=14;i++){const y=-3.5+i*.5; pts.push(V(s*(dx+.035*Math.sin(y*3+dx*9)),y,.05))} tube(pts,rad,m,TB,90,14)}
  for(let i=-12;i<13;i++){const c=M(new THREE.CapsuleGeometry(.075,.08,6,14),cart,TB,s*.82,i*.27+.135,.08,false); c.rotation.z=s*.12} }
 box(9,9,.1,std(0x3a0e1e,.8),TB,0,0,-1.1,false)}
const bigT=tomato(TB,.66); const bub=new THREE.InstancedMesh(new THREE.SphereGeometry(.035,10,8),std(0xffffff,.1,{transparent:true,opacity:.75}),120); bub.frustumCulled=false; TB.add(bub);
// ---- SET C: brain
const BR=grp(40); const brainM=std(0xE9A6AE,.6,{clearcoat:.15,vertexColors:true}); let brainG; {brainG=new THREE.SphereGeometry(1,220,160); const p=brainG.attributes.position, v=V(0,0,0); for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i); const g=Math.sin(v.x*11+2.2*Math.sin(v.y*7+v.z*3))*Math.sin(v.y*9+2*Math.sin(v.z*8))*Math.sin(v.z*10+2*Math.sin(v.x*6)); const r=1+.085*Math.pow(1-Math.abs(g),3)-.05-(Math.abs(v.z)<.07&&v.y>0?.07:0); v.multiplyScalar(r); v.x*=1.05; v.y*=v.y<0?.55:.82; v.z*=.8; p.setXYZ(i,v.x,v.y,v.z)} brainG.computeVertexNormals(); brainG.setAttribute('color',new THREE.BufferAttribute(new Float32Array(p.count*3),3))}
const brain=M(brainG,brainM,BR,0,0,0,false); {const cb=M(new THREE.SphereGeometry(.34,40,30),std(0xC98590,.5),BR,-.62,-.5,0,false); cb.scale.set(1.15,.65,1.2); tube([V(-.25,-.4,0),V(-.2,-.75,0),V(-.3,-1.1,0)],.14,std(0xD9A0A0,.5),BR)}
let lastDark=-1; const darken=k=>{if(Math.abs(k-lastDark)<.01) return; lastDark=k; const p=brainG.attributes.position, c=brainG.attributes.color, a=new THREE.Color(1,1,1), d=new THREE.Color(0x76566a), o=new THREE.Color(); for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i); const t=Math.hypot(x-.5,y-.3,z-.4)+.12*Math.sin(x*9)*Math.sin(y*11); o.copy(a).lerp(d,cl((k*2.3-t)*3)); c.setXYZ(i,o.r,o.g,o.b)} c.needsUpdate=true};
// ---- SET D: belly close-up and hands
const BL=grp(60); const skinS=std(0xD09070,.55,{sheen:.4,sheenColor:new THREE.Color(0xff8a70),clearcoat:.08}); {const g=new THREE.PlaneGeometry(4.6,6,220,280), p=g.attributes.position; for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i); let z=.5*Math.cos(cl(x/2.3,-1,1)*1.35)-.1; z+=-.035*Math.exp(-(x*x)/.004)*cl((y+.4)/1.2)*cl((1.6-y)/.5); for(const s of [-1,1]) z+=.035*Math.exp(-Math.pow((x-s*.55)/.3,2))*cl((y+.2))*cl(1.8-y); const d=Math.hypot(x*1.25,(y+.75)); z+=-.2*Math.exp(-d*d/.008)+.05*Math.exp(-Math.pow((d-.14)/.06,2)); p.setZ(i,z)} g.computeVertexNormals(); M(g,skinS,BL,0,0,0,false).receiveShadow=false;
 const shirt=std(0x2a3f86,.85); box(3.4,1,.14,shirt,BL,0,2.55,.42); box(3.2,.09,.18,std(0x1d2c60,.8),BL,0,2.03,.45); const jean=std(0x2F4A78,.8); box(3.4,1.4,.14,jean,BL,0,-2.55,.42); box(3.3,.2,.18,std(0x233a60,.8),BL,0,-1.82,.45); const btn=M(new THREE.CylinderGeometry(.09,.09,.05,24),std(0xc9cfdc,.3,{metalness:.9}),BL,0,-1.82,.56); btn.rotation.x=Math.PI/2; box(3.3,.012,.02,std(0xc99a4a,.6),BL,0,-1.87,.55,false)}
// fist: knuckles toward viewer, thumb side against the belly, forearm from the left
const nailM=std(0xD99A90,.25,{clearcoat:.8});
const fist=grp(0,BL); {const caps=[], fingers=[]; for(let i=0;i<4;i++){const y=.3-i*.2, x1=.34-Math.abs(i-1.2)*.035; fingers.push({k:.03,join:.012,caps:[cap(V(-.12,y,.12),V(x1,y,.3),.105,.108),cap(V(x1,y,.3),V(x1+.06,y-.005,.08),.102,.09),cap(V(x1+.06,y-.005,.08),V(x1-.2,y-.01,-.02),.085,.072)]})}
 const palm={k:.12,join:.08,caps:[cap(V(-.45,.14,.06),V(-.05,.22,.12),.19,.15),cap(V(-.45,-.14,.06),V(-.05,-.2,.12),.19,.14),cap(V(-.45,0,.04),V(-.05,0,.1),.22,.17)]};
 const arm={k:.15,join:.1,caps:[cap(V(-.42,0,.05),V(-.95,-.03,.08),.22,.25),cap(V(-.95,-.03,.08),V(-2.4,-.25,.2),.25,.36)]};
 const th={k:.05,join:.06,caps:[cap(V(-.35,.3,.06),V(-.04,.42,.14),.14,.11),cap(V(-.04,.42,.14),V(.24,.45,.16),.11,.085)]};
 M(mesh([palm,arm,...fingers,th],.017),skinS,fist); const n=M(new THREE.SphereGeometry(1,20,14),nailM,fist,.21,.5,.21); n.scale.set(.085,.045,.04)}
const hold=grp(0,BL); {const fingers=[]; for(let i=0;i<4;i++){const y=.25-i*.185, x0=.6-Math.abs(i-1.3)*.03; fingers.push({k:.03,join:.01,caps:[cap(V(x0,y+.02,.34),V(.2,y,.5),.088,.082),cap(V(.2,y,.5),V(-.1,y-.012,.45),.082,.07),cap(V(-.1,y-.012,.45),V(-.27,y-.02,.36),.07,.062)]})}
 const palm={k:.14,join:.09,caps:[cap(V(.62,.2,.3),V(.85,.14,.26),.14,.18),cap(V(.6,-.27,.3),V(.85,-.14,.26),.13,.18),cap(V(.66,0,.3),V(.95,0,.22),.2,.22)]};
 const arm={k:.15,join:.1,caps:[cap(V(.9,0,.24),V(1.35,-.05,.2),.22,.25),cap(V(1.35,-.05,.2),V(2.5,-.4,.25),.25,.36)]};
 M(mesh([palm,arm,...fingers],.017),skinS,hold); for(let i=0;i<4;i++){const n=M(new THREE.SphereGeometry(1,20,14),nailM,hold,-.25,.228-i*.185,.415); n.scale.set(.075,.046,.035); n.rotation.y=-.6}}
const ring=M(new THREE.TorusGeometry(.42,.028,12,80),glow(0xFFC233),BL,0,0,.62,false);
const arrow=(par,col)=>{const g=grp(0,par); const m=glow(col); M(new THREE.CylinderGeometry(.05,.05,.55,16),m,g,0,0,0,false); M(new THREE.ConeGeometry(.14,.26,20),m,g,0,.4,0,false); return g};
const upA=arrow(BL,0xFFC233), kA=arrow(KN,0xFFC233);
// ---- lights
const key=new THREE.DirectionalLight(0xFFE8D0,2); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-3,right:3,top:4,bottom:-3,near:.5,far:16}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; const rim=new THREE.DirectionalLight(0x8fb0ff,1.2), hemi=new THREE.HemisphereLight(0xdfe6ff,0x3a2a40,.65); sc.add(key,key.target,rim,hemi); rim.position.set(62,2,-1);
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(x=>x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))), w=(s,p,k=0)=>{const a=raw[s].filter(q=>q.c.startsWith(p)); if(!a.length) throw Error('word '+s+p); return (a[k]||a[0]).t}, s0=i=>raw[i][0].t-.08;
 const t={A:0,A2:w(0,'nobody')-.15,B:s0(1),C:s0(2),P:w(2,'call')-.1,T:s0(3),F:s0(4),G:s0(5),G2:w(5,'thrust')-.1,H:s0(6),L:s0(7),O:w(7,'pop')-.15,R:s0(8),Q:s0(9),E:s0(10)};
 const K=Object.keys(t); SH=K.map((k,i)=>({k,t0:t[k],t1:i<K.length-1?t[K[i+1]]:d.dur})); SH.w=w;
 // caption phrases (words light up as spoken)
 W=[]; raw.forEach(x=>{let c=null; x.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={P:[{t:w(2,'nine'),kind:'btn'}],T:[{t:w(3,'four'),kind:'stamp'}],F:[{t:w(4,'above'),kind:'stamp'}],O:[{t:w(7,'pop'),kind:'stamp'}],E:[{t:s0(10)+.2,kind:'pop'},{t:w(10,'like'),kind:'btn'},{t:w(10,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
const look=(x,p,t,f)=>{cam.position.set(x+p[0],p[1],p[2]); cam.fov=f; cam.lookAt(x+t[0],t[1],t[2]); cam.updateProjectionMatrix(); key.position.set(x-2,4.5,3); key.target.position.set(x,1,0); key.target.updateMatrixWorld()};
let capKey='';
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, L=S.t1-S.t0, u=cl(k/L), K=S.k, w=SH.w;
 [KN,TB,BR,BL].forEach(g=>g.visible=false); chair.visible=true; chair.position.x=.5; chair.scale.set(1,1,1); waves.forEach(m=>m.visible=false); air.visible=false; kA.visible=false; upA.visible=false; ring.visible=false; fist.visible=false; hold.visible=false;
 ['tm','ph','cards'].forEach(i=>$(i).style.display='none'); ['lk','sb'].forEach(i=>$(i).style.visibility='hidden');
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,bg,at)=>{if(t<at)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=bg; tagE.style.color=bg==='#FFC233'||bg==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-at)/.22)}) rotate(-2deg)`};
 let bg=0x0b1240; ren.toneMappingExposure=1; key.intensity=2; hemi.intensity=.65;
 const under=p=>{chair.position.x=p.belly.x+.03; chair.scale.y=(p.belly.y+.02)/1.56};
 const kitchen=(p)=>{KN.visible=true; show(p); p.tom.visible=true; p.gl.visible=true; p.gl.material.opacity=.55+.3*Math.sin(t*7); p.lungs.forEach(l=>l.scale.set(.11,.23,.095))};
 const throat=(shake,f)=>{TB.visible=true; bg=0x200814; bigT.visible=true; bigT.position.set(Math.sin(t*31)*.012*shake,.05+Math.sin(t*23)*.015*shake,0); bigT.rotation.set(.35,t*.15,0); bub.visible=false; hemi.intensity=.9; key.intensity=1.7};
 if(K==='A'){throat(1); bigT.position.y=2.4*(1-io(k/.55))+.05; look(20,[lp(.5,0,u),lp(.8,.3,u),lp(7,5.6,io(u))],[0,0,0],36)}
 else if(K==='A2'){kitchen(person(.14,.3,2.55)); look(0,[lp(.8,.4,u),2.1,lp(7.6,6.6,u)],[-.05,1.85,0],36); tag('home alone','#4050b0',S.t0+.2)}
 else if(K==='B'){const c=Math.sin(t*13); kitchen(person(.34+(c>0?.14:0),.62,1.55)); const m=guy.mouth; waves.forEach((a,i)=>{a.visible=((t*4+i)%3)<2; a.position.set(m.x+.14,m.y-.05,m.z+.2)}); look(0,[lp(.6,.3,u),2,lp(6.4,6,u)],[.05,1.75,0],36); tag('can cough? cough hard','#FFC233',w(1,'cough',1))}
 else if(K==='C'){throat(.4); look(20,[0,.1,lp(5.4,4.6,u)],[0,0,0],36); tag('airway blocked','#E8172F',S.t0+.15)}
 else if(K==='P'){kitchen(person(.14,.3,2.55)); look(0,[.6,2.1,7],[0,1.9,0],36); $('ph').style.display='block'; $('ph').style.transform=`translateY(${(1-io(k/.3))*480}px)`; $('ph').querySelector('em').textContent=t>w(2,'leave')?'line open • don\'t hang up':'calling'+'.'.repeat(1+Math.floor(t*3)%3)}
 else if(K==='T'){BR.visible=true; bg=0x1d0b36; darken(io((t-w(3,'four')+.3)/1.6)); brain.rotation.y=-.35+.3*u; look(40,[0,.3,lp(8,7.2,u)],[0,-.1,0],36); $('tm').style.display='block'; const s=Math.max(0,240-Math.floor(k*14)); $('tm').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); tag('oxygen can’t wait','#E8172F',w(3,'four'))}
 else if(K==='F'||K==='G'){BL.visible=true; bg=0x14204e; hemi.intensity=.55; key.intensity=1.6; fist.visible=true; const F=K==='F'; const in_=F?io((t-w(4,'fist')+.1)/.7):1; fist.position.set(-2.6*(1-in_)-.05,lp(.55,.02,F?io((t-w(4,'just')+.1)/.6):1),.62); fist.scale.setScalar(.92);
   if(F){const at=w(4,'above'); ring.visible=t<at; ring.position.set(0,-.75,.62); ring.scale.setScalar(.55+.08*Math.sin(t*8)); look(60,[lp(.4,0,u),lp(-.2,0,u),lp(7.4,6.6,u)],[0,0,.3],36); tag('just above the belly button','#FFC233',at)}
   else{hold.visible=true; const h=io(k/.6); hold.position.set(2.6*(1-h)-.05,.02,.66); hold.scale.setScalar(.92); look(60,[0,0,lp(7,6.4,u)],[0,0,.3],36); tag('fist + other hand','#4050b0',S.t0+.5)}}
 else if(K==='G2'){const j=Math.pow(Math.max(0,Math.sin((k)*7)),2); kitchen(person(.14+(j>.4?.12:0),j>.4?.12:.3,j>.4?1.94:1.82,j>.4?'thrustIn':'thrustOut')); chair.visible=false; const b=guy.belly; kA.visible=true; kA.position.set(b.x+.62-.18*j,b.y-.25+.18*j,.5); kA.rotation.z=.7; look(0,[.5,2.05,lp(5.6,5.2,u)],[.1,1.95,0],36); tag('in and up','#FFC233',S.t0+.15)}
 else if(K==='H'){const at=w(6,'drive'), push=t<at?0:Math.abs(Math.sin((t-at)*4.6)); const st=Math.round(push*3)/3; kitchen(person(lp(.55,.92,st),.72,1.2,'chair'+st)); look(0,[lp(.2,.5,u),2.1,lp(6.6,5.8,u)],[.2,1.45,0],36); under(person(.92,.72,1.2,'chair1')); const b=guy.belly; kA.visible=true; kA.position.set(b.x+.12,b.y-.62+.14*push,.55); kA.rotation.z=0; tag('sturdy chair, no wheels','#4050b0',w(6,'sturdy')-.4)}
 else if(K==='L'){kitchen(person(.86,.72,1.2,'chairL')); under(person(.92,.72,1.2,'chair1')); const p=guy; const sq=1-.22*io(Math.sin(t*6)*.5+.5); p.lungs.forEach(l=>l.scale.set(.11*sq,.23*sq,.095*sq)); air.visible=true; const m=new THREE.Matrix4(); const a=V(p.throat.x-.12,p.throat.y-.4,0); for(let i=0;i<160;i++){const q=(t*1.6+rnd(i,3))%1; const pos=a.clone().lerp(p.throat,q); pos.x+=(rnd(i,5)-.5)*.07; pos.z=.12+(rnd(i,7)-.5)*.1; m.makeTranslation(pos.x,pos.y,pos.z); air.setMatrixAt(i,m)} air.instanceMatrix.needsUpdate=true; look(0,[lp(.9,.7,u),2.2,lp(5.4,4.9,u)],[.55,1.85,0],36)}
 else if(K==='O'){const at=w(7,'pop'); const q=io((t-at)/.9); kitchen(person(.86,.72,1.2,'chairL')); under(person(.92,.72,1.2,'chair1')); const p=guy; if(t>=at){p.tom.visible=false; p.gl.visible=false}
   if(t<at){look(0,[.7,2.2,5],[.55,1.85,0],36)} else {p.tom.visible=true; const e=p.mouth.clone().lerp(V(.6,1.55,2.4),q).add(V(q*(1-q)*1.4,q*(1-q)*.9,0)); p.tom.position.copy(q<.02?p.throat:e); p.tom.rotation.set(q*9,q*7,0); look(0,[.7,2.2,5.2],[.6,1.85,0],36); air.visible=true; const m=new THREE.Matrix4(); for(let i=0;i<160;i++){const z=(t*2+rnd(i,3))%1; m.makeTranslation(p.mouth.x+z*.8,p.mouth.y+(rnd(i,5)-.5)*.5*z,.1+(rnd(i,7)-.5)*.4*z); air.setMatrixAt(i,m)} air.instanceMatrix.needsUpdate=true; tag('out!','#5CFF9B',at+.2)}
   if(t<at) p.tom.position.copy(p.throat)}
 else if(K==='R'){const d=w(8,'doctor'); kitchen(person(.06,.16,1.55,'stand')); guy.tom.visible=false; guy.gl.visible=false; chair.visible=false; look(0,[lp(-.5,.3,u),2,lp(7,6.4,u)],[-.05,1.75,0],36); if(t<d-.3) tag('repeat until it’s out','#FFC233',S.t0+.1); else tag('then see a doctor','#5CFF9B',d-.3)}
 else if(K==='Q'){kitchen(person(.06,.38,2.12,'chest')); guy.tom.visible=true; chair.visible=false; const c=guy.lungs[1].position; const s=spr; kA.visible=true; kA.position.set(c.x+.75-.15*Math.abs(Math.sin(t*5)),c.y+.02,.5); kA.rotation.z=Math.PI/2; look(0,[.4,2.2,lp(5.4,5,u)],[.1,2,0],36); tag('pregnant: chest, not belly','#FFC233',w(9,'chest')-.3)}
 else if(K==='E'){throat(0); bigT.visible=false; hemi.intensity=.5; look(20,[0,2.4*u,8],[0,2.4*u,0],36); TB.visible=false; bg=0x101a52; $('cards').style.display='block'; [...$('cards').children].forEach((c,i)=>{const a=S.t0+.1+i*.35; if(t>=a){c.style.visibility='visible'; c.style.transform=`scale(${eb((t-a)/.25)})`} else c.style.visibility='hidden'});
   for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(10,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 sc.background=new THREE.Color(bg); ren.render(sc,cam);
 // captions
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02&&K!=='E'){const key_=c.t.toFixed(2); if(capKey!==key_){capKey=key_; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
