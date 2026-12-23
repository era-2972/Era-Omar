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
 h+=`<rect x="0" y="0" width="290" height="250" fill="${tod==='night'?'#33405A':'#5A7E8A'}"/>`;for(let r=0;r<5;r++) for(let c=0;c<6;c++) h+=`<rect x="${c*50-(r%2)*25}" y="${120+r*26}" width="48" height="24" rx="2" fill="#6E96A2" stroke="#3A5A66" stroke-width="1.5" opacity=".8"/>`;
 h+=`<rect x="0" y="20" width="250" height="80" fill="#E9DCC6" stroke="#B89C78" stroke-width="3"/>${[0,1,2,3].map(i=>`<rect x="${8+i*60}" y="28" width="54" height="64" rx="3" fill="#F4EBDD" stroke="#C9B08E" stroke-width="2"/><rect x="${30+i*60}" y="58" width="10" height="4" rx="2" fill="#8E7A5A"/>`).join('')}`;
 h+=`<rect x="0" y="196" width="250" height="60" fill="#E9DCC6" stroke="#B89C78" stroke-width="3"/><rect x="-4" y="188" width="258" height="10" fill="#7A5A3A"/><g transform="translate(150 160)"><rect x="-22" y="-6" width="44" height="34" rx="6" fill="#1C1F26"/><rect x="-16" y="4" width="22" height="16" rx="3" fill="#3A3F4A"/><circle cx="14" cy="10" r="4" fill="#E5322D"/></g>`;
 h+=`<g transform="translate(262 40)"><rect width="70" height="210" rx="8" fill="#DDE3EA" stroke="#9AA6B4" stroke-width="3"/><path d="M0 80 H70" stroke="#9AA6B4" stroke-width="3"/><rect x="8" y="20" width="6" height="40" rx="3" fill="#9AA6B4"/><rect x="8" y="96" width="6" height="50" rx="3" fill="#9AA6B4"/></g>`;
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
// ---------- HOOK in the apartment ----------
function nameTag(x,y,txt,col){return `<g transform="translate(${x} ${y})">${tag(0,0,txt,col,'#fff',0,9)}</g>`}
S2.hook=(t,ta)=>{const tO=aw('hook','other'), z=1+0.12*Math.exp(-t*2)+0.03*clamp(t/20);
 let h=`<g transform="translate(320 200) scale(${z}) translate(-320 -200)">`+apartment(t,'evening')+sofaW(510,216,0.9,0);
 const s=0.42, wk0=tO+0.6, wk1=wk0+2.2; let fx=300, pose='sit', fy=150;
 if(t>=wk0&&t<wk1){const k=(t-wk0)/(wk1-wk0); fx=lerp(300,510,eio(k)); pose='walk'; fy=136;}
 else if(t>=wk1){fx=510; pose='sit'; fy=150;}
 const st=emo(t,'hook',[['other','sad',['tear'],'😭'],['twenty','shock',[],'😱'],['made','angry',['vein'],'🤬']],'happy');
 const ft=()=>walker(fx,fy,s,t,{pose,mood:st.mood,fx:st.fx,armR:pose==='sit'&&t<tO?{a1:-60-40*eatK(t,1.2),a2:-90}:null,hold:pose==='sit'&&t<tO?((hx,hy)=>pizzaSlice(hx,hy-30,0.5,-30)):null})+bubble(t,st,fx+46,fy-30);
 if(t>=wk1) h+=ft();
 const ftBehind=t<wk0;
 h+=sofaW(510,232,0.9,1);
 const ek=eatK(t,0.3); h+=walker(170,150,s,t,{pose:'sit',mood:'happy',mo:ek>0.9?0.7:(ek<0.05?0.2+0.2*Math.abs(Math.sin(t*9)):0),armR:{a1:-40-80*ek,a2:-70-30*ek},hold:(hx,hy)=>pizzaSlice(hx,hy-30,0.5,-40)});
 if(ftBehind) h+=ft();
 h+=tableW(230,258,1)+pizzaWhole(170,262,0.45)+(t<tO+0.6?'':pizzaBox(310,262,0.45,0))+glass(330,248,0.45,0.8);
 if(t>=wk0&&t<wk1) h+=ft();
 h+=nameTag(170,92,'😋 EATING TONY','#2FA866')+nameTag(fx,pose==='walk'?78:92,'⏱ FASTING TONY','#E5322D');
 h+=`<rect width="640" height="360" fill="url(#cineV)"/></g>`;
 const tk=pop(t,aw('hook','start')-0.1,0.3); if(t>tO){const rem=36*3600-Math.max(0,(t-aw('hook','start'))*3600*2); const hh=Math.floor(rem/3600),mm=Math.floor(rem%3600/60),ss=Math.floor(rem%60); h+=timer(585,176,0.4,`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`,tk>0?'#7CFF6B':'#FF4B45');}
 h+=ptag(t,aw('hook','same')-0.1,320,206,'👯 SAME BODY · SAME PIZZA','#FFD84A','#0B1020',-2,15);
 h+=ptag(t,aw('hook','twenty')-0.1,470,212,'👀 28,000,000 VIEWS','#0B1020','#FFD84A',3,14)+stamp(470,250,'MADE UP?! ❌','#E5322D',pop(t,aw('hook','made')-0.1,0.4),-6,16);
 const rs=pop(t,aw('hook','real')-0.1,0.4); if(rs>0) h+=`<rect width="640" height="360" fill="#0B1020" opacity="${0.55*rs}"/>`+stamp(320,140,'✅ REAL SCIENCE','#2FA866',rs,-4,26);
 if(rs>0) [['twelve','🔌 HOUR 12: THE SWITCH'],['twentytwo','🍬 HOUR 22: NEW SUGAR'],['lie','⚖️ THE SCALE LIES']].forEach((c,i)=>{h+=ptag(t,aw('hook',c[0])-0.1,320,198+i*30,c[1],'#fff','#0B1020',i%2?2:-2,13)});
 return h};
