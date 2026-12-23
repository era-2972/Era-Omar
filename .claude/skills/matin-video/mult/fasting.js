// XRAY LAB — 36 hours without food (horizontal, 640x360). Loads after fastfood.js + chars.js
for(const k in CHAP) delete CHAP[k]; for(const k in CLOCK) delete CLOCK[k]; for(const k in HEAD) delete HEAD[k];
Object.assign(CHAP,{store:['HOURS 0–4','STORAGE MODE'],ware:['HOURS 4–8','OPEN THE WAREHOUSE'],coffee:['HOUR 6','COFFEE?'],waves:['HOURS 8–12','HUNGER WAVES'],switch:['HOURS 12–16','THE SWITCH'],hangry:['HOURS 16–20','HANGRY + KETONES'],brain:['HOUR 20','BRAIN FOG?'],scale:['HOUR 24','THE SCALE LIES'],auto:['HOURS 24–28','AUTOPHAGY'],cold:['HOUR 28','WHY SO COLD?'],horm:['HOURS 30–36','THE FINISH'],refeed:['AFTER','BREAKING THE FAST'],myths:['BONUS','4 MYTHS'],who:['WARNING','WHO SHOULD NOT'],recap:['RECAP','36 HOURS'],end:['','']});
Object.assign(CLOCK,{hook:'HOUR 0',store:'HOURS 0–4',ware:'HOURS 4–8',coffee:'HOUR 6',waves:'HOURS 8–12',switch:'HOURS 12–16',hangry:'HOURS 16–20',brain:'HOUR 20',scale:'HOUR 24',auto:'HOURS 24–28',cold:'HOUR 28',horm:'HOURS 30–36',refeed:'AFTER',myths:'MYTHS',who:'WARNING',recap:'RECAP',end:'END'});
Object.assign(HEAD,{hook:'*36 HOURS* WITHOUT FOOD',store:'HOUR 0: *STORAGE MODE* 📦',ware:'HOUR 4: *OPEN THE WAREHOUSE*',coffee:'HOUR 6: IS *COFFEE* OK? ☕',waves:'HOUR 8: *HUNGER WAVES* 🌊',switch:'HOUR 12: *THE SWITCH* 🔥',hangry:'HOUR 16: *HANGRY* 😡',brain:'HOUR 20: *BRAIN FOG?* 🧠',scale:'HOUR 24: THE SCALE *LIES* ⚖️',auto:'*AUTOPHAGY:* CELL CLEANUP',cold:'HOUR 28: WHY SO *COLD?* ❄️',horm:'HOUR 30–36: *THE FINISH* ⏱',refeed:'HOW TO *BREAK THE FAST*',myths:'*4 FASTING MYTHS* ❌',who:'**DON\'T TRY THIS IF…** ⚠️',recap:'*36 HOURS* IN 30 SECONDS',end:''});
const _ffSetup=window.setup;
window.setup=function(d){_ffSetup(d); const v=$('#v defs'); if(v&&!v.dataset.g){v.dataset.g=1; v.insertAdjacentHTML('beforeend',guyDefs().replace(/^<defs>|<\/defs>$/g,'')+`<radialGradient id="fatC" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFF4C2"/><stop offset=".6" stop-color="#F6D26A"/><stop offset="1" stop-color="#C89A2A"/></radialGradient><radialGradient id="cellG" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#C9F3FF" stop-opacity=".9"/><stop offset=".8" stop-color="#5FB8E6" stop-opacity=".55"/><stop offset="1" stop-color="#2E7AB0" stop-opacity=".8"/></radialGradient><linearGradient id="mug" x1="0" x2="1"><stop offset="0" stop-color="#C9D2DC"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#9AA6B4"/></linearGradient><linearGradient id="canD" x1="0" x2="1"><stop offset="0" stop-color="#7A8696"/><stop offset=".35" stop-color="#E9EEF3"/><stop offset=".7" stop-color="#B7C2CF"/><stop offset="1" stop-color="#6E7A88"/></linearGradient>`);}};
// ---------- Tony ----------
const TONY={real:1,skin:'light',hair:'bald',hairCol:'#B45A22',beard:1,beardCol:'#B45A22',browCol:'#8A3A12',top:'flannel',eyeCol:'#3A6A9A'};
// arm: 'belly' | 'head' | 'cup' | 'push' | 'wave' | null
function tony(cx,cy,s,t,o={}){const q=Object.assign({},TONY,o); const shake=o.shiver?Math.sin(t*60)*1.2:0;
 let h=`<g transform="translate(${shake} 0)">`+guy(cx,cy,s,t,q);
 const arm=(side,hx,hy)=>{const sx=side*112, sy=150; const mx=(sx+hx)/2+side*20, my=Math.max(sy,hy)+30;
  return `<path d="M${sx} ${sy} Q${mx} ${my} ${hx} ${hy}" stroke="#0B1020" stroke-width="48" fill="none" stroke-linecap="round"/><path d="M${sx} ${sy} Q${mx} ${my} ${hx} ${hy}" stroke="${q.top==='hoodie'?'#B02A24':'#2E6E3E'}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M${sx} ${sy} Q${mx} ${my} ${hx} ${hy}" stroke="url(#plaid)" stroke-width="38" fill="none" stroke-linecap="round" opacity="${q.top==='hoodie'?0:1}"/><ellipse cx="${hx}" cy="${hy}" rx="24" ry="21" fill="url(#sk_light)" stroke="#7A4A30" stroke-width="2.5"/><path d="M${hx-14} ${hy-6} q14 -8 28 0" stroke="#9A6248" stroke-width="2" fill="none"/>`};
 let a='';
 if(o.arm==='belly') a=arm(1,30+Math.sin(t*3)*4,215)+arm(-1,-30,225);
 else if(o.arm==='head') a=arm(1,52,-48+Math.sin(t*5)*3)+arm(-1,-52,-46);
 else if(o.arm==='cup') a=arm(1,70,150);
 else if(o.arm==='push') a=arm(1,90+40*(o.k||0),230);
 else if(o.arm==='wave') a=arm(1,120,40+Math.sin(t*10)*14);
 else if(o.arm==='hug') a=arm(1,-60,190)+arm(-1,60,180);
 else if(o.arm==='eat') a=arm(1,lerp(80,26,o.k||0),lerp(200,36,o.k||0));
 else if(o.arm==='hold') a=arm(1,90,150);
 if(a) h+=`<g transform="translate(${cx} ${cy}) scale(${s})">${a}</g>`;
 if(o.steam){for(let i=0;i<6;i++){const p=(t*1.2+i/6)%1; h+=`<circle cx="${cx+(i%2?1:-1)*(38+10*p)*s/0.7}" cy="${cy-60*s/0.7-p*50}" r="${6+10*p}" fill="#fff" opacity="${0.6*(1-p)}"/>`;}}
 if(o.red) h+=`<ellipse cx="${cx}" cy="${cy-30*s}" rx="${46*s}" ry="${56*s}" fill="#FF3B30" opacity="${0.18*o.red}"/>`;
 return h+'</g>'}

// emotion timeline: L=[[word,mood,fx[],emoji,n]] -> current state
function emo(t,act,L,def){let st={mood:def,fx:[],e:null,t0:-9}; for(const r of L){const tw=aw(act,r[0],r[4]||0)-0.15; if(t>=tw) st={mood:r[1],fx:r[2]||[],e:r[3]||null,t0:tw};} return st}
function bubble(t,st,x,y){if(!st.e) return ''; const k=t-st.t0; if(k>1.8||k<0) return ''; const a=clamp(k/0.2), f=1-clamp((k-1.4)/0.4);
 return `<g transform="translate(${x} ${y-12*k}) scale(${0.5+0.5*eob(a)})" opacity="${f}"><circle r="28" fill="#fff" stroke="#0B1020" stroke-width="3"/><path d="M-22 16 L-36 30 L-12 24Z" fill="#fff" stroke="#0B1020" stroke-width="3" stroke-linejoin="round"/><circle r="25" fill="#fff"/><text y="11" font-size="30" text-anchor="middle">${st.e}</text></g>`}
function tonyE(cx,cy,s,t,act,L,def,o={}){const st=emo(t,act,L,def); const bounce=(t-st.t0)<0.5?Math.sin(Math.PI*clamp((t-st.t0)/0.5))*-8*s/0.7:0;
 return `<g transform="translate(0 ${bounce})">`+tony(cx,cy,s,t,Object.assign({},o,{mood:st.mood,fx:(o.fx||[]).concat(st.fx)}))+`</g>`+bubble(t,st,cx+100*s/0.7,cy-30*s/0.7)}
// small face-cam for lab scenes
function cam(t,act,L,def,x=52,y=112,r=36){const st=emo(t,act,L,def); const id='cam'+Math.round(x);
 return `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><circle cx="${x}" cy="${y}" r="${r+4}" fill="#0B1020"/><g clip-path="url(#${id})"><rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" fill="#4C6E78"/>${tony(x,y+46,0.78,t,{mood:st.mood,fx:st.fx})}</g><circle cx="${x}" cy="${y}" r="${r+2}" fill="none" stroke="#fff" stroke-width="3"/>${T(x,y+r+16,'TONY',9,'#fff',{st:'#0B1020',sw:3})}`+bubble(t,st,x+r+14,y-r+4)}
const stamp=(x,y,txt,col,k,rot=-8,sz=20)=>k<=0?'':`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${1+1.2*(1-eob(clamp(k)))})" opacity="${clamp(k*3)}">${(()=>{const w=txt.length*sz*0.66+28;return `<rect x="${-w/2}" y="${-sz-4}" width="${w}" height="${sz*2+8}" rx="8" fill="${col}" stroke="#fff" stroke-width="3"/>`})()}${T(0,sz*0.36,txt,sz,'#fff')}</g>`;
const ptag=(t,t0,x,y,txt,bg,fg='#fff',rot=-3,sz=13)=>{const k=pop(t,t0,0.3); return k<=0?'':`<g transform="translate(${x} ${y}) scale(${0.4+0.6*eob(k)})" opacity="${clamp(k*2)}">${tag(0,0,txt,bg,fg,rot,sz)}</g>`};
const src=(t,t0,x,y,txt)=>{const k=pop(t,t0,0.4); return k<=0?'':`<g opacity="${k}">${tag(x,y,txt,'#fff','#0B1020',0,9)}</g>`};
function plate(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><ellipse rx="92" ry="22" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/><ellipse rx="70" ry="15" fill="#F7F9FB"/></g>`}
function glass(x,y,s=1,lv=0.7){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 -60 L22 -60 L17 40 L-17 40Z" fill="#9FD8FF" opacity=".25"/><path d="M${-22+5*(1-lv)} ${40-100*lv} L${22-5*(1-lv)} ${40-100*lv} L17 40 L-17 40Z" fill="#8ED2FF" opacity=".75"/><path d="M-22 -60 L22 -60 L17 40 L-17 40Z" fill="url(#glassG)" stroke="#7FB9D6" stroke-width="2"/></g>`}
function mug(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M26 -20 q26 0 26 22 q0 22 -26 22" fill="none" stroke="#C9D2DC" stroke-width="9"/><path d="M-32 -34 H32 L28 36 Q0 46 -28 36Z" fill="url(#mug)" stroke="#9AA6B4" stroke-width="2"/><ellipse cx="0" cy="-34" rx="32" ry="8" fill="#3A2214"/><ellipse cx="-6" cy="-36" rx="12" ry="2.5" fill="#7A4A2A" opacity=".6"/></g>`}
function latte(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-40 -70 L40 -70 L30 70 L-30 70Z" fill="#C89A6A"/><path d="M-36 -40 L36 -40 L33 0 L-33 0Z" fill="#E8D2B0"/><rect x="-44" y="-82" width="88" height="14" rx="6" fill="#fff"/><path d="M-40 -82 Q-30 -130 0 -126 Q30 -132 40 -82Z" fill="#FFFDF6" stroke="#E9DCC6" stroke-width="2"/><path d="M-20 -110 q10 -14 20 0 q10 -14 20 0" stroke="#7A4A2A" stroke-width="3" fill="none"/><rect x="-30" y="10" width="60" height="26" rx="4" fill="#2E6E3E"/>${T(0,28,'LATTE',12,'#fff')}</g>`}
function soda(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><rect x="-24" y="-50" width="48" height="100" rx="8" fill="url(#canD)"/><rect x="-24" y="-16" width="48" height="36" fill="#0B1020" opacity=".85"/>${T(0,0,'DIET',11,'#fff')}${T(0,14,'SODA',11,'#7FD0FF')}<ellipse cy="-50" rx="24" ry="5" fill="#C9D2DC"/></g>`}
function timer(x,y,s,txt,col='#FF4B45'){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><rect x="-110" y="-46" width="220" height="92" rx="16" fill="#1C1F26" stroke="#0B1020" stroke-width="4"/><rect x="-96" y="-34" width="192" height="68" rx="8" fill="#0A0C10"/>${T(0,16,txt,38,col)}<rect x="-30" y="-58" width="60" height="14" rx="5" fill="#3A3F4A"/></g>`}
function warehouse(x,y,s,fill,open,t){let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-110 -40 L0 -100 L110 -40 V80 H-110Z" fill="url(#liverG)" stroke="#3A0E0A" stroke-width="3"/>${T(0,-52,'LIVER',16,'#FFE3D8')}<rect x="-90" y="-30" width="180" height="104" rx="4" fill="#2A0C08"/>`;
 const n=Math.round(15*fill); for(let i=0;i<n;i++){const c=i%5,r=Math.floor(i/5); h+=`<g transform="translate(${-80+c*34} ${44-r*32})"><rect width="30" height="28" rx="3" fill="#D9A55A" stroke="#7A4A1A" stroke-width="2"/>${T(15,19,'G',12,'#7A4A1A')}</g>`;}
 h+=`<rect x="${-90-80*open}" y="-30" width="90" height="104" fill="#8E2E24" stroke="#3A0E0A" stroke-width="2" opacity="${1-open*0.2}"/><rect x="${0+80*open}" y="-30" width="90" height="104" fill="#8E2E24" stroke="#3A0E0A" stroke-width="2" opacity="${1-open*0.2}"/>`;
 return h+'</g>'}
function fatCell(x,y,r,t){return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#fatC)" stroke="#A8801A" stroke-width="2.5"/><ellipse cx="${-r*.3}" cy="${-r*.35}" rx="${r*.3}" ry="${r*.15}" fill="#fff" opacity=".6"/>${T(0,r*0.15,'FAT',Math.max(9,r*0.35),'#8A6010')}</g>`}
const kb=(cy)=>kitchenBG(cy);
const S2=S;
// ---------- scenes ----------
S2.hook=(t,ta)=>{const z=1+0.25*Math.exp(-t*2.5); let h=`<g transform="translate(320 180) scale(${z}) translate(-320 -180)">`+kb(262);
 const push=pop(t,aw('hook','stop')-0.1,0.6);
 h+=glass(440,250,0.7,0.8);
 h+=tonyE(190,150,0.72,t,'hook',[['stop','sad',['tear'],'😭'],['twenty','shock',[],'😱'],['made','angry',['vein'],'🤬']],'drool',{arm:'push',k:push,fx:t<aw('hook','stop')?['drool']:[]});
 h+=plate(250+150*eo(push),282,0.8)+burger(250+150*eo(push),262,0.5);
 const tk=pop(t,aw('hook','start')-0.1,0.3), rem=36*3600-Math.max(0,(t-aw('hook','start'))*3600*2);
 const hh=Math.floor(rem/3600), mm=Math.floor(rem%3600/60), ss=Math.floor(rem%60);
 h+=timer(500,120,0.85,`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`,tk>0?'#7CFF6B':'#FF4B45')+tag(500,180,'🚫🍔 NO FOOD · 💧 WATER ONLY','#FFD84A','#0B1020',-2,12);
 h+=`</g>`;
 h+=ptag(t,aw('hook','twenty')-0.1,470,232,'👀 28,000,000 VIEWS','#0B1020','#FFD84A',3,14);
 h+=stamp(470,272,'MADE UP?! ❌','#E5322D',pop(t,aw('hook','made')-0.1,0.4),-6,16);
 const rs=pop(t,aw('hook','real')-0.1,0.4); if(rs>0) h+=`<rect width="640" height="360" fill="#0B1020" opacity="${0.55*rs}"/>`+stamp(320,150,'✅ REAL SCIENCE','#2FA866',rs,-4,26);
 const ic=[['twelve','🔌 HOUR 12: THE SWITCH'],['twentytwo','🍬 HOUR 22: NEW SUGAR'],['lie','⚖️ THE SCALE LIES']];
 if(rs>0) ic.forEach((c,i)=>{h+=ptag(t,aw('hook',c[0])-0.1,320,206+i*30,c[1],'#fff','#0B1020',i%2?2:-2,13)});
 return h};
S2.store=(t,ta)=>{let h=labBG(t)+body(150,190,0.95,t,aw('store','insulin')<t?'pancreas':'stomach',{full:1});
 const k=clamp((t-aw('store','blood')+0.2)/1.5);
 let inner=curve(24,46,250,84,u=>0.25+0.6*Math.exp(-Math.pow((u-0.45)/0.25,2)),k,'#E5322D',{grid:1})+T(30,44,'BLOOD SUGAR',11,'#59607A',{a:'start'});
 inner+=`<g opacity="${pop(t,aw('store','insulin')-0.1)}">${tag(150,156,'💉 INSULIN: "STORE EVERYTHING!"','#3E8EDE','#fff',-2,12)}</g>`;
 const g=pop(t,aw('store','glycogen')-0.2,1.2);
 inner+=`<g opacity="${clamp(g*3)}" transform="translate(80 210)">${[...Array(Math.round(6*g))].map((_,i)=>`<g transform="translate(${(i%3)*30} ${-Math.floor(i/3)*26})"><rect width="26" height="24" rx="3" fill="#D9A55A" stroke="#7A4A1A" stroke-width="2"/>${T(13,17,'G',11,'#7A4A1A')}</g>`).join('')}${T(45,30,'GLYCOGEN',10,'#7A4A1A')}</g>`;
 const f=pop(t,aw('store','fat',1)-0.2,1.0); inner+=`<g opacity="${clamp(f*3)}">${fatCell(225,198,16+14*f,t)}</g>`;
 h+=panel(320,58,302,236,'📦 STORAGE MODE',inner);
 h+=cam(t,'store',[['last','happy',[],'🍔'],['insulin','proud',[],'💉'],['storage','excited',[],'📦']],'happy');
 return h};
S2.ware=(t,ta)=>{let h=labBG(t); const op=pop(t,aw('ware','open')-0.1,0.8), fl=1-0.35*pop(t,aw('ware','breaks')-0.2,3);
 h+=warehouse(170,180,1.05,fl,op,t);
 if(op>0) for(let i=0;i<6;i++){const p=((t*0.6+i/6)%1); h+=`<g transform="translate(${170+p*190} ${200+Math.sin(p*6)*8})" opacity="${op*(1-p)}"><rect width="16" height="14" rx="2" fill="#D9A55A" stroke="#7A4A1A"/></g>`;}
 h+=ptag(t,aw('ware','glucagon')-0.1,170,262,'🔑 GLUCAGON: "OPEN UP!"','#2FA866','#fff',-2,14);
 let inner=curve(24,50,250,100,u=>0.45+0.03*Math.sin(u*20),clamp((t-aw('ware','steady')+0.6)/1.2),'#2FA866',{grid:1})+T(30,48,'BLOOD SUGAR',11,'#59607A',{a:'start'})+`<g opacity="${pop(t,aw('ware','steady'))}">${TX(150,180,'STEADY ✅',24,'#2FA866',{sw:0})}</g>`;
 h+=panel(360,64,262,210,'🩸 BLOOD SUGAR'.replace('🩸','📈'),inner);
 const e=pop(t,aw('ware','everyone')-0.1,0.5); if(e>0) h+=`<g opacity="${e}"><rect width="640" height="360" fill="#0A1030" opacity=".6"/><g transform="translate(320 150)"><circle r="40" fill="#FFF6D8"/><circle cx="16" cy="-10" r="36" fill="#0A1030"/></g>${TX(320,240,'🌙 IT HAPPENS EVERY NIGHT',26,'#fff')}</g>`;
 h+=cam(t,'ware',[['glucagon','shock',[],'🔑'],['fine','proud',[],'😎'],['everyone','tired',[],'😴']],'happy');
 return h};
S2.coffee=(t,ta)=>{let h=kb(250); h+=tonyE(140,140,0.66,t,'coffee',[['coffee','excited',[],'☕'],['good','happy',[],'🙌'],['sugar','drool',['drool'],'🤤'],['over','shock',[],'😱'],['diet','disgust',[],'🤨'],['headache','pain',['sweat'],'🤕']],'hungry',{arm:t>aw('coffee','headache')-0.3?'head':'wave'});
 const d=[[300,'black',mug(300,236,0.9),'☕ ≈ 2 kcal ✅','#2FA866'],[390,'plain',glass(390,240,0.7,0.75),'💧 TEA / WATER ✅','#2FA866'],[490,'sugar',latte(490,224,0.75),'FAST OVER ❌','#E5322D'],[585,'diet',soda(585,240,0.8),'❓ MIXED','#59607A']];
 d.forEach((c,i)=>{const k=pop(t,aw('coffee',c[1])-0.2,0.4); if(k>0) h+=`<g opacity="${k}" transform="translate(0 ${20*(1-eob(k))})">${c[2]}${tag(c[0],168-(i%2)*22,c[3],c[4],'#fff',i%2?3:-3,11)}</g>`;});
 const hd=pop(t,aw('coffee','headache')-0.2,0.4); if(hd>0) h+=`<g opacity="${hd}">${[0,1,2].map(i=>`<path d="M${80+i*40} ${42-i%2*8} l8 12 l-6 2 l8 14" stroke="#FFD84A" stroke-width="4" fill="none"/>`).join('')}</g>`+ptag(t,aw('coffee','headache')-0.1,300,100,'🤕 CAFFEINE WITHDRAWAL','#E5322D','#fff',-2,13);
 return h};
S2.waves=(t,ta)=>{let h=kb(262)+tonyE(150,140,0.68,t,'waves',[['growls','shock',['sweat'],'😳'],['weird','disgust',[],'🤔'],['hunger','hungry',[],'🍔'],['waves','proud',[],'😎'],['passes','happy',[],'👍']],'hungry',{arm:'belly'});
 const gr=pop(t,aw('waves','growls')-0.1,0.3); if(gr>0) h+=`<g opacity="${gr}">${TX(150+Math.sin(t*30)*2,300,'GRRRR〰',22,'#FFD84A')}</g>`;
 const tg=aw('waves','scientists')-0.3, ph=t<tg;
 let inner;
 if(ph){const p=(t*0.7)%1; inner=`<path d="M40 70 Q150 40 260 70 Q280 110 240 120 Q140 100 60 130 Q30 160 80 180 Q170 170 250 190" fill="none" stroke="url(#gutG)" stroke-width="22" stroke-linecap="round"/><circle cx="${40+220*p}" cy="${70+120*p}" r="16" fill="#7FD0FF" opacity=".7"/>${T(150,214,'🧹 CLEANING WAVE ≈ EVERY 90–120 MIN',11,'#0B1020')}`;
  h+=panel(330,58,300,230,'🌀 EMPTY GUT',inner);}
 else {const k=clamp((t-tg)/2.5); inner=curve(24,46,252,96,u=>0.2+0.6*Math.max(Math.exp(-Math.pow((u-0.18)/0.05,2)),Math.exp(-Math.pow((u-0.5)/0.05,2)),Math.exp(-Math.pow((u-0.82)/0.05,2))),k,'#E5322D',{grid:1})+T(30,44,'GHRELIN (HUNGER HORMONE)',10,'#59607A',{a:'start'})+[['BREAKFAST',0.18],['LUNCH',0.5],['DINNER',0.82]].map(c=>k>c[1]?T(24+252*c[1],160,c[0],10,'#E5322D'):'').join('')+(k>0.3?T(150,176,'Natalucci et al., Eur J Endocrinol, 2005',9,'#59607A',{w:800}):'');
  h+=panel(330,58,300,186,'📈 33-HOUR FAST',inner);}
 h+=ptag(t,aw('waves','waves')-0.1,480,264,'🌊 HUNGER COMES IN WAVES','#3E8EDE','#fff',-2,14);
 return h};
S2.switch=(t,ta)=>{let h=labBG(t); const sw=pop(t,aw('switch','switch')-0.1,0.5);
 h+=`<g transform="translate(140 170)" filter="url(#drop)"><rect x="-80" y="-90" width="160" height="180" rx="18" fill="#2A3346" stroke="#0B1020" stroke-width="4"/>${T(0,-56,'SUGAR',18,sw<0.5?'#FFD84A':'#59607A')}${T(0,78,'FAT 🔥',18,sw>0.5?'#FF8A3A':'#59607A')}<rect x="-10" y="-36" width="20" height="92" rx="8" fill="#0B1020"/><g transform="rotate(${lerp(-35,35,eob(sw))})"><rect x="-6" y="-70" width="12" height="70" rx="6" fill="#C9D2DC"/><circle cy="-74" r="16" fill="#E5322D" stroke="#0B1020" stroke-width="3"/></g></g>`;
 const ph2=aw('switch','second')-0.2;
 let inner;
 if(t<ph2){const low=1-0.8*pop(t,aw('switch','low')-0.2,1); const fk=pop(t,aw('switch','fat')-0.2,0.5);
  inner=`${T(150,52,'LIVER SUGAR STORE',12,'#0B1020')}<rect x="40" y="62" width="220" height="24" rx="12" fill="#E6EBF2"/><rect x="40" y="62" width="${220*low}" height="24" rx="12" fill="${low<0.4?'#E5322D':'#2FA866'}"/>${T(150,80,Math.round(low*100)+'%',13,'#fff')}<g opacity="${fk}">${fatCell(80,160,30,t)}${[0,1,2,3].map(i=>{const p=(t*0.8+i/4)%1;return `<circle cx="${110+p*110}" cy="${160+Math.sin(p*7)*6}" r="6" fill="#F6D26A" stroke="#A8801A"/>`}).join('')}<g transform="translate(240 160)"><ellipse rx="34" ry="22" fill="#C2493E" stroke="#5A1812" stroke-width="2"/>${T(0,5,'MUSCLE',10,'#fff')}</g></g>`;
  h+=panel(320,58,304,230,'⚡ HOUR 12',inner);}
 else {const pk=clamp((t-aw('switch','two')+0.3)/1.0); const ang=pk*0.64*Math.PI*2;
  inner=`<g transform="translate(110 130)"><circle r="62" fill="#E6EBF2"/><path d="M0 0 L0 -62 A62 62 0 ${ang>Math.PI?1:0} 1 ${62*Math.sin(ang)} ${-62*Math.cos(ang)}Z" fill="#E5322D"/>${TX(0,8,Math.round(64*pk)+'%',22,'#fff')}</g>${T(240,110,'NEW SUGAR',14,'#E5322D')}${T(240,128,'MADE BY',11,'#59607A',{w:800})}${T(240,144,'THE LIVER',11,'#59607A',{w:800})}${T(150,190,'FIRST 22 HOURS OF A FAST',11,'#0B1020')}`;
  h+=panel(320,58,304,200,'🧪 GLUCONEOGENESIS',inner)+src(t,aw('switch','study')+0.2,472,270,'Rothman et al., Science, 1991');}
 h+=ptag(t,aw('switch','running')-0.1,140,268,'🔥 RUNNING ON FAT','#FF8A3A','#fff',-3,15);
 h+=cam(t,'switch',[['switch','shock',[],'⚡'],['low','sad',['sweat'],'😰'],['fat','excited',[],'🔥'],['two','shock',[],'🤯']],'hungry');
 return h};
S2.hangry=(t,ta)=>{let h=kb(262); const k2=aw('hangry','meanwhile')-0.2;
 h+=tonyE(150,140,0.68,t,'hangry',[['cranky','angry',['vein'],'💢'],['hangry','angry',['vein'],'😤'],['meanwhile','tired',[],'🤔'],['weeks','shock',[],'😮'],['fruity','disgust',['blush'],'😬']],'angry',{red:t<k2?1:0.2,steam:t<k2});
 if(t<k2){h+=ptag(t,aw('hangry','hangry')-0.1,460,150,'HANGRY = HUNGRY + ANGRY 😡','#E5322D','#fff',-3,16)+src(t,aw('hangry','study')-0.1,460,196,'Swami et al., PLOS ONE, 2022');}
 else {const w=pop(t,aw('hangry','weeks')-0.2,1.2);
  const inner=`${T(150,56,'BRAIN FUEL FROM KETONES',12,'#0B1020')}${hbar(30,84,240,0.08,'HOUR 16','small',"#3E8EDE")}${hbar(30,140,240,0.66*w,'AFTER WEEKS OF STARVATION',w>0.9?'up to ⅔':'',"#2FA866")}${[0,1,2,3,4].map(i=>{const p=(t*0.7+i/5)%1;return `<circle cx="${40+p*220}" cy="${190}" r="5" fill="#9FD8FF" stroke="#3E8EDE" opacity="${1-p}"/>`}).join('')}`;
  h+=panel(330,58,300,214,'🧠 KETONES',inner)+src(t,aw('hangry','weeks'),480,290,'Owen et al., J Clin Invest, 1967');
  const fr=pop(t,aw('hangry','fruity')-0.1,0.4); if(fr>0) h+=`<g opacity="${fr}">${[0,1,2].map(i=>`<circle cx="${210+i*22+Math.sin(t*3+i)*4}" cy="${150-i*10}" r="${10+i*4}" fill="#E8FFD0" opacity=".7"/>`).join('')}</g>`+ptag(t,aw('hangry','fruity')-0.1,250,110,'🍐 FRUITY BREATH','#2FA866','#fff',4,12);}
 return h};
S2.brain=(t,ta)=>{let h=labBG(t); const pz=pop(t,aw('brain','pizza')-0.3,0.4);
 h+=`<g transform="translate(150 170)"><path d="M-70 0 Q-74 -70 0 -76 Q74 -70 70 0 Q72 50 20 56 Q0 60 -20 56 Q-72 50 -70 0Z" fill="url(#brainG)" stroke="#A84E64" stroke-width="3"/>${[...Array(6)].map((_,i)=>`<path d="M${-50+i*20} -50 q10 14 0 28 q-10 14 0 28" stroke="#A84E64" stroke-width="2.4" fill="none"/>`).join('')}</g>`;
 if(pz>0) h+=`<g opacity="${pz}" transform="translate(250 78) scale(${0.6+0.4*eob(pz)})"><ellipse rx="56" ry="38" fill="#fff" stroke="#0B1020" stroke-width="3"/><circle cx="-60" cy="38" r="8" fill="#fff" stroke="#0B1020" stroke-width="2"/><path d="M-28 20 L0 -26 L28 20Z" fill="#F2C14A" stroke="#A8701A" stroke-width="2"/><circle cx="-6" cy="4" r="5" fill="#E5322D"/><circle cx="8" cy="12" r="5" fill="#E5322D"/><circle cx="2" cy="-8" r="4" fill="#E5322D"/></g>`;
 const n=Math.round(71*eo(clamp((t-aw('brain','seventy')+0.2)/0.8))); const sm=pop(t,aw('brain','same')-0.2,0.6); const ca=pop(t,aw('brain','catches')-0.1);
 let inner=`${TX(80,74,n,34,'#3E8EDE',{sw:0})}${T(80,94,'STUDIES',11,'#59607A',{w:800})}<g opacity="${sm}"><rect x="160" y="${110-70*sm}" width="40" height="${70*sm}" rx="5" fill="#3E8EDE"/><rect x="220" y="${110-68*sm}" width="40" height="${68*sm}" rx="5" fill="#2FA866"/>${T(180,126,'FASTED',9,'#0B1020')}${T(240,126,'FED',9,'#0B1020')}${T(210,44+20,'≈',22,'#0B1020')}</g><g opacity="${ca}">${T(24,160,'• FASTS > 12 H: SMALL DROP',11,'#E5322D',{a:'start'})}${T(24,180,'• KIDS: BIGGER DROP',11,'#E5322D',{a:'start'})}</g>`;
 inner+=`<g opacity="${pop(t,aw('brain','food')-0.1)}">${T(150,198,'🍔 FOOD TESTS = BIGGEST EFFECT',12,'#0B1020')}</g>`;
 h+=panel(330,52,300,212,'🧠 THINKING TESTS',inner)+src(t,aw('brain','seventy'),480,274,'Bamberg & Moreau, Psychological Bulletin, 2025'.replace('&','&amp;'));
 h+=cam(t,'brain',[['think','disgust',[],'🤔'],['same','proud',[],'🧠'],['catches','sad',[],'😕'],['pizza','drool',['drool'],'🍕']],'hungry');
 return h};
S2.scale=(t,ta)=>{let h=`<rect width="640" height="360" fill="url(#dawn)"/><rect x="0" y="250" width="640" height="110" fill="#DCE3EA"/>`;for(let i=0;i<9;i++) h+=`<path d="M${i*80} 250 V360" stroke="#C2CCD6" stroke-width="2"/>`;
 const dn=pop(t,aw('scale','down')-0.3,1.0), lie=pop(t,aw('scale','lie')-0.1,0.3);
 h+=`<g transform="translate(170 270)" filter="url(#drop)"><rect x="-100" y="-26" width="200" height="56" rx="18" fill="#F4F7FA" stroke="#9AA6B4" stroke-width="3"/><rect x="-46" y="-16" width="92" height="30" rx="6" fill="${lie>0.5?'#E5322D':'#0B1020'}"/>${T(0,6,lie>0.5?'LIAR 🤥':('−'+(2*eo(dn)).toFixed(1)+' lb'),16,'#7CFF6B')}</g>`;
 h+=tonyE(170,112,0.56,t,'scale',[['down','excited',[],'🎉'],['lie','shock',[],'😱'],['three','sad',[],'😢'],['water',  'disgust',[],'🙄',2]],'happy');
 const th=pop(t,aw('scale','three')-0.2,0.5), lv=pop(t,aw('scale','leaves')-0.2,1.2);
 let inner=`<g opacity="${th}"><g transform="translate(60 80)"><rect x="-30" y="-28" width="60" height="56" rx="6" fill="#D9A55A" stroke="#7A4A1A" stroke-width="3"/>${T(0,8,'1 g',16,'#7A4A1A')}</g>${T(110,88,'+',24,'#0B1020')}${[0,1,2].map(i=>`<g transform="translate(${150+i*42+lv*(40+i*30)} ${80-lv*(60+i*20)})" opacity="${1-lv}"><path d="M0 -22 Q16 0 14 10 A14 14 0 0 1 -14 10 Q-16 0 0 -22Z" fill="#3E8EDE"/>${T(0,10,'1 g',9,'#fff')}</g>`).join('')}${T(150,140,'GLYCOGEN + 3 g WATER',13,'#0B1020')}</g>`;
 inner+=`<g opacity="${pop(t,aw('scale','salt')-0.2)}">${T(150,178,'🧂 LOW INSULIN → KIDNEYS FLUSH SALT',11,'#59607A',{w:800})}</g>`;
 h+=panel(340,58,290,190,'💧 WHERE THE POUNDS WENT',inner)+ptag(t,aw('scale','water',2)-0.1,485,266,'💧 MOSTLY WATER','#3E8EDE','#fff',-3,16);
 return h};
S2.auto=(t,ta)=>{let h=labBG(t); h+=`<g transform="translate(170 180)"><circle r="120" fill="url(#cellG)" stroke="#7FD0FF" stroke-width="3"/><circle cx="-20" cy="-10" r="34" fill="#3E6FB0" opacity=".7"/>`;
 for(let i=0;i<7;i++){const a=i*0.9+0.4, r=70, x=Math.cos(a)*r, y=Math.sin(a)*r; const p=clamp(((t-aw('auto','cells')+0.2)*0.5-i*0.12));
  h+=`<g transform="translate(${x} ${y})"><path d="M-10 -4 q5 -10 10 0 q6 10 12 -2" stroke="#7A7F8A" stroke-width="4" fill="none" opacity="${1-p}"/>${p>0?`<circle r="${16*(p<0.6?p/0.6:1)}" fill="none" stroke="#2FA866" stroke-width="3" stroke-dasharray="${p<0.6?'60 40':'0'}"/>`:''}${p>0.95?`<circle r="4" fill="#7CFF6B"/>`:''}</g>`;}
 h+=`</g>`+ptag(t,aw('auto','selfeating')-0.1,170,76,'🧹 "SELF-EATING" = RECYCLING','#2FA866','#fff',-2,13);
 const m=pop(t,aw('auto','mice')-0.1), hu=pop(t,aw('auto','humans')-0.1);
 const card=(y,k,emo,title,sub,col)=>k<=0?'':`<g opacity="${k}" transform="translate(${360+30*(1-eob(k))} ${y})" filter="url(#drop)"><rect width="260" height="84" rx="14" fill="#fff" stroke="#0B1020" stroke-width="3"/><text x="40" y="54" font-size="34" text-anchor="middle">${emo}</text>${T(80,36,title,15,col,{a:'start'})}${T(80,58,sub,10,'#59607A',{a:'start',w:800})}</g>`;
 h+=card(66,m,'🐭','MICE: BOOSTED ✅','1–2 days fasting · Alirezaei 2010','#2FA866')+card(162,hu,'🧑','HUMANS: ❓','very hard to measure','#E5322D');
 h+=stamp(490,268,'"PEAK AT HOUR 36" = MYTH ❌','#E5322D',pop(t,aw('auto','maxes')-0.1,0.4),-4,14);
 h+=cam(t,'auto',[['autophagy','shock',[],'😮'],['mice','happy',[],'🐭'],['honest','disgust',[],'🤨'],['maxes','angry',['vein'],'❌']],'tired');
 return h};
S2.cold=(t,ta)=>{let h=kb(262)+`<rect width="640" height="360" fill="#5FA8E6" opacity=".22"/>`; for(let i=0;i<20;i++){const p=(t*0.15+rnd(i))%1; h+=`<circle cx="${640*rnd(i+5)+Math.sin(t+i)*10}" cy="${p*360}" r="${1.5+2*rnd(i)}" fill="#fff" opacity=".7"/>`;}
 h+=tonyE(150,140,0.68,t,'cold',[['cold','pain',[],'🥶'],['heat','sad',[],'🔥'],['normal','tired',[],'😐'],['shaking','shock',['sweat'],'⚠️']],'pain',{top:'hoodie',arm:'hug',shiver:1});
 h+=ptag(t,aw('cold','hoodie')-0.1,268,112,'🥶 BRRR…','#3E8EDE','#fff',-3,15);
 const r1=pop(t,aw('cold','first')-0.1), r2=pop(t,aw('cold','second')-0.1);
 let inner=`<g opacity="${r1}"><text x="34" y="78" font-size="30" text-anchor="middle">🔥</text>${T(62,64,'DIGESTION = HEAT',14,'#0B1020',{a:'start'})}${T(62,82,'≈ 10% of calories eaten',11,'#59607A',{a:'start',w:800})}${pop(t,aw('cold','heater')-0.2)>0?`<path d="M18 50 L50 90" stroke="#E5322D" stroke-width="5"/>${T(240,82,'OFF',14,'#E5322D')}`:''}</g>`;
 inner+=`<g opacity="${r2}"><text x="34" y="150" font-size="30" text-anchor="middle">🦋</text>${T(62,136,'THYROID HORMONE T3',14,'#0B1020',{a:'start'})}${T(62,154,'60-hour fast: −24% to −55%',11,'#59607A',{a:'start',w:800})}<g transform="translate(250 140)"><circle r="20" fill="#E6EBF2" stroke="#0B1020" stroke-width="2"/><path d="M0 0 L${-14*Math.cos(pop(t,aw('cold','sixty'),1)*1.2)} ${-14*Math.sin(pop(t,aw('cold','sixty'),1)*1.2+0.6)}" stroke="#E5322D" stroke-width="4" stroke-linecap="round"/></g></g>`;
 h+=panel(330,58,300,176,'❄️ WHY SO COLD?',inner);
 const w=pop(t,aw('cold','shaking')-0.1,0.4); if(w>0) h+=`<g opacity="${w}" transform="translate(480 262) scale(${0.6+0.4*eob(w)})">${tag(0,0,'⚠️ DIZZY / SHAKING? STOP & EAT','#FFD84A','#0B1020',-2,14)}</g>`;
 return h};
S2.horm=(t,ta)=>{let h=labBG(t); const pB=aw('horm','metabolism')-0.2, pC=aw('horm','stops')-1.3;
 if(t<pB){h+=body(150,190,0.95,t,'brain'); const k=pop(t,aw('horm','tripled')-0.3,0.8);
  const inner=`<rect x="60" y="${160-34}" width="60" height="34" rx="6" fill="#9FD8FF"/>${T(90,178,'FED',11,'#0B1020')}<rect x="180" y="${160-102*k}" width="60" height="${102*k}" rx="6" fill="#2FA866"/>${T(210,178,'DAY 5 FAST',11,'#0B1020')}${k>0.6?TX(210,152-102*k,'×3',24,'#2FA866',{sw:0}):''}<g opacity="${pop(t,aw('horm','save')-0.1)}">${T(150,200,'🛡️ HELPS SAVE MUSCLE',12,'#0B1020')}</g>`;
  h+=panel(330,52,300,214,'💪 GROWTH HORMONE',inner)+src(t,aw('horm','study'),480,276,'Ho et al., J Clin Invest, 1988');}
 else if(t<pC){h+=body(150,190,0.95,t,'heart'); const k=pop(t,aw('horm','up')-0.3,1.0);
  const a=lerp(-60,25,eob(k))*Math.PI/180; const inner=`<g transform="translate(150 140)"><path d="M-90 0 A90 90 0 0 1 90 0" fill="none" stroke="#E6EBF2" stroke-width="18"/><path d="M-90 0 A90 90 0 0 1 ${90*Math.cos(Math.PI-(a+Math.PI/2))} ${-90*Math.sin(Math.PI-(a+Math.PI/2))}" fill="none" stroke="#2FA866" stroke-width="18"/><path d="M0 0 L${80*Math.sin(a)} ${-80*Math.cos(a)}" stroke="#0B1020" stroke-width="5" stroke-linecap="round"/><circle r="9" fill="#0B1020"/></g>${T(150,172,'RESTING ENERGY USE ↑ BY DAY 3',12,'#2FA866')}${T(150,190,'(84-hour fast)',10,'#59607A',{w:800})}`;
  h+=panel(330,52,300,214,'⚙️ METABOLISM: NOT CRASHING',inner)+src(t,aw('horm','eighty'),480,276,'Zauner et al., Am J Clin Nutr, 2000');}
 else {const st=pop(t,aw('horm','stops')-0.1,0.3); h+=kb(262)+tonyE(140,140,0.66,t,'horm',[['stops','excited',[],'🎉'],['fat','shock',[],'🤔'],['half','sad',[],'😅'],['miracle','proud',[],'😎']],'tired',{arm:'wave'})+timer(470,100,0.7,st>0?'00:00:00':'00:00:01',st>0?'#7CFF6B':'#FF4B45');
  if(st>0&&st<1) h+=`<circle cx="470" cy="100" r="${60+100*st}" fill="none" stroke="#7CFF6B" stroke-width="6" opacity="${1-st}"/>`;
  const b=pop(t,aw('horm','burned')-0.1,0.4), f=pop(t,aw('horm','half')-0.1,0.4);
  const inner=`<g opacity="${b}">${T(20,62,'🔥 BURNED',14,'#0B1020',{a:'start'})}${TX(270,64,'≈ '+Math.round(3500*eo(b)).toLocaleString('en-US')+' kcal',18,'#E5322D',{a:'end',sw:0})}</g><path d="M16 80 H274" stroke="#E6EBF2" stroke-width="2"/><g opacity="${f}">${T(20,108,'🧈 REAL FAT LOST',14,'#0B1020',{a:'start'})}${TX(270,110,'≈ 0.5 lb',18,'#2FA866',{a:'end',sw:0})}${T(270,126,'(≈ 230 g)',10,'#59607A',{a:'end',w:800})}</g>`;
  h+=panel(330,148,290,134,'📊 36 HOURS · RESULT',inner)+stamp(520,250,'NOT A MIRACLE','#59607A',pop(t,aw('horm','miracle')-0.1,0.4),-4,13);}
 return h};
S2.refeed=(t,ta)=>{let h=kb(262)+tonyE(130,140,0.64,t,'refeed',[['easy','proud',[],'😎'],['water','happy',[],'💧'],['pizza','shock',[],'🍕'],['hate','pain',['sweat'],'🤢'],['refeeding','tired',[],'🤔']],'happy');
 const g=pop(t,aw('refeed','water')-0.2), p=pop(t,aw('refeed','pizza')-0.2);
 h+=`<g opacity="${g}">${glass(260,246,0.6,0.8)}${plate(370,286,0.8)}<g transform="translate(370 270)"><ellipse cx="-30" cy="0" rx="24" ry="10" fill="#F7F3E8"/><path d="M-6 -6 q18 -10 34 0 q-4 10 -34 6Z" fill="#C98A4A"/><circle cx="30" cy="-6" r="9" fill="#3E7A2E"/><circle cx="44" cy="0" r="8" fill="#7FB24A"/></g>${tag(330,196,'✅ WATER → NORMAL MEAL','#2FA866','#fff',-3,13)}</g>`;
 h+=`<g opacity="${p}"><g transform="translate(540 262)" filter="url(#drop)"><circle r="70" fill="#E9A93A"/><circle r="60" fill="#E5322D" opacity=".85"/>${[...Array(10)].map((_,i)=>`<circle cx="${45*Math.cos(i*0.63)*rnd(i)}" cy="${45*Math.sin(i*0.63)*rnd(i+1)}" r="7" fill="#8E1C1C"/>`).join('')}</g>${tag(540,170,'❌ GIANT PIZZA IN 5 MIN','#E5322D','#fff',3,13)}</g>`;
 const r=pop(t,aw('refeed','refeeding')-0.1,0.4); if(r>0) h+=`<g opacity="${r}"><rect x="140" y="56" width="360" height="90" rx="14" fill="#FFD84A" stroke="#0B1020" stroke-width="3" filter="url(#drop)"/>${T(320,90,'⚠️ "REFEEDING" RISK',18,'#0B1020')}${T(320,118,'= MANY DAYS OF ALMOST NO FOOD, NOT 36 H',12,'#0B1020')}</g>`;
 return h};
S2.myths=(t,ta)=>{let h=labBG(t); const M=[['one','"STARVATION MODE"','after 1 day','FALSE'],['two','"YOU BURN','ALL YOUR MUSCLE"','FALSE'],['three','"FASTING','DETOXES YOU"','FALSE'],['four','"MAGIC FOR','WEIGHT LOSS"','≈ SAME']];
 M.forEach((m,i)=>{const k=pop(t,aw('myths',m[0])-0.1,0.4), x=88+i*155; if(k<=0) return; const sk=pop(t,aw('myths',m[0])+1.6,0.4);
  h+=`<g opacity="${k}" transform="translate(${x} ${185+20*(1-eob(k))})" filter="url(#drop)"><rect x="-70" y="-100" width="140" height="190" rx="14" fill="#fff" stroke="#0B1020" stroke-width="3"/><rect x="-70" y="-100" width="140" height="30" rx="14" fill="#0B1020"/><rect x="-70" y="-84" width="140" height="14" fill="#0B1020"/>${T(0,-79,'MYTH '+(i+1),13,'#FFD84A')}${T(0,-30,m[1],12,'#0B1020')}${T(0,-12,m[2],12,'#0B1020')}${i==3?T(0,40,'JAMA 2017:',10,'#59607A',{w:800})+T(0,56,'alternate-day',10,'#59607A',{w:800})+T(0,70,'≈ calorie cutting',10,'#59607A',{w:800}):''}</g>`+stamp(x,185+18,m[3],i==3?'#3E8EDE':'#E5322D',sk,-12,i==3?18:20);});
  return h};
S2.who=(t,ta)=>{let h=kb(262)+`<rect width="640" height="360" fill="#0B1020" opacity=".55"/>`;
 const it=[['eighteen','🔞','UNDER 18'],['pregnant','🤰','PREGNANT / BREASTFEEDING'],['diabetes','💊','DIABETES / SUGAR MEDS'],['eating','🍽️','EATING DISORDER HISTORY']];
 h+=`<g filter="url(#drop)"><rect x="110" y="56" width="420" height="200" rx="16" fill="#FFD84A" stroke="#0B1020" stroke-width="4"/></g>${T(320,90,'⚠️ NOT FOR YOU IF:',20,'#0B1020')}`;
 it.forEach((c,i)=>{const k=pop(t,aw('who',c[0])-0.2,0.3); h+=`<g opacity="${k}" transform="translate(${150+20*(1-eob(k))} ${122+i*34})"><text x="10" y="8" font-size="22" text-anchor="middle">${c[1]}</text>${T(36,6,c[2],16,'#0B1020',{a:'start'})}</g>`;});
 h+=ptag(t,aw('who','doctor')-0.1,320,272,'👩‍⚕️ TALK TO A DOCTOR FIRST','#fff','#0B1020',-2,15);
 return h};
S2.recap=(t,ta)=>{let h=labBG(t); const W=['storage','switch','hunger','new','ketones','cleanup','scale'], L=[['📦','STORAGE'],['🔥','FAT'],['🌊','WAVES'],['🍬','NEW SUGAR'],['🧠','KETONES'],['🧹','CLEANUP'],['⚖️','LYING SCALE']];
 h+=`<path d="M50 200 H590" stroke="#7FD0FF" stroke-width="6" stroke-linecap="round"/>${T(50,236,'HOUR 0',12,'#9FD8FF')}${T(590,236,'HOUR 36',12,'#9FD8FF')}`;
 L.forEach((c,i)=>{const k=pop(t,aw('recap',W[i])-0.2,0.3), x=80+i*80; if(k<=0) return; h+=`<g opacity="${k}" transform="translate(${x} ${200}) scale(${0.5+0.5*eob(k)})"><circle r="30" fill="#fff" stroke="#0B1020" stroke-width="3"/><text y="11" font-size="28" text-anchor="middle">${c[0]}</text>${T(0,-46,c[1],11,'#FFD84A')}</g>`;});
 h+=cam(t,'recap',[['storage','happy',[],'📦'],['ketones','proud',[],'🧠'],['lies','excited',[],'😂']],'happy');
 return h};
S2.end=(t,ta)=>{let h=kb(262)+tonyE(320,150,0.7,t,'end',[['like','excited',[],'👍'],['subscribe','proud',[],'🔔']],'happy',{arm:'wave'})+`<rect width="640" height="360" fill="#0B1020" opacity="${0.35+0.45*pop(t,aw('end','hit')-0.3)}"/>`; return h};
