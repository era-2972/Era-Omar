// Roach Short (360x640) — helpers from fastfood.js
const _rSetup = window.setup;
// ---------- backgrounds ----------
function rk(cy,o={}){const cb=Math.max(90,cy-250); let h=`<rect width="360" height="640" fill="#E8DCC8"/><g filter="url(#blurBg)">`;
 for(let i=0;i<3;i++){const x=i*120+3; h+=`<rect x="${x}" y="-10" width="114" height="${cb+8}" rx="4" fill="url(#cabG)" stroke="#6E4A28" stroke-width="2"/><rect x="${x+12}" y="6" width="90" height="${cb-28}" rx="3" fill="none" stroke="#7E5630" stroke-width="2.5" opacity=".55"/><rect x="${x+(i%2?14:94)}" y="${cb-40}" width="6" height="26" rx="3" fill="#D9DEE4" stroke="#8A949E"/>`;}
 h+=`<rect x="0" y="${cb-2}" width="360" height="10" fill="#5A3A1E"/>`;
 for(let r=0;r<12;r++){const y=cb+8+r*30; if(y>cy) break; for(let c=0;c<9;c++) h+=`<rect x="${c*48-(r%2)*24-6}" y="${y}" width="46" height="28" rx="3" fill="#F8F6F1" stroke="#D3CBBC" stroke-width="2"/>`;}
 if(!o.night) h+=`<rect x="0" y="${cb+8}" width="360" height="140" fill="url(#ucl)"/>`;
 h+=`<g transform="translate(308 ${cy-4})"><path d="M-30 0 Q-34 -56 0 -60 Q34 -56 30 0Z" fill="url(#chrome)"/><rect x="-12" y="-70" width="24" height="10" rx="4" fill="#2E343C"/><path d="M30 -42 q22 4 16 28" stroke="#2E343C" stroke-width="7" fill="none"/></g>`;
 h+=`<g transform="translate(44 ${cy-4})">${[...Array(8)].map((_,k)=>`<ellipse cx="${-16+5*k}" cy="${-56-12*rnd(k)}" rx="7" ry="20" fill="${k%2?'#3E7A2E':'#4E8E36'}" transform="rotate(${-42+12*k} ${-16+5*k} -40)"/>`).join('')}<path d="M-22 0 L-18 -36 H18 L22 0Z" fill="#C8643A"/><rect x="-21" y="-38" width="42" height="7" rx="2" fill="#A84E2A"/></g>`;
 h+=`<g transform="translate(110 ${cy-4})"><rect x="-14" y="-44" width="28" height="44" rx="5" fill="#EAF2F6" opacity=".85" stroke="#B9C6CE"/><rect x="-14" y="-24" width="28" height="24" rx="4" fill="#D9A050" opacity=".8"/><rect x="-15" y="-50" width="30" height="8" rx="3" fill="#59607A"/></g>`;
 h+=`</g>`;
 const ch=Math.min(170,640-cy);
 h+=`<rect x="0" y="${cy}" width="360" height="${ch}" fill="url(#ctop)"/>`;
 for(let k=0;k<14;k++) h+=`<path d="M0 ${cy+6+k*12} Q120 ${cy+2+k*12+6*rnd(k)} 240 ${cy+8+k*12} T360 ${cy+5+k*12}" fill="none" stroke="#6E4220" stroke-width="${0.6+rnd(k+3)}" opacity=".28"/>`;
 h+=`<ellipse cx="190" cy="${cy+26}" rx="170" ry="14" fill="#fff" opacity=".12"/><rect x="0" y="${cy}" width="360" height="5" fill="#E2B888" opacity=".8"/>`;
 if(cy+ch<640){h+=`<rect x="0" y="${cy+ch}" width="360" height="12" fill="#6E4220"/>`; for(let k=0;k<3;k++) h+=`<rect x="${k*120+3}" y="${cy+ch+14}" width="114" height="200" rx="4" fill="url(#cabG)" stroke="#6E4A28" stroke-width="2"/>`;}
 if(o.night) h+=`<rect width="360" height="640" fill="#081232" opacity=".62"/><ellipse cx="300" cy="120" rx="200" ry="160" fill="#7FA8FF" opacity=".1"/>`;
 else h+=`<rect width="360" height="640" fill="#FFB347" opacity=".07"/>`;
 return h}
function rlab(t){let h=`<rect width="360" height="640" fill="url(#lab)"/>`;
 for(let i=-16;i<12;i++) h+=`<path d="M${i*40} 640 L${i*40+460} 0" stroke="#2A4A8A" stroke-width="1" opacity=".25"/>`;
 for(let i=0;i<16;i++){const p=(t*0.05+rnd(i))%1; h+=`<circle cx="${360*rnd(i+20)}" cy="${640-p*640}" r="${1+2*rnd(i+21)}" fill="#7FD0FF" opacity="${0.3*(1-p)}"/>`;}
 return h}
const rtag=(t,t0,x,y,txt,bg,fg,rot=-3,sz=15,t1=1e9)=>{const k=pop(t,t0-0.05,0.3)*clamp(1-(t-t1)/0.3); return k>0?`<g opacity="${k}" transform="translate(${x} ${y}) scale(${0.6+0.4*eob(clamp(k))})">${tag(0,0,txt,bg,fg,rot,sz)}</g>`:''};
const card3=(t,ts,labels,y,col)=>labels.map((L,i)=>{const k=pop(t,ts[i]-0.05,0.3); if(k<=0) return ''; const x=62+118*i; return `<g opacity="${k}" transform="translate(${x} ${y+20*(1-eo(k))}) scale(${0.6+0.4*eob(k)}) rotate(${(i-1)*3})" filter="url(#drop)"><rect x="-52" y="-46" width="104" height="92" rx="14" fill="#fff" stroke="#0B1020" stroke-width="3"/><rect x="-52" y="-46" width="104" height="26" rx="14" fill="${col[i]}"/><rect x="-52" y="-32" width="104" height="12" fill="${col[i]}"/>${T(0,-27,String(i+1),16,'#fff')}${T(0,14,L[0],28,'#0B1020')}${T(0,36,L[1],13,'#0B1020')}</g>`}).join('');
// ===== fasting Shorts (scale-short / coffee-short) =====
const RH_SCALE={hook:'−2 LB IN<br>*24 HOURS?* ⚖️',glyco:'WHERE DID<br>*2 LB GO?* 💧',burn:'NO FOOD =<br>*LIVER SUGAR ↓*',kidney:'KIDNEYS<br>*FLUSH WATER* 💦',fat:'REAL FAT:<br>**< 0.5 LB**',back:'IT COMES<br>*RIGHT BACK* 🔁',end:''};
const RH_COF={hook:'COFFEE WHILE<br>*FASTING?* ☕',black:'BLACK COFFEE<br>*≈ 2 KCAL* ✅',latte:'BIG LATTE<br>**≈ 300 KCAL**',sugar:'SUGAR<br>*+16 KCAL* / TSP',cream:'HEAVY CREAM<br>*+50 KCAL*',sweet:'ZERO-CAL<br>*SWEETENERS?* 🤔',end:''};
let RH=RH_SCALE; const R={};
function vbath(t){let h=`<rect width="360" height="640" fill="#EEF2F5"/><g filter="url(#blurBg)">`;
 for(let r=0;r<22;r++) for(let c=0;c<9;c++) h+=`<rect x="${c*44-(r%2)*22}" y="${r*24}" width="42" height="22" rx="2" fill="#F8FAFC" stroke="#CAD4DE" stroke-width="1.5"/>`;
 h+=`<rect x="200" y="150" width="140" height="170" rx="10" fill="#B8D4E6" stroke="#9AA6B4" stroke-width="5"/><rect x="212" y="162" width="36" height="146" fill="#fff" opacity=".35"/><rect x="10" y="230" width="70" height="8" rx="4" fill="#9AA6B4"/><rect x="16" y="238" width="56" height="110" rx="4" fill="#7FB8A8"/><g transform="translate(44 420)"><rect x="-16" y="0" width="32" height="34" rx="4" fill="#E9EEF3"/><path d="M0 0 q-22 -32 -6 -56 M0 0 q18 -28 12 -50 M0 0 q2 -32 0 -60" stroke="#3E7A2E" stroke-width="6" fill="none"/></g></g>`;
 h+=`<rect y="520" width="360" height="120" fill="#F4F7FA"/><rect y="516" width="360" height="8" fill="#C9D2DC"/>`+beam(0,'morning',t,260,120); return h}
function bigScale(x,y,txt,col,k=1){return `<g transform="translate(${x} ${y})" filter="url(#drop)"><rect x="-80" y="-14" width="160" height="30" rx="12" fill="#E9EEF3" stroke="#59607A" stroke-width="3"/></g><g transform="translate(${x} 588) scale(${0.9+0.1*k})" filter="url(#drop)"><rect x="-96" y="-30" width="192" height="60" rx="14" fill="#0B1020" stroke="#7CFF6B" stroke-width="3"/>${T(0,13,txt,34,col)}</g>`}
const drop=(x,y,s,o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M0 -26 Q18 0 14 10 Q8 26 0 26 Q-8 26 -14 10 Q-18 0 0 -26Z" fill="#59B8FF" stroke="#1E6EB8" stroke-width="2"/><ellipse cx="-5" cy="4" rx="4" ry="7" fill="#fff" opacity=".6"/></g>`;
const big=(t,t0,x,y,txt,bg,fg,rot,sz)=>rtag(t,t0,x,y,txt,bg,fg,rot,sz);
function tonyV(x,y,s,t,o){return walker(x,y,s,t,o)}
// ---- SCALE short ----
const SC={};
SC.hook=t=>{const tm=aw('hook','minus')-0.2, tn=aw('hook','nope')-0.1, tf=aw('hook','all')-0.1; const k=clamp((t-tm)/0.9);
 let h=vbath(t)+`<g transform="translate(180 330) scale(${1+0.05*Math.exp(-t*3)}) translate(-180 -330)">`;
 const mood=t>tn?'shock':t>tf?'disgust':t>tm+0.6?'excited':'happy';
 h+=bigScale(180,548,t<tm?'0.0 lb':'−'+(2*eo(k)).toFixed(1)+' lb',t>tn?'#FF4B45':'#7CFF6B',k)+tonyV(180,214,0.68,t,{pose:'stand',mood,gesture:t>tm+0.6&&t<tn?'cheer':t>tn?'head':null});
 h+=bubble(t,{e:'🎉',t0:tm+0.6},250,190);
 h+=`</g>`+big(t,tf,180,330,'🔥 ALL FAT?','#FFD84A','#0B1020',-4,22)+stamp(180,390,'❌ NOPE','#E5322D',pop(t,tn,0.35),-8,30); return h};
SC.glyco=t=>{let h=rlab(t); const tg=aw('glyco','glycogen')-0.1, tw=aw('glyco','three')-0.1;
 const g=pop(t,tg,0.4); h+=`<g opacity="${g}" transform="translate(150 230) scale(${0.6+0.4*eob(g)})" filter="url(#drop)"><rect x="-46" y="-46" width="92" height="92" rx="14" fill="#E9A23A" stroke="#7A4A10" stroke-width="4"/>${T(0,-2,'1 g',30,'#fff')}${T(0,24,'GLYCOGEN',11,'#fff')}</g>`;
 for(let i=0;i<3;i++){const k=pop(t,tw+i*0.25,0.35); h+=drop(232+i*40,230+(i%2)*-22+Math.sin(t*3+i)*3,1.5*(0.6+0.4*eob(k)),k);}
 if(t>tw) h+=T(206,244,'+',36,'#fff')+big(t,tw+0.8,240,310,'💧 3 g WATER','#59B8FF','#fff',3,18);
 h+=tonyV(110,300,0.36,t,{pose:'stand',mood:'proud',gesture:'point'}); return h};
SC.burn=t=>{let h=rlab(t); const ta=t-A.burn.t0, dur=A.burn.t1-A.burn.t0, k=clamp(ta/(dur*0.75)), lv=1-0.8*eio(k);
 h+=`<g transform="translate(180 300)" filter="url(#drop)"><path d="M-110 -40 Q-90 -90 0 -80 Q90 -76 110 -30 Q120 30 40 50 Q-60 70 -100 30 Q-124 0 -110 -40Z" fill="url(#liverG)" stroke="#5A1010" stroke-width="4"/>${T(0,-36,'LIVER',16,'#fff')}<rect x="-70" y="-14" width="140" height="34" rx="8" fill="#0B1020" stroke="#fff" stroke-width="2"/><rect x="-66" y="-10" width="${132*lv}" height="26" rx="6" fill="${lv>0.4?'#E9A23A':'#E5322D'}"/>${T(0,10,'GLYCOGEN '+Math.round(lv*100)+'%',12,'#fff')}</g>`;
 const hr=Math.round(24*k); h+=timer(180,190,0.8,`${String(hr).padStart(2,'0')}:00 H`,'#7CFF6B');
 const tl=aw('burn','leaves')-0.2; for(let i=0;i<6;i++){const u=clamp((t-tl-i*0.12)/1.2); if(u>0) h+=drop(180+(i-2.5)*30+u*(i-2.5)*20,360+u*120,0.9,1-u);}
 return h+big(t,tl,180,560,'💧 WATER LEAVES','#59B8FF','#fff',-3,18)};
SC.kidney=t=>{let h=rlab(t); const ti=aw('kidney','insulin')-0.1, ts=aw('kidney','salt')-0.1;
 const bean=(x,r)=>`<g transform="translate(${x} 310) rotate(${r})" filter="url(#drop)"><path d="M-30 -60 Q30 -70 34 -10 Q36 40 0 60 Q-40 70 -44 20 Q-20 20 -20 0 Q-20 -20 -44 -24 Q-50 -56 -30 -60Z" fill="url(#kidG)" stroke="#5A1010" stroke-width="4"/></g>`;
 h+=bean(120,0)+`<g transform="translate(240 0) scale(-1 1) translate(-240 0)">${bean(240,0)}</g>`;
 h+=big(t,ti,180,200,'⬇️ LOW INSULIN','#3E8EDE','#fff',-3,18);
 for(let i=0;i<10;i++){const u=((t-ts)*0.8+i*0.1)%1; if(t>ts) h+=i%2?drop(180+(rnd(i)-0.5)*120,380+u*150,0.7,1-u):`<g opacity="${1-u}">${T(180+(rnd(i+5)-0.5)*140,380+u*150,'🧂',18,'#fff')}</g>`;}
 return h+big(t,ts,180,560,'🧂 SALT + 💧 WATER OUT','#0B1020','#FFD84A',2,16)};
SC.fat=t=>{let h=vbath(t); const tr=aw('fat','real')-0.1, tl=aw('fat','less')-0.1;
 const bar=(y,lab,v,col,k)=>`<g transform="translate(30 ${y})" opacity="${k}"><rect width="300" height="54" rx="12" fill="#fff" stroke="#0B1020" stroke-width="3" filter="url(#drop)"/>${T(76,35,lab,18,'#0B1020')}<rect x="150" y="12" width="${140*v*eo(k)}" height="30" rx="8" fill="${col}"/></g>`;
 h+=bar(200,'⚖️ SCALE −2.0',1,'#59B8FF',pop(t,A.fat.t0+0.2,0.4))+bar(270,'🔥 FAT <0.5',0.22,'#E5322D',pop(t,tl,0.4));
 h+=tonyV(180,330,0.42,t,{pose:'stand',mood:t>tl?'shock':'disgust',gesture:t>tl?'facepalm':'shrug'});
 return h+stamp(180,560,'💧 MOSTLY WATER','#3E8EDE',pop(t,tl+1.0,0.4),-5,22)};
SC.back=t=>{let h=rk(430); const tb=aw('back','right')-0.2, tw=aw('back','water')-0.1, k=clamp((t-tb)/1.2);
 const ek=eatK(t,0.3); h+=tonyV(180,220,0.62,t,{pose:'stand',mood:t>tw?'proud':'happy',armR:{a1:-40-80*ek,a2:-70-30*ek},hold:(hx,hy)=>FOOD.pancake?FOOD.pancake(hx,hy-30,0.6,-30,0):''});
 h+=`<rect x="0" y="430" width="360" height="210" fill="url(#ctop)"/>`;
 h+=`<g transform="translate(180 540)" filter="url(#drop)"><rect x="-96" y="-30" width="192" height="60" rx="14" fill="#0B1020" stroke="#7CFF6B" stroke-width="3"/>${T(0,13,t<tb?'−2.0 lb':(-2+2*eo(k)).toFixed(1)+' lb',34,'#7CFF6B')}</g>`;
 return h+big(t,tw,180,610,"✅ NOT FAILURE · JUST WATER",'#2FA866','#fff',-2,15)};
SC.end=t=>{let h=vbath(t)+bigScale(180,548,'✅ WATER','#7CFF6B')+tonyV(180,214,0.68,t,{pose:'stand',mood:'proud',gesture:'wave'}); h+=`<rect width="360" height="640" fill="#0B1020" opacity="${0.72*pop(t,aw('end','more')+0.1,0.3)}"/>`; return h};
// ---- COFFEE short ----
const CF={};
const bigMug=(x,y,s,steam,t)=>`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)">${mug(0,0,1)}</g>`+(steam?[0,1,2].map(i=>`<path d="M${x-14+i*14} ${y-50*s/2.2} q-10 -20 0 -40 q10 -20 0 -40" stroke="#fff" stroke-width="4" fill="none" opacity="${0.35+0.25*Math.sin(t*3+i)}" transform="translate(0 ${-((t*20+i*13)%20)})"/>`).join(''):'');
const bigLatte=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)">${latte(0,0,1)}</g>`;
function cofScene(t,o={}){let h=rk(430);
 h+=tonyV(o.tx||180,190,0.62,t,Object.assign({pose:'stand'},o.tony||{}));
 h+=`<rect x="0" y="430" width="360" height="210" fill="url(#ctop)"/><rect x="0" y="430" width="360" height="5" fill="#E2B888" opacity=".8"/>`;
 return h}
CF.hook=t=>{const t3=aw('hook','three')-0.1, t2=aw('hook','two')-0.1, tb=aw('hook','breaks')-0.1; let h=cofScene(t,{tony:{mood:t>tb?'shock':'happy',gesture:t>tb?'head':'shrug'}});
 h+=bigMug(95,438,1.6,1,t)+bigLatte(268,438,1.35);
 h+=big(t,t3,268,226,'🥛 300 kcal','#E5322D','#fff',4,20)+big(t,t2,95,320,'☕ 2 kcal','#2FA866','#fff',-4,20);
 const k=pop(t,tb,0.3); if(k>0) h+=`<rect width="360" height="640" fill="#E5322D" opacity="${0.25*(1-clamp((t-tb)/0.5))}"/>`+stamp(180,560,'⚠️ FAST BROKEN?','#E5322D',k,-6,24);
 return h};
CF.black=t=>{const tf=aw('black','fine')-0.1; const sip=Math.max(0,Math.sin((t-A.black.t0)*1.3)); let h=cofScene(t,{tony:{mood:t>tf?'proud':'happy',armR:{a1:-30-60*sip,a2:-80-40*sip},hold:(hx,hy)=>`<g transform="translate(${hx+6} ${hy-18}) scale(1.1)">${mug(0,0,1)}</g>`}});
 h+=bigMug(180,446,2.1,1,t)+big(t,aw('black','two')-0.1,180,600,'≈ 2 kcal · USDA','#0B1020','#7CFF6B',-2,20)+stamp(292,250,'✅ OK','#2FA866',pop(t,tf,0.35),8,26); return h};
CF.latte=t=>{const t3=aw('latte','three')-0.1, ts=aw('latte','snack')-0.1, k=clamp((t-t3)/1.0); let h=cofScene(t,{tx:100,tony:{mood:t>ts?'shock':'drool',fx:t>ts?[]:['drool'],gesture:'point'}});
 h+=bigLatte(255,446,1.75)+`<g transform="translate(255 340)" filter="url(#drop)"><rect x="-80" y="-26" width="160" height="52" rx="12" fill="#0B1020" stroke="#E5322D" stroke-width="3"/>${T(0,10,Math.round(300*eo(k))+' kcal',26,'#FF4B45')}</g>`;
 return h+stamp(180,600,'🍩 = A SNACK','#E5322D',pop(t,ts,0.35),-5,22)};
CF.sugar=t=>{const t0=aw('sugar','teaspoon')-0.1, t3=aw('sugar','three')-0.1; let h=cofScene(t,{tony:{mood:'disgust',gesture:'shrug'}});
 h+=bigMug(180,446,2.0,1,t); const n=t<t3?1:Math.min(3,1+Math.floor((t-t3)/0.45)+1);
 for(let i=0;i<n;i++){const u=clamp((t-(i?t3+(i-1)*0.45:t0))/0.6); h+=`<g transform="translate(${150+i*30} ${200+u*130}) rotate(${u*40})" opacity="${1-clamp((u-0.9)*10)}"><rect x="-14" y="-14" width="28" height="28" rx="4" fill="#fff" stroke="#9AA6B4" stroke-width="2"/></g>`;}
 h+=`<g transform="translate(180 598)" filter="url(#drop)"><rect x="-80" y="-26" width="160" height="52" rx="12" fill="#0B1020" stroke="#FFD84A" stroke-width="3"/>${T(0,10,'+'+(16*n)+' kcal',26,'#FFD84A')}</g>`; return h};
CF.cream=t=>{const tc=aw('cream','cream')-0.1; let h=cofScene(t,{tony:{mood:'shock',gesture:'shrug'}}); const u=clamp((t-tc)/1.2);
 h+=bigMug(180,446,2.0,1,t)+`<g transform="translate(262 ${250-20*u}) rotate(${-40*u})" filter="url(#drop)"><rect x="-20" y="-50" width="40" height="80" rx="6" fill="#F4F7FA" stroke="#9AA6B4" stroke-width="3"/>${T(0,0,'CREAM',8,'#3E8EDE')}</g>`+(u>0.3?`<path d="M240 236 Q214 280 196 330" stroke="#FFF8E8" stroke-width="${8*u}" fill="none" stroke-linecap="round"/>`:'');
 return h+big(t,aw('cream','fifty')-0.1,180,600,'+ ~50 kcal / TBSP','#0B1020','#FFD84A',-2,18)};
CF.sweet=t=>{const tm=aw('sweet','mixed')-0.1, tz=aw('sweet','zero',1)-0.1; let h=cofScene(t,{tony:{mood:t>tz?'happy':'disgust',gesture:t>tz?'cheer':'shrug'}});
 h+=`<g transform="translate(105 412) rotate(-10)" filter="url(#drop)"><rect x="-34" y="-22" width="68" height="44" rx="6" fill="#F2A0C0" stroke="#A0406A" stroke-width="3"/>${T(0,6,'0 CAL',12,'#fff')}</g>`+glass(260,420,1.4,0.75);
 h+=big(t,tm,180,568,'🤷 STUDIES: MIXED','#0B1020','#FFD84A',-3,18)+stamp(180,614,'💧🍵 = 0 ✅','#2FA866',pop(t,tz,0.35),4,20); return h};
CF.end=t=>{let h=cofScene(t,{tony:{mood:'proud',gesture:'wave'}})+bigMug(95,438,1.6,1,t)+bigLatte(268,438,1.35)+stamp(95,320,'✅ YES','#2FA866',1,-6,22)+stamp(268,226,'🍳 BREAKFAST','#E5322D',pop(t,aw('end','latte')-0.1,0.3),6,18);
 h+=`<rect width="360" height="640" fill="#0B1020" opacity="${0.72*pop(t,aw('end','more')+0.1,0.3)}"/>`; return h};
const _fsSetup=window.setup; window.setup=function(d){_fsSetup(d); const cof=d.scenes.some(s=>s.act==='black'); RH=cof?RH_COF:RH_SCALE; Object.assign(R,cof?CF:SC);
 $('#disc').innerHTML=cof?'Animated illustration, not medical advice. Sources: USDA FoodData Central (brewed coffee ≈2 kcal/cup; sugar ≈16 kcal/tsp; heavy cream ≈50 kcal/tbsp); typical whole-milk latte nutrition labels.':'Animated illustration, not medical advice. Glycogen is stored with ~3 g water per g (physiology textbooks); fasting lowers insulin and increases sodium and water loss (natriuresis of fasting).'};
// ---------- overlays ----------
function rBar(t,act){const bar=$('#lsbar'); bar.style.opacity=(act==='end'&&t>aw('end','more'))?0:1;
 const tl=0.8, tsb=1.5; const L=$('#mlike'), S2=$('#msub'), cur=$('#mcur');
 const pulse=k=>1+0.22*Math.sin(Math.PI*clamp(k));
 const beat=t>2?pulse((t%6)/0.35):1, beat2=t>2?pulse(((t+0.4)%6)/0.35):1;
 L.style.transform=`scale(${(t<tl+0.3?pulse((t-tl)/0.3):1)*beat})`; S2.style.transform=`scale(${(t<tsb+0.3?pulse((t-tsb)/0.3):1)*beat2})`;
 const liked=t>=tl; L.style.background=liked?'#3E8EDE':'#fff'; L.style.color=liked?'#fff':'#0B1020';
 $('#bell').style.transform=`rotate(${Math.sin(t*18)*18*Math.max(0,1-((t%6)/0.8))}deg)`;
 const rl=L.getBoundingClientRect(), rs=S2.getBoundingClientRect();
 const a=[300,150], b=[rl.left+rl.width/2-6,rl.top+rl.height/2-4], c=[rs.left+rs.width/2-6,rs.top+rs.height/2-4]; let x,y;
 if(t<tl){const k=eio(clamp(t/tl));x=lerp(a[0],b[0],k);y=lerp(a[1],b[1],k);} else if(t<tsb){const k=eio(clamp((t-tl-0.15)/(tsb-tl-0.15)));x=lerp(b[0],c[0],k);y=lerp(b[1],c[1],k);} else {const k=eio(clamp((t-tsb-0.3)/0.5));x=lerp(c[0],380,k);y=lerp(c[1],140,k);}
 cur.style.opacity=t<tsb+0.8?1:0; cur.style.left=x+'px'; cur.style.top=y+'px';}

window.draw=function(t){
 const si=Math.max(0,D.scenes.findIndex(s=>t>=s.t0&&t<s.t1)), s=D.scenes[si]||D.scenes[D.scenes.length-1], act=s.act, a=A[act], ta=t-a.t0;
 $('#L').innerHTML=(R[act]||R.hook)(t);
 const kick=Math.exp(-ta*4)*((Object.keys(A).indexOf(act))%2?1:-1)*6; const zk=1+0.025*clamp(ta/4)+0.04*Math.exp(-ta*7);
 $('#v').style.transform=`perspective(900px) rotateY(${kick+Math.sin(t*0.5)*2}deg) rotateX(${Math.sin(t*0.35)*1.5}deg) scale(${zk})`;
 const h=$('#head'), hd=RH[act]||''; if(h.dataset.a!=act){h.dataset.a=act; h.innerHTML=hd.replace(/\*\*([^*]+)\*\*/g,'<b class="r">$1</b>').replace(/\*([^*]+)\*/g,'<b>$1</b>');}
 const hk=clamp(ta/0.25); h.style.opacity=hd?clamp(hk*3):0; h.style.transform=`scale(${(0.6+0.4*eob(hk))*(1+0.02*Math.sin(t*4))}) rotate(${-2+2*hk+Math.sin(t*2)*1}deg)`;
 const ws=s.words; let ci=0; const ch=[]; for(let i=0;i<ws.length;i+=3) ch.push(ws.slice(i,i+3));
 for(let i=0;i<ch.length;i++) if(t>=ch[i][0].t-0.08) ci=i;
 const last=ws[ws.length-1]; const tsE=act==='end'?aw('end','more')+0.5:1e9; const subOn=!(last&&t>last.t+0.8)&&!(t>tsE-0.4);
 const sub=$('#sub'); sub.style.opacity=subOn?1:0;
 sub.innerHTML=(ch[ci]||[]).map(w=>{const p=clamp((t-w.t)/0.12);return `<span class="${w.e?'e':''}" style="opacity:${0.35+0.65*p};transform:scale(${t>=w.t?1+0.12*(1-p):1})">${w.w}${w.p||''}</span>`}).join(' ');
 const endOn=t>tsE-0.4; const ek=endOn?clamp((t-tsE+0.4)/0.3):0; $('#end').style.opacity=ek; $('#end').style.transform=`scale(${0.8+0.2*eob(ek)})`; $('#disc').style.opacity=ek;
 if(endOn){const tl=tsE+0.5, tsb=tsE+1.4; const cu=$('#cursor'); cu.style.opacity=ek;
  const rl=$('#like').getBoundingClientRect(), rs=$('#subs').getBoundingClientRect(); const pL=[rl.left+rl.width*0.6,rl.top+rl.height*0.5], pS=[rs.left+rs.width*0.6,rs.top+rs.height*0.5];
  const tgt=t<tsb-0.35?pL:pS, from=t<tsb-0.35?[300,600]:pL; const mk=eio(clamp((t-(t<tsb-0.35?tl-0.5:tsb-0.5))/0.45)); cu.style.left=lerp(from[0],tgt[0],mk)+'px'; cu.style.top=lerp(from[1],tgt[1],mk)+'px';
  const pl=clamp((t-tl)/0.25), ps=clamp((t-tsb)/0.25);
  $('#like').style.transform=`scale(${t>=tl?1+0.18*Math.sin(Math.PI*pl):1})`; $('#like').style.background=t>=tl?'#3E8EDE':'#fff'; $('#like').style.color=t>=tl?'#fff':'#0B1020';
  $('#subs').style.transform=`scale(${(t>=tsb?1+0.18*Math.sin(Math.PI*ps):1)*(1.08+0.05*Math.sin(t*10))})`; $('#subs').textContent=$('#subs').dataset.f?(t>=tsb?'FOLLOWING ✓':'FOLLOW ➕'):(t>=tsb?'SUBSCRIBED ✓':'SUBSCRIBE 🔔'); $('#subs').style.background=t>=tsb?'#59607A':'#E5322D';
 } else $('#cursor').style.opacity=0;
 $('#flash').style.opacity=act==='hook'?0.7*(1-clamp(ta/0.15)):0.3*(1-clamp(ta/0.12));
 rBar(t,act);
};
// ===== VEINS short =====
const RH_VEIN={hook:'WHY DO VEINS<br>*BULGE?* 🦵',pump:'YOUR CALF =<br>*2ND HEART* 💪',valves:'ONE-WAY<br>*DOORS* 🚪',broken:'**WEAK DOORS**<br>= VARICOSE',stand:'STANDING<br>*≈ 3× PRESSURE*',risk:'WHO GETS<br>*THEM?* 🤔',help:'WHAT<br>*HELPS* ✅',end:''};
const VR={};
const MARCUS={skin:'dark',hair:'curly',hairCol:'#1E140E',beard:2,beardCol:'#1E140E',browCol:'#1E140E',top:'waiter',eyeCol:'#3A2414',pants:'#1C1F26',pants2:'#111318',shoe:'#1C1F26',real:1};
const wTray=(hx,hy)=>`<g transform="translate(${hx} ${hy-20})"><ellipse cx="0" cy="0" rx="70" ry="14" fill="#C9D2DC" stroke="#59607A" stroke-width="3"/>${glass(-30,-12,0.7,0.7)}${glass(4,-12,0.7,0.5)}<g transform="translate(36 -14)"><ellipse rx="22" ry="7" fill="#F4F7FA" stroke="#9AA6B4" stroke-width="2"/></g></g>`;
function vdefs(){return `<defs><linearGradient id="vSkin" x1="0" x2="1"><stop offset="0" stop-color="#5E3620"/><stop offset=".35" stop-color="#9A6440"/><stop offset=".7" stop-color="#8A5634"/><stop offset="1" stop-color="#4A2A18"/></linearGradient>
<linearGradient id="vIn" x1="0" x2="1"><stop offset="0" stop-color="#5A0A14"/><stop offset=".5" stop-color="#B0182A"/><stop offset="1" stop-color="#5A0A14"/></linearGradient>
<linearGradient id="vMus" x1="0" x2="1"><stop offset="0" stop-color="#6E1018"/><stop offset=".5" stop-color="#D8404A"/><stop offset="1" stop-color="#6E1018"/></linearGradient>
<linearGradient id="vXr" x1="0" x2="1"><stop offset="0" stop-color="#3EC8FF" stop-opacity=".55"/><stop offset=".5" stop-color="#9EE8FF" stop-opacity=".18"/><stop offset="1" stop-color="#3EC8FF" stop-opacity=".55"/></linearGradient>
<radialGradient id="rbc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8A0A16"/><stop offset=".55" stop-color="#C81E2E"/><stop offset="1" stop-color="#E8404A"/></radialGradient>
<filter id="glw" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`}
const rbcell=(x,y,s,r=0,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" opacity="${o}"><ellipse rx="10" ry="7" fill="url(#rbc)"/><ellipse rx="4.5" ry="3" fill="#8A0A16" opacity=".7"/></g>`;
function legSkin(t,bulge){ // close-up calf with bulging veins
 let h=`<rect width="360" height="640" fill="#1A1420"/><path d="M60 -10 Q40 200 70 360 Q90 520 120 650 H260 Q300 520 300 360 Q320 180 290 -10Z" fill="url(#vSkin)"/><path d="M120 -10 Q100 200 130 380" stroke="#fff" stroke-width="18" opacity=".1" fill="none"/>`;
 const V=[{x:150,f:0.018,a:22,ph:0.3,w:1},{x:226,f:0.024,a:16,ph:2.1,w:0.8}];
 const vpath=(v,y0,y1)=>{let d=''; for(let y=y0;y<=y1;y+=12){const x=v.x+Math.sin(y*v.f+v.ph)*v.a*(0.5+bulge)+Math.sin(y*0.09+v.ph)*5*bulge; d+=(y===y0?'M':' L')+x.toFixed(1)+' '+y;} return d};
 const drawV=(d,w)=>`<path d="${d}" stroke="#23356E" stroke-width="${w+5}" fill="none" stroke-linecap="round" opacity=".45"/><path d="${d}" stroke="#3E4E8E" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#B8C6F4" stroke-width="${Math.max(1.5,w*0.28)}" fill="none" stroke-linecap="round" opacity=".55" transform="translate(${-w*0.22} 0)"/>`;
 // small branches
 [[150,180,100,250],[226,330,280,420],[150,420,200,500],[226,120,270,60]].forEach(([x1,y1,x2,y2],k)=>{h+=drawV(`M${x1} ${y1} Q${(x1+x2)/2+10} ${(y1+y2)/2-14} ${x2} ${y2}`,3+2*bulge)});
 V.forEach((v,i)=>{const w=(7+9*bulge)*v.w+1.5*Math.sin(t*2+i); h+=drawV(vpath(v,-10,660),w);
  for(let k=0;k<5;k++){const y=90+k*120+i*50, x=v.x+Math.sin(y*v.f+v.ph)*v.a*(0.5+bulge); const r=(6+10*bulge)*v.w*(0.7+0.5*rnd(k+i*7)); h+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.5}" fill="#3E4E8E" stroke="#1A2A5E" stroke-width="2" opacity="${bulge}"/><ellipse cx="${x-r*0.35}" cy="${y-r*0.4}" rx="${r*0.35}" ry="${r*0.6}" fill="#B8C6F4" opacity="${0.5*bulge}"/>`;}});
 return h+`<rect width="360" height="640" fill="url(#cineV)"/>`}
function legXray(t,o={}){ // full leg x-ray with vein and rising cells
 let h=rlab(t)+`<g filter="url(#glw)"><path d="M108 110 Q100 300 124 420 Q134 500 126 556 Q112 596 70 610 Q60 626 90 630 H206 Q222 600 210 548 Q204 470 220 404 Q246 280 244 110Z" fill="url(#vXr)" stroke="#7FDBFF" stroke-width="2.5"/></g>`;
 h+=`<path d="M170 120 L166 400 M190 404 L186 560" stroke="#E8F6FF" stroke-width="10" stroke-linecap="round" opacity=".7"/><ellipse cx="176" cy="402" rx="16" ry="11" fill="#E8F6FF" opacity=".7"/>`;
 const vp=y=>156+Math.sin(y*0.02)*8+(y>440?(y-440)*-0.1:0); let d='M'+vp(580)+' 580'; for(let y=580;y>=120;y-=20) d+=` L${vp(y)} ${y}`;
 h+=`<path d="${d}" stroke="#5A0A14" stroke-width="16" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#D8303E" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 const sp=o.speed==null?1:o.speed; for(let i=0;i<14;i++){const u=((t*0.25*sp+i/14)%1+1)%1, y=580-u*460; h+=rbcell(vp(y),y,0.6,u*200);}
 if(o.heart) h+=`<g transform="translate(180 110) scale(${1+0.08*Math.max(0,Math.sin(t*7))})" filter="url(#glw)"><path d="M0 22 C-34 -4 -22 -30 0 -14 C22 -30 34 -4 0 22Z" fill="#E5322D"/></g>`;
 return h}
function veinTube(t,o={}){const W=o.w||64, tw=o.twist||0, flow=o.flow==null?1:o.flow, Y0=150, Y1=470;
 const cx=y=>180+Math.sin(y*0.025+t*0.5)*tw*20; let L='',R='';
 for(let y=Y0;y<=Y1;y+=10){const ww=W/2*(1+(o.pool||0)*0.6*Math.max(0,Math.sin((y-Y0)/(Y1-Y0)*Math.PI*2+0.6))); L+=(y===Y0?'M':' L')+(cx(y)-ww)+' '+y; R=' L'+(cx(y)+ww)+' '+y+R;}
 let h='';
 if(o.mus!=null){const sq=o.mus; h+=`<path d="M0 130 Q${250+50*sq} 310 0 490 Z" fill="url(#vMus)"/><path d="M360 130 Q${110-50*sq} 310 360 490 Z" fill="url(#vMus)"/>`; for(let i=0;i<6;i++) h+=`<path d="M0 ${170+i*50} Q${70-16*sq} ${190+i*50} 0 ${210+i*50}" stroke="#F2808A" stroke-width="1.5" fill="none" opacity=".5"/><path d="M360 ${170+i*50} Q${290+16*sq} ${190+i*50} 360 ${210+i*50}" stroke="#F2808A" stroke-width="1.5" fill="none" opacity=".5"/>`;}
 h+=`<path d="${L}${R} Z" fill="url(#vIn)" stroke="#7A5AE0" stroke-width="5" filter="url(#glw)"/>`;
 for(let i=0;i<26;i++){const u=((t*0.18*flow+i/26)%1+1)%1, y=Y1-u*(Y1-Y0); const x=cx(y)+(rnd(i)-0.5)*W*0.6; h+=rbcell(x,y,0.9,u*300+i*30);}
 if(o.valves){for(const vy of [220,330,440]){const ww=W/2; const gap=o.valves==='broken'?ww*0.55:(o.vopen!=null?o.vopen:0)*ww*0.7; const c=cx(vy);
  h+=`<path d="M${c-ww} ${vy+24} Q${c-ww*0.4} ${vy+8} ${c-gap-2} ${vy-14}" stroke="#F4E6FF" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${c+ww} ${vy+24} Q${c+ww*0.4} ${vy+8} ${c+gap+2} ${vy-14}" stroke="#F4E6FF" stroke-width="6" fill="none" stroke-linecap="round"/>`;}}
 return h}
VR.hook=t=>{const tu=aw('hook','because')-0.1; if(t<tu){const b=clamp(t/1.2); let h=`<g transform="translate(180 330) scale(${1.15-0.1*b}) translate(-180 -330)">`+legSkin(t,b)+`</g>`; return h+stamp(180,560,'❓ WHY?','#E5322D',pop(t,0.4,0.3),-6,30)}
 let h=legXray(t,{heart:pop(t,aw('hook','heart')-0.2,0.3)>0}); h+=big(t,tu+0.4,280,330,'⬆️ UPHILL','#3E8EDE','#fff',4,20)+big(t,aw('hook','feet')-0.1,90,560,'🦶 FEET','#0B1020','#fff',-3,16)+big(t,aw('hook','heart')-0.1,280,160,'❤️ HEART','#E5322D','#fff',3,16); return h};
VR.pump=t=>{const sq=Math.max(0,Math.sin(t*3.2)); let h=rlab(t)+veinTube(t,{w:60,mus:sq,flow:0.4+2.2*sq,valves:1,vopen:sq});
 h+=`<g transform="translate(300 ${590-20*sq})" filter="url(#drop)">${T(0,0,'👟',40,'#fff')}</g>`+big(t,aw('pump','second')-0.1,180,560,'💪 CALF PUMP','#E5322D','#fff',-3,20); return h};
VR.valves=t=>{const ph=(t*1.4)%2, open=ph<1?Math.sin(ph*Math.PI):0; let h=rlab(t)+veinTube(t,{w:80,flow:open>0.1?1.6:-0.05,valves:1,vopen:open});
 h+=big(t,aw('valves','oneway')-0.1,180,560,open>0.1?'🔓 OPEN ⬆️':'🔒 CLOSED','#0B1020',open>0.1?'#7CFF6B':'#FF4B45',-2,20); return h};
VR.broken=t=>{const tw=aw('broken','weak')-0.1, tt=aw('broken','twists')-0.1, tv=aw('broken','varicose')-0.1; const k=clamp((t-tw)/2.5), k2=clamp((t-tt)/1.5);
 let h=rlab(t)+veinTube(t,{w:80+50*k,flow:t>tw?-0.35:1,valves:'broken',twist:2.2*k2,pool:k}); h+=big(t,tw,90,200,'💔 LEAKY DOORS','#E5322D','#fff',-4,16)+big(t,aw('broken','pools')-0.1,270,240,'⬇️ BLOOD POOLS','#0B1020','#FF4B45',4,16)+stamp(180,560,'VARICOSE VEIN','#7A5AE0',pop(t,tv,0.35),-5,24); return h};
VR.stand=t=>{const tw=aw('stand','walk')-0.2, walking=t>tw; let h=rk(430)+walker(100,206,0.56,t,{pose:walking?'walk':'stand',mood:walking?'happy':'tired',fx:walking?[]:['sweat'],armR:{a1:-100,a2:-70},hold:wTray});
 const ang=walking?lerp(70,-40,eio(clamp((t-tw)/0.8))):lerp(-40,70,eio(clamp((t-A.stand.t0-0.3)/1.0)));
 const bob=walking?Math.abs(Math.sin(t*7))*-8:0;
 h+=`<g transform="translate(282 360) scale(0.95)" filter="url(#drop)"><circle r="62" fill="#0B1020" stroke="#fff" stroke-width="4"/><path d="M-44 26 A50 50 0 0 1 -10 -46" stroke="#2FA866" stroke-width="10" fill="none"/><path d="M-10 -46 A50 50 0 0 1 30 -38" stroke="#FFD84A" stroke-width="10" fill="none"/><path d="M30 -38 A50 50 0 0 1 46 26" stroke="#E5322D" stroke-width="10" fill="none"/><g transform="rotate(${ang})"><path d="M0 6 L-4 0 L0 -46 L4 0Z" fill="#fff"/></g><circle r="7" fill="#fff"/>${T(0,44,'ANKLE VEIN',9,'#9fb0e0')}</g>`;
 h+=big(t,A.stand.t0+0.5,180,590,walking?'🚶 WALKING: LOW':'🧍 STANDING STILL: HIGH',walking?'#2FA866':'#E5322D','#fff',-3,18); return h};
VR.risk=t=>{let h=rlab(t); const L=[['age','🎂','AGE'],['pregnancy','🤰','PREGNANCY'],['genes','🧬','GENES'],['extra','⚖️','EXTRA WEIGHT'],['long','🧍','STANDING ALL DAY']];
 L.forEach((c,i)=>{const k=pop(t,aw('risk',c[0])-0.1,0.3); if(k<=0) return; const x=i%2?250:110, y=170+Math.floor(i/2)*92; const xx=i===4?180:x;
  h+=`<g opacity="${k}" transform="translate(${xx} ${y}) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-74" y="-36" width="148" height="72" rx="14" fill="#fff" stroke="#E5322D" stroke-width="3"/>${T(0,-2,c[1],26,'#000')}${T(0,26,c[2],11,'#0B1020')}</g>`;});
 return h+stamp(180,580,'1 IN 4 U.S. ADULTS','#E5322D',pop(t,aw('risk','one')-0.1,0.35),-4,22)};
VR.help=t=>{let h=rk(430)+walker(92,206,0.52,t,{pose:t<aw('help','raise')-0.1?'walk':'stand',mood:'happy',gesture:t<aw('help','raise')-0.1?null:'point'}); const tr=aw('help','raise')-0.1, tc=aw('help','compression')-0.1, tp=aw('help','pain')-0.1;
 const cards=[[A.help.t0+0.3,'🚶','WALK'],[tr,'🦵','LEGS UP'],[tc,'🧦','COMPRESSION'],[tp,'🩺','PAIN? → DOCTOR']];
 cards.forEach((c,i)=>{const k=pop(t,c[0],0.3); if(k<=0) return; const y=200+i*66, red=i===3;
  h+=`<g opacity="${k}" transform="translate(250 ${y}) scale(${(0.6+0.4*eob(k))*0.72}) rotate(${i%2?2:-2})" filter="url(#drop)"><rect x="-140" y="-30" width="280" height="60" rx="14" fill="${red?'#E5322D':'#2FA866'}" stroke="#fff" stroke-width="3"/>${T(-104,12,c[1],28,'#fff')}${T(16,10,(red?'':'✅ ')+c[2],18,'#fff')}</g>`;});
 return h};
VR.end=t=>{let h=rk(430)+walker(180,206,0.56,t,{pose:'walk',mood:'excited',gesture:'wave'})+stamp(180,590,'✅ KEEP MOVING','#2FA866',1,-4,24); h+=`<rect width="360" height="640" fill="#0B1020" opacity="${0.72*pop(t,aw('end','more')+0.1,0.3)}"/>`; return h};
const _vSetup=window.setup; window.setup=function(d){_vSetup(d); if(d.scenes.some(s=>s.act==='valves')){RH=RH_VEIN; window.HERO=MARCUS; for(const k in R) delete R[k]; Object.assign(R,VR); const v=$('#v defs'); if(v&&!v.dataset.vn){v.dataset.vn=1; v.insertAdjacentHTML('beforeend',vdefs().replace(/^<defs>|<\/defs>$/g,''));}
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: NIH NHLBI (varicose veins: causes &amp; risk factors); Hamdan, JAMA 2012 (~23% of U.S. adults); physiology textbooks (calf muscle pump, ambulatory venous pressure).';}};
