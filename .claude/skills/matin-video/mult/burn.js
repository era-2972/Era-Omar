// Burn sample: smooth SDF hand, steel sink, running water, thermal view (own design, XRAY LAB)
var D; const V=(x,y,z)=>new THREE.Vector3(x,y,z), cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lp=(a,b,k)=>a+(b-a)*k, io=k=>{k=cl(k);return k*k*(3-2*k)}, eb=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const $=i=>document.getElementById(i);
const ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,preserveDrawingBuffer:true}); ren.setPixelRatio(3); ren.setSize(360,640,false); ren.shadowMap.enabled=true; ren.shadowMap.type=THREE.PCFSoftShadowMap; ren.toneMapping=THREE.ACESFilmicToneMapping; ren.toneMappingExposure=.98;
const sc=new THREE.Scene(), cam=new THREE.PerspectiveCamera(36,360/640,.1,40);
// environment for reflections
{const e=new THREE.Scene(); e.background=new THREE.Color(0x3a4050); const p=(w,h,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide})); m.position.set(x,y,z); m.lookAt(0,0,0); e.add(m)}; p(6,3,0,6,2,0xffffff,3); p(2,6,-6,2,1,0xbfd4ff,2); p(2,6,6,3,-1,0xffe3c4,1.6); p(8,2,0,1,-7,0xffffff,.8); p(10,10,0,-6,0,0x6a5a50,.6); const g=new THREE.PMREMGenerator(ren); sc.environment=g.fromScene(e,.03).texture}
// ---- hand: smooth union of capsules -> surface nets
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
const BC=V(.02,.14,.16);
const nz=(x,y,z)=>{const s=Math.sin; return (s(x*9.1+s(z*7.3))*s(z*8.7+s(y*11))+.5*s(x*21+z*3)*s(z*19-y*9)+.25*s(x*47)*s(z*43))/1.75};
const burnW=(x,y,z)=>{if(y<0) return 0; const d=Math.hypot((x-BC.x)*1.05,(z-BC.z)*.82)+.1*nz(x*.8,y,z*.8); return io((.4-d)/.26)};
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
 const n=pos.length/3, col=new Float32Array(n*3), bw=new Float32Array(n), c=new THREE.Color(), skin=new THREE.Color(0xBC7C5B), light=new THREE.Color(0xCD906D), dark=new THREE.Color(0x9E5E43), pink=new THREE.Color(0xC96A55), red=new THREE.Color(0xC22B24), hot=new THREE.Color(0xE0604A);
 for(let i=0;i<n;i++){const x=pos[3*i],y=pos[3*i+1],z=pos[3*i+2]; const a=nz(x*1.3,y*1.3,z*1.3), b=nz(x*3.1+2,y*3.1,z*3.1); c.copy(skin); c.lerp(a>0?light:dark,Math.abs(a)*.55); if(y<-.05) c.lerp(light,cl((-.05-y)/.2)*.7);
  let kn=0; for(let q=0;q<4;q++){kn=Math.max(kn,Math.exp(-(Math.pow((x-FG[q][0][0])/.09,2)+Math.pow((z-FG[q][0][2])/.08,2)))); for(const j of [1,2]) kn=Math.max(kn,.8*Math.exp(-(Math.pow((x-FG[q][j][0])/.09,2)+Math.pow((z-FG[q][j][2])/.055,2))))} if(y>0)c.lerp(pink,kn*.6); c.lerp(pink,Math.max(0,b)*.25);
  const w=burnW(x,y,z); bw[i]=w; if(w>0){c.lerp(red,cl(w*1.15)*.82); c.lerp(hot,cl(nz(x*4,y*4,z*4))*w*.5); c.lerp(dark,cl(-nz(x*6+5,y*6,z*6))*w*.35); c.lerp(light,cl((nz(x*9,y*9+3,z*9)-.45)*2.5)*w*.6)} col.set([c.r,c.g,c.b],3*i)}
 g.setAttribute('color',new THREE.BufferAttribute(col,3)); g.setAttribute('burn',new THREE.BufferAttribute(bw,1)); return g}
const HG=surface();
const skinM=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.52,clearcoat:.12,clearcoatRoughness:.4,sheen:.35,sheenColor:new THREE.Color(0xff8a70),sheenRoughness:.6,envMapIntensity:.45});
const wet={value:0};
skinM.onBeforeCompile=s=>{s.uniforms.wet=wet; s.vertexShader='attribute float burn; varying float vB; varying vec3 vP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position; vB=burn;');
 s.fragmentShader=`varying float vB; varying vec3 vP; uniform float wet;
 float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float hgt(vec3 p){return .55*vn(p*42.)+.3*vn(p*95.)+.45*vn(vec3(p.x*24.,p.y*24.,p.z*55.))+vB*1.3*vn(p*19.);}
 `+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 { vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); float H=hgt(vP)*.0042; vec3 r1=cross(sy,normal), r2=cross(normal,sx); float det=dot(sx,r1); vec3 gr=sign(det)*(dFdx(H)*r1+dFdy(H)*r2); normal=normalize(abs(det)*normal-gr); }`)
 .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.9+.2*vn(vP*30.);')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor-vB*.28-wet*.3+.14*(vn(vP*60.)-.5),.08,1.);')};
// thermal
const thU={cool:{value:0},tm:{value:0}};
const thM=new THREE.ShaderMaterial({uniforms:thU,toneMapped:false,vertexShader:'attribute float burn; varying float vB; varying vec3 vP; varying vec3 vN; void main(){vB=burn; vP=position; vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float cool,tm; varying float vB; varying vec3 vP; varying vec3 vN;
 vec3 pal(float t){vec3 c=mix(vec3(.04,.05,.25),vec3(.29,.08,.55),smoothstep(0.,.25,t)); c=mix(c,vec3(.72,.1,.55),smoothstep(.25,.45,t)); c=mix(c,vec3(1.,.38,.1),smoothstep(.48,.68,t)); c=mix(c,vec3(1.,.86,.2),smoothstep(.68,.85,t)); return mix(c,vec3(1.,1.,.94),smoothstep(.85,1.,t));}
 void main(){float n=sin(vP.x*13.+sin(vP.z*9.+tm))*sin(vP.z*11.-tm*.7); float d=length(vec2(vP.x-.02,(vP.z-.16)*.8)); float halo=exp(-d*d*5.5)*step(-.05,vP.y);
 float t=.36+.06*n+.3*halo+.55*vB; float r=cool*1.15; float k=smoothstep(r,r-.35,d)*step(.001,cool); t=mix(t,.13+.04*n+vB*.12*(1.-cool),k);
 t*=.82+.18*abs(vN.z); gl_FragColor=vec4(pal(clamp(t,0.,1.)),1.);}`});
const hand=new THREE.Group(); sc.add(hand); const skinMesh=new THREE.Mesh(HG,skinM); skinMesh.castShadow=skinMesh.receiveShadow=true; hand.add(skinMesh);
// nails
const nails=[]; {const nm=new THREE.MeshPhysicalMaterial({color:0xD79385,roughness:.22,clearcoat:.8,clearcoatRoughness:.15,envMapIntensity:.7});
 const add=(a,b,r)=>{const A=V(...a),B=V(...b), d=B.clone().sub(A).normalize(), up=V(0,1,0).sub(d.clone().multiplyScalar(d.y)).normalize(), side=up.clone().cross(d).normalize(); const c=A.clone().lerp(B,.68);
  // march up to the skin surface
  let s=0; while(field(c.x+up.x*s,c.y+up.y*s,c.z+up.z*s)<0&&s<.3) s+=.002;
  const g=new THREE.SphereGeometry(1,28,20); const m=new THREE.Mesh(g,nm); m.scale.set(r*.66,r*.22,r*1.05); m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side,up,d)); m.position.copy(c).addScaledVector(up,s-r*.13); m.castShadow=true; hand.add(m); nails.push(m)};
 FG.forEach(f=>add(f[2],f[3],f[4][3]*1.05)); add(TH[2],TH[3],.098)}
// ---- sink, tap, wall
const kit=new THREE.Group(); sc.add(kit);
const steel=new THREE.MeshStandardMaterial({color:0xB9C0C8,metalness:.95,roughness:.34}), chrome=new THREE.MeshStandardMaterial({color:0xE8ECF2,metalness:1,roughness:.08});
const mesh=(g,m,x=0,y=0,z=0)=>{const a=new THREE.Mesh(g,m); a.position.set(x,y,z); a.castShadow=a.receiveShadow=true; kit.add(a); return a};
const flo=mesh(new THREE.PlaneGeometry(4.2,5.2),steel,0,-1.15,.5); flo.rotation.x=-Math.PI/2;
for(const s of [-1,1]) mesh(new THREE.BoxGeometry(.18,1.2,5.2),steel,s*2.0,-.6,.5);
mesh(new THREE.BoxGeometry(4.2,1.2,.18),steel,0,-.6,-1.95);
mesh(new THREE.BoxGeometry(5.6,.14,.75),new THREE.MeshStandardMaterial({color:0xD8D2C8,roughness:.4}),0,.02,-2.4);
const dr=mesh(new THREE.CylinderGeometry(.3,.3,.03,40),chrome,.55,-1.13,-.6); mesh(new THREE.CylinderGeometry(.2,.2,.032,40),new THREE.MeshStandardMaterial({color:0x20242a,metalness:.6,roughness:.5}),.55,-1.128,-.6);
{const c=document.createElement('canvas'); c.width=c.height=512; const x=c.getContext('2d'); x.fillStyle='#8e969f'; x.fillRect(0,0,512,512); for(let i=0;i<4;i++)for(let j=0;j<4;j++){const g=x.createLinearGradient(i*128,j*128,i*128+128,j*128+128); g.addColorStop(0,'#eef1f4'); g.addColorStop(1,'#d5dae0'); x.fillStyle=g; x.fillRect(i*128+3,j*128+3,122,122)} const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(3,2); const w=mesh(new THREE.PlaneGeometry(9,5),new THREE.MeshStandardMaterial({map:t,roughness:.18,envMapIntensity:.5}),0,2.4,-2.78)}
{const path=new THREE.CatmullRomCurve3([V(0,0,-2.35),V(0,1.2,-2.35),V(0,1.82,-2.0),V(0,2.0,-1.1),V(0,1.9,-.2),V(0,1.62,.12),V(0,1.45,.15)]); mesh(new THREE.TubeGeometry(path,80,.13,28),chrome); mesh(new THREE.CylinderGeometry(.165,.165,.18,32),chrome,0,1.45,.15); mesh(new THREE.CylinderGeometry(.22,.25,.16,32),chrome,0,.14,-2.35); const lv=mesh(new THREE.CapsuleGeometry(.05,.5,8,16),chrome,.3,.55,-2.35); lv.rotation.z=-1.1}
// ---- water
const wU={tm:{value:0},op:{value:1},blue:{value:0}};
const waterM=new THREE.ShaderMaterial({uniforms:wU,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,
 vertexShader:'uniform float tm; varying vec2 vU; varying vec3 vN; varying vec3 vV; void main(){vU=uv; vec3 p=position; float w=sin(p.y*19.+tm*31.)*.006+sin(p.y*37.+tm*53.+uv.x*12.)*.004; p.x+=normal.x*w; p.z+=normal.z*w; vec4 m=modelViewMatrix*vec4(p,1.); vV=-m.xyz; vN=normalMatrix*normal; gl_Position=projectionMatrix*m;}',
 fragmentShader:'uniform float tm,op,blue; varying vec2 vU; varying vec3 vN; varying vec3 vV; void main(){float f=1.-abs(dot(normalize(vN),normalize(vV))); float s=sin(vU.x*44.+sin(vU.y*9.+tm*6.)*2.)*.5+.5; float st=pow(s,7.)*(.6+.4*sin(vU.y*26.+tm*38.+vU.x*19.)); vec3 c=mix(vec3(.72,.86,.95),vec3(1.),f+st); c=mix(c,vec3(.16,.55,.95),blue); float a=(.13+.6*pow(f,2.)+.4*st)*op; a=mix(a,.82*op,blue); gl_FragColor=vec4(c,a);}'});
const water=new THREE.Group(); sc.add(water); let HITY=.2; {let y=.6; while(field(.0,y,.16)>0&&y>-.2) y-=.004; HITY=y}
const H=1.38-HITY, stream=new THREE.Mesh(new THREE.CylinderGeometry(.085,.064,H,40,60,true),waterM); stream.position.set(0,HITY+H/2,.155); water.add(stream);
const dropM=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:.03,transparent:true,opacity:.42,envMapIntensity:1.6,clearcoat:1});
const DR=[]; for(let i=0;i<90;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),dropM); water.add(m); DR.push(m)}
const rings=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1,.06,8,48),dropM); m.rotation.x=-Math.PI/2; water.add(m); return m});
// beads of water resting on skin
const beads=[]; for(let i=0;i<70;i++){const hs=k=>{const v=Math.sin(i*k)*43758.5453; return v-Math.floor(v)}; const a=hs(12.9)*6.283, r=.1+.5*Math.sqrt(hs(78.2)); const x=BC.x+Math.cos(a)*r*.8, z=BC.z+Math.sin(a)*r; let y=.5; while(field(x,y,z)>0&&y>-.3) y-=.004; if(y<-.25) continue; const m=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),dropM); const s=.005+.013*hs(3.7)*hs(9.1)*1.6; m.scale.set(s,s*.5,s*1.2); m.position.set(x,y+s*.15,z); hand.add(m); beads.push(m)}
// ---- lights
const key=new THREE.DirectionalLight(0xFFF1DE,2.4); key.position.set(-2.2,3.6,1.6); key.castShadow=true; key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:.5,far:10}); key.shadow.bias=-.0004; key.shadow.normalBias=.012; key.shadow.radius=5; const rim=new THREE.DirectionalLight(0xBBD6FF,1.5); rim.position.set(2.5,1.8,-2); const hemi=new THREE.HemisphereLight(0xffffff,0x5a4a44,.55); sc.add(key,rim,hemi); sc.background=new THREE.Color(0x1a1f2a);
// ---- timeline
let W=[],T={};
window.setup=d=>{const s=d.scenes.map(x=>({...x,raw:x.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))})); const w=(i,p)=>s[i].raw.find(q=>q.c.startsWith(p)).t;
 T={butter:w(0,'butter'),paste:w(0,'toothpaste'),th:s[1].raw[0].t-.12,wat:s[2].raw[0].t-.1,run:w(2,'running'),twenty:w(2,'twenty'),dur:d.dur};
 W=[]; s.forEach(x=>{let c=null; x.raw.forEach(q=>{const len=c?(c.w+' '+q.w).length:0; if(!c||c.e!==!!q.e||len>(q.e?15:12)||/[.,?!]$/.test(c.w)){c={w:q.w,t:q.t,e:!!q.e};W.push(c)} else c.w+=' '+q.w})}); W.forEach((c,i)=>{c.w=c.w.replace(/[.,]$/,'');c.t1=W[i+1]?W[i+1].t:d.dur});
 D={scenes:[{t0:0,els:[{t:T.butter,kind:'stamp'},{t:T.paste,kind:'stamp'}]},{t0:T.th,els:[]},{t0:T.wat,els:[{t:T.twenty,kind:'stamp'}]}]}};
const lookAt=(p,t,f)=>{cam.position.copy(p); cam.fov=f; cam.lookAt(t); cam.updateProjectionMatrix()};
function thermalOn(on){kit.visible=!on; skinMesh.material=on?thM:skinM; nails.concat(beads).forEach(m=>m.visible=!on); sc.background.set(on?0x040620:0x1a1f2a); ren.toneMapping=on?THREE.NoToneMapping:THREE.ACESFilmicToneMapping}
function flow(t,on){water.visible=on>0; if(!on) return; const g=io((t-T.wat)/.28); stream.scale.y=Math.max(.001,g); stream.position.y=1.38-H*g/2; const hit=g>.98;
 DR.forEach((m,i)=>{m.visible=hit; const r=(i*.6180339)%1, a=i*2.399, p=(t*(1.7+r*1.3)+r)%1; const R=.07+p*(.2+.38*((i*.317)%1)); m.position.set(Math.cos(a)*R, HITY+.02+Math.sin(Math.PI*p)*(.05+.22*((i*.713)%1))-p*p*.18, .155+Math.sin(a)*R); const s=(.006+.018*((i*.531)%1))*(1-p*.6); m.scale.set(s,s*1.4,s)});
 rings.forEach((m,i)=>{m.visible=hit; const p=(t*2.2+i/3)%1; m.position.set(0,HITY+.004-p*.02,.155); const s=.075+p*.15; m.scale.set(s,s,s*.12*(1-p)+.004)})}
window.draw=t=>{const th=t>=T.th&&t<T.wat+1.25, wat=t>=T.wat; wU.tm.value=t; thU.tm.value=t;
 const cool=wat?.75*io((t-T.wat-.35)/.85)+.25*io((t-T.twenty)/1):0; thU.cool.value=cool; wet.value=wat?io((t-T.wat)/.5):0;
 flow(t,wat?1:0); const thermal=th; thermalOn(thermal); wU.blue.value=thermal?1:0; if(thermal){DR.concat(rings).forEach(m=>m.visible=false)} beads.forEach((m,i)=>m.visible=!thermal&&wat&&t>T.wat+.3+(i%11)*.05);
 const breathe=Math.sin(t*2.1)*.008; hand.position.y=breathe; let sh=0;
 if(t<T.th){const u=io(t/T.th); lookAt(V(lp(.5,.02,u),lp(3.6,3.05,u),lp(3.7,2.6,u)),V(lp(-.12,-.11,u),0,lp(.02,.08,u)),lp(36,34,u))}
 else if(t<T.wat){const u=io((t-T.th)/(T.wat-T.th)); lookAt(V(.05,lp(4.1,3.55,u),lp(1.45,1.3,u)),V(-.04,0,lp(.14,.12,u)),34)}
 else if(thermal){lookAt(V(.05,3.75,1.6),V(-.04,.05,.1),35)}
 else {const u=io((t-T.wat-1.25)/(T.dur-T.wat-1.25)); lookAt(V(lp(-1.35,-.7,u),lp(2.55,2.25,u),lp(3.0,2.65,u)),V(0,lp(.42,.32,u),lp(.05,.1,u)),lp(37,34,u))}
 ren.render(sc,cam);
 $('th').style.display=thermal?'block':'none'; $('bar').style.display=thermal?'block':'none'; document.querySelectorAll('.br').forEach(e=>e.style.display=thermal?'block':'none');
 const cut=[T.th,T.wat+1.25].map(c=>(t-c+.12)/.24).find(k=>k>0&&k<1); const ln=$('ln'); ln.style.display=cut!==undefined?'block':'none'; if(cut!==undefined) ln.style.top=(cut*640)+'px';
 for(const [id,at] of [['n1',T.butter],['n2',T.paste]]){const e=$(id), p=(t-at+.05)/.22; e.style.visibility=p>0&&t<T.th?'visible':'hidden'; e.style.transform=`scale(${eb(p)}) rotate(${id==='n1'?-4:3}deg)`}
 const m=$('tm'); m.style.display=t>T.twenty-.1?'block':'none'; if(t>T.twenty-.1){const mm=20*io((t-T.twenty)/1.5), s=Math.floor(mm*60); m.firstChild.textContent='⏱ '+String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); m.firstChild.style.display='inline-block'; m.firstChild.style.transform=`scale(${eb((t-T.twenty+.1)/.25)})`}
 const c=W.filter(q=>t>=q.t-.04).pop(), e=document.querySelector('#cap span'); if(c&&t<Math.min(c.t1,c.t+1.6)){e.style.visibility='visible';e.textContent=c.w;e.className=c.e?'e':'';e.style.transform=`scale(${.72+.28*eb((t-c.t+.04)/.14)})`}else e.style.visibility='hidden'};
