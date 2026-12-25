// ===== Alcohol long video (640x360) — uses helpers from alcohol.js =====
for(const k in HEAD) delete HEAD[k]; for(const k in CHAP) delete CHAP[k]; for(const k in CLOCK) delete CLOCK[k];
Object.assign(HEAD,{hook:'ONE NIGHT OF *DRINKING* 🍺',drink:'WHAT IS *ONE DRINK?*',absorb:'INTO THE *BLOOD* 🩸',body:'WHY YOU *TURN RED*',differ:'WHY YOUR FRIEND *SEEMS FINE*',s1:'STAGE 1: *BRAKES OFF*',s2:'STAGE 2: *BALANCE OFF*',memory:'THE *BLACKOUT* 🎬',liver:'THE LIVER\'S *SPEED LIMIT*',s3:'STAGE 3: **DANGER**',help:'**CALL 911** 🚑',sleep:'THE *FAKE SLEEP* 😴',hangover:'WHY THE *HANGOVER?*',myths:'3 *MYTHS* ❌',longterm:'OVER THE *YEARS*',recap:'*RECAP*',end:''});
Object.assign(CHAP,{drink:['ONE DRINK','WHAT COUNTS?'],absorb:['MINUTE 1','INTO THE BLOOD'],body:['MINUTE 20','THE RED FACE'],differ:['DRINK 2','SAME DRINKS, DIFFERENT BAC'],s1:['STAGE 1','BRAKES OFF'],s2:['STAGE 2','BALANCE OFF'],memory:['BLACKOUT','THE MEMORY HOLE'],liver:['THE LIVER','ONE DRINK AN HOUR'],s3:['STAGE 3','THE BRAIN STEM'],help:['EMERGENCY','WHAT TO DO'],sleep:['2 AM','FAKE SLEEP'],hangover:['MORNING','THE HANGOVER'],myths:['MYTHS','TRUE OR FALSE?'],longterm:['YEARS LATER','LONG TERM'],recap:['RECAP','WHAT TO REMEMBER']});
Object.assign(CLOCK,{hook:'9 PM',drink:'9 PM',absorb:'9:05 PM',body:'9:20 PM',differ:'9:40 PM',s1:'10 PM',s2:'11 PM',memory:'MIDNIGHT',liver:'MIDNIGHT',s3:'1 AM',help:'1 AM',sleep:'2–6 AM',hangover:'8 AM',myths:'MYTHS',longterm:'YEARS',recap:'RECAP'});
const SAM={skin:'dark',hair:'curly',hairCol:'#1E140E',beard:2,beardCol:'#1E140E',browCol:'#1E140E',top:'denim',eyeCol:'#3A2414',real:1,pants:'#2A2A34',pants2:'#1A1A22'};
const sam=(x,y,s,t,o={})=>walker(x,y,s,t,Object.assign({},SAM,o));
const alx=(x,y,s,t,o={})=>walker(x,y,s,t,Object.assign({},ALEX,o));
const L={};
const lt=(t,t0,x,y,txt,bg,fg='#fff',rot=-3,sz=13)=>ptag(t,t0,x,y,txt,bg,fg,rot,sz);
// ---------- backgrounds ----------
function barH(t,o={}){let h=`<rect width="640" height="360" fill="url(#barW)"/><g filter="url(#blurBg)">`;
 for(let r=0;r<2;r++){const y=70+r*80; h+=`<rect x="0" y="${y+56}" width="640" height="6" fill="#6A4220"/>`; for(let b=0;b<20;b++){const x=10+b*32, hh=38+14*rnd(b+r*20); h+=`<path d="M${x} ${y+56} V${y+56-hh+14} Q${x} ${y+56-hh} ${x+5} ${y+56-hh} V${y+56-hh-10} H${x+9} V${y+56-hh} Q${x+14} ${y+56-hh} ${x+14} ${y+56-hh+14} V${y+56}Z" fill="${['#3E7A3A','#A8601A','#7AB8D8','#8A2A3A','#D8C8A0'][(b+r)%5]}" opacity=".85"/>`;}}
 for(let i=0;i<5;i++){const x=64+i*128; h+=`<path d="M${x} 0 V36" stroke="#2A1A10" stroke-width="2"/><ellipse cx="${x}" cy="44" rx="12" ry="9" fill="#FFC46A"/><ellipse cx="${x}" cy="70" rx="70" ry="40" fill="#FFB43E" opacity="${0.12+0.04*Math.sin(t*3+i)}"/>`;}
 h+=`</g><rect x="0" y="262" width="640" height="18" fill="url(#wood)"/><rect x="0" y="280" width="640" height="80" fill="#3A2214"/>`;
 for(let k=0;k<10;k++) h+=`<path d="M${k*64} 284 V360" stroke="#2A160A" stroke-width="3"/>`;
 if(o.dim) h+=`<rect width="640" height="360" fill="#0A0418" opacity="${o.dim}"/>`;
 return h}
function home(t,tod='night',o={}){let h=apartment(t,tod); if(o.dim) h+=`<rect width="640" height="360" fill="#0A0418" opacity="${o.dim}"/>`; return h}
function xlab(t){return labBG(t)}
function beerG(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-22 -46 L22 -46 L18 40 H-18Z" fill="url(#amber)" opacity=".9"/><path d="M-24 -46 Q-26 -62 -10 -58 Q0 -68 12 -58 Q26 -62 24 -46Z" fill="#FFF8EC"/><path d="M-22 -46 L22 -46 L18 40 H-18Z" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/></g>`}
function wineG(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-22 -50 Q-24 -10 0 -4 Q24 -10 22 -50Z" fill="#fff" opacity=".2" stroke="#fff" stroke-width="2"/><path d="M-20 -30 Q-20 -8 0 -6 Q20 -8 20 -30Z" fill="#8A1E3A"/><path d="M0 -4 V34 M-16 36 H16" stroke="#fff" stroke-width="3" opacity=".8"/></g>`}
function cocktail(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-34 -50 L34 -50 L26 40 H-26Z" fill="#FF8A5A" opacity=".85" stroke="#fff" stroke-width="2"/><circle cx="24" cy="-52" r="12" fill="#FFD84A" stroke="#C8A020" stroke-width="2"/><path d="M-6 -50 L10 -86" stroke="#E5322D" stroke-width="4"/>${[0,1,2].map(k=>`<rect x="${-18+k*12}" y="${-30+k*8}" width="10" height="10" fill="#E9F6FF" opacity=".6" transform="rotate(${k*20})"/>`).join('')}</g>`}
function bacG(x,y,s,v,lab){const a=-120+240*clamp(v/0.4); return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><circle r="40" fill="#0B1020" stroke="#fff" stroke-width="3"/><path d="M-30 18 A34 34 0 0 1 -8 -33" stroke="#2FA866" stroke-width="7" fill="none"/><path d="M-8 -33 A34 34 0 0 1 22 -26" stroke="#FFD84A" stroke-width="7" fill="none"/><path d="M22 -26 A34 34 0 0 1 32 18" stroke="#E5322D" stroke-width="7" fill="none"/><g transform="rotate(${a})"><path d="M0 4 L-3 0 L0 -32 L3 0Z" fill="#fff"/></g><circle r="5" fill="#fff"/>${T(0,24,v.toFixed(2),11,'#fff')}${T(0,58,lab,11,'#fff')}</g>`}
function rightPanel(title,inner,o={}){return panel(o.x||350,o.y||62,o.w||274,o.h||232,title,inner,o)}
function brainInset(t,off,hl,alarm){return `<g transform="translate(480 175)"><circle r="104" fill="#0B1428" stroke="#F2E3C6" stroke-width="5"/><clipPath id="bic"><circle r="100"/></clipPath><g clip-path="url(#bic)">${brain3(8,4,0.64,t,{off,hl,alarm})}</g></g>`}
// ---------- scenes ----------
L.hook=(t,ta)=>{const a=A.hook, k1=aw('hook','today')-0.2, k2=aw('hook','stay')-0.2;
 if(t<k1){let h=barH(t)+alx(160,136,0.44,t,{mood:t>aw('hook','funnier')-0.2?'excited':'happy',fx:t>aw('hook','funnier')?['blush']:[],armR:{a1:-110,a2:-80},hold:(hx,hy)=>shot(hx,hy-16,0.6,0.7)})+sam(300,136,0.44,t,{mood:'happy',gesture:'cheer'});
  h+=lt(t,aw('hook','funnier')-0.1,160,70,'😄 FUNNIER?','#FFD84A','#0B1020',-4,13)+lt(t,aw('hook','braver')-0.1,100,100,'💪 BRAVER?','#fff','#0B1020',3,12)+lt(t,aw('hook','smarter')-0.1,220,100,'🧠 SMARTER?','#fff','#0B1020',-3,12);
  const tb=aw('hook','inside')-0.2; if(t>tb){const fl=Math.floor(clamp((t-aw('hook','floor'))/0.6)*3+0.001); h+=brainInset(t,[fl>=1?1:0,fl>=2?1:0,fl>=3?0.4:0],Math.min(2,fl));}
  return h;}
 if(t<k2){let h=xlab(t); const I=[['🧠','BRAIN','brain'],['🧪','LIVER','liver'],['😴','SLEEP','sleep'],['🤕','HANGOVER','next']];
  I.forEach((c,i)=>{const k=pop(t,aw('hook',c[2])-0.15,0.3); if(k>0) h+=`<g opacity="${k}" transform="translate(${110+i*140} 170) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><circle r="52" fill="#fff" stroke="#0B1020" stroke-width="3"/>${T(0,14,c[0],40,'#fff')}${T(0,82,c[1],14,'#fff')}</g>`;});
  h+=lt(t,aw('hook','national')-0.1,240,280,'NIH','#3E8EDE','#fff',-3,14)+lt(t,aw('hook','c')-0.1,400,280,'CDC','#E5322D','#fff',3,14);
  return h;}
 let h=barH(t,{dim:0.35})+sam(200,136,0.44,t,{mood:'happy'})+alx(420,136,0.44,t,{mood:'excited',fx:['blush']});
 h+=stamp(320,90,'MYTH? 🤔','#E5322D',pop(t,aw('hook','myths')-0.1,0.3),-5,24);
 h+=lt(t,aw('hook','fine')-0.1,200,60+40,'😐 FINE?','#fff','#0B1020',-3,13)+lt(t,aw('hook','red')-0.1,420,100,'🍅 RED?','#E5322D','#fff',3,13);
 return h};
L.drink=(t,ta)=>{let h=barH(t)+alx(110,136,0.44,t,{mood:'happy',armR:{a1:-110,a2:-80},hold:(hx,hy)=>beerG(hx,hy-26,0.5)});
 const D3=[['twelve',beerG,'BEER','12 oz · 5%'],['five',wineG,'WINE','5 oz · 12%'],['shot',shot,'LIQUOR','1.5 oz · 40%']];
 let inner=''; D3.forEach((d,i)=>{const k=pop(t,aw('drink',d[0])-0.15,0.3); if(k>0) inner+=`<g opacity="${k}">${d[1](50+i*88,110,d[1]===shot?1.3:0.8,0.7)}${T(50+i*88,168,d[2],13,'#0B1020')}${T(50+i*88,184,d[3],10,'#59607A')}</g>`;});
 const kg=pop(t,aw('drink','fourteen')-0.1,0.3); if(kg>0) inner+=`<g opacity="${kg}">${T(137,214,'= 14 g ALCOHOL EACH',15,'#E5322D')}</g>`;
 h+=rightPanel('🍺 1 STANDARD DRINK (U.S.)',inner);
 const tc=aw('drink','cocktail')-0.1; if(t>tc){h=barH(t)+alx(110,136,0.44,t,{mood:'shock',armR:{a1:-110,a2:-80},hold:(hx,hy)=>cocktail(hx,hy-30,0.5)}); h+=`<g transform="translate(470 180)">${cocktail(0,0,1.6)}</g>`+stamp(470,90,'= 2–3 DRINKS','#E5322D',pop(t,aw('drink','two')-0.1,0.3),-5,20)+lt(t,aw('drink','counting')-0.1,470,300-10,'🧮 BODY COUNTS MORE','#0B1020','#fff',3,13);}
 h+=src(t,A.drink.t0+0.5,500,284,'NIAAA: What is a standard drink?');
 return h};
L.absorb=(t,ta)=>{let h=xlab(t)+body(160,190,0.9,t,t<aw('absorb','small')-0.1?'stomach':'gut');
 const k1=pop(t,aw('absorb','twenty')-0.1,0.4), k2=pop(t,aw('absorb','small')-0.1,0.4);
 let inner=`${hbar(24,70,226,0.2*eo(k1),'STOMACH','~20%','#FF8A5A')}${hbar(24,120,226,0.8*eo(k2),'SMALL INTESTINE','~80%','#E5322D')}`;
 const kf=pop(t,aw('absorb','food')-0.1,0.3); if(kf>0) inner+=`<g opacity="${kf}">${T(137,170,'🍽️ FOOD = SLOWER',15,'#2FA866')}</g>`;
 const ke=pop(t,aw('absorb','empty')-0.1,0.3); if(ke>0) inner+=`<g opacity="${ke}">${T(137,200,'⚡ EMPTY STOMACH = FASTER',13,'#E5322D')}</g>`;
 h+=rightPanel('🩸 WHERE ALCOHOL GETS IN',inner);
 for(let i=0;i<8;i++){const p=(t*0.6+i/8)%1; h+=`<circle cx="${160+Math.sin(i*2+p*6)*30}" cy="${230-p*150}" r="4" fill="#FFC46A" opacity="${(1-p)*k2}"/>`;}
 h+=stamp(160,276,'NO DIGESTION NEEDED','#0B1020',pop(t,aw('absorb','digested')-0.1,0.3),-3,13);
 h+=lt(t,aw('absorb','bad')-0.1,487,286,'ALEX SKIPPED DINNER 😬','#FFD84A','#0B1020',-2,12);
 return h};
L.body=(t,ta)=>{const tc=aw('body','cold')-0.2; let h=home(t,'night');
 h+=alx(170,136,0.44,t,{mood:t<aw('body','trick')?'happy':'shock',fx:['blush']});
 if(t<tc){let inner=`<g transform="translate(70 120)"><rect x="-10" y="-70" width="20" height="120" rx="10" fill="#fff" stroke="#0B1020" stroke-width="3"/><rect x="-5" y="${-60+50*clamp((t-aw('body','losing'))/1.5)}" width="10" height="${100-50*clamp((t-aw('body','losing'))/1.5)}" rx="5" fill="#E5322D"/><circle cy="58" r="16" fill="#E5322D" stroke="#0B1020" stroke-width="3"/></g>`;
  inner+=`<g opacity="${pop(t,aw('body','widens')-0.1,0.3)}">${T(190,90,'↔️ VESSELS WIDEN',13,'#0B1020')}</g><g opacity="${pop(t,aw('body','warm')-0.1,0.3)}">${T(190,124,'🔥 FEELS WARM',13,'#FF8A1E')}</g><g opacity="${pop(t,aw('body','losing')-0.1,0.3)}">${T(190,158,'❄️ LOSING HEAT',14,'#3E8EDE')}</g>`;
  h+=rightPanel('🌡️ BODY TEMPERATURE',inner);}
 else {h+=`<rect width="640" height="360" fill="#7FB8FF" opacity=".18"/>`; for(let i=0;i<24;i++){const p=(t*0.2+rnd(i))%1; h+=`<circle cx="${640*rnd(i+5)}" cy="${p*360}" r="2.5" fill="#fff" opacity=".8"/>`;}
  h+=lt(t,tc+0.2,470,100,'❄️ COLD + ALCOHOL = DANGER','#3E8EDE','#fff',-3,13);
  const tr=aw('body','bright')-0.1; if(t>tr) h+=`<g transform="translate(470 200)" opacity="${pop(t,tr,0.3)}" filter="url(#drop)"><rect x="-130" y="-46" width="260" height="92" rx="14" fill="#fff" stroke="#E5322D" stroke-width="3"/>${T(0,-18,'🍅 RED AFTER 1 DRINK?',15,'#E5322D')}${T(0,6,'SLOW ACETALDEHYDE',12,'#0B1020')}${T(0,24,'BREAKDOWN (ALDH2)',12,'#0B1020')}</g>`;}
 return h};
L.differ=(t,ta)=>{let h=barH(t); const v=clamp((t-A.differ.t0)/4);
 h+=sam(130,136,0.47,t,{mood:'happy'})+alx(300,136,0.42,t,{mood:'tired',fx:['blush']});
 h+=bacG(210,84,0.7,0.04*v,'SAM')+bacG(370,84,0.7,0.09*v,'ALEX');
 const B=[['size','⚖️ BODY SIZE'],['water','💧 LESS BODY WATER'],['fast','⏩ DRINKING FAST'],['empty','🍽️ EMPTY STOMACH'],['medications','💊 SOME MEDS']];
 let inner=''; B.forEach((b,i)=>{const k=pop(t,aw('differ',b[0])-0.1,0.3); if(k>0) inner+=`<g opacity="${k}" transform="translate(${-20*(1-eo(k))} 0)">${T(20,64+i*32,b[1],14,'#0B1020',{a:'start'})}</g>`;});
 h+=rightPanel('📈 HIGHER BAC IF…',inner,{x:406,w:222,h:212});
 h+=lt(t,aw('differ','women')-0.1,517,286,'WOMEN: LESS BODY WATER ON AVERAGE','#FF7AB8','#0B1020',-2,10);
 h+=stamp(220,272,'DON\'T MATCH DRINK FOR DRINK','#E5322D',pop(t,aw('differ','bad')-0.1,0.3),-3,13);
 return h};
L.s1=(t,ta)=>{let h=barH(t); const loud=t>aw('s1','dopamine')-0.1;
 h+=alx(170,136,0.44,t,{mood:loud?'excited':'happy',fx:['blush'],gesture:loud?'cheer':null});
 h+=brainInset(t,[clamp((t-aw('s1','slows'))/1.0),0,0],0,false);
 if(loud&&t<aw('s1','trick')){for(let i=0;i<10;i++){const p=(t*0.8+i/10)%1; h+=`<g transform="translate(${430+90*rnd(i)} ${200-p*90})" opacity="${1-p}">${T(0,0,'✨',14,'#fff')}</g>`;} h+=lt(t,aw('s1','dopamine')-0.1,300,236,'✨ DOPAMINE','#FFD84A','#0B1020',-3,13);}
 const te=aw('s1','ex')-0.2, ke=pop(t,te,0.3)*clamp(1-(t-aw('s1','trick'))/0.3);
 if(ke>0) h+=`<g opacity="${ke}" transform="translate(290 170) rotate(6) scale(${0.6+0.4*eob(ke)})" filter="url(#drop)"><rect x="-34" y="-52" width="68" height="104" rx="12" fill="#1A1A22" stroke="#59607A" stroke-width="3"/><rect x="-28" y="-42" width="56" height="80" rx="6" fill="#E9EEF3"/>${T(0,-20,'11:48 PM',9,'#59607A')}<rect x="-24" y="-10" width="48" height="20" rx="9" fill="#3E8EDE"/>${T(0,4,'hey u up? 😅',7.5,'#fff')}${T(0,30,'📱 EX',11,'#E5322D')}</g>`;
 h+=lt(t,aw('s1','frontal')-0.1,480,62,'🛑 FRONTAL CORTEX','#0B1020','#fff',-2,12);
 h+=stamp(300,92,'DEPRESSANT, NOT STIMULANT','#E5322D',pop(t,aw('s1','depressant')-0.1,0.3),-4,14);
 h+=stamp(170,272,'🚗 BRAKES OFF','#0B1020',pop(t,aw('s1','brakes')-0.1,0.3),-3,15);
 return h};
L.s2=(t,ta)=>{let h=barH(t); const k=t-A.s2.t0, zx=170+Math.sin(k*2)*60, lean=Math.sin(k*2+0.6)*10;
 h+=`<g transform="rotate(${lean} ${zx} 300)">${alx(zx,136,0.44,t,{pose:'walk',mood:'tired',fx:['blush']})}</g>`;
 const tl=aw('s2','legal')-0.3;
 if(t<tl){h+=brainInset(t,[1,clamp((t-aw('s2','cerebellum'))/1.0),0],1,false); h+=lt(t,aw('s2','slur')-0.1,170,70,'🗣️ SLURRED','#F2E3C6','#2A1A10',-4,13)+lt(t,aw('s2','reaction')-0.1,170,100,'🐢 SLOW REACTIONS','#fff','#0B1020',3,12);}
 else {const v=clamp((t-tl)/2)*0.08; h+=`<g transform="translate(480 150)">${bacG(0,0,1.5,v,'BLOOD ALCOHOL')}</g>`+lt(t,tl+0.8,480,270,'🚗 U.S. DRIVING LIMIT: 0.08%','#E5322D','#fff',-2,12)+lt(t,aw('s2','before')-0.1,480,64,'⚠️ SKILLS DROP BEFORE 0.08','#FFD84A','#0B1020',3,12);}
 return h};
L.memory=(t,ta)=>{let h=xlab(t); const tb=aw('memory','blackout')-0.1, off=clamp((t-aw('memory','stop'))/1);
 h+=brain3(172,196,1.0,t,{off:[0.6,0.6,0]});
 h+=`<g transform="translate(176 196)"><path d="M-18 -14 Q-4 -28 10 -16 Q20 -6 10 6 Q2 16 8 26 Q-2 30 -6 20 Q-12 8 -4 0 Q2 -8 -8 -10Z" fill="${off>0.5?'#59607A':'#FFD84A'}" stroke="#0B1020" stroke-width="2" ${off>0.5?'':'filter="url(#glwP)"'}/></g>`+lt(t,aw('memory','hippocampus')-0.1,236,64,'🎥 HIPPOCAMPUS = MEMORY','#FFD84A','#0B1020',-3,12);
 // film strip with missing frames
 let inner=''; for(let i=0;i<6;i++){const miss=i>=2&&i<=4&&t>tb; inner+=`<rect x="${16+i*42}" y="70" width="36" height="52" rx="3" fill="${miss?'#0B1020':'#3E8EDE'}" opacity="${miss?1:0.9}"/>${miss?T(34+i*42,102,'?',18,'#E5322D'):T(34+i*42,102,['🍺','😂','🕺','📱','🚕','🛏️'][i],18,'#fff')}`;}
 inner+=`<g opacity="${pop(t,aw('memory','rec')-0.1,0.2)}"><circle cx="40" cy="160" r="8" fill="${off>0.5?'#59607A':'#E5322D'}"/>${T(56,165,off>0.5?'REC STOPPED':'REC',13,'#0B1020',{a:'start'})}</g>`;
 inner+=stamp(137,205,'BLACKOUT','#E5322D',pop(t,tb,0.3),-4,18);
 h+=rightPanel('🎬 TONIGHT\'S MEMORIES',inner);
 h+=lt(t,aw('memory','warning')-0.1,487,286,'⚠️ WARNING SIGN','#E5322D','#fff',-2,13);
 return h};
L.liver=(t,ta)=>{let h=xlab(t)+body(130,190,0.85,t,'liver');
 const S3=[['alcohol','🍺 ALCOHOL','#FFC46A'],['acetaldehyde','☠️ ACETALDEHYDE','#8AE05A'],['acetate','✅ ACETATE','#3E8EDE']];
 const tsl=aw('liver','speed')-0.2;
 if(t<tsl){let inner=''; S3.forEach((s,i)=>{const k=pop(t,(i===0?A.liver.t0+0.3:aw('liver',s[0])-0.1),0.3); if(k>0) inner+=`<g opacity="${k}"><rect x="40" y="${50+i*58}" width="194" height="40" rx="12" fill="${s[2]}" stroke="#0B1020" stroke-width="2.5"/>${T(137,76+i*58,s[1],15,'#0B1020')}${i<2?`<path d="M137 ${92+i*58} v12 m-6 -6 l6 6 l6 -6" stroke="#0B1020" stroke-width="3" fill="none"/>`:''}</g>`;});
  h+=rightPanel('🧪 HOW THE LIVER BREAKS IT DOWN',inner);}
 else {let inner=`<g transform="translate(137 96)">${timer(0,0,0.52,'1 DRINK / HOUR','#3E8EDE')}</g>`;
  const M=[['coffee','☕ COFFEE','❌'],['shower','🚿 COLD SHOWER','❌'],['time','⏳ TIME','✅']]; M.forEach((m,i)=>{const k=pop(t,aw('liver',m[0])-0.1,0.3); if(k>0) inner+=`<g opacity="${k}">${T(40,160+i*26,m[1],14,'#0B1020',{a:'start'})}${T(240,160+i*26,m[2],16,'#0B1020',{a:'end'})}</g>`;});
  h+=rightPanel('⏱️ SPEED LIMIT',inner);}
 h+=src(t,A.liver.t0+0.6,500,284,'NIAAA · roughly one standard drink per hour');
 return h};
L.s3=(t,ta)=>{const tp=aw('s3','pass')-0.2; let h=home(t,'night',{dim:0.4})+sofaW(170,216,0.9,0);
 const slump=clamp((t-tp)/0.6); h+=`<g transform="rotate(${16*eo(slump)} 170 300)">${alx(170,150,0.44,t,{pose:'sit',mood:'tired',lid:slump>0?1:0.85})}</g>`+sofaW(170,232,0.9,1);
 const al=t>aw('s3','brain')-0.2; const tr=aw('s3','rising')-0.3;
 if(t<tr){h+=brainInset(t,[1,1,al?0.3:0],2,al); if(al) h+=`<rect width="640" height="360" fill="#FF1E2E" opacity="${0.06+0.05*Math.sin(t*6)}"/>`;
  h+=lt(t,aw('s3','breathing')-0.1,480,300,'🫁 BREATHING · ♥ HEART · 🌡️ TEMP','#0B1020','#fff',-2,11);}
 else {const v=Math.min(0.34,0.22+0.12*clamp((t-tr)/3)); h+=`<g transform="translate(480 150)">${bacG(0,0,1.5,v,'BAC STILL RISING')}</g>`+lt(t,tr+0.5,480,268,'⬆️ EVEN AFTER PASSING OUT','#E5322D','#fff',-2,12);}
 const tpo=aw('s3','poisoning',1)-0.1; h+=stamp(320,90,'☠️ ALCOHOL POISONING','#E5322D',pop(t,tpo,0.3),-4,18);
 h+=lt(t,aw('s3','six')-0.1,190,272,'CDC: ~6 DEATHS A DAY IN THE U.S.','#FFD84A','#0B1020',3,12);
 return h};
L.help=(t,ta)=>{let h=home(t,'night',{dim:0.6}); const tc=aw('help','call')-0.2;
 if(t<tc){const SG=[['confusion','😵 CONFUSION'],['vomiting','🤮 VOMITING'],['seizures','⚡ SEIZURES'],['breathing','🫁 SLOW / IRREGULAR BREATHING'],['pale','🩵 PALE OR BLUISH SKIN'],['low','🌡️ LOW BODY TEMP'],['woken','😴 CAN\'T BE WOKEN UP']];
  SG.forEach((s,i)=>{const k=pop(t,aw('help',s[0])-0.1,0.3); if(k>0) h+=`<g opacity="${k}" transform="translate(${i%2?470:170} ${90+Math.floor(i/2)*58}) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-135" y="-22" width="270" height="44" rx="12" fill="#fff" stroke="#E5322D" stroke-width="3"/>${T(0,6,s[1],i===3?11.5:14,'#0B1020')}</g>`;});}
 else {const kc=pop(t,tc,0.3); h+=`<g opacity="${kc}" transform="translate(150 170) scale(${(0.6+0.4*eob(kc))*(1+0.04*Math.sin(t*10))})" filter="url(#drop)"><rect x="-80" y="-60" width="160" height="120" rx="22" fill="#E5322D" stroke="#fff" stroke-width="4"/>${T(0,-10,'📞',34,'#fff')}${T(0,40,'911',34,'#fff')}</g>`;
  const R3=[['sleep','🛏️ DON\'T LET THEM SLEEP IT OFF'],['alone','👥 DON\'T LEAVE THEM ALONE'],['side','↪️ TURN THEM ON THEIR SIDE']];
  R3.forEach((r,i)=>{const k=pop(t,aw('help',r[0])-0.1,0.3); if(k>0) h+=`<g opacity="${k}" transform="translate(450 ${110+i*62})" filter="url(#drop)"><rect x="-160" y="-22" width="320" height="44" rx="12" fill="#0B1020" stroke="#FFD84A" stroke-width="3"/>${T(0,6,r[1],13,'#fff')}</g>`;});
  h+=stamp(320,282,'YOU MIGHT SAVE A LIFE','#2FA866',pop(t,aw('help','life')-0.1,0.3),-3,16);}
 return h};
L.sleep=(t,ta)=>{let h=`<rect width="640" height="360" fill="#141A3A"/>`+`<g filter="url(#blurBg)"><rect x="40" y="40" width="120" height="90" rx="6" fill="#0B1030" stroke="#3A4A7A" stroke-width="5"/><circle cx="130" cy="70" r="10" fill="#FFF4C8"/></g>`;
 h+=`<g transform="translate(170 250)" filter="url(#drop)"><rect x="-150" y="-10" width="300" height="60" rx="12" fill="#3A4A7A"/><rect x="-160" y="-60" width="40" height="110" rx="10" fill="#5A6A9A"/><ellipse cx="-90" cy="-14" rx="40" ry="16" fill="#F4F7FA"/><path d="M-60 -20 Q40 -50 140 -16 L140 10 L-60 10Z" fill="#8EA2D8"/><circle cx="-86" cy="-30" r="20" fill="#E5AC86"/><path d="M-104 -40 Q-90 -56 -70 -44" stroke="#6A4020" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
 for(let k=0;k<3;k++){const p=((t*0.5+k/3)%1); h+=T(100+p*40,190-p*60,'Z',12+6*k,'#9FB8FF').replace('<text',`<text opacity="${1-p}"`);}
 const ts=aw('sleep','snores')-0.2; if(t>ts) for(let k=0;k<3;k++){const p=((t*1.2+k/3)%1); h+=`<path d="M${60-p*30} ${210-k*6} q-10 -8 -20 0" stroke="#FFD84A" stroke-width="3" fill="none" opacity="${1-p}"/>`;}
 // hypnogram
 const kk=clamp((t-A.sleep.t0-0.5)/5); let p='M20 70'; for(let i=0;i<=48;i++){const u=i/48; if(u>kk) break; const x=62+u*194; const deep=u<0.45?(Math.sin(u*28)>0?150:120):(Math.sin(u*40)>0.3?90:70); p+=` L${x} ${deep}`;}
 let inner=`${T(14,74,'AWAKE',9,'#59607A',{a:'start'})}${T(14,124,'LIGHT',9,'#59607A',{a:'start'})}${T(14,154,'DEEP',9,'#59607A',{a:'start'})}<path d="${p.replace('M20 70','M50 70')}" stroke="#3E8EDE" stroke-width="3" fill="none"/>`;
 inner+=`<g opacity="${pop(t,aw('sleep','second')-0.1,0.3)}"><rect x="150" y="56" width="110" height="110" fill="#E5322D" opacity=".12"/>${T(205,186,'2ND HALF: LIGHT SLEEP',10,'#E5322D')}</g>`;
 inner+=`<g opacity="${pop(t,aw('sleep','r')-0.1,0.3)}">${T(137,210,'❌ LESS REM SLEEP',14,'#E5322D')}</g>`;
 h+=rightPanel('😴 SLEEP AFTER DRINKING',inner);
 h+=lt(t,aw('sleep','four')-0.1,170,80,'⏰ 4:00 AM · WIDE AWAKE','#FFD84A','#0B1020',-3,12);
 return h};
L.hangover=(t,ta)=>{let h=home(t,'morning'); const hd=t>aw('hangover','pounding')-0.2;
 h+=alx(160,136,0.44,t,{mood:'pain',fx:['sweat'],gesture:hd?'head':null,armR:hd?undefined:{a1:-110,a2:-80},hold:hd?undefined:(hx,hy)=>glass(hx,hy-24,0.4,0.6)});
 if(hd){const p=(t*2)%1; h+=`<g transform="translate(160 64)" opacity="${1-p}">${[0,1,2].map(k=>`<path d="M${-36-10*p} ${k*12} q-8 -6 -14 0" stroke="#E5322D" stroke-width="3" fill="none"/><path d="M${36+10*p} ${k*12} q8 -6 14 0" stroke="#E5322D" stroke-width="3" fill="none"/>`).join('')}</g>`;}
 const R4=[['one','💧','DEHYDRATION','less "save water" hormone'],['two','☠️','ACETALDEHYDE','+ inflammation'],['three','😴','BAD SLEEP','less REM'],['four','🥃','CONGENERS','darker drinks: worse']];
 let inner=''; R4.forEach((r,i)=>{const k=pop(t,aw('hangover',r[0])-0.1,0.3); if(k>0) inner+=`<g opacity="${k}" transform="translate(${i%2?196:78} ${82+Math.floor(i/2)*72})"><rect x="-62" y="-30" width="124" height="62" rx="10" fill="#F4F7FA" stroke="#0B1020" stroke-width="2"/>${T(-42,8,r[1],18,'#fff')}${T(10,-4,r[2],10,'#0B1020')}${T(10,12,r[3],7.5,'#59607A')}</g>`;});
 inner+=`<g opacity="${pop(t,aw('hangover','water',1)-0.1,0.3)}">${T(137,214,'💧 WATER · 🍳 FOOD · 😴 REST · ⏳ TIME',11,'#2FA866')}</g>`;
 h+=rightPanel('🤕 4 REASONS',inner);
 return h};
L.myths=(t,ta)=>{let h=xlab(t);
 const M=[['one','☕','"COFFEE SOBERS','YOU UP"'],['two','🍺➡️🥃','"BEER BEFORE','LIQUOR…"'],['three','💪','"I CAN HOLD','MY LIQUOR"']];
 M.forEach((m,i)=>{const t0=aw('myths',m[0])-0.1, k=pop(t,t0,0.3); if(k<=0) return; const x=115+i*205;
  h+=`<g opacity="${k}" transform="translate(${x} 165) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-92" y="-90" width="184" height="180" rx="16" fill="#fff" stroke="#0B1020" stroke-width="3"/><rect x="-92" y="-90" width="184" height="32" rx="16" fill="#0B1020"/><rect x="-92" y="-74" width="184" height="16" fill="#0B1020"/>${T(0,-68,'MYTH '+(i+1),14,'#fff')}${T(0,-18,m[1],32,'#fff')}${T(0,12,m[2],13,'#0B1020')}${T(0,30,m[3],13,'#0B1020')}</g>`;
  h+=stamp(x,232,'FALSE','#E5322D',pop(t,aw('myths',i===2?'feel':'false',i===2?0:i)-0.1,0.3),-8,20);});
 h+=lt(t,aw('myths','awake')-0.1,115,276,'☕ = WIDE-AWAKE DRUNK','#FFD84A','#0B1020',-2,11)+lt(t,aw('myths','much')-0.1,320,276,'TOTAL AMOUNT MATTERS','#FFD84A','#0B1020',2,11)+lt(t,aw('myths','same',1)-0.1,525,276,'SAME BAC · SAME DAMAGE','#FFD84A','#0B1020',-2,11);
 return h};
L.longterm=(t,ta)=>{let h=xlab(t)+body(140,190,0.88,t,t<aw('longterm','blood')?'liver':t<aw('longterm','heart')?'vessels':'heart');
 const tg=aw('longterm','adults')-0.2;
 if(t<tg){const R=[['liver','⚠️ LIVER DISEASE'],['blood','🩸 HIGH BLOOD PRESSURE'],['heart','❤️ HEART PROBLEMS'],['cancer','🎗️ SEVERAL CANCERS']]; let inner=''; R.forEach((r,i)=>{const k=pop(t,aw('longterm',r[0])-0.1,0.3); if(k>0) inner+=`<g opacity="${k}">${T(24,66+i*34,r[1],14,'#0B1020',{a:'start'})}</g>`;});
  inner+=`<g opacity="${pop(t,aw('longterm','world')-0.1,0.3)}">${T(137,210,'WHO: NO SAFE LEVEL FOR CANCER',11,'#E5322D')}</g>`; h+=rightPanel('📅 HEAVY DRINKING OVER YEARS',inner);}
 else {let inner=`<g opacity="${pop(t,aw('longterm','one')-0.1,0.3)}">${T(70,110,'👩',36,'#fff')}${T(70,150,'≤ 1 / DAY',15,'#0B1020')}</g><g opacity="${pop(t,aw('longterm','two')-0.1,0.3)}">${T(204,110,'👨',36,'#fff')}${T(204,150,'≤ 2 / DAY',15,'#0B1020')}</g><g opacity="${pop(t,aw('longterm','less')-0.1,0.3)}">${T(137,190,'LESS IS BETTER ✅',15,'#2FA866')}</g><g opacity="${pop(t,aw('longterm','zero')-0.1,0.3)}">${T(137,214,'ZERO IS FINE TOO',12,'#59607A')}</g>`;
  h+=rightPanel('🇺🇸 IF ADULTS CHOOSE TO DRINK',inner);}
 return h};
L.recap=(t,ta)=>{let h=xlab(t); const W=[['brakes','🚗','BRAKES'],['balance','⚖️','BALANCE'],['memory','🎬','MEMORY'],['breathing','🫁','BREATHING'],['liver','⏱️','1 DRINK/HR'],['nine','📞','911']];
 W.forEach((w,i)=>{const k=pop(t,aw('recap',w[0])-0.1,0.3); if(k>0) h+=`<g opacity="${k}" transform="translate(${70+i*100} 170) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><circle r="40" fill="${i===5?'#E5322D':'#fff'}" stroke="#0B1020" stroke-width="3"/>${T(0,12,w[1],30,'#fff')}${T(0,66,w[2],12,'#fff')}</g>`;});
 h+=stamp(320,270,'DEPRESSANT · TOP TO BOTTOM','#0B1020',pop(t,aw('recap','depressant')-0.1,0.3),-3,15);
 return h};
L.end=(t,ta)=>{let h=home(t,'day')+alx(200,136,0.44,t,{mood:'excited',gesture:'wave'})+sam(420,136,0.44,t,{mood:'proud'});
 h+=`<g transform="translate(420 70)" opacity="${pop(t,aw('end','limit')-0.3,0.3)}" filter="url(#drop)"><rect x="-90" y="-24" width="180" height="40" rx="12" fill="#fff" stroke="#0B1020" stroke-width="3"/>${T(0,4,'"I KNOW MY LIMIT" 🙄',13,'#0B1020')}</g>`;
 h+=`<rect width="640" height="360" fill="#0B1020" opacity="${0.45*pop(t,aw('end','hit')-0.3)}"/>`;
 return h};
// ---------- setup ----------
for(const k in S) delete S[k]; Object.assign(S,L);
const _alLong=window.setup; window.setup=function(d){_alLong(d); const v=$('#v defs'); if(v&&!v.dataset.al){v.dataset.al=1; v.insertAdjacentHTML('beforeend',adefs());}
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: NIH NIAAA (What is a standard drink; Alcohol\'s effects on health; Understanding the dangers of alcohol overdose; Interrupted memories: alcohol-induced blackouts; Hangovers; Alcohol and sleep); CDC (Alcohol poisoning deaths; Facts about U.S. standard drinks); WHO (2023: no safe level of alcohol for cancer); Dietary Guidelines for Americans 2020–2025.';};
