// Full-body Tony that walks around the apartment. Loads after split.js
const JEANS='#2E4A78', JEANS2='#22385E', SHOE='#F4F7FA';
function limb(x1,y1,a1,l1,a2,l2,w1,w2,col,stroke='#0B1020'){ // angles in deg from vertical-down
 const r=Math.PI/180, x2=x1+Math.sin(a1*r)*l1, y2=y1+Math.cos(a1*r)*l1, x3=x2+Math.sin((a1+a2)*r)*l2, y3=y2+Math.cos((a1+a2)*r)*l2;
 return {svg:`<path d="M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}" stroke="${stroke}" stroke-width="${w1+6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="${w1}" stroke-linecap="round"/><path d="M${x2} ${y2} L${x3} ${y3}" stroke="${col}" stroke-width="${w2}" stroke-linecap="round"/>`,x3,y3,x2,y2}}
// o: walk(0..1 speed), dir(-1/1 facing for step), pose:'stand'|'sit'|'walk', mood, fx, hold (svg fn at hand), armR:{a1,a2} override, armL
function walker(x,y,s,t,o={}){const q=Object.assign({},TONY,o,{full:1}); const w=o.pose==='walk'?1:0; const p=t*7.5;
 const bob=w?Math.abs(Math.sin(p))*-6:0, sway=w?Math.sin(p)*2:0;
 let h=`<g transform="translate(${x} ${y+bob*s}) scale(${s})">`;
 // legs
 if(o.pose==='sit'){ // front view seated: knees toward camera
  h+=`<path d="M-58 262 Q-62 300 -60 318 H-6 Q-4 300 -4 262Z M58 262 Q62 300 60 318 H6 Q4 300 4 262Z" fill="${JEANS}" stroke="#0B1020" stroke-width="3"/><ellipse cx="-32" cy="318" rx="30" ry="16" fill="${JEANS2}" stroke="#0B1020" stroke-width="3"/><ellipse cx="32" cy="318" rx="30" ry="16" fill="${JEANS2}" stroke="#0B1020" stroke-width="3"/>`;
  h+=`<rect x="-54" y="322" width="40" height="120" rx="14" fill="${JEANS}" stroke="#0B1020" stroke-width="3"/><rect x="14" y="322" width="40" height="120" rx="14" fill="${JEANS}" stroke="#0B1020" stroke-width="3"/><ellipse cx="-36" cy="446" rx="30" ry="14" fill="${SHOE}" stroke="#0B1020" stroke-width="3"/><ellipse cx="36" cy="446" rx="30" ry="14" fill="${SHOE}" stroke="#0B1020" stroke-width="3"/>`;
 } else {
  const L=[-1,1].map(sd=>{const ph=Math.sin(p+(sd>0?Math.PI:0)); const a1=w?ph*24:sd*3, a2=w?Math.max(0,-Math.cos(p+(sd>0?Math.PI:0)))*-34:0; return limb(sd*30,262,a1,100,a2,98,46,40,JEANS)});
  L.forEach((l,i)=>{h+=l.svg+`<ellipse cx="${l.x3+(i?6:-6)}" cy="${l.y3+8}" rx="30" ry="14" fill="${SHOE}" stroke="#0B1020" stroke-width="3"/><path d="M${l.x3-24} ${l.y3+14} H${l.x3+24}" stroke="#C9D2DC" stroke-width="4"/>`;});
 }
 h+='</g>';
 // torso+head via guy (full)
 h+=`<g transform="translate(${sway*s} ${bob*s})">`+guy(x,y,s,t,q);
 // arms
 const sw=w?Math.sin(p)*28:0; const sit=o.pose==='sit'; const AR=o.armR||(sit?{a1:16,a2:50}:{a1:-8-sw,a2:-14}), AL=o.armL||(sit?{a1:-16,a2:-50}:{a1:8+sw,a2:14});
 const sleeve=q.top==='hoodie'?'#C0302A':'#2E6E3E';
 const ar=limb(74,118,-AR.a1,92,-AR.a2,84,34,30,sleeve), al=limb(-74,118,-AL.a1,92,-AL.a2,84,34,30,sleeve);
 h+=`<g transform="translate(${x} ${y}) scale(${s})">${al.svg}${ar.svg}<circle cx="${al.x3}" cy="${al.y3}" r="18" fill="url(#sk_light)" stroke="#7A4A30" stroke-width="2.5"/><circle cx="${ar.x3}" cy="${ar.y3}" r="18" fill="url(#sk_light)" stroke="#7A4A30" stroke-width="2.5"/>${o.hold?o.hold(ar.x3,ar.y3):''}</g>`;
 h+='</g>';
 return h}
// ---------- apartment (full width) ----------
function apartment(t,tod){let h=`<rect width="640" height="360" fill="${tod==='night'?'#2E2B44':'#CDB48E'}"/><g filter="url(#blurBg)">`;
 // kitchen zone left
 h+=`<rect x="0" y="0" width="420" height="250" fill="${tod==='night'?'#33405A':'#5A7E8A'}"/>`;for(let r=0;r<5;r++) for(let c=0;c<6;c++) h+=`<rect x="${c*50-(r%2)*25}" y="${120+r*26}" width="48" height="24" rx="2" fill="#6E96A2" stroke="#3A5A66" stroke-width="1.5" opacity=".8"/>`;
 h+=`<rect x="0" y="20" width="250" height="80" fill="#E9DCC6" stroke="#B89C78" stroke-width="3"/>${[0,1,2,3].map(i=>`<rect x="${8+i*60}" y="28" width="54" height="64" rx="3" fill="#F4EBDD" stroke="#C9B08E" stroke-width="2"/><rect x="${30+i*60}" y="58" width="10" height="4" rx="2" fill="#8E7A5A"/>`).join('')}`;
 h+=`<rect x="0" y="196" width="250" height="60" fill="#E9DCC6" stroke="#B89C78" stroke-width="3"/><rect x="-4" y="188" width="258" height="10" fill="#7A5A3A"/><g transform="translate(150 160)"><rect x="-22" y="-6" width="44" height="34" rx="6" fill="#1C1F26"/><rect x="-16" y="4" width="22" height="16" rx="3" fill="#3A3F4A"/><circle cx="14" cy="10" r="4" fill="#E5322D"/></g>`;
 h+=`<g transform="translate(340 40)"><rect width="70" height="210" rx="8" fill="#DDE3EA" stroke="#9AA6B4" stroke-width="3"/><path d="M0 80 H70" stroke="#9AA6B4" stroke-width="3"/><rect x="8" y="20" width="6" height="40" rx="3" fill="#9AA6B4"/><rect x="8" y="96" width="6" height="50" rx="3" fill="#9AA6B4"/></g>`;
 // living zone right
 h+=winDraw(420,30,110,120,tod)+`<path d="M404 22 Q414 110 400 210 L420 210 Q428 110 420 22Z M530 22 Q540 110 526 210 L546 210 Q538 110 546 22Z" fill="#8E3A3A"/><rect x="560" y="60" width="64" height="48" rx="3" fill="#F4F1EA"/><rect x="566" y="66" width="52" height="36" fill="#6E9AB0"/>`;
 h+=`<g transform="translate(612 120)"><path d="M0 0 V130" stroke="#2A2A2A" stroke-width="3"/><path d="M-16 0 H16 L10 -20 H-10Z" fill="#F2E2C4"/>${tod==='evening'||tod==='night'?`<ellipse rx="56" ry="38" fill="url(#glowY)" opacity=".6"/>`:''}</g>`;
 h+=`</g>`;
 // floor
 h+=`<path d="M0 250 H640 V360 H0Z" fill="${tod==='night'?'#3A2E24':'#A9764A'}"/>`;for(let i=0;i<9;i++) h+=`<path d="M${i*90-40} 360 L${160+i*40} 250" stroke="#6E4628" stroke-width="2" opacity=".35"/>`;h+=`<path d="M0 250 H640" stroke="#6E4628" stroke-width="4"/>`;
 h+=beam(0,tod,t,475,90);
 if(tod==='night') h+=`<rect width="640" height="360" fill="#0A1240" opacity=".35"/>`;
 return h}
function sofaW(x,y,s,front){const c='#3E5C7A'; return front?`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-120" y="40" width="240" height="70" rx="16" fill="${c}" stroke="#1E2E3E" stroke-width="3"/><rect x="-150" y="0" width="50" height="120" rx="20" fill="${c}" stroke="#1E2E3E" stroke-width="3"/><rect x="100" y="0" width="50" height="120" rx="20" fill="${c}" stroke="#1E2E3E" stroke-width="3"/><rect x="-110" y="110" width="12" height="14" fill="#3A2A1A"/><rect x="98" y="110" width="12" height="14" fill="#3A2A1A"/></g>`:`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130 60 V-40 Q-130 -60 -106 -60 H106 Q130 -60 130 -40 V60Z" fill="${c}" stroke="#1E2E3E" stroke-width="3"/><path d="M0 -58 V60" stroke="#1E2E3E" stroke-width="2" opacity=".5"/></g>`}
function tableW(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-130 0 H130 L140 18 H-140Z" fill="#8E5A30" stroke="#4A2A14" stroke-width="3"/><rect x="-140" y="18" width="280" height="12" fill="#6E4024"/><path d="M-140 18 H140 L132 92 Q100 82 70 92 Q35 82 0 92 Q-35 82 -70 92 Q-100 82 -132 92Z" fill="#F4F1EA" stroke="#C9B08E" stroke-width="2"/><path d="M-140 30 H140 M-136 60 H136" stroke="#E5322D" stroke-width="5" opacity=".55"/><path d="M-100 18 V88 M-40 18 V88 M20 18 V88 M80 18 V88" stroke="#E5322D" stroke-width="5" opacity=".55"/></g>`}

// ---------- generic home scene ----------
function nameTag(x,y,txt,col){return `<g transform="translate(${x} ${y})">${tag(0,0,txt,col,'#fff',0,9)}</g>`}
const SEAT={tableL:[100,'table'],tableR:[220,'table'],sofa:[535,'sofa'],fridge:[375,'stand'],mid:[460,'stand'],left:[60,'stand'],right:[600,'stand']};
// keys: [[time('w:word'|number rel), spot|x, ...]] ; character walks between consecutive spots in 1.6s after key time
function tAt(act,k){return typeof k==='string'?aw(act,k.slice(2))-0.1:A[act].t0+k}
function choreo(t,act,keys){let cur=keys[0][1], x=SEAT[cur]?SEAT[cur][0]:cur, place=SEAT[cur]?SEAT[cur][1]:'stand', walking=false;
 for(let i=1;i<keys.length;i++){const t0=tAt(act,keys[i][0]), to=keys[i][1], tx=SEAT[to]?SEAT[to][0]:to, d=Math.max(0.9,Math.abs(tx-x)/130);
  if(t<t0) break; if(t<t0+d){x=lerp(x,tx,eio((t-t0)/d)); walking=true; place='stand'; break;} x=tx; place=SEAT[to]?SEAT[to][1]:'stand'; walking=false;}
 return {x,place,walking}}
function fridgeDoor(open){if(open<=0) return ''; return `<g><rect x="342" y="122" width="66" height="126" fill="#FFF8DC"/><rect x="346" y="150" width="58" height="4" fill="#C9D2DC"/><rect x="346" y="190" width="58" height="4" fill="#C9D2DC"/><circle cx="360" cy="140" r="8" fill="#E5322D"/><rect x="380" y="132" width="16" height="16" fill="#2FA866"/><rect x="356" y="168" width="34" height="18" rx="4" fill="#F2C27A"/><path d="M342 122 L${342-50*open} 112 L${342-50*open} 256 L342 248Z" fill="#E9EEF3" stroke="#9AA6B4" stroke-width="3"/><ellipse cx="375" cy="200" rx="${120*open}" ry="${110*open}" fill="#FFF6C8" opacity="${0.35*open}"/></g>`}
const HOME={
 store:{tod:'evening',et:'tableL',food:'pizza',ft:[[0,'sofa']],ftTag:'💉 INSULIN ↑ STORING',etTag:'💉 INSULIN ↑ STORING'},
 ware:{tod:'night',et:[[0,'tableL'],[1.2,'fridge'],[4.5,'tableL']],food:'donut',fridgeOpen:[2.0,4.2],ft:[[0,'sofa']],ftSleep:1,ftTag:'😴 🔑 LIVER OPENS STORE',etTag:'🍩 MIDNIGHT SNACK'},
 coffee:{tod:'morning',et:'tableL',food:'latte',ft:[[0,'sofa'],[0.6,'tableR']],ftHold:'mug',ftTag:'☕ BLACK ≈ 2 kcal',etTag:'🥛 LATTE ≈ 300 kcal'},
 waves:{tod:'morning',et:'tableL',food:'donut',ft:[[0,'tableR'],['w:growls','fridge'],['w:weird','sofa']],fridgeOpen:['w:growls',+2.4],ftBelly:1,ftTag:'🌊 HUNGER WAVE',etTag:'🍩 DONUT BREAK'},
 switch:{tod:'day',et:'tableL',food:'chicken',ft:[[0,'sofa']],ftHold:'glass',ftTag:'🔥 BURNING FAT',etTag:'🍬 BURNING SUGAR'},
 hangry:{tod:'day',et:'tableL',food:'chips',ft:[[0,'sofa'],[0.5,'mid'],[2.2,'right'],[3.6,'mid'],[5.0,'right'],[6.4,'sofa']],ftTag:'😡 HANGRY',etTag:'😊 CALM'},
 brain:{tod:'evening',et:'tableL',food:'pizza',ft:[[0,'sofa']],tv:1,ftTag:'🧠 THINKING ≈ SAME',etTag:'🧠 THINKING ✅'},
 auto:{tod:'day',et:'tableL',food:'donut',ft:[[0,'sofa']],ftTag:'🧹 CLEANUP ↑? (MICE ✅)',etTag:'🧹 CLEANUP: NORMAL'},
 cold:{tod:'day',et:'tableL',food:'chicken',ft:[[0,'mid'],[0.3,'sofa']],ftHoodie:1,blanket:1,ftTag:'🥶 COLD HANDS',etTag:'🔥 WARM'},
 horm:{tod:'evening',et:'tableL',food:'pizza',ft:[[0,'sofa']],ftHold:'glass',ftTag:'💪 GROWTH HORMONE ↑',etTag:'💪 GROWTH HORMONE: NORMAL'},
};
function heldFn(kind){return kind==='mug'?((hx,hy)=>mug(hx+4,hy-14,0.4)):kind==='glass'?((hx,hy)=>glass(hx,hy-18,0.32,0.6)):kind==='donut'?((hx,hy)=>donut(hx,hy-12,0.38)):null}
function homeView(t,act,RL,Rdef,ro={}){const c=HOME[act]; if(!c) return ''; const ta=t-A[act].t0, dur=Math.max(4,A[act].t1-A[act].t0), z=1.0+0.06*clamp(ta/dur), pan=Math.sin(ta*0.25)*5;
 const s=0.42; const etC=typeof c.et==='string'?choreo(t,act,[[0,c.et]]):choreo(t,act,c.et), ftC=choreo(t,act,c.ft);
 const st=emo(t,act,RL,Rdef);
 const fo=c.fridgeOpen?(()=>{const a=tAt(act,c.fridgeOpen[0])+(typeof c.fridgeOpen[0]==='string'?1.0:0), b=typeof c.fridgeOpen[1]==='number'&&typeof c.fridgeOpen[0]==='string'?a+c.fridgeOpen[1]:tAt(act,c.fridgeOpen[1]); return Math.min(clamp((t-a)/0.4),clamp((b-t)/0.4))})():0;
 const L={back:'',sofa:'',table:'',front:''}, CH=[];
 const draw=(C,who)=>{const isFT=who==='FT'; const pose=C.walking?'walk':(C.place==='stand'?'stand':'sit'); const y=pose==='sit'?150:136;
  let o={pose};
  if(isFT){o.mood=c.ftSleep&&t<A[act].t0+(A[act].t1-A[act].t0)*0.6?'tired':st.mood; o.fx=st.fx; if(c.ftSleep) o.lid=0.9; if(c.ftHoodie) o.top='hoodie';
   if(c.ftBelly&&!C.walking) {o.armR={a1:40,a2:70}; o.armL={a1:-40,a2:-70};}
   if(c.ftHold&&!C.walking){o.armR={a1:-30,a2:-80}; o.hold=heldFn(c.ftHold);}
   if(act==='hangry'&&C.walking){o.armR={a1:20,a2:110}; o.armL={a1:-20,a2:-110};}}
  else {if(pose==='sit'){const ek=eatK(t,0.3); o.mood='happy'; o.mo=ek>0.9?0.7:(ek<0.05?0.2+0.2*Math.abs(Math.sin(t*9)):0); o.armR={a1:-40-80*ek,a2:-70-30*ek}; o.hold=FOOD[c.food]?((hx,hy)=>FOOD[c.food](hx,hy-30,0.5,-40,0)):null;}
   else {o.mood='excited'; if(C.place==='stand'&&act==='ware') {o.armR={a1:-30,a2:-80}; o.hold=heldFn('donut');}}}
  let g=walker(C.x,y,s,t,o)+(isFT?bubble(t,st,C.x+46,y-30):'')+(c.ftSleep&&isFT&&o.mood==='tired'?T(C.x+40,y-60-((t*10)%20),'Zz',14,'#fff'):'');
  const tagY=pose==='walk'||pose==='stand'?78:92; g+=nameTag(C.x,tagY,isFT?'⏱ FASTING TONY':'😋 EATING TONY',isFT?'#E5322D':'#2FA866'); CH.push([C.x,isFT?c.ftTag:c.etTag,isFT]);
  const lay=C.walking?'front':C.place==='sofa'?'sofa':C.place==='table'?'table':(C.x>330&&C.x<420?'table':'front'); L[lay]+=g;};
 draw(etC,'ET'); draw(ftC,'FT');
 let h=`<g transform="translate(${320+pan} 200) scale(${z}) translate(-320 -200)">`+apartment(t,c.tod)+fridgeDoor(fo)+sofaW(535,216,0.9,0)+L.sofa+sofaW(535,232,0.9,1)+(c.blanket&&ftC.place==='sofa'?`<g transform="translate(535 0) scale(.62) translate(-160 150)">${blanket(0)}</g>`:'')+(c.tv?tvGlow(0,t).replace('width="320"','width="640"'):'')+L.table+tableW(160,258,1)+(FOOD[c.food]&&c.food!=='latte'?'':'')+glass(250,248,0.4,0.8)+L.front+`<rect width="640" height="360" fill="url(#cineV)"/></g>`;
 if(act!=='hook') CH.forEach(([x,txt,f],i)=>{const cx=f?Math.max(150,Math.min(520,x)):Math.max(120,Math.min(490,x)); h+=chip(cx,f?268:238,txt,'#0B1020',pop(t,A[act].t0+(f?1.3:1.0),0.4))});
 return h}
splitView=function(t,act,RL,Rdef,ro){return homeView(t,act,RL,Rdef,ro)};
// ---------- HOOK ----------
S2.hook=(t,ta)=>{const tO=aw('hook','other');
 const c={tod:'evening',et:'tableL',food:'pizza'}; HOME.hook={tod:'evening',et:'tableL',food:'pizza',ft:[[0,'tableR'],[tO+0.6-A.hook.t0,'sofa']],ftTag:'NO FOOD 🚫',etTag:'PIZZA 🍕'};
 let h=homeView(t,'hook',[['other','sad',['tear'],'😭'],['twenty','shock',[],'😱'],['made','angry',['vein'],'🤬']],'happy');
 h+=pizzaWhole(100,262,0.42)+(t>tO+0.6?pizzaBox(225,262,0.4,0):'');
 const tk=pop(t,aw('hook','start')-0.1,0.3); if(t>tO){const rem=36*3600-Math.max(0,(t-aw('hook','start'))*3600*2); const hh=Math.floor(rem/3600),mm=Math.floor(rem%3600/60),ss=Math.floor(rem%60); h+=timer(585,176,0.4,`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`,tk>0?'#7CFF6B':'#FF4B45');}
 h+=ptag(t,aw('hook','same')-0.1,320,206,'👯 SAME BODY · SAME PIZZA','#FFD84A','#0B1020',-2,15);
 h+=ptag(t,aw('hook','twenty')-0.1,470,212,'👀 28,000,000 VIEWS','#0B1020','#FFD84A',3,14)+stamp(470,250,'MADE UP?! ❌','#E5322D',pop(t,aw('hook','made')-0.1,0.4),-6,16);
 const rs=pop(t,aw('hook','real')-0.1,0.4); if(rs>0) h+=`<rect width="640" height="360" fill="#0B1020" opacity="${0.55*rs}"/>`+stamp(320,140,'✅ REAL SCIENCE','#2FA866',rs,-4,26);
 if(rs>0) [['twelve','🔌 HOUR 12: THE SWITCH'],['twentytwo','🍬 HOUR 22: NEW SUGAR'],['lie','⚖️ THE SCALE LIES']].forEach((c,i)=>{h+=ptag(t,aw('hook',c[0])-0.1,320,198+i*30,c[1],'#fff','#0B1020',i%2?2:-2,13)});
 return h};
// ---------- bathroom scale (split part of 'scale') ----------
HOME.scale={};
function bathFull(t){let h=`<rect width="640" height="360" fill="#EEF2F5"/><g filter="url(#blurBg)">`; for(let r=0;r<12;r++) for(let c=0;c<16;c++) h+=`<rect x="${c*44-(r%2)*22}" y="${r*24}" width="42" height="22" rx="2" fill="#F8FAFC" stroke="#CAD4DE" stroke-width="1.5"/>`;
 h+=`<rect x="240" y="30" width="160" height="150" rx="10" fill="#B8D4E6" stroke="#9AA6B4" stroke-width="5"/><rect x="252" y="42" width="40" height="126" fill="#fff" opacity=".35"/><rect x="230" y="180" width="180" height="70" rx="6" fill="#F4F7FA" stroke="#C9D2DC" stroke-width="3"/><ellipse cx="320" cy="196" rx="60" ry="10" fill="#DCE3EA"/><rect x="520" y="120" width="80" height="8" rx="4" fill="#9AA6B4"/><rect x="528" y="128" width="64" height="100" rx="4" fill="#7FB8A8"/><g transform="translate(70 210)"><rect x="-16" y="0" width="32" height="34" rx="4" fill="#E9EEF3"/><path d="M0 0 q-22 -32 -6 -56 M0 0 q18 -28 12 -50 M0 0 q2 -32 0 -60" stroke="#3E7A2E" stroke-width="6" fill="none"/></g></g><rect y="258" width="640" height="102" fill="#F4F7FA"/><rect y="254" width="640" height="8" fill="#C9D2DC"/>`+beam(0,'morning',t,330,60); return h}
function scaleOnFloor(x,txt,col){return `<g transform="translate(${x} 336)"><rect x="-56" y="-12" width="112" height="22" rx="8" fill="#E9EEF3" stroke="#9AA6B4" stroke-width="3"/></g><g transform="translate(${x+95} 230)">${tag(0,0,txt,col,'#7CFF6B',0,14)}</g>`}
const _oldScale=S2.scale;
S2.scale=(t,ta)=>{const a=A.scale, ts=a.t0+(a.t1-a.t0)*0.35; if(t>=ts){const k=clamp((t-ts)/0.35); let h=_oldScale(t,ta); return h}
 const st=emo(t,'scale',[['tony','happy',[],'⚖️'],['down','excited',[],'🎉']],'happy'); const dn=pop(t,aw('scale','down')-0.3,1.0);
 let h=`<g transform="translate(320 200) scale(${1+0.05*clamp(ta/8)}) translate(-320 -200)">`+bathFull(t)+scaleOnFloor(200,'⚖️ SAME','#0B1020')+scaleOnFloor(440,dn>0?'−'+(2*eo(dn)).toFixed(1)+' lb':'0.0 lb','#0B1020');
 h+=walker(200,136,0.42,t,{pose:'stand',mood:'happy',armR:{a1:-30,a2:-80},hold:heldFn('donut')})+walker(440,136,0.42,t,{pose:'stand',mood:st.mood,fx:st.fx})+bubble(t,st,486,106);
 h+=nameTag(200,98,'😋 EATING TONY','#2FA866')+nameTag(440,98,'⏱ FASTING TONY','#E5322D')+`<rect width="640" height="360" fill="url(#cineV)"/></g>`;
 return h};
// ---------- END: both at the table ----------
S2.end=(t,ta)=>{let h=apartment(t,'day')+sofaW(535,216,0.9,0)+sofaW(535,232,0.9,1);
 h+=walker(100,150,0.42,t,{pose:'sit',mood:'excited',armR:{a1:-150,a2:-20}})+walker(220,150,0.42,t,{pose:'sit',mood:'proud',armR:{a1:-150,a2:-20}})+tableW(160,258,1)+plate(100,262,0.4)+plate(220,262,0.4);
 h+=`<rect width="640" height="360" fill="#0B1020" opacity="${0.35+0.45*pop(t,aw('end','hit')-0.3)}"/>`; return h};
// refeed: both sit at table, healthy plate vs pizza
const _oldRef=S2.refeed;
S2.refeed=(t,ta)=>{const st=emo(t,'refeed',[['easy','proud',[],'😎'],['water','happy',[],'💧'],['pizza','shock',[],'🍕'],['hate','pain',['sweat'],'🤢'],['refeeding','tired',[],'🤔']],'happy');
 let h=apartment(t,'evening')+sofaW(535,216,0.9,0)+sofaW(535,232,0.9,1);
 h+=walker(100,150,0.42,t,{pose:'sit',mood:'happy'})+walker(220,150,0.42,t,{pose:'sit',mood:st.mood,fx:st.fx,armR:{a1:-30,a2:-80},hold:heldFn('glass')})+bubble(t,st,266,120)+tableW(160,258,1);
 const g=pop(t,aw('refeed','water')-0.2); h+=`<g opacity="${g}">${plate(225,264,0.45)}<g transform="translate(225 256) scale(.5)"><ellipse cx="-30" cy="0" rx="24" ry="10" fill="#F7F3E8"/><path d="M-6 -6 q18 -10 34 0 q-4 10 -34 6Z" fill="#C98A4A"/><circle cx="30" cy="-6" r="9" fill="#3E7A2E"/><circle cx="44" cy="0" r="8" fill="#7FB24A"/></g>${tag(225,206,'✅ WATER → NORMAL MEAL','#2FA866','#fff',-3,11)}</g>`;
 const p=pop(t,aw('refeed','pizza')-0.2); h+=`<g opacity="${p}">${pizzaWhole(100,262,0.45)}${tag(100,206,'❌ GIANT PIZZA IN 5 MIN','#E5322D','#fff',3,11)}</g>`;
 const r=pop(t,aw('refeed','refeeding')-0.1,0.4); if(r>0) h+=`<g opacity="${r}"><rect x="300" y="70" width="320" height="90" rx="14" fill="#FFD84A" stroke="#0B1020" stroke-width="3" filter="url(#drop)"/>${T(460,104,'⚠️ "REFEEDING" RISK',17,'#0B1020')}${T(460,132,'= MANY DAYS OF ALMOST NO FOOD, NOT 36 H',10,'#0B1020')}</g>`;
 return h+`<rect width="640" height="360" fill="url(#cineV)"/>`};
