// Smelly feet, flat cartoon (own design), XRAY LAB
var D; const $=id=>document.getElementById(id), cv=$('c'), x=cv.getContext('2d');
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lp=(a,b,u)=>a+(b-a)*cl(u), io=u=>{u=cl(u);return u*u*(3-2*u)}, eb=u=>{u=cl(u);const s=1.9;u-=1;return u*u*((s+1)*u+s)+1};
const rnd=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453; return v-Math.floor(v)};
const INK='#101436';
// ---- primitives (logical 360x640)
const at=(px,py,s,r,fn)=>{x.save(); x.translate(px,py); x.rotate(r||0); x.scale(s,s); fn(); x.restore()};
const path=(d,fill,stroke=INK,lw=4)=>{const p=new Path2D(d); if(fill){x.fillStyle=fill; x.fill(p)} if(stroke){x.strokeStyle=stroke; x.lineWidth=lw; x.lineJoin=x.lineCap='round'; x.stroke(p)} return p};
const circ=(px,py,r,fill,stroke,lw=4)=>{x.beginPath(); x.arc(px,py,Math.max(0,r),0,7); if(fill){x.fillStyle=fill; x.fill()} if(stroke){x.strokeStyle=stroke; x.lineWidth=lw; x.stroke()}};
const rr=(px,py,w,h,r,fill,stroke,lw=4)=>{x.beginPath(); x.roundRect(px,py,w,h,r); if(fill){x.fillStyle=fill; x.fill()} if(stroke){x.strokeStyle=stroke; x.lineWidth=lw; x.stroke()}};
const text=(s,px,py,size,col,align='center')=>{x.font=`900 ${size}px MS`; x.textAlign=align; x.textBaseline='middle'; x.fillStyle=col; x.fillText(s,px,py)};
const glow=(px,py,r,col,a)=>{const g=x.createRadialGradient(px,py,0,px,py,r); g.addColorStop(0,`rgba(${col},${a})`); g.addColorStop(1,`rgba(${col},0)`); x.fillStyle=g; x.fillRect(px-r,py-r,2*r,2*r)};
// ---- background
function room(t,top='#111846',bot='#232a66',floorY=470,floor='#161a45'){const g=x.createLinearGradient(0,0,0,640); g.addColorStop(0,top); g.addColorStop(1,bot); x.fillStyle=g; x.fillRect(0,0,360,640);
 for(let i=0;i<60;i++) circ(rnd(i,1)*360,rnd(i,2)*floorY,.6+rnd(i,3)*1.2,`rgba(190,205,255,${.15+.25*Math.abs(Math.sin(t*2+i))})`);
 x.fillStyle=floor; x.fillRect(0,floorY,360,640-floorY); x.fillStyle='#ffffff14'; x.fillRect(0,floorY,360,3)}
const fumes=(px,py,t,s=1,a=1)=>{for(let k=-1;k<2;k++){x.beginPath(); for(let i=0;i<=26;i++){const u=i/26; const X=px+k*34*s+Math.sin(u*9-t*5+k*2)*13*s*u, Y=py-u*130*s; i?x.lineTo(X,Y):x.moveTo(X,Y)} x.strokeStyle=`rgba(183,232,70,${.75*a})`; x.lineWidth=9*s; x.lineCap='round'; x.stroke()} glow(px,py-60*s,95*s,'183,232,70',.3*a)};
// ---- sneaker (side view, toe to the right), about 240x130
function sneaker(px,py,s=1,r=0,col='#E8483F',open=true){at(px,py,s,r,()=>{
 path('M-112,28 C-118,58 -108,66 -80,66 L96,66 C120,66 128,52 122,36 L-112,28 Z','#F4F1EA');
 path('M-110,34 C-116,-6 -108,-46 -84,-58 C-70,-64 -52,-40 -28,-34 C-12,-30 -4,-40 6,-36 C34,-4 66,4 92,10 C114,16 126,28 122,40 L-108,44 Z',col);
 path('M80,8 C108,14 126,26 122,40 L70,42 C68,28 72,16 80,8 Z','#F4F1EA');
 path('M-108,6 C-84,2 -74,22 -76,43','none','#ffffff88',5);
 if(open) path('M-84,-57 C-70,-44 -44,-32 -28,-34 C-44,-50 -68,-64 -84,-57 Z','#3a1220');
 for(let i=0;i<4;i++){const X=-12+i*17, Y=-27+i*9; path(`M${X},${Y} l20,-10`,null,'#fff',6)}
 path('M-60,66 v-6 M-30,66 v-6 M0,66 v-6 M30,66 v-6 M60,66 v-6',null,'#b9b4a8',4)})}
// ---- sock
function sock(px,py,s,col,stripe='#fff'){at(px,py,s,0,()=>{const p=path('M-24,-60 L22,-60 L22,6 C22,18 30,24 46,28 C66,34 68,62 42,64 L16,64 C-12,62 -24,44 -24,20 Z',col);
 x.save(); x.clip(p); x.fillStyle=stripe; x.fillRect(-30,-46,70,9); x.fillRect(-30,-30,70,5); x.restore(); path('M-24,-60 L22,-60',null,INK,4)})}
// ---- bare foot, side view, toes to the right, about 230x190 (leg goes up)
const SKIN='#E6A983', SKIN2='#C98766';
function foot(px,py,s=1){at(px,py,s,0,()=>{
 path('M-62,-150 C-58,-90 -54,-40 -66,-6 C-86,22 -82,58 -50,62 C-20,66 0,48 30,50 C50,52 62,62 88,62 C106,62 120,58 122,44 C124,30 112,24 98,24 C70,20 34,-2 12,-34 C2,-60 4,-104 8,-150 Z',SKIN);
 path('M86,30 C90,14 104,14 108,28',SKIN2,INK,3); path('M70,24 C74,8 90,8 94,26',SKIN2,INK,3); path('M98,24 C86,26 80,34 82,42 C86,58 108,60 120,48 C126,36 116,24 98,24 Z',SKIN); path('M104,29 c10,0 13,6 12,12 c-8,3 -15,0 -16,-6 Z','#F7D3C4',SKIN2,2.5);
 path('M84,62 C82,52 86,46 96,44',null,SKIN2,3); path('M-30,-10 c-8,10 -6,24 4,30',null,SKIN2,4);
 rr(-70,-190,86,52,8,'#3C5A9E',INK); path('M-66,-148 h78',null,'#8fa8e0',3)})}
// ---- bacteria
function bug(px,py,s,t,o={}){const {col='#8BE04E',mouth='smile',hat=false}=o; at(px,py,s,Math.sin(t*3+px)*.08,()=>{
 for(let i=0;i<10;i++){const a=i*.628+Math.sin(t*4+i)*.12; path(`M${Math.cos(a)*24},${Math.sin(a)*24} L${Math.cos(a)*36},${Math.sin(a)*36}`,null,col,5); circ(Math.cos(a)*36,Math.sin(a)*36,4,col)}
 circ(0,0,28,col,INK); circ(-9,-9,9,'#ffffff55');
 for(const e of [-10,10]){circ(e,-4,7.5,'#fff',INK,2); circ(e+1.5,-3,3.4,INK)}
 if(mouth==='smile') path('M-10,10 Q0,20 10,10',null,INK,3.5); else path('M-9,11 Q0,26 9,11 Z','#7a1230',INK,3);
 if(hat){path('M-20,-24 L20,-24 L14,-40 L-14,-40 Z','#FFC233',INK,3)}})}
const drop=(px,py,s,face=false)=>at(px,py,s,0,()=>{path('M0,-62 C26,-24 44,0 44,22 C44,50 24,64 0,64 C-24,64 -44,50 -44,22 C-44,0 -26,-24 0,-62 Z','#8fd6ff',INK,4); path('M-28,20 C-28,4 -18,-10 -10,-22',null,'#ffffffcc',7); if(face){for(const e of [-13,13]){circ(e,14,5,INK)} path('M-9,32 Q0,39 9,32',null,INK,3.5)}});
const cheese=(px,py,s)=>at(px,py,s,0,()=>{path('M-72,26 L-72,-12 L62,-40 L72,-6 L72,26 Z','#FFCB3D'); path('M-72,-12 L62,-40 L72,-6 Z','#FFE07A'); for(const [a,b,r] of [[-42,8,10],[2,2,13],[44,10,8],[18,-22,5]]) circ(a,b,r,'#E09A12')});
// isovaleric acid: (CH3)2CH-CH2-COOH
const mol=(px,py,s,t)=>at(px,py,s,Math.sin(t*2)*.1,()=>{const P={c1:[-58,-30],c2:[-58,30],c3:[-28,0],c4:[6,-18],c5:[38,2],o1:[40,42],o2:[72,-16]};
 for(const [a,b] of [['c1','c3'],['c2','c3'],['c3','c4'],['c4','c5'],['c5','o2']]) path(`M${P[a]} L${P[b]}`,null,'#d8e4ff',6); for(const d of [-5,5]) path(`M${P.c5[0]+d},${P.c5[1]} L${P.o1[0]+d},${P.o1[1]}`,null,'#d8e4ff',4);
 for(const k in P) circ(P[k][0],P[k][1],k[0]==='o'?14:13,k[0]==='o'?'#FF5A5A':'#B7E846',INK,3)});
const bigX=(px,py,s)=>at(px,py,s,0,()=>{path('M-30,-30 L30,30 M30,-30 L-30,30',null,'#fff',22); path('M-30,-30 L30,30 M30,-30 L-30,30',null,'#ff2740',13)});
const check=(px,py,s)=>at(px,py,s,0,()=>{circ(0,0,30,'#5CFF9B',INK); path('M-13,1 L-3,12 L15,-10',null,INK,8)});
const bubbles=(px,py,t,n=34,w=190)=>{for(let i=0;i<n;i++){const X=px+(rnd(i,4)-.5)*w, Y=py+(rnd(i,5)-.5)*38+Math.sin(t*3+i)*3; circ(X,Y,6+rnd(i,6)*12,'#f4fbff','#9cc7ee',2); circ(X-3,Y-3,2.5,'#bfe2ff')}};
// ---- scenes
const scenes={
 A(t,k,u){room(t); const s=lp(1.15,1.3,u); rr(60,452,240,26,12,'#7a2740',INK); fumes(150,368,t,1.1,io(k/.5)); sneaker(180,390,s); bug(62,318,.55*eb((k-.7)/.3),t,{mouth:'o'}); bug(302,292,.45*eb((k-1)/.3),t)},
 B(t,k,u){room(t,'#10204d','#1d3a78'); rr(72,430,216,100,24,'#cfe4ff',INK); foot(170,385,1.05); bubbles(180,440,t); rr(122,190,116,40,20,'#0b1020',null); text('DIRT?',180,211,20,'#fff'); if(k>.7) bigX(246,190,eb((k-.7)/.25)*.8)},
 C(t,k,u){room(t); glow(180,330,170,'120,200,255',.35); drop(180,330+Math.sin(t*2)*6,1.6*eb(k/.4),true); if(k>.9){const s=eb((k-.9)/.25); at(180,185,s,-.04,()=>{rr(-86,-22,172,44,14,'#0b1020','#5CFF9B',3); text('SMELL: ~0',0,1,20,'#5CFF9B')})}},
 D(t,k,u){room(t,'#1a1040','#3a1f5e',440,'#2a1548'); x.fillStyle='#ffd89a22'; x.beginPath(); x.moveTo(150,150); x.lineTo(40,440); x.lineTo(320,440); x.lineTo(210,150); x.fill(); rr(150,140,60,16,8,'#FFC233',INK);
  drop(180,356,1.05); rr(30,420,300,30,10,'#8a4a2c',INK); rr(60,450,18,60,4,'#6d3820',INK); rr(282,450,18,60,4,'#6d3820',INK);
  [[78,372,1],[282,372,1],[104,288,.75],[258,282,.75]].forEach(([a,b,s],i)=>{const q=eb((k-i*.15)/.35); bug(a,b+Math.sin(t*5+i)*3,s*q,t,{mouth:i%2?'o':'smile'}); if(q>0){const d=a<180?1:-1; path(`M${a+d*24},${b+6} Q${180-d*60},${b-10} ${180-d*(30-i*3)},${b>330?350:318}`,null,i%2?'#FF6FAE':'#FFC233',5)}})},
 E(t,k,u){room(t,'#0f2140','#163a5c',480,'#0f1f3a'); rr(104,250,152,200,30,'#C9713F',INK); rr(122,268,116,34,10,'#8f4a26',null); text('BACTERIA LAB',180,286,12,'#ffe0c0'); circ(180,362,40,'#bfe8ff',INK); for(let i=0;i<6;i++) circ(160+rnd(i,2)*40,390-((t*40+rnd(i,3)*60)%56),4,'#fff');
  rr(34,292,70,22,6,'#9aa7c8',INK); drop(52,250,.45); text('LEUCINE',68,336,13,'#9fd8ff'); path('M256,400 h56 v34',null,'#9aa7c8',18); if(k>.8){for(let i=0;i<4;i++){const p=((t*.6)+i/4)%1; mol(300-p*40,430-p*240,.28,t+i)}}
  bug(126,468,.7,t,{hat:true}); bug(238,468,.7,t,{hat:true,mouth:'o'}); if(k>1.6){rr(64,196,232,36,18,'#0b1020',null); text('ISOVALERIC ACID',180,215,17,'#B7E846')}},
 F(t,k,u){room(t,'#26103a','#55203f',450,'#3b1530'); rr(20,440,320,22,8,'#f4f1ea',INK); at(180,424,1,0,()=>{x.beginPath(); x.ellipse(0,0,128,26,0,0,7); x.fillStyle='#fff'; x.fill(); x.strokeStyle=INK; x.lineWidth=4; x.stroke()}); cheese(180,388,1.25); fumes(180,340,t,.8,.8);
  for(const a of [34,326]){rr(a-6,340,12,96,4,'#f4f1ea',INK); at(a,322+Math.sin(t*9+a)*2,1,0,()=>path('M0,-18 C12,-2 10,12 0,14 C-10,12 -12,-2 0,-18 Z','#FFB02E',INK,2))}
  mol(180,206,.75*eb(k/.4),t); bug(72,268,.6,t,{mouth:'o'}); bug(292,262,.6,t)},
 G(t,k,u){room(t,'#0d1236','#1b2158',540); at(180,360,lp(1.5,1.62,u),0,()=>{path('M-112,-40 C-112,-100 -20,-110 0,-60 C30,-30 70,-20 100,-4 C132,14 126,76 90,80 L-86,80 C-112,78 -118,50 -112,-40 Z','#7a2c2c'); path('M-96,-38 C-94,-82 -28,-90 -14,-50 C16,-12 68,-8 88,6 C112,22 108,58 84,62 L-80,62 C-96,60 -100,40 -96,-38 Z','#33101c',null)});
  for(let i=0;i<14;i++) drop(75+rnd(i,2)*200,300+((rnd(i,3)*150+t*30)%170),.09);
  [[100,330],[160,412],[240,420],[132,268],[262,372]].forEach(([a,b],i)=>bug(a+Math.sin(t*3+i)*10,b+Math.abs(Math.sin(t*6+i*2))*-14,.55*eb((k-i*.12)/.3),t,{mouth:i%2?'o':'smile',col:i%2?'#8BE04E':'#FF6FAE'}));
  at(304,222,1,0,()=>{rr(-12,-58,24,92,12,'#fff',INK); circ(0,42,21,'#ff4d4d',INK); rr(-5,lp(20,-40,k/1.5),10,lp(20,80,k/1.5),5,'#ff4d4d',null)}); text('WARM + DAMP',150,206,20,'#FFC233')},
 H(t,k,u){room(t,'#0e2a4a','#15486b',500,'#0d2440'); rr(56,440,248,88,26,'#cfe4ff',INK); foot(170,385,1.12); bubbles(186,452,t,30,210); at(286,250+Math.sin(t*3)*5,1,.1,()=>{rr(-28,-34,56,80,12,'#5CFF9B',INK); rr(-10,-52,20,18,4,'#fff',INK); text('ANTI',0,-6,13,INK); text('BAC',0,12,13,INK)})},
 H2(t,k,u){room(t,'#0e2a4a','#15486b',500,'#0d2440'); const sw=Math.sin(t*8)*9;
  // bare foot seen from above: five separate toes, big toe on the left
  const toe=(x1,y1,x2,y2,w)=>{path(`M${x1},${y1} L${x2},${y2}`,null,INK,w+9); path(`M${x1},${y1} L${x2},${y2}`,null,SKIN,w)};
  const T=[[138,350,112,262,52],[176,330,174,252,32],[206,334,212,266,30],[232,344,246,284,28],[254,360,276,310,26]];
  T.forEach(q=>toe(...q));
  path('M106,352 C108,322 150,318 180,322 C220,322 264,334 270,366 C272,420 236,450 232,500 L232,640 L142,640 L142,500 C136,450 104,408 106,352 Z',SKIN);
  T.forEach(([x1,y1,x2,y2,w])=>{const d=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/d, uy=(y2-y1)/d; at(x2+ux*2,y2+uy*2,1,Math.atan2(uy,ux)+Math.PI/2,()=>rr(-w*.27,-w*.18,w*.54,w*.62,w*.22,'#F7D3C4',SKIN2,2.5))});
  // towel strip working between the big toe and the second toe
  at(148+sw*.3,286+sw,1,.09,()=>{rr(-10,-92,22,172,10,'#FFB84D',INK); for(const Y of [-66,-38,-10,18,46]) path(`M-10,${Y} l22,-8`,null,'#fff',5)});
  if(k>.5) check(304,236,eb((k-.5)/.3))},
 I(t,k,u){room(t,'#171a4a','#2a2f70',470); const day=(a,s,on)=>{rr(a-52,176,104,46,12,on?'#5CFF9B':'#f4f1ea',INK); text(s,a,200,19,INK)}; const sw=k>1.3; day(98,'MON',!sw); day(262,'TUE',sw);
  rr(20,440,150,16,6,'#8a4a2c',INK); rr(190,440,150,16,6,'#8a4a2c',INK); sneaker(96,400,.6,0,'#E8483F'); sneaker(266,400,.6,0,'#3E7BFA');
  const wet=sw?96:266; for(let i=0;i<5;i++){const p=(t*.5+i/5)%1; x.globalAlpha=Math.sin(Math.PI*p); path(`M${wet-40+i*18},${360-p*70} q8,-8 0,-16 q-8,-8 0,-16`,null,'#bfe8ff',4); x.globalAlpha=1}
  text('drying',wet,262,18,'#9fd8ff'); text('wearing',sw?266:96,262,18,'#FFC233')},
 J(t,k,u){room(t,'#131c4a','#25307a',470); path('M14,190 Q180,224 346,190',null,'#cfd8ff',3); [[62,262,'#FF6FAE'],[180,278,'#5CFF9B'],[298,262,'#FFC233']].forEach(([a,b,c],i)=>{sock(a,b+Math.sin(t*3+i)*3,.8,c); rr(a-6,b-62+Math.sin(t*3+i)*3,9,24,3,'#e6b36b',INK,2); if(k>.3+i*.25) check(a+28,b+66,.55*eb((k-.3-i*.25)/.3))});
  if(k>1.3){at(176,408,1,0,()=>{rr(-38,-40,76,110,14,'#f4f1ea',INK); rr(-30,-62,60,24,8,'#3E7BFA',INK); text('FOOT',0,2,17,INK); text('POWDER',0,24,14,INK)}); for(let i=0;i<30;i++){const p=(t*.8+rnd(i,2))%1; circ(176+(rnd(i,3)-.5)*170*p,340-Math.sin(p*3.14)*40+p*p*60,3*(1-p)+1,'#fff')}}},
 L(t,k,u){room(t,'#101a40','#1f356b',480); at(180,320,eb(k/.4),0,()=>{rr(-108,-130,216,262,22,'#f4f1ea',INK); rr(-108,-130,216,50,22,'#E8172F',INK); text('STILL SMELLY?',0,-103,19,'#fff'); rr(-20,-58,40,108,8,'#E8172F',null); rr(-54,-24,108,40,8,'#E8172F',null); text('see a doctor',0,88,21,INK)})},
 N(t,k,u){room(t,'#111846','#232a66',470); x.save(); rr(212,160,116,130,8,'#0a0e28','#cfd8ff',6); const o=io((k-1.6)/.8); circ(292,192,14,'#fff4c2'); rr(218,166,104*(1-o*.72),118,0,'#6d86d8aa',null); path('M270,166 v118',null,'#cfd8ff',4*(1-o)); x.restore();
  rr(50,462,200,22,10,'#7a2740',INK); fumes(122,378,t,.8); sneaker(148,400,.95); bug(62,250,.6,t,{mouth:'o'}); bug(160,212,.5,t)}
};
// ---- timeline
let SH=[],W=[];
window.setup=d=>{const raw=d.scenes.map(s=>({ws:s.words.map(q=>({...q,c:q.w.toLowerCase().replace(/[^a-z0-9']/g,'')}))})).map(s=>s.ws), w=(s,p)=>{const a=raw[s].find(q=>q.c.startsWith(p)); if(!a) throw Error('word '+s+p); return a.t}, s0=i=>raw[i][0].t-.08;
 const t={A:0,B:s0(1),C:s0(2),D:s0(3),E:w(3,'turn')-.15,F:s0(4),G:s0(5),H:s0(6),H2:w(6,'dry')-.2,I:s0(7),J:s0(8),L:s0(9),N:s0(10)};
 const K=Object.keys(t); SH=K.map((k,i)=>({k,t0:t[k],t1:i<K.length-1?t[K[i+1]]:d.dur})); SH.w=w;
 W=[]; raw.forEach(r=>{let c=null; r.forEach(q=>{const len=c?c.ws.map(z=>z.w).join(' ').length:0; if(!c||len+q.w.length>22||/[.?!,]$/.test(c.ws[c.ws.length-1].w)){c={t:q.t,ws:[]};W.push(c)} c.ws.push(q)})}); W.forEach((c,i)=>c.t1=W[i+1]?W[i+1].t:d.dur);
 const els={B:[{t:w(1,'dirt'),kind:'stamp'}],E:[{t:w(3,'isovaleric'),kind:'stamp'}],F:[{t:w(4,'cheese'),kind:'stamp'}],H:[{t:w(6,'one'),kind:'stamp'}],I:[{t:w(7,'two'),kind:'stamp'}],J:[{t:w(8,'three'),kind:'stamp'}],N:[{t:w(10,'like'),kind:'btn'},{t:w(10,'subscribe'),kind:'btn'}]};
 D={scenes:SH.map(s=>({t0:s.t0,els:els[s.k]||[]}))}};
let capKey='';
window.draw=t=>{const S=SH.filter(s=>t>=s.t0-1e-6).pop()||SH[0], k=t-S.t0, u=cl(k/(S.t1-S.t0)), K=S.k, w=SH.w;
 $('step').style.display='none'; ['lk','sb'].forEach(i=>$(i).style.visibility='hidden');
 const tagE=$('tag').firstChild; tagE.style.visibility='hidden'; const tag=(s,col,a)=>{if(t<a)return; tagE.style.visibility='visible'; tagE.textContent=s; tagE.style.background=col; tagE.style.color=col==='#FFC233'||col==='#5CFF9B'?'#10142a':'#fff'; tagE.style.transform=`scale(${eb((t-a)/.22)}) rotate(-2deg)`};
 const step=(n,s,a)=>{if(t<a)return; const e=$('step'); e.style.display='flex'; e.children[0].textContent='STEP '+n; e.children[1].textContent=s; e.style.transform=`translateY(${(1-eb((t-a)/.3))*120}px)`};
 x.setTransform(3,0,0,3,0,0); x.clearRect(0,0,360,640); scenes[K](t,k,u);
 if(K==='A') tag('smelly shoes?','#E8172F',.5);
 if(K==='B') tag("it's not just dirt",'#5661A8',S.t0+.4);
 if(K==='C') tag('fresh sweat','#5661A8',S.t0+.3);
 if(K==='D') tag('bacteria eat it','#FFC233',S.t0+.5);
 if(K==='F') tag('the cheesy smell','#FFC233',w(4,'cheese')-.1);
 if(K==='G') tag('party time','#E8172F',S.t0+.8);
 if(K==='H'||K==='H2') step(1,'Wash daily and dry between your toes',w(6,'one'));
 if(K==='I') step(2,'Rotate shoes and let them dry',w(7,'two'));
 if(K==='J') step(3,'Fresh socks daily, foot powder helps',w(8,'three'));
 if(K==='N'){for(const [id,q] of [['lk','like'],['sb','subscribe']]){const a=w(10,q); if(t>a-.05){const e=$(id); e.style.visibility='visible'; e.style.transform=`scale(${eb((t-a+.05)/.22)})`; if(id==='sb'){const on=t>a+1; e.textContent=on?'SUBSCRIBED ✓':'SUBSCRIBE'; e.style.background=on?'#3c4574':'#E8172F'}}}}
 // quick wipe between scenes
 if(K!=='A'&&k<.16){x.fillStyle=`rgba(12,16,48,${1-k/.16})`; x.fillRect(0,0,360,640)}
 const c=W.filter(q=>t>=q.t-.05).pop(), e=$('cap'); if(c&&t<c.t1+.02){const key=c.t.toFixed(2); if(capKey!==key){capKey=key; e.innerHTML=c.ws.map(q=>`<b>${q.w.replace(/\*/g,'')}</b>`).join(' ')} [...e.children].forEach((b,i)=>{const q=c.ws[i]; b.className=t<q.t-.05?'off':q.e?'e':''}); e.style.visibility='visible'} else e.style.visibility='hidden'};
