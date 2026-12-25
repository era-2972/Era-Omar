// Full-body Tony that walks around the apartment. Loads after split.js
const JEANS='#2E4A78', JEANS2='#22385E', SHOE='#F4F7FA';
function limb(x1,y1,a1,l1,a2,l2,w1,w2,col,stroke='#0B1020'){ // angles in deg from vertical-down
 const r=Math.PI/180, x2=x1+Math.sin(a1*r)*l1, y2=y1+Math.cos(a1*r)*l1, x3=x2+Math.sin((a1+a2)*r)*l2, y3=y2+Math.cos((a1+a2)*r)*l2;
 return {svg:`<path d="M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}" stroke="${stroke}" stroke-width="${w1+6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="${w1}" stroke-linecap="round"/><path d="M${x2} ${y2} L${x3} ${y3}" stroke="${col}" stroke-width="${w2}" stroke-linecap="round"/>`,x3,y3,x2,y2}}
// arm presets (armR/armL in walker convention)
function ARM(name,t){const w=Math.sin(t*9)*12, j=Math.sin(t*22)*8;
 return ({point:{R:{a1:-78,a2:-8+Math.sin(t*3)*4},L:null},
  cheer:{R:{a1:-160+w,a2:-12},L:{a1:160-w,a2:12}},
  yawn:{R:{a1:-150,a2:-40},L:{a1:150,a2:40}},
  belly:{R:{a1:38,a2:72},L:{a1:-38,a2:-72}},
  rub:{R:{a1:22,a2:96+j},L:{a1:-22,a2:-96-j}},
  head:{R:{a1:-150,a2:-118},L:null},
  facepalm:{R:{a1:-130,a2:-120},L:{a1:130,a2:120}},
  shrug:{R:{a1:-40,a2:-110},L:{a1:40,a2:110}},
  wave:{R:{a1:-150,a2:-30+w*2},L:null}})[name]||{R:null,L:null}}
function hand(x,y,ang,s){s=s||`url(#sk_${window.__sk||'light'})`; // mitten oriented along forearm (ang deg from vertical-down)
 return `<g transform="translate(${x} ${y}) rotate(${-ang})"><ellipse cx="0" cy="8" rx="17" ry="21" fill="${s}" stroke="#7A4A30" stroke-width="2.5"/><ellipse cx="-14" cy="0" rx="7" ry="12" transform="rotate(30 -14 0)" fill="${s}" stroke="#7A4A30" stroke-width="2.2"/><path d="M-6 22 V28 M2 23 V29 M10 21 V26" stroke="#7A4A30" stroke-width="2" opacity=".6"/></g>`}
function sleeveArm(x1,y1,a1,a2,col,flip){const l=limb(x1,y1,a1,90,a2,80,36,30,col); const r=Math.PI/180, fa=a1+a2;
 const cx=l.x2+(l.x3-l.x2)*0.82, cy=l.y2+(l.y3-l.y2)*0.82;
 return {svg:l.svg+`<path d="M${x1} ${y1} L${l.x2} ${l.y2}" stroke="#fff" stroke-width="5" opacity=".13" stroke-linecap="round"/><circle cx="${l.x2}" cy="${l.y2}" r="15" fill="${col}"/><path d="M${cx-Math.cos(fa*r)*15} ${cy+Math.sin(fa*r)*15} L${cx+Math.cos(fa*r)*15} ${cy-Math.sin(fa*r)*15}" stroke="#0B1020" stroke-width="9" stroke-linecap="round" opacity=".55"/>`+hand(l.x3,l.y3,fa),x3:l.x3+Math.sin(fa*r)*14,y3:l.y3+Math.cos(fa*r)*14}}
window.__wl=null; window.__fr=null;
function walker(x,y,s,t,o={}){const q=Object.assign({},TONY,window.HERO||{},o,{full:1}); const JEANS=q.pants||'#2E4A78', JEANS2=q.pants2||'#22385E', SHOE=q.shoe||'#F4F7FA'; const w=o.pose==='walk'?1:0; const p=t*7.5+x*0.01;
 if(w&&window.__wl) window.__wl.push([t,Math.floor(p/Math.PI),Math.round(x)]);
 const st=o.pose==='stand', ph=x*0.05;
 const bob=w?Math.abs(Math.sin(p))*-6:0, sway=w?Math.sin(p)*2:(st?Math.sin(t*1.1+ph)*3:0), br=Math.sin(t*2.4+ph)*1.6;
 if(q.look==null&&!w) q.look=Math.max(-1,Math.min(1,Math.sin(t*0.6+ph)*1.6))*(Math.sin(t*0.6+ph)>0.6||Math.sin(t*0.6+ph)<-0.6?1:0);
 let h=`<g transform="translate(${x} ${y+bob*s}) scale(${s})">`;
 if(o.pose==='sit'){
  h+=`<path d="M-58 262 Q-62 300 -60 318 H-6 Q-4 300 -4 262Z M58 262 Q62 300 60 318 H6 Q4 300 4 262Z" fill="${JEANS}" stroke="#0B1020" stroke-width="3"/><ellipse cx="-32" cy="318" rx="30" ry="16" fill="${JEANS2}" stroke="#0B1020" stroke-width="3"/><ellipse cx="32" cy="318" rx="30" ry="16" fill="${JEANS2}" stroke="#0B1020" stroke-width="3"/>`;
  const tap=Math.max(0,Math.sin(t*5+ph))*6;
  h+=`<rect x="-54" y="322" width="40" height="120" rx="14" fill="${JEANS}" stroke="#0B1020" stroke-width="3"/><rect x="14" y="322" width="40" height="120" rx="14" fill="${JEANS}" stroke="#0B1020" stroke-width="3"/><ellipse cx="-36" cy="446" rx="30" ry="14" fill="${SHOE}" stroke="#0B1020" stroke-width="3"/><ellipse cx="36" cy="${446-tap}" rx="30" ry="14" fill="${SHOE}" stroke="#0B1020" stroke-width="3"/>`;
 } else {
  const L=[-1,1].map(sd=>{const ph2=Math.sin(p+(sd>0?Math.PI:0)); const a1=w?ph2*26:sd*4+(sd>0?sway*0.8:0), a2=w?Math.max(0,-Math.cos(p+(sd>0?Math.PI:0)))*-38:0; return limb(sd*30,262,a1,100,a2,98,48,42,JEANS)});
  L.forEach((l,i)=>{h+=l.svg+`<path d="M${l.x2-14} ${l.y2} q14 6 28 0" stroke="${JEANS2}" stroke-width="4" fill="none"/><ellipse cx="${l.x3+(i?8:-8)}" cy="${l.y3+8}" rx="32" ry="15" fill="${SHOE}" stroke="#0B1020" stroke-width="3"/><path d="M${l.x3-26+(i?8:-8)} ${l.y3+16} H${l.x3+26+(i?8:-8)}" stroke="#9AA6B4" stroke-width="5" stroke-linecap="round"/>`;});
 }
 h+='</g>';
 h+=`<g transform="translate(${sway*s} ${(bob+br*0.5)*s})">`+guy(x,y,s,t,q);
 const sw=w?Math.sin(p)*30:0, sit=o.pose==='sit'; window.__sk=q.skin||'light';
 const P=o.gesture?ARM(o.gesture,t):{R:null,L:null};
 const AR=o.armR||P.R||(sit?{a1:16,a2:50}:{a1:-6-sw+Math.sin(t*1.3+ph)*3,a2:-18}), AL=o.armL||P.L||(sit?{a1:-16,a2:-50}:{a1:6+sw-Math.sin(t*1.3+ph)*3,a2:18});
 const sleeve=q.top==='hoodie'?'#C0302A':q.top==='scrubs'?'#2A9A9A':q.top==='waiter'?'#F4F7FA':q.top==='black'?'#23232E':q.top==='teal'?'#1FA6A0':'#2E6E3E';
 const ar=sleeveArm(80,116,-AR.a1,-AR.a2,sleeve), al=sleeveArm(-80,116,-AL.a1,-AL.a2,sleeve);
 h+=`<g transform="translate(${x} ${y}) scale(${s})">${al.svg}${ar.svg}${o.hold?o.hold(ar.x3,ar.y3):''}</g>`;
 h+='</g>';
 return h}
// ---------- apartment (full width) ----------
function apartment(t,tod){let h=`<rect width="640" height="360" fill="${tod==='night'?'#2E2B44':'#CDB48E'}"/><g filter="url(#blurBg)">`;
 // kitchen zone left
 h+=`<rect x="0" y="0" width="420" height="250" fill="${tod==='night'?'#33405A':'#5A7E8A'}"/>`;for(let r=0;r<5;r++) for(let c=0;c<6;c++) h+=`<rect x="${c*50-(r%2)*25}" y="${120+r*26}" width="48" height="24" rx="2" fill="#6E96A2" stroke="#3A5A66" stroke-width="1.5" opacity=".8"/>`;
 h+=`<rect x="0" y="20" width="250" height="80" fill="#E9DCC6" stroke="#B89C78" stroke-width="3"/>${[0,1,2,3].map(i=>`<rect x="${8+i*60}" y="28" width="54" height="64" rx="3" fill="#F4EBDD" stroke="#C9B08E" stroke-width="2"/><rect x="${30+i*60}" y="58" width="10" height="4" rx="2" fill="#8E7A5A"/>`).join('')}`;
 h+=`<rect x="0" y="196" width="250" height="60" fill="#E9DCC6" stroke="#B89C78" stroke-width="3"/><rect x="-4" y="188" width="258" height="10" fill="#7A5A3A"/><rect x="34" y="186" width="58" height="9" rx="3" fill="#9AA6B4"/><path d="M63 186 V160 Q63 152 74 152 H80 V160" stroke="#C9D2DC" stroke-width="5" fill="none"/><g transform="translate(150 160)"><rect x="-22" y="-6" width="44" height="34" rx="6" fill="#1C1F26"/><rect x="-16" y="4" width="22" height="16" rx="3" fill="#3A3F4A"/><circle cx="14" cy="10" r="4" fill="#E5322D"/></g>`;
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
const SEAT={tableL:[100,'table'],tableR:[220,'table'],sofa:[535,'sofa'],fridge:[375,'stand'],mid:[300,'stand'],left:[60,'stand'],sink:[62,'stand'],stove:[150,'stand'],window:[470,'stand'],right:[600,'stand']};
// keys: [[time('w:word'|number rel), spot|x, ...]] ; character walks between consecutive spots in 1.6s after key time
function tAt(act,k){return typeof k==='string'?aw(act,k.slice(2))-0.1:A[act].t0+k}
function choreo(t,act,keys){let cur=keys[0][1], x=SEAT[cur]?SEAT[cur][0]:cur, place=SEAT[cur]?SEAT[cur][1]:'stand', walking=false;
 for(let i=1;i<keys.length;i++){const t0=tAt(act,keys[i][0]), to=keys[i][1], tx=SEAT[to]?SEAT[to][0]:to, d=Math.max(0.9,Math.abs(tx-x)/130);
  if(t<t0) break; if(t<t0+d){x=lerp(x,tx,eio((t-t0)/d)); walking=true; place='stand'; break;} x=tx; place=SEAT[to]?SEAT[to][1]:'stand'; walking=false;}
 return {x,place,walking}}
function fridgeDoor(open,t){if(window.__fr) window.__fr.push([t,open]); if(open<=0) return ''; return `<g><rect x="342" y="122" width="66" height="126" fill="#FFF8DC"/><rect x="346" y="150" width="58" height="4" fill="#C9D2DC"/><rect x="346" y="190" width="58" height="4" fill="#C9D2DC"/><circle cx="360" cy="140" r="8" fill="#E5322D"/><rect x="380" y="132" width="16" height="16" fill="#2FA866"/><rect x="356" y="168" width="34" height="18" rx="4" fill="#F2C27A"/><path d="M342 122 L${342-50*open} 112 L${342-50*open} 256 L342 248Z" fill="#E9EEF3" stroke="#9AA6B4" stroke-width="3"/><ellipse cx="375" cy="200" rx="${120*open}" ry="${110*open}" fill="#FFF6C8" opacity="${0.35*open}"/></g>`}
const HOME={
 store:{tod:'evening',et:'tableL',food:'pizza',ft:[[0,'sofa'],[1.2,'window'],[5.5,'sofa']],ftG:[[0,'shrug'],[2.6,'belly']],ftTag:'💉 INSULIN ↑ STORING',etTag:'💉 INSULIN ↑ STORING'},
 ware:{tod:'night',et:[[0,'tableL'],[1.2,'fridge'],[4.5,'tableL']],food:'donut',fridgeOpen:[2.0,4.2],ft:[[0,'sofa']],ftSleep:1,ftG:[[0,'yawn'],[2.5,null]],ftTag:'🔑 LIVER OPENS STORE',etTag:'🍩 MIDNIGHT SNACK'},
 coffee:{tod:'morning',et:'tableL',food:'latte',ft:[[0,'sofa'],[0.4,'stove'],[4.0,'tableR']],ftG:[[0,'yawn'],[2.0,'point']],ftHoldAt:'mug',ftTag:'☕ BLACK ≈ 2 kcal',etTag:'🥛 LATTE ≈ 300 kcal'},
 waves:{tod:'morning',et:'tableL',food:'donut',ft:[[0,'tableR'],['w:growls','fridge'],['w:weird','sofa']],fridgeOpen:['w:growls',+2.4],ftG:[[0,'belly']],ftTag:'🌊 HUNGER WAVE',etTag:'🍩 DONUT BREAK'},
 switch:{tod:'day',et:'tableL',food:'chicken',ft:[[0,'sofa'],[0.5,'sink'],[4.0,'window']],ftHoldAt:'glass',ftG:[[0,null]],ftTag:'🔥 BURNING FAT',etTag:'🍬 BURNING SUGAR'},
 hangry:{tod:'day',et:'tableL',food:'chips',ft:[[0,'sofa'],[0.5,'mid'],[2.2,'right'],[3.6,'mid'],[5.0,'right'],[6.4,'sofa']],ftG:[[0,'facepalm'],[7.5,'belly']],ftTag:'😡 HANGRY',etTag:'😊 CALM'},
 brain:{tod:'evening',et:'tableL',food:'pizza',ft:[[0,'sofa'],[1.0,'window'],[5.0,'sofa']],tv:1,ftG:[[0,'head'],[3,'shrug']],ftTag:'🧠 THINKING ≈ SAME',etTag:'🧠 THINKING ✅'},
 auto:{tod:'day',et:'tableL',food:'donut',ft:[[0,'sofa'],[0.8,'mid']],ftG:[[0,'yawn'],[3.5,'cheer']],ftTag:'🧹 CLEANUP ↑? (MICE ✅)',etTag:'🧹 CLEANUP: NORMAL'},
 cold:{tod:'day',et:'tableL',food:'chicken',ft:[[0,'window'],[2.5,'sofa']],ftHoodie:1,blanket:1,ftG:[[0,'rub']],ftTag:'🥶 COLD HANDS',etTag:'🔥 WARM'},
 horm:{tod:'evening',et:'tableL',food:'pizza',ft:[[0,'sofa'],[0.6,'mid']],ftG:[[0,'shrug'],[3,'cheer']],ftTag:'💪 GROWTH HORMONE ↑',etTag:'💪 GROWTH HORMONE: NORMAL'},
};
function gAt(t,act,L){if(!L) return undefined; let g; for(const k of L){if(t>=tAt(act,k[0])) g=k[1];} return g}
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
   if(act==='hangry'&&C.walking){o.armR={a1:20,a2:110}; o.armL={a1:-20,a2:-110};}
   if(!C.walking){const g=gAt(t,act,c.ftG); if(g){o.gesture=g; if(!c.ftHold){delete o.armR; delete o.armL;}}}
   if(c.ftHoldAt&&!C.walking&&!o.gesture){o.armR={a1:-30,a2:-80}; o.hold=heldFn(c.ftHoldAt);} else if(c.ftHoldAt&&C.walking){o.hold=null;}
   if(c.ftHoldAt==='mug'&&C.place==='table'){o.gesture=null; o.armR={a1:-30-50*Math.max(0,Math.sin(t*1.4)),a2:-80-40*Math.max(0,Math.sin(t*1.4))}; o.hold=heldFn('mug');}}
  else {if(pose==='sit'){const ek=eatK(t,0.3); o.mood='happy'; o.mo=ek>0.9?0.7:(ek<0.05?0.2+0.2*Math.abs(Math.sin(t*9)):0); o.armR={a1:-40-80*ek,a2:-70-30*ek}; o.hold=FOOD[c.food]?((hx,hy)=>FOOD[c.food](hx,hy-30,0.5,-40,0)):null;}
   else {o.mood='excited'; if(C.place==='stand'&&act==='ware') {o.armR={a1:-30,a2:-80}; o.hold=heldFn('donut');}}}
  let g=walker(C.x,y,s,t,o)+(isFT?bubble(t,st,C.x+46,y-30):'')+(c.ftSleep&&isFT&&o.mood==='tired'?T(C.x+40,y-60-((t*10)%20),'Zz',14,'#fff'):'');
  const tagY=pose==='walk'||pose==='stand'?78:92; g+=nameTag(C.x,tagY,isFT?'⏱ FASTING TONY':'😋 EATING TONY',isFT?'#E5322D':'#2FA866'); CH.push([C.x,isFT?c.ftTag:c.etTag,isFT]);
  const lay=C.walking?'front':C.place==='sofa'?'sofa':C.place==='table'?'table':(C.x>330&&C.x<420?'table':'front'); L[lay]+=g;};
 draw(etC,'ET'); draw(ftC,'FT');
 let h=`<g transform="translate(${320+pan} 200) scale(${z}) translate(-320 -200)">`+apartment(t,c.tod)+fridgeDoor(fo,t)+sofaW(535,216,0.9,0)+L.sofa+sofaW(535,232,0.9,1)+(c.blanket&&ftC.place==='sofa'?`<g transform="translate(535 0) scale(.62) translate(-160 150)">${blanket(0)}</g>`:'')+(c.tv?tvGlow(0,t).replace('width="320"','width="640"'):'')+L.table+tableW(160,258,1)+(FOOD[c.food]&&c.food!=='latte'?'':'')+glass(250,248,0.4,0.8)+L.front+`<rect width="640" height="360" fill="url(#cineV)"/></g>`;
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
 const g=pop(t,aw('refeed','water')-0.2); h+=`<g opacity="${g}">${plate(225,264,0.45)}<g transform="translate(225 256) scale(.5)"><ellipse cx="-30" cy="0" rx="24" ry="10" fill="#F7F3E8"/><path d="M-6 -6 q18 -10 34 0 q-4 10 -34 6Z" fill="#C98A4A"/><circle cx="30" cy="-6" r="9" fill="#3E7A2E"/><circle cx="44" cy="0" r="8" fill="#7FB24A"/></g>${tag(250,236,'✅ WATER → NORMAL MEAL','#2FA866','#fff',-2,11)}</g>`;
 const p=pop(t,aw('refeed','pizza')-0.2); h+=`<g opacity="${p}">${pizzaWhole(100,262,0.45)}${tag(95,196,'❌ GIANT PIZZA IN 5 MIN','#E5322D','#fff',2,11)}</g>`;
 const r=pop(t,aw('refeed','refeeding')-0.1,0.4); if(r>0) h+=`<g opacity="${r}"><rect x="300" y="70" width="320" height="90" rx="14" fill="#FFD84A" stroke="#0B1020" stroke-width="3" filter="url(#drop)"/>${T(460,104,'⚠️ "REFEEDING" RISK',17,'#0B1020')}${T(460,132,'= MANY DAYS OF ALMOST NO FOOD, NOT 36 H',10,'#0B1020')}</g>`;
 return h+`<rect width="640" height="360" fill="url(#cineV)"/>`};

// ---------- TV phase: infographic on a wall TV, both Tonys stay in frame ----------
const TVF={store:.35,ware:.3,switch:.3,brain:.3,auto:.3,coffee:.62,waves:.4,hangry:.4,scale:.35,cold:.3,horm:.25,myths:0,who:0,recap:0};
const TVG={store:'shrug',ware:'yawn',coffee:'point',waves:'belly',switch:'point',hangry:'facepalm',brain:'head',scale:'cheer',auto:'yawn',cold:'rub',horm:'cheer',myths:'shrug',who:'point',recap:'cheer'};
const TVM={store:'happy',ware:'tired',coffee:'happy',waves:'hungry',switch:'shock',hangry:'angry',brain:'disgust',scale:'excited',auto:'shock',cold:'pain',horm:'proud',myths:'disgust',who:'sad',recap:'proud'};
const TVFOOD={myths:'chips',who:'donut',recap:'pancake'};
function tvView(t,act,inner,ts){const c=HOME[act]||{}, tod=c.tod||(act==='recap'?'day':'evening'), ta=t-ts;
 const z=1.0+0.03*clamp(ta/20), pan=Math.sin(t*0.2)*3;
 let h=`<g transform="translate(${320+pan} 200) scale(${z}) translate(-320 -200)">`+apartment(t,tod);
 h+=`<ellipse cx="424" cy="160" rx="250" ry="150" fill="#6EA8FF" opacity="${0.12+0.03*Math.sin(t*6)}"/>`;
 h+=`<rect x="232" y="268" width="380" height="40" rx="6" fill="#5A3A22" stroke="#2A1A0E" stroke-width="3"/><rect x="250" y="278" width="100" height="22" rx="3" fill="#6E4A2E"/><rect x="494" y="278" width="100" height="22" rx="3" fill="#6E4A2E"/>`;
 h+=`<rect x="212" y="40" width="424" height="242" rx="10" fill="#0B0D12" filter="url(#drop)"/><rect x="216" y="44" width="416" height="234" rx="6" fill="#1C2030"/>`;
 h+=`<svg x="219.5" y="47" width="409" height="230" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
 h+=`<path d="M219 47 L420 47 L330 277 L219 277Z" fill="#fff" opacity=".05"/><circle cx="424" cy="279" r="2" fill="#E5322D"/>`;
 const food=TVFOOD[act]||c.food||'pizza'; const ek=eatK(t,0.3);
 h+=walker(64,136,0.42,t,{pose:'stand',mood:'happy',mo:ek>0.9?0.7:(ek<0.05?0.2+0.2*Math.abs(Math.sin(t*9)):0),armR:{a1:-40-80*ek,a2:-70-30*ek},hold:FOOD[food]?((hx,hy)=>FOOD[food](hx,hy-30,0.5,-40,0)):null});
 const g=(Math.floor(ta/4.5)%2===0)?'point':TVG[act]; const mood=g==='point'?'proud':TVM[act];
 h+=walker(168,136,0.42,t,Object.assign({pose:'stand',mood,gesture:g},c.ftHoodie?{top:'hoodie'}:{}));
 h+=nameTag(64,94,'😋 EATING','#2FA866')+nameTag(168,94,'⏱ FASTING','#E5322D');
 h+=`<rect width="640" height="360" fill="url(#cineV)"/></g>`;
 const k=clamp((t-ts)/0.35); if(k<1&&TVF[act]>0) h+=`<rect width="640" height="360" fill="#fff" opacity="${0.7*(1-k)}"/>`;
 return h}
for(const act in TVF){const inner=S2[act]; if(!inner) continue; S2[act]=(t,ta)=>{const a=A[act], ts=a.t0+(a.t1-a.t0)*TVF[act]; if(TVF[act]>0&&t<ts) return inner(t,ta); return tvView(t,act,inner(t,ta),TVF[act]>0?ts:a.t0)}}
