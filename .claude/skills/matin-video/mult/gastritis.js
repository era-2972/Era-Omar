// ===== Gastritis / H. pylori Short (XRAY LAB) — fun semi-realistic micro-world =====
const RH_GAS={hook:'WHERE DOES<br>*GASTRITIS* COME FROM? 🦠',acid:'STOMACH<br>*ACID* 🧪',mucus:'THE *MUCUS*<br>SHIELD 🛡️',meet:'MEET<br>*H. PYLORI* 🌀',hide:'*HIDE*<br>AND SEEK',gastritis:'**GASTRITIS** 🔥',ulcer:'**ULCER** 🕳️',count:'*1 IN 3*<br>AMERICANS',silent:'NO<br>*SYMPTOMS* 🤷',doctor:'HURTS > *1 MONTH?*',test:'*BREATH TEST* 💨',emergency:'**CALL 911** 🚑',end:''};
const GR={};
function gdefs(){return `
<radialGradient id="gPur" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#E9B8FF"/><stop offset=".45" stop-color="#9A3FE0"/><stop offset="1" stop-color="#3E0A7A"/></radialGradient>
<radialGradient id="gPurD" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#A86AD8"/><stop offset="1" stop-color="#2A0656"/></radialGradient>
<radialGradient id="gStom" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFB0B0"/><stop offset=".5" stop-color="#E04A55"/><stop offset="1" stop-color="#7A0E1E"/></radialGradient>
<linearGradient id="gAcid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF27A"/><stop offset=".5" stop-color="#FFD21E"/><stop offset="1" stop-color="#E89A00"/></linearGradient>
<linearGradient id="gMuc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DFF4FF" stop-opacity=".55"/><stop offset="1" stop-color="#9FD0F0" stop-opacity=".85"/></linearGradient>
<radialGradient id="gCell" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#FFD0D4"/><stop offset=".6" stop-color="#F08A96"/><stop offset="1" stop-color="#B04A5A"/></radialGradient>
<radialGradient id="gCellR" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#FF9A8A"/><stop offset=".6" stop-color="#E0302A"/><stop offset="1" stop-color="#8A0A10"/></radialGradient>
<radialGradient id="gBg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#16285A"/><stop offset="1" stop-color="#050A1C"/></radialGradient>
<radialGradient id="gShield" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#E8FBFF" stop-opacity=".2"/><stop offset=".8" stop-color="#5AD0FF" stop-opacity=".35"/><stop offset="1" stop-color="#5AD0FF" stop-opacity=".9"/></radialGradient>
<radialGradient id="gImm" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#B8C8E0"/></radialGradient>`}
// ---------- the bacterium "Pylo" ----------
// o: mood grin|evil|shock|sleep|wink|sad, shades, rot, bag, drill(spin)
function pylo(x,y,s,t,o={}){const ph=t*(o.drill?18:5), m=o.mood||'grin';
 let back='',front='';
 for(let i=0;i<22;i++){const xx=-56+i*4.6, a=i*0.62+ph, yy=Math.sin(a)*11, f=Math.cos(a)>0;
  const c=`<circle cx="${xx}" cy="${yy}" r="8.5" fill="url(#${f?'gPur':'gPurD'})"/>`; if(f) front+=c; else back+=c;}
 let fl='';
 for(let k=0;k<4;k++){const w=Math.sin(t*9+k)*8; fl+=`<path d="M-58 ${(k-1.5)*5} q-14 ${w} -28 ${(k-1.5)*7} t-26 ${(k-1.5)*6-w}" stroke="#F4F8FF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>`;}
 let face=`<circle cx="52" cy="0" r="19" fill="url(#gPur)"/><ellipse cx="46" cy="-8" rx="7" ry="4" fill="#fff" opacity=".45"/>`;
 const blink=(t*0.7%3)<0.08;
 if(m==='sleep'||blink) face+=`<path d="M44 -4 q4 3 8 0 M56 -4 q4 3 8 0" stroke="#1A0430" stroke-width="2.4" fill="none"/>`;
 else{ const ey=m==='shock'?7.5:6; face+=`<ellipse cx="47" cy="-4" rx="5.5" ry="${ey}" fill="#fff"/><ellipse cx="60" cy="-4" rx="5.5" ry="${ey}" fill="#fff"/><circle cx="${48+(o.look||1)}" cy="-3" r="2.8" fill="#14041E"/><circle cx="${61+(o.look||1)}" cy="-3" r="2.8" fill="#14041E"/>`;
  if(m==='evil') face+=`<path d="M41 -12 L52 -8 M66 -12 L56 -8" stroke="#1A0430" stroke-width="3" stroke-linecap="round"/>`;
  if(m==='sad') face+=`<path d="M41 -9 L51 -12 M67 -9 L57 -12" stroke="#1A0430" stroke-width="2.6" stroke-linecap="round"/>`;}
 if(m==='shock') face+=`<ellipse cx="54" cy="10" rx="4" ry="5" fill="#1A0430"/>`;
 else if(m==='sad') face+=`<path d="M47 13 Q54 7 61 13" stroke="#1A0430" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 else face+=`<path d="M44 7 Q54 ${m==='evil'?17:16} 64 7 Q54 11 44 7Z" fill="#1A0430" stroke="#1A0430" stroke-width="2" stroke-linejoin="round"/><path d="M48 8.5 h12" stroke="#fff" stroke-width="2"/>`;
 if(o.shades) face+=`<path d="M40 -8 H68 V-4 Q66 3 60 2 Q55 1 54 -4 Q53 1 48 2 Q42 3 40 -4Z" fill="#0A0A10"/><path d="M43 -6 l4 0" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
 if(o.party) face+=`<path d="M44 -18 L54 -44 L64 -18Z" fill="#FFD84A" stroke="#0B1020" stroke-width="1.5"/><circle cx="54" cy="-44" r="3.5" fill="#E5322D"/>`;
 let bag=o.bag?`<g transform="translate(14 22)"><rect x="-12" y="0" width="24" height="18" rx="3" fill="#C8783A" stroke="#5A2A0A" stroke-width="1.5"/><path d="M-5 0 v-4 h10 v4" stroke="#5A2A0A" stroke-width="1.8" fill="none"/></g>`:'';
 return `<g transform="translate(${x} ${y}) rotate(${o.rot||0}) scale(${s*(o.flip?-1:1)} ${s})" filter="url(#drop)">${fl}${back}${front}${bag}${face}</g>`}
function germ(x,y,s,t,col,o={}){const d=o.dis||0; if(d>=1) return '';
 let h=`<g transform="translate(${x} ${y}) scale(${s*(1-0.6*d)})" opacity="${1-d}">`;
 for(let k=0;k<8;k++){const a=k*Math.PI/4+t; h+=`<path d="M${Math.cos(a)*14} ${Math.sin(a)*14} L${Math.cos(a)*22} ${Math.sin(a)*22}" stroke="${col}" stroke-width="3" stroke-linecap="round"/><circle cx="${Math.cos(a)*22}" cy="${Math.sin(a)*22}" r="3" fill="${col}"/>`;}
 h+=`<circle r="16" fill="${col}"/><ellipse cx="-5" cy="-7" rx="6" ry="3.5" fill="#fff" opacity=".45"/><ellipse cx="-5" cy="-2" rx="3.5" ry="${o.scream?5:4}" fill="#fff"/><ellipse cx="5" cy="-2" rx="3.5" ry="${o.scream?5:4}" fill="#fff"/><circle cx="-5" cy="-1" r="1.8"/><circle cx="5" cy="-1" r="1.8"/>`;
 h+=o.scream?`<ellipse cx="0" cy="8" rx="4" ry="5" fill="#2A0A0A"/>`:`<path d="M-5 7 Q0 11 5 7" stroke="#2A0A0A" stroke-width="2" fill="none"/>`;
 return h+`</g>`}
function immune(x,y,s,t){const w=Math.sin(t*4)*2;return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-20 ${-4+w} Q-22 -22 0 -22 Q22 -24 22 -2 Q24 18 2 20 Q-24 22 -20 ${-4+w}Z" fill="url(#gImm)" stroke="#8A9AB8" stroke-width="1.5"/><path d="M-10 -10 L-2 -6 M10 -10 L2 -6" stroke="#0B1020" stroke-width="2.4" stroke-linecap="round"/><circle cx="-5" cy="-3" r="2"/><circle cx="5" cy="-3" r="2"/><path d="M-6 8 Q0 4 6 8" stroke="#0B1020" stroke-width="2" fill="none"/></g>`}
const SPATH='M-16 -130 L6 -130 Q8 -90 22 -78 Q86 -66 92 4 Q96 78 24 104 Q-34 122 -66 84 L-84 104 L-98 90 L-72 60 Q-44 72 -14 52 Q16 30 -2 -8 Q-20 -44 -18 -90Z';
function stomach(x,y,s,t,o={}){const lvl=o.acid==null?0.35:o.acid; let h=`<g transform="translate(${x} ${y}) scale(${s})"><clipPath id="stc"><path d="${SPATH}"/></clipPath>`;
 h+=`<path d="${SPATH}" fill="url(#gStom)" stroke="#5A0A14" stroke-width="3" filter="url(#drop)"/>`;
 h+=`<g clip-path="url(#stc)"><path d="M-120 ${110-220*lvl} ${Array.from({length:14},(_,i)=>`Q${-110+i*17+8} ${110-220*lvl+Math.sin(t*3+i)*5} ${-110+i*17+17} ${110-220*lvl}`).join(' ')} V140 H-120Z" fill="url(#gAcid)" opacity=".92"/>`;
 for(let k=0;k<7;k++){const p=(t*0.7+rnd(k))%1; h+=`<circle cx="${-40+120*rnd(k+3)}" cy="${100-p*200*lvl}" r="${2+3*rnd(k+9)}" fill="#FFF8C0" opacity="${0.8*(1-p)}"/>`;}
 for(let k=0;k<6;k++) h+=`<path d="M${-60+k*26} -20 q10 40 -4 90" stroke="#B02A38" stroke-width="3" fill="none" opacity=".35"/>`;
 h+=`</g><path d="M-6 -120 Q40 -70 70 -40" stroke="#fff" stroke-width="6" fill="none" opacity=".35" stroke-linecap="round"/>${o.inner||''}</g>`;
 return h}
function gbody(x,y,s,o={}){return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o.op||1}"><circle cx="0" cy="-150" r="40" fill="${o.col||'#5AC8FF'}" opacity=".18" stroke="#9FDBFF" stroke-width="2"/><path d="M-30 -108 Q-90 -100 -96 -40 L-110 80 L-90 84 L-70 -20 L-66 100 L-60 240 H-14 L0 120 L14 240 H60 L66 100 L70 -20 L90 84 L110 80 L96 -40 Q90 -100 30 -108Z" fill="${o.col||'#5AC8FF'}" opacity=".18" stroke="#9FDBFF" stroke-width="2"/></g>`}
function gsil(x,y,s,glow,t){return `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-58" r="16" fill="#2A3A5A"/><path d="M-26 -36 Q0 -44 26 -36 L30 40 H-30Z" fill="#2A3A5A"/>${glow?`<ellipse cx="4" cy="-6" rx="13" ry="11" fill="#B85AFF" opacity="${0.6+0.3*Math.sin(t*5)}" filter="url(#glow2)"/>`:''}</g>`}
// wall cross-section: o.muc (0..1 thickness), o.red, o.crater (0..1)
function wall(t,o={}){const mt=70*(o.muc==null?1:o.muc), top=380-mt; let h=`<rect width="360" height="640" fill="url(#gBg)"/>`;
 h+=`<rect x="0" y="0" width="360" height="${top+6}" fill="url(#gAcid)" opacity=".85"/>`;
 for(let k=0;k<14;k++){const p=(t*0.5+rnd(k))%1; h+=`<circle cx="${360*rnd(k+2)}" cy="${top-p*(top-150)}" r="${3+5*rnd(k+6)}" fill="#FFF8C0" opacity="${0.7*(1-p)}"/>`;}
 if(mt>0) h+=`<path d="M0 ${top} ${Array.from({length:10},(_,i)=>`Q${i*36+18} ${top-8+Math.sin(t*2+i)*4} ${i*36+36} ${top}`).join(' ')} V386 H0Z" fill="url(#gMuc)"/>`;
 const cr=o.crater||0;
 for(let i=0;i<8;i++){const cx=22+i*45, dip=cr*Math.max(0,1-Math.abs(cx-180)/70)*60;
  h+=`<rect x="${cx-21}" y="${380+dip}" width="42" height="${90-dip*0.5}" rx="12" fill="url(#${o.red>0.5||dip>10?'gCellR':'gCell'})" stroke="#8A2A3A" stroke-width="2"/><circle cx="${cx}" cy="${420+dip*0.7}" r="7" fill="#9A3A6A" opacity=".7"/>`;}
 if(o.red) h+=`<rect x="0" y="380" width="360" height="100" fill="#FF2A2A" opacity="${0.35*o.red*(0.8+0.2*Math.sin(t*6))}"/>`;
 h+=`<rect x="0" y="470" width="360" height="170" fill="#4A0A18"/>`;
 return h}
const gfin=h=>h+svign()+grain();
// ---------- scenes ----------
GR.hook=t=>{const a=A.hook.t0, tf=aw('hook','stress')-0.15, tb=aw('hook','bacterium')-0.2, tn=aw('hook','right')-0.2;
 let h=`<rect width="360" height="640" fill="url(#gBg)"/>`;
 if(t<tb){ // not stress / spicy food
  h+=gbody(180,330,0.9,{})+stomach(186,300,0.6,t,{});
  const fk=pop(t,tf,0.3); h+=`<g opacity="${fk}"><g transform="translate(90 220) rotate(-10) scale(${0.7+0.3*eob(fk)})">${T(0,0,'🌶️',44,'#fff')}</g><g transform="translate(270 230) rotate(10) scale(${0.7+0.3*eob(fk)})">${T(0,0,'😫',44,'#fff')}</g></g>`;
  const xk=pop(t,tf+0.9,0.25); if(xk>0) h+=`<g opacity="${xk}" stroke="#E5322D" stroke-width="7" stroke-linecap="round"><path d="M64 190 L116 240 M116 190 L64 240"/><path d="M244 200 L296 250 M296 200 L244 250"/></g>`;
  return gfin(scam(180,320,1+0.06*clamp((t-a)/2),h));}
 const z=lerp(2.4,1,eo(clamp((t-tb)/0.6)));
 let s=stomach(180,320,1.25,t,{acid:0.4,inner:pylo(20,40,0.55,t,{mood:'evil'})});
 h+=scam(200,360,z,s)+flashK(t,tb);
 h+=bub(t,tb+0.5,230,180,'Hi! I live here 😈',{sz:13});
 if(t>tn) h+=at(t,tn,180,575,'⚠️ IT MIGHT BE IN YOU RIGHT NOW','#9A3FE0','#fff',-3,13);
 return gfin(h)};
GR.acid=t=>{const a=A.acid.t0, td=aw('acid','dies')-0.3;
 let h=`<rect width="360" height="640" fill="url(#gBg)"/><rect x="0" y="330" width="360" height="310" fill="url(#gAcid)"/>`;
 h+=`<path d="M0 330 ${Array.from({length:10},(_,i)=>`Q${i*36+18} ${322+Math.sin(t*3+i)*6} ${i*36+36} 330`).join(' ')} V340 H0Z" fill="#FFF27A"/>`;
 for(let k=0;k<16;k++){const p=(t*0.6+rnd(k))%1; h+=`<circle cx="${360*rnd(k+1)}" cy="${620-p*290}" r="${3+6*rnd(k+5)}" fill="#FFF8C0" opacity="${0.8*(1-p)}"/>`;}
 const C=['#4ADE80','#38BDF8','#FB923C','#F472B6'];
 C.forEach((c,i)=>{const t0=a+0.2+i*0.45, fy=lerp(150,350,eio(clamp((t-t0)/0.7))), d=clamp((t-t0-0.7)/0.6); if(t<t0) return;
  h+=germ(60+i*80,fy+Math.sin(t*5+i)*4,0.95,t,c,{scream:fy>260,dis:d}); if(d>0&&d<1) for(let k=0;k<5;k++) h+=`<circle cx="${60+i*80+(rnd(k+i)-0.5)*40}" cy="${340-d*60*rnd(k+2)}" r="${3+4*rnd(k)}" fill="#fff" opacity="${0.8*(1-d)}"/>`;});
 h+=bub(t,a+0.5,90,190,'AAAAH!',{sz:14,bg:'#FFE0E0'});
 h+=`<g transform="translate(290 230)" filter="url(#drop)"><rect x="-44" y="-22" width="88" height="44" rx="10" fill="#14161C" stroke="#FFD21E" stroke-width="3"/>${T(0,8,'pH 1–3',18,'#FFD21E')}</g>`;
 h+=at(t,td,180,575,'💀 ALMOST EVERY GERM DIES','#FFD21E','#0B1020',-3,14);
 return gfin(scam(180,330,sZ(t,a,A.acid.t1,0.1),h))};
GR.mucus=t=>{const a=A.mucus.t0; let h=wall(t,{muc:1});
 for(let k=0;k<4;k++){const t0=a+0.3+k*0.5, p=clamp((t-t0)/0.8); if(t<t0) continue; const y=p<0.6?lerp(150,300,p/0.6):lerp(300,200,(p-0.6)/0.4);
  h+=`<path d="M${60+k*80} ${y-14} Q${70+k*80} ${y+4} ${60+k*80} ${y+8} Q${50+k*80} ${y+4} ${60+k*80} ${y-14}Z" fill="#FFB800" stroke="#8A5A00" stroke-width="1.5"/>`;
  if(p>0.55&&p<0.8) h+=T(60+k*80,290,'BOING!',13,'#fff',{st:'#0B1020',sw:4});}
 h+=`<g transform="translate(300 345)">${T(0,0,'🛡️',30,'#fff')}</g>`;
 h+=at(t,aw('mucus','mucus')-0.1,180,575,'🛡️ THICK MUCUS = ACID SHIELD','#5AC8FF','#0B1020',-3,14);
 return gfin(scam(180,330,sZ(t,a,A.mucus.t1,0.08),h))};
GR.meet=t=>{const a=A.meet.t0, tn=aw('meet','pylori')-0.3, tc=aw('meet','corkscrew')-0.3;
 let h=`<rect width="360" height="640" fill="#0A0616"/><path d="M180 0 L60 470 H300Z" fill="#E9B8FF" opacity=".12"/><ellipse cx="180" cy="430" rx="120" ry="18" fill="#E9B8FF" opacity=".18"/>`;
 const k=pop(t,a+0.2,0.5); h+=`<g opacity="${k}">${pylo(180-60*(t>tc?1:0),330,1.6-0.3*(t>tc?1:0),t,{mood:t>tc?'wink':'grin',shades:t>tn&&t<tc})}</g>`;
 for(let i=0;i<10;i++){const p=(t*0.4+rnd(i))%1; h+=`<circle cx="${40+280*rnd(i+3)}" cy="${150+300*p}" r="2" fill="#FFD84A" opacity="${0.8*Math.sin(Math.PI*p)}"/>`;}
 if(t>tn){const q=pop(t,tn,0.3); h+=`<g opacity="${q}" transform="translate(180 210) scale(${0.6+0.4*eob(q)})" filter="url(#drop)"><rect x="-90" y="-24" width="180" height="48" rx="12" fill="#9A3FE0" stroke="#fff" stroke-width="3"/>${T(0,9,'H. PYLORI',26,'#fff')}</g>`;}
 if(t<tc) h+=bub(t,a+0.8,250,250,'Nice to meet you!',{sz:12,t1:tn});
 if(t>tc){const q=pop(t,tc,0.35); h+=`<g opacity="${q}" transform="translate(275 350) scale(${0.6+0.4*eob(q)})" filter="url(#drop)"><rect x="-22" y="20" width="44" height="54" rx="8" fill="#C89A5A" stroke="#6A4A2A" stroke-width="2"/><path d="M0 26 ${Array.from({length:6},(_,i)=>`L${i%2?10:-10} ${18-i*12}`).join(' ')}" stroke="url(#steel)" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="-36" y="-64" width="72" height="12" rx="6" fill="#6A4A2A"/></g>`;
  h+=T(275,450,'= 🍷 CORKSCREW',14,'#fff',{st:'#0B1020',sw:4});}
 h+=at(t,tc+0.2,180,575,'🌀 SPIRAL BODY + WHIP-LIKE TAILS','#9A3FE0','#fff',-3,13);
 return gfin(h)};
GR.hide=t=>{const a=A.hide.t0, td=aw('hide','drills')-0.2, th=aw('hide','hides')-0.25;
 let h=wall(t,{muc:1});
 const sk=pop(t,a+0.2,0.4);
 const px=180, py=t<td?230:lerp(230,350,eio(clamp((t-td)/0.9)));
 h+=pylo(px,py,0.9,t,{mood:t<th?'grin':'wink',rot:t<td?0:80,drill:t>td});
 if(t<th) h+=`<circle cx="${px+8}" cy="${py}" r="${80*sk}" fill="url(#gShield)" stroke="#BFF0FF" stroke-width="2"/>`;
 if(t>td&&t<th+0.4) for(let k=0;k<8;k++){const a2=k*0.8+t*8; h+=`<circle cx="${px+Math.cos(a2)*30}" cy="${py+40+Math.sin(a2)*10}" r="3" fill="#fff" opacity=".7"/>`;}
 if(t>th) h+=`<path d="M0 316 H360 V386 H0Z" fill="url(#gMuc)" opacity="${clamp((t-th)/0.4)*0.8}"/>`;
 h+=bub(t,a+0.4,270,170,'Acid? Not today 😎',{sz:12,t1:td});
 if(t>th) h+=bub(t,th+0.1,250,280,'Byeee! 👋',{sz:13});
 h+=at(t,td,180,575,'🔩 DRILLS IN LIKE A SCREW','#5AC8FF','#0B1020',-3,14);
 return gfin(h)};
GR.gastritis=t=>{const a=A.gastritis.t0, tg=aw('gastritis','gastritis')-0.2, red=clamp((t-a-0.8)/2);
 let h=wall(t,{muc:1,red});
 const yrs=t<a+0.8?1:t<a+1.6?5:t<a+2.4?10:20;
 h+=`<g transform="translate(290 200)" filter="url(#drop)"><rect x="-56" y="-30" width="112" height="60" rx="10" fill="#fff" stroke="#0B1020" stroke-width="3"/><rect x="-56" y="-30" width="112" height="18" rx="8" fill="#E5322D"/>${T(0,22,yrs+(yrs>1?' YEARS':' YEAR'),20,'#0B1020')}</g>`;
 for(let i=0;i<5;i++) h+=pylo(40+i*70,345+Math.sin(t*3+i)*5,0.42,t+i,{mood:i%2?'evil':'grin',party:i===2,rot:-10+i*5});
 if(red>0.3) for(let i=0;i<3;i++){const ix=lerp(-40,60+i*110,eo(clamp((t-a-1.5-i*0.2)/0.8))); h+=immune(ix,420,0.9,t);}
 if(red>0.4) h+=bub(t,a+1.8,90,240,'OUCH! 🔥',{sz:13,bg:'#FFE0D0'});
 h+=stamp(180,270,'GASTRITIS',`#E5322D`,pop(t,tg,0.35),-8,26);
 return gfin(scam(180,330,sZ(t,a,A.gastritis.t1,0.1),h))};
GR.ulcer=t=>{const a=A.ulcer.t0, tu=aw('ulcer','ulcer')-0.2, m=lerp(1,0.15,clamp((t-a)/1.2)), cr=clamp((t-a-1.2)/1.2);
 let h=wall(t,{muc:m,crater:cr,red:0.4});
 for(let k=0;k<5;k++){const p=(t*1.2+k/5)%1; h+=`<path d="M${120+k*30} ${240+p*120} q6 10 0 16 q-6 -6 0 -16Z" fill="#FFB800" opacity="${1-p*0.5}"/>`;}
 if(cr>0) for(let k=0;k<6;k++){const p=(t*0.8+rnd(k))%1; h+=`<circle cx="${160+40*rnd(k)}" cy="${400-p*80}" r="${4+5*p}" fill="#ddd" opacity="${0.4*(1-p)}" filter="url(#blur2)"/>`;}
 if(cr>0.3) h+=T(260,330,'SSSS...',16,'#fff',{st:'#0B1020',sw:4});
 h+=pylo(70,300,0.45,t,{mood:'shock'})+bub(t,a+1.6,100,240,'Oops 😬',{sz:13});
 h+=stamp(180,240,'ULCER','#E5322D',pop(t,tu,0.35),-6,28);
 return gfin(scam(180,400,sZ(t,a,A.ulcer.t1,0.14),h))};
GR.count=t=>{const a=A.count.t0, tk=aw('count','kids')-0.3;
 let h=`<rect width="360" height="640" fill="url(#gBg)"/>`;
 if(t<tk){for(let r=0;r<3;r++) for(let c=0;c<3;c++){const i=r*3+c, k=pop(t,a+0.1+i*0.07,0.25); h+=`<g opacity="${k}">${gsil(70+c*110,210+r*110,0.95,c===1&&t>a+0.9,t)}</g>`;}
  h+=`<g transform="translate(180 ${535})">${''}</g>`;
  return gfin(h+at(t,a+1,180,575,'🇺🇸 ABOUT 1 IN 3 CARRY IT','#9A3FE0','#fff',-3,14));}
 // kitchen: spoon from mom to kid
 h=kitchen(t)+`<rect width="360" height="640" fill="#000" opacity=".1"/>`;
 h+=`<g transform="translate(180 430)" filter="url(#drop)"><ellipse rx="70" ry="22" fill="#F4F4F4" stroke="#B8B8C0" stroke-width="2"/><ellipse cy="-4" rx="54" ry="14" fill="#F2DEB0"/>${[-20,0,18].map((x,i)=>`<circle cx="${x}" cy="${-8+i%2*4}" r="6" fill="${['#7A2AC8','#E5322D','#3A5AD8'][i]}"/>`).join('')}</g>`;
 const p=clamp((t-tk-0.2)/1.4), sx=lerp(110,250,eio(p)), sy=330-60*Math.sin(Math.PI*p);
 h+=`<g transform="translate(${sx} ${sy}) rotate(${lerp(-20,20,p)})" filter="url(#drop)"><ellipse rx="22" ry="12" fill="url(#steel)"/><ellipse cy="-2" rx="16" ry="7" fill="#F2DEB0"/><rect x="-74" y="-3" width="56" height="6" rx="3" fill="url(#steel)"/></g>`;
 h+=pylo(sx+4,sy-24,0.28,t,{mood:'grin'});
 h+=`<g transform="translate(60 260)">${T(0,0,'👩',56,'#fff')}</g><g transform="translate(300 290)">${T(0,0,'👶',50,'#fff')}</g>`;
 h+=bub(t,tk+0.6,230,190,'Free ride! 🚌',{sz:12});
 h+=at(t,aw('count','saliva')-0.2,180,575,'🥄 SHARED SPOONS · UNWASHED HANDS','#FFD84A','#0B1020',-3,13);
 return gfin(h)};
GR.silent=t=>{const a=A.silent.t0, cyc=(t-a)*1.2, day=Math.sin(cyc*Math.PI)>0;
 let h=`<rect width="360" height="640" fill="${day?'#7AB8E8':'#0A1430'}"/>`;
 h+=`<g transform="rotate(${cyc*180} 180 420)"><circle cx="180" cy="200" r="30" fill="#FFD84A" filter="url(#glow2)"/><circle cx="180" cy="640" r="24" fill="#E9EEF3"/></g><rect x="0" y="420" width="360" height="220" fill="${day?'#4A8A4A':'#1A2A1A'}"/>`;
 h+=bust(180,330,0.8,t,{mood:'calm',lid:0.2,dark:day?0:0.3});
 h+=`<g transform="translate(200 430)"><ellipse cx="0" cy="0" rx="40" ry="26" fill="#E04A55" opacity=".35" filter="url(#blur2)"/>${pylo(0,0,0.3,t,{mood:'sleep'})}${T(26,-20,'z',14,'#fff')}</g>`;
 const yr=Math.min(30,5*Math.floor(1+(t-a)/0.5)); h+=`<g transform="translate(290 170)" filter="url(#drop)"><rect x="-52" y="-22" width="104" height="44" rx="10" fill="#14161C"/>${T(0,8,yr+' YEARS',18,'#fff')}</g>`;
 h+=bub(t,a+0.4,100,200,'I feel fine! 👍',{sz:13});
 h+=at(t,aw('silent','nothing')-0.2,180,575,'🤷 OFTEN NO SYMPTOMS AT ALL','#fff','#0B1020',-3,14);
 return gfin(h)};
GR.doctor=t=>{const a=A.doctor.t0, tp=aw('doctor','antacids')-0.3, td=aw('doctor','doctor')-0.2;
 let h=`<rect width="360" height="640" fill="url(#gBg)"/>`;
 if(t<td){const day=Math.min(31,1+Math.floor((t-a)*14));
  h+=`<g transform="translate(90 220)" filter="url(#drop)"><rect x="-56" y="-50" width="112" height="100" rx="10" fill="#fff"/><rect x="-56" y="-50" width="112" height="28" rx="8" fill="#E5322D"/>${T(0,-30,'DAY',14,'#fff')}${T(0,32,String(day),40,'#0B1020')}</g>`;
  h+=stomach(230,330,0.7,t,{inner:pylo(10,40,0.5,t,{mood:t>tp?'evil':'grin'})});
  if(t>tp) for(let k=0;k<4;k++){const p=clamp((t-tp-k*0.2)/0.6); const y=p<0.7?lerp(150,290,p/0.7):lerp(290,250,(p-0.7)/0.3); h+=`<g transform="translate(${190+k*22} ${y}) rotate(${p*300})"><rect x="-10" y="-5" width="20" height="10" rx="5" fill="#fff" stroke="#AEB8C4" stroke-width="1.5"/><path d="M0 -5 V5" stroke="#5AC8FF" stroke-width="2"/></g>`;}
  if(t>tp+0.6) h+=bub(t,tp+0.6,260,200,'lol, tickles 😂',{sz:12});
  return gfin(h+at(t,tp,180,575,'💊 ANTACIDS WON\'T KICK IT OUT','#fff','#0B1020',-3,13));}
 h+=bust(130,330,0.8,t,{mood:'calm',lid:0.15})+`<g transform="translate(260 320)" filter="url(#drop)"><rect x="-54" y="-70" width="108" height="140" rx="10" fill="#C89A5A"/><rect x="-46" y="-56" width="92" height="118" rx="4" fill="#fff"/>${T(0,-34,'🩺 TEST FOR',11,'#0B1020')}${T(0,-14,'H. PYLORI',15,'#9A3FE0')}${[0,1,2].map(i=>`<rect x="-36" y="${6+i*16}" width="72" height="6" rx="3" fill="#D8DCE2"/>`).join('')}</g>`;
 return gfin(h+at(t,td+0.3,180,575,'👨‍⚕️ ASK TO GET TESTED','#2FA866','#fff',-3,15))};
GR.test=t=>{const a=A.test.t0, tw=aw('test','treatment')-0.2;
 let h=`<rect width="360" height="640" fill="#E9F2F8"/><rect x="0" y="420" width="360" height="220" fill="#C8D8E4"/>`;
 if(t<tw){const inf=0.5+0.5*clamp((t-a-0.3)/1.4); h+=`<g transform="translate(180 320)"><path d="M${-60*inf} -80 Q${-80*inf} 0 ${-60*inf} 80 H${60*inf} Q${80*inf} 0 ${60*inf} -80Z" fill="#fff" fill-opacity=".45" stroke="#AEC8DA" stroke-width="3"/><rect x="-8" y="-150" width="16" height="74" rx="6" fill="#5AC8FF"/></g>`;
  for(let k=0;k<5;k++){const p=(t*1.2+k/5)%1; h+=`<path d="M${180+(k-2)*6} ${180+p*60} q6 6 0 12" stroke="#9FC8E0" stroke-width="2" fill="none" opacity="${1-p}"/>`;}
  h+=`<g transform="translate(290 190)" filter="url(#glow2)"><path d="M-10 -30 H10 V-10 H30 V10 H10 V30 H-10 V10 H-30 V-10 H-10Z" fill="#2FA866"/></g>`;
  return gfin(h+at(t,a+0.4,180,575,'💨 JUST BREATHE INTO A BAG','#5AC8FF','#0B1020',-3,15));}
 // 14-day course: checkmarks + bacteria evicted
 h=wall(t,{muc:1}); const done=Math.min(14,Math.floor((t-tw)*9));
 h+=`<g transform="translate(180 200)" filter="url(#drop)"><rect x="-150" y="-46" width="300" height="92" rx="12" fill="#fff"/>${Array.from({length:14},(_,i)=>{const x=-128+(i%7)*42, y=-22+Math.floor(i/7)*44; return `<rect x="${x-16}" y="${y-16}" width="32" height="32" rx="6" fill="${i<done?'#2FA866':'#E9EEF3'}"/>${i<done?T(x,y+7,'✓',20,'#fff'):''}`;}).join('')}</g>`;
 for(let i=0;i<3;i++){const p=clamp((t-tw-0.5-i*0.2)/1.4); h+=pylo(lerp(90+i*90,420,eio(p)),340,0.4,t+i,{mood:'sad',bag:1});}
 h+=bub(t,tw+0.6,110,290,'We\'re evicted?! 😭',{sz:12});
 return gfin(h+at(t,tw+0.3,180,575,'💊 ABOUT 14 DAYS · DOCTOR PRESCRIBED','#2FA866','#fff',-3,13))};
GR.emergency=t=>{const a=A.emergency.t0, tc=aw('emergency','nine')-0.2;
 const pulse=Math.sin(t*10)>0; let h=`<rect width="360" height="640" fill="#060C24"/><rect width="360" height="640" fill="${pulse?'#E5322D':'#2A5AFF'}" opacity=".14"/>`;
 h+=gbody(180,340,0.9,{col:'#E5322D'})+stomach(186,310,0.6,t,{acid:0.3});
 h+=`<circle cx="190" cy="300" r="${60+10*Math.sin(t*8)}" fill="#E5322D" opacity=".25" filter="url(#blur5)"/>`;
 h+=`<g transform="translate(80 200)">${T(0,0,'⚠️',40,'#fff')}</g>`;
 if(t>tc){const k=pop(t,tc,0.3); h+=`<g opacity="${k}" transform="translate(180 410) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-90" y="-36" width="180" height="72" rx="18" fill="#E5322D" stroke="#fff" stroke-width="4"/>${T(0,16,'📞 911',40,'#fff')}</g>`;}
 h+=at(t,a+0.4,180,575,'🩸 BLACK STOOL · VOMITING BLOOD','#E5322D','#fff',-3,13);
 return gfin(h)};
GR.end=t=>{const a=A.end.t0, tl=aw('end','like')-0.15, tc=aw('end','comment')-0.15, tsd=aw('end','send')-0.15, tsb=aw('end','subscribe')-0.15;
 let h=`<rect width="360" height="640" fill="url(#gBg)"/>`;
 let inner=`<rect x="-30" y="-60" width="60" height="14" fill="#0B1020"/>${T(0,-50,'💬 Comments',6,'#fff')}`;
 const C=[['taco_tuesday','my stomach after tacos 🌮💀'],['jen.r','I had it! breath test ✅'],['dave_k','sending to my dad']]; C.forEach((c,i)=>{const k=pop(t,tc+0.2+i*0.35,0.25); if(k>0) inner+=`<g opacity="${k}"><circle cx="-22" cy="${-34+i*24}" r="5" fill="${['#9A3FE0','#2FA866','#3E8EDE'][i]}"/>${T(-14,-36+i*24,c[0],4.2,'#AEB8C4',{a:'start',w:700})}${T(-14,-29+i*24,c[1],4.6,'#fff',{a:'start'})}</g>`;});
 h+=`<g transform="translate(180 ${300+10*Math.sin(t*1.5)})">${phoneR(0,0,2.1,-4,inner,{bg:'#14182A'})}</g>`;
 h+=pylo(300,420,0.5,t,{mood:'wink',party:1,flip:1});
 const B=[[tl,'👍 LIKE','#3E8EDE',70],[tc,'💬 COMMENT','#FFD84A',180],[tsb,'SUBSCRIBE 🔔','#E5322D',290]];
 B.forEach((b,i)=>{const k=pop(t,b[0],0.3); if(k<=0) return; const press=t>b[0]+0.35&&t<b[0]+0.6?0.9:1; h+=`<g opacity="${k}" transform="translate(${b[3]} 160) scale(${(0.6+0.4*eob(k))*press})" filter="url(#drop)"><rect x="-54" y="-20" width="108" height="40" rx="14" fill="${b[2]}" stroke="#0B1020" stroke-width="3"/>${T(0,6,b[1],13,i===1?'#0B1020':'#fff')}</g>`;});
 h+=at(t,tsd,180,575,'📤 SEND TO SOMEONE WHO NEEDS IT','#9A3FE0','#fff',-3,13);
 return gfin(h)};
// ---------- hook into fastshort ----------
const _gaSetup=window.setup; window.setup=function(d){_gaSetup(d); if(!d.scenes.some(s=>s.act==='mucus')) return;
 RH=RH_GAS; for(const k in R) delete R[k]; Object.assign(R,GR);
 const v=$('#v defs'); if(v&&!v.dataset.ga){v.dataset.ga=1; v.insertAdjacentHTML('beforeend',sdefs()+gdefs());}
 const st=document.createElement('style'); st.textContent='#head b{background:#C88AFF;color:#14041E}#head b.r{background:#E5322D;color:#fff}#sub .e{color:#E0B0FF}#logo{border-color:#C88AFF}'; document.head.appendChild(st);
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: Hooi et al., Gastroenterology 2017 (global H. pylori prevalence; ~1 in 3 in North America); NIH NIDDK — Peptic Ulcers; ACG Clinical Guideline: Treatment of H. pylori Infection (2024). Black stools or vomiting blood: call 911.';};
