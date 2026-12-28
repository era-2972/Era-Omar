// ===== Painkiller / ibuprofen Short (XRAY LAB) — fun semi-realistic teeth =====
const RH_PILL={hook:'HOW DOES A PILL<br>KNOW *WHERE* IT HURTS? 💊',teeth:'TWO TEETH 🦷🦷',prost:'*PROSTAGLANDINS*',scream:'**OUCH!!!** 😫',swallow:'*IBUPROFEN* 💊',healthy:'HEALTHY TOOTH 😌',factory:'THE PAIN *FACTORY* 🏭',both:'IT WENT *EVERYWHERE*',hole:'THE HOLE IS *STILL THERE*',end:''};
const PR={};
function pdefs(){return `
<linearGradient id="pEnam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F2EEE4"/><stop offset="1" stop-color="#C8C0B0"/></linearGradient>
<linearGradient id="pDent" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E6C4"/><stop offset="1" stop-color="#D8BC8A"/></linearGradient>
<radialGradient id="pPulp" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#FF9AA8"/><stop offset="1" stop-color="#C8405A"/></radialGradient>
<radialGradient id="pPulpR" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#FF5A4A"/><stop offset="1" stop-color="#8A0A1A"/></radialGradient>
<linearGradient id="pGum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F48A9A"/><stop offset="1" stop-color="#B84A62"/></linearGradient>
<radialGradient id="pPill" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#C8E8FF"/><stop offset=".5" stop-color="#5AA8F0"/><stop offset="1" stop-color="#1E5AB0"/></radialGradient>
<radialGradient id="pTong" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#F8A0A8"/><stop offset="1" stop-color="#C04A5A"/></radialGradient>
<radialGradient id="pRBC" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#A8141E"/><stop offset=".6" stop-color="#E5322D"/><stop offset="1" stop-color="#B8141E"/></radialGradient>
<linearGradient id="pCopper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C88A5A"/><stop offset=".5" stop-color="#8A5A34"/><stop offset="1" stop-color="#4A2A14"/></linearGradient>
<radialGradient id="pBg" cx=".5" cy=".4" r=".85"><stop offset="0" stop-color="#5A0E1C"/><stop offset="1" stop-color="#14040A"/></radialGradient>`}
// ---------- molar (local: crown top y=-100, roots y=+102) ----------
const TOUT='M-50 -60 Q-58 -98 -32 -102 Q-16 -94 0 -100 Q16 -94 32 -102 Q58 -98 50 -60 Q48 -32 42 -12 Q38 28 36 70 Q33 102 21 104 Q10 102 8 70 Q4 32 0 24 Q-4 32 -8 70 Q-10 102 -21 104 Q-33 102 -36 70 Q-38 28 -42 -12 Q-48 -32 -50 -60Z';
const TCROWN='M-50 -60 Q-58 -98 -32 -102 Q-16 -94 0 -100 Q16 -94 32 -102 Q58 -98 50 -60 Q48 -32 42 -12 Q20 -6 0 -6 Q-20 -6 -42 -12 Q-48 -32 -50 -60Z';
const TPULP='M-24 -54 Q-12 -64 0 -58 Q12 -64 24 -54 Q28 -30 22 -4 Q20 36 22 78 Q20 90 16 84 Q12 40 6 12 Q0 6 -6 12 Q-12 40 -16 84 Q-20 90 -22 78 Q-20 36 -22 -4 Q-28 -30 -24 -54Z';
// o: sick, cut (cross-section), face (happy|cry|calm|shock|sleep), pain (0..1 flash), mol (red molecules count), blue (count), gum, calm
function molar(x,y,s,t,o={}){const id='tc'+Math.round(x)+'_'+Math.round(y); let h=`<g transform="translate(${x} ${y}) scale(${s})">`;
 if(o.cut){h+=`<path d="${TOUT}" fill="url(#pDent)" stroke="#8A7A5A" stroke-width="2" filter="url(#drop)"/><path d="${TCROWN}" fill="none" stroke="url(#pEnam)" stroke-width="9"/><path d="${TCROWN}" fill="none" stroke="#B8B0A0" stroke-width="1.2"/>`;
  h+=`<path d="${TPULP}" fill="url(#${o.sick?'pPulpR':'pPulp'})"/>`;
  const p=o.pain||0, nc=p>0.5?'#FFFFFF':o.sick&&!o.calm?'#FFD0A0':'#E8D0A8';
  h+=`<g stroke="${nc}" fill="none" stroke-linecap="round" ${p>0.5?'filter="url(#glow2)"':''}><path d="M0 -46 Q-8 -20 -12 10 Q-14 44 -16 80" stroke-width="${3+2*p}"/><path d="M0 -46 Q8 -20 12 10 Q14 44 16 80" stroke-width="${3+2*p}"/>${[-14,-4,6,16].map(xx=>`<path d="M${xx*0.5} -40 q${xx*0.4} -6 ${xx*0.8} -12" stroke-width="1.6"/>`).join('')}</g>`;
  if(p>0.5) h+=`<path d="${TPULP}" fill="#fff" opacity="${0.3*p}" filter="url(#glow2)"/>`;
  for(let k=0;k<(o.mol||0);k++){const a=k*2.4+t*0.8, r=10+14*rnd(k); h+=prostM(Math.cos(a)*r*0.8, -30+((k*17)%90)+Math.sin(t*2+k)*3, 0.5, t+k);}
  for(let k=0;k<(o.blue||0);k++){h+=`<circle cx="${-30+60*rnd(k+30)+Math.sin(t*2+k)*4}" cy="${-80+170*rnd(k+50)+Math.cos(t*2+k)*4}" r="3.2" fill="#4AA8FF" stroke="#fff" stroke-width=".8"/>`;}
  if(o.sick) h+=`<path d="M-30 -96 Q-20 -86 -10 -98 Q-6 -78 -18 -70 Q-30 -76 -30 -96Z" fill="#141010" stroke="#5A3A20" stroke-width="2"/>`;
 } else {
  h+=`<path d="${TOUT}" fill="url(#pEnam)" stroke="#A8A090" stroke-width="2" filter="url(#drop)"/><path d="M-36 -80 Q-30 -94 -16 -92" stroke="#fff" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/><path d="M-10 -96 Q0 -86 10 -96" stroke="#C8C0B0" stroke-width="2" fill="none"/>`;
  if(o.sick) h+=`<path d="M-34 -92 Q-22 -80 -8 -96 Q-2 -70 -18 -60 Q-34 -66 -34 -92Z" fill="#141010" stroke="#6A4A2A" stroke-width="3"/><path d="M-30 -60 Q-20 -54 -12 -58" stroke="#B8A070" stroke-width="2" fill="none" opacity=".6"/>`;
  if(o.gum!==0) h+=`<path d="M-70 -4 Q-40 -18 0 -10 Q40 -18 70 -4 V120 H-70Z" fill="url(#pGum)"/><path d="M-70 -4 Q-40 -18 0 -10 Q40 -18 70 -4" stroke="#FFB0BC" stroke-width="3" fill="none"/>`;
  const f=o.face; if(f){h+=`<g transform="translate(6 -50)">`;
   if(f==='sleep'||f==='calm') h+=`<path d="M-18 -4 q6 5 12 0 M6 -4 q6 5 12 0" stroke="#3A2A1A" stroke-width="3" fill="none" stroke-linecap="round"/>`;
   else h+=`<ellipse cx="-12" cy="-4" rx="6" ry="${f==='shock'?9:7.5}" fill="#fff" stroke="#3A2A1A" stroke-width="1.5"/><ellipse cx="12" cy="-4" rx="6" ry="${f==='shock'?9:7.5}" fill="#fff" stroke="#3A2A1A" stroke-width="1.5"/><circle cx="-11" cy="-3" r="3.2" fill="#1A1008"/><circle cx="13" cy="-3" r="3.2" fill="#1A1008"/>`;
   if(f==='cry') h+=`<path d="M-22 -16 L-6 -12 M22 -16 L6 -12" stroke="#3A2A1A" stroke-width="3" stroke-linecap="round"/><path d="M-12 18 Q0 8 12 18" stroke="#3A2A1A" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-16 4 q-3 10 0 16 q3 -6 0 -16Z" fill="#7AC8FF" transform="translate(0 ${(t*30)%14})"/>`;
   else if(f==='shock') h+=`<ellipse cx="0" cy="16" rx="6" ry="7" fill="#3A1A1A"/>`;
   else h+=`<path d="M-12 12 Q0 24 12 12 Q0 16 -12 12Z" fill="#3A1A1A" stroke="#3A1A1A" stroke-width="2"/>`;
   if(f==='cry') h+=`<g transform="translate(26 -30) rotate(20)"><rect x="-18" y="-6" width="36" height="12" rx="4" fill="#F2D8B8" stroke="#B89A78" stroke-width="1"/><circle cx="-6" r="1.2" fill="#B89A78"/><circle cx="6" r="1.2" fill="#B89A78"/></g>`;
   h+=`</g>`;}
 }
 return h+`</g>`}
function prostM(x,y,s,t){const w=Math.sin(t*3)*3; return `<g transform="translate(${x} ${y+w}) scale(${s})"><path d="M-14 0 L0 -8 L14 0 L0 8Z" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/><circle cx="0" cy="0" r="9" fill="#E5322D" stroke="#7A0A10" stroke-width="1.5"/><circle cx="-14" cy="0" r="6" fill="#FF8A2A"/><circle cx="14" cy="0" r="6" fill="#FF8A2A"/><circle cx="0" cy="-12" r="4.5" fill="#fff"/><circle cx="0" cy="12" r="4.5" fill="#fff"/><circle cx="-3" cy="-3" r="2.5" fill="#fff" opacity=".6"/></g>`}
function ibuM(x,y,s,t){return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${t*40})"><path d="M-14 0 L14 0 M0 -12 L0 12" stroke="#fff" stroke-width="2" opacity=".6"/><circle r="9" fill="#2A7AE8" stroke="#0A3A8A" stroke-width="1.5"/><circle cx="-14" r="5.5" fill="#5AA8FF"/><circle cx="14" r="5.5" fill="#5AA8FF"/><circle cy="-12" r="4" fill="#fff"/><circle cy="12" r="4" fill="#fff"/><circle cx="-3" cy="-3" r="2.5" fill="#fff" opacity=".7"/></g>`}
function pill(x,y,s,t,o={}){const m=o.mood||'happy'; let h=`<g transform="translate(${x} ${y}) rotate(${o.rot||0}) scale(${s})" filter="url(#drop)" opacity="${o.op==null?1:o.op}"><ellipse rx="44" ry="26" fill="url(#pPill)" stroke="#0E3A7A" stroke-width="2"/><path d="M-44 0 H44" stroke="#2A6AC0" stroke-width="2" opacity=".5"/><ellipse cx="-18" cy="-12" rx="14" ry="5" fill="#fff" opacity=".55"/>`;
 if(o.face!==0){h+=`<ellipse cx="-12" cy="-4" rx="5" ry="6" fill="#fff"/><ellipse cx="12" cy="-4" rx="5" ry="6" fill="#fff"/><circle cx="-11" cy="-3" r="2.6" fill="#0A1A3A"/><circle cx="13" cy="-3" r="2.6" fill="#0A1A3A"/>`;
  h+=m==='shock'?`<ellipse cx="0" cy="12" rx="4" ry="5" fill="#0A1A3A"/>`:`<path d="M-9 9 Q0 18 9 9 Q0 12 -9 9Z" fill="#0A1A3A" stroke="#0A1A3A" stroke-width="2"/>`;}
 h+=T(0,o.face===0?7:22,'200',o.face===0?20:10,'#E8F4FF');
 return h+`</g>`}
function pmouth(t,o={}){let h=`<rect width="360" height="640" fill="#2A0A10"/><ellipse cx="180" cy="320" rx="170" ry="210" fill="#4A0A16"/><ellipse cx="180" cy="300" rx="70" ry="80" fill="#14040A" filter="url(#blur5)"/>`;
 h+=`<path d="M180 232 q-12 0 -12 18 q0 22 12 26 q12 -4 12 -26 q0 -18 -12 -18Z" fill="#E86A7A" stroke="#A83A4A" stroke-width="2"/>`;
 h+=`<path d="M10 640 Q20 380 180 360 Q340 380 350 640Z" fill="url(#pTong)"/><path d="M180 380 V600" stroke="#B04A5A" stroke-width="3" opacity=".5"/>`;
 // upper and lower teeth rows
 for(let i=0;i<7;i++){const a=(i-3)/3, x=180+a*150, w=36-Math.abs(i-3)*2;
  h+=`<path d="M${x-w/2} 140 V${192-Math.abs(i-3)*6} Q${x} ${208-Math.abs(i-3)*6} ${x+w/2} ${192-Math.abs(i-3)*6} V140Z" fill="url(#pEnam)" stroke="#B8B0A0" stroke-width="1.5"/>`;
  h+=`<path d="M${x-w/2} 640 V${560+Math.abs(i-3)*6} Q${x} ${544+Math.abs(i-3)*6} ${x+w/2} ${560+Math.abs(i-3)*6} V640Z" fill="url(#pEnam)" stroke="#B8B0A0" stroke-width="1.5"/>`;}
 h+=`<path d="M0 0 H360 V160 Q180 130 0 160Z" fill="#C8505E"/><path d="M0 160 Q180 130 360 160" stroke="#E87A88" stroke-width="3" fill="none"/><path d="M0 640 H360 V600 Q180 630 0 600Z" fill="#C8505E"/>`;
 return h}
function vessel(t,o={}){let h=`<rect width="360" height="640" fill="url(#pBg)"/><path d="M-20 200 Q180 240 380 200 V440 Q180 480 -20 440Z" fill="#7A1020" stroke="#C8304A" stroke-width="4"/>`;
 for(let k=0;k<14;k++){const x=((t*90+k*60)%480)-60, y=250+150*rnd(k)+Math.sin(t*2+k)*6; h+=`<g transform="translate(${x} ${y}) rotate(${k*30+t*30})"><ellipse rx="24" ry="14" fill="url(#pRBC)"/><ellipse rx="10" ry="5" fill="#8A0A14" opacity=".6"/></g>`;}
 for(let k=0;k<(o.blue||0);k++){const x=((t*120+k*37)%460)-50, y=240+170*rnd(k+40); h+=ibuM(x,y,0.55,t+k);}
 return h}
const pfin=h=>h+svign()+grain();
// ---------- scenes ----------
PR.hook=t=>{const a=A.hook.t0, tf=aw('hook','follow')-0.2;
 let h=pmouth(t);
 const sl=clamp((t-tf-0.6)/0.9); h+=pill(180,lerp(395,290,eio(sl)),lerp(1.3,0.45,eio(sl)),t,{mood:sl>0.3?'shock':'happy',op:1-clamp((sl-0.7)/0.3)});
 h+=bub(t,a+0.5,240,330,'Hi! Where does it hurt? 💊',{sz:12,t1:tf+0.4});
 if(sl>0.2) h+=T(260,280,'WHEEE!',18,'#fff',{st:'#0B1020',sw:4});
 return pfin(scam(180,330,1+0.12*clamp((t-a)/3),h))};
PR.teeth=t=>{const a=A.teeth.t0, tr=aw('teeth','remember')-0.2;
 let h=`<rect width="360" height="640" fill="url(#pBg)"/>`;
 const cut=t>tr+0.3;
 h+=molar(105,290,1.1,t,{face:cut?0:'happy',cut})+molar(255,290,1.1,t,{sick:1,face:cut?0:'cry',cut});
 h+=bub(t,a+0.4,90,150,'I\'m fine! 😁',{sz:12,t1:tr})+bub(t,a+0.8,270,150,'OWWW 😭',{sz:13,bg:'#FFE0E0',t1:tr});
 if(cut) h+=at(t,tr+0.3,105,428,'✅ HEALTHY','#2FA866','#fff',-3,13)+at(t,tr+0.4,255,428,'❌ SICK','#E5322D','#fff',3,13);
 return pfin(h)};
PR.prost=t=>{const a=A.prost.t0, tp=aw('prost','prostaglandins')-0.3, tm=aw('prost','max')-0.4;
 let h=`<rect width="360" height="640" fill="url(#pBg)"/>`;
 if(t<tp){ // inflamed cell
  const k=pop(t,a,0.4); h+=`<g transform="translate(180 310) scale(${0.8+0.2*k})"><circle r="90" fill="#C8202A" filter="url(#glow2)" opacity=".5"/><circle r="80" fill="url(#pPulpR)" stroke="#7A0A10" stroke-width="3"/><circle cx="-10" cy="-6" r="26" fill="#7A0A2A" opacity=".8"/><circle cx="-18" cy="-14" r="7" fill="#fff" opacity=".3"/></g>`;
  return pfin(h+at(t,a+0.3,180,575,'🔥 INFLAMED CELL','#E5322D','#fff',-3,15));}
 if(t<tm){h+=`<g transform="translate(180 310)"><circle r="70" fill="url(#pPulpR)" stroke="#7A0A10" stroke-width="3"/></g>`;
  for(let k=0;k<12;k++){const p=clamp((t-tp-k*0.08)/1.2); const an=k*0.52; h+=prostM(180+Math.cos(an)*(60+100*eo(p)),300+Math.sin(an)*(60+90*eo(p)),0.9,t+k);}
  return pfin(h+at(t,tp+0.2,180,575,'🔴 PROSTAGLANDINS','#E5322D','#fff',-3,15));}
 // nerve + sensitivity meter
 const lv=clamp((t-tm+0.3)/0.9);
 h+=`<path d="M-20 360 Q90 330 180 360 T380 350" stroke="#E8D0A8" stroke-width="26" fill="none" stroke-linecap="round" filter="url(#drop)"/><path d="M-20 360 Q90 330 180 360 T380 350" stroke="#FFF2D8" stroke-width="6" fill="none" opacity=".6"/>`;
 for(let k=0;k<7;k++) h+=prostM(30+k*48,345+Math.sin(k)*8,0.75,t+k);
 if(lv>0.7) h+=`<path d="M-20 360 Q90 330 180 360 T380 350" stroke="#fff" stroke-width="10" fill="none" opacity="${0.5+0.5*Math.sin(t*20)}" filter="url(#glow2)"/>`;
 h+=`<g transform="translate(180 220)" filter="url(#drop)"><rect x="-130" y="-34" width="260" height="68" rx="14" fill="#14161C" stroke="#fff" stroke-width="2"/>${T(0,-12,'NERVE SENSITIVITY',12,'#fff')}<rect x="-114" y="0" width="228" height="20" rx="10" fill="#2A2E36"/><rect x="-114" y="0" width="${228*(0.15+0.85*lv)}" height="20" rx="10" fill="${lv>0.8?'#E5322D':'#FFB02A'}"/>${lv>0.9?T(0,46,'MAX 🔥',16,'#E5322D',{st:'#0B1020',sw:4}):''}</g>`;
 return pfin(h)};
PR.scream=t=>{const a=A.scream.t0; let h=`<rect width="360" height="640" fill="url(#pBg)"/>`;
 const fl=Math.sin(t*14)>0.2;
 h+=`<g transform="${sshake(t,a,9,5)}">`+molar(180,300,1.45,t,{sick:1,cut:1,pain:fl?1:0.2,mol:10})+`</g>`;
 if(fl) h+=`<circle cx="180" cy="300" r="140" fill="#fff" opacity=".08"/>`;
 h+=T(80,200,'AAAA!',26,'#fff',{st:'#E5322D',sw:5})+T(290,240,'⚡',36,'#fff');
 return pfin(h+at(t,a+0.4,180,575,'😫 PAIN FROM EVERY LITTLE THING','#E5322D','#fff',-3,13))};
PR.swallow=t=>{const a=A.swallow.t0, tb=aw('swallow','blood')-0.3, tw=aw('swallow','whole')-0.3, tc=aw('swallow','choose')-0.3;
 if(t<tb){let h=pmouth(t); const d=clamp((t-a-0.8)/0.8); h+=pill(180,400,1.3*(1-0.3*d),t,{mood:'happy',op:1-d}); for(let k=0;k<20*d;k++) h+=`<circle cx="${180+(rnd(k)-0.5)*160*d}" cy="${400+(rnd(k+9)-0.5)*100*d}" r="3" fill="#4AA8FF"/>`; return pfin(h+bub(t,a+0.2,250,320,'My turn! 💪',{sz:12}));}
 if(t<tw) return pfin(vessel(t,{blue:12})+at(t,tb+0.2,180,575,'🩸 INTO THE BLOODSTREAM','#2A7AE8','#fff',-3,14));
 let h=`<rect width="360" height="640" fill="url(#pBg)"/>`+gbody(180,340,0.95,{col:'#5AA8FF'});
 const lines=[[0,-150],[0,-40],[-80,40],[80,40],[-40,200],[40,200]]; lines.forEach((l,i)=>{h+=`<path d="M180 300 L${180+l[0]*0.95} ${340+l[1]*0.95}" stroke="#E5607A" stroke-width="3" opacity=".6"/>`;});
 for(let k=0;k<26;k++){const p=clamp((t-tw)/1.5); const l=lines[k%6]; const q=(p+rnd(k)*0.4)%1; h+=`<circle cx="${180+l[0]*0.95*q}" cy="${300+(40+l[1]*0.95-0)*q}" r="3.5" fill="#4AA8FF" stroke="#fff" stroke-width=".8"/>`;}
 if(t>tc) h+=T(180,140,'🤷 LEFT? RIGHT?',18,'#fff',{st:'#0B1020',sw:4});
 return pfin(h+at(t,tw,180,575,'🌍 IT GOES EVERYWHERE','#2A7AE8','#fff',-3,15))};
PR.healthy=t=>{const a=A.healthy.t0; let h=`<rect width="360" height="640" fill="url(#pBg)"/>`;
 h+=molar(180,305,1.4,t,{cut:1,mol:1,blue:10});
 h+=pill(300,235,0.45,t,{mood:'happy'})+bub(t,a+0.4,300,290,'Bored 😴',{sz:12});
 h+=`<g transform="translate(90 168)" filter="url(#drop)"><rect x="-70" y="-22" width="140" height="44" rx="10" fill="#14161C" stroke="#2FA866" stroke-width="2.5"/>${T(0,-4,'PAIN SIGNAL',10,'#fff')}${T(0,14,'ZERO 😌',14,'#2FA866')}</g>`;
 return pfin(h+at(t,aw('healthy','thing')-0.2,180,575,'😌 YOU DON\'T NOTICE A THING','#2FA866','#fff',-3,14))};
function cpress(x,y,s,t,o={}){const st=o.jam?0:Math.max(0,Math.sin(t*9))*14; let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)">`;
 h+=`<rect x="-46" y="-70" width="92" height="22" rx="6" fill="url(#pCopper)" stroke="#2A160A" stroke-width="2"/><rect x="-36" y="-50" width="12" height="70" fill="#5A3A24"/><rect x="24" y="-50" width="12" height="70" fill="#5A3A24"/><rect x="-22" y="${-48+st}" width="44" height="18" rx="4" fill="#AEB8C4" stroke="#4A525E" stroke-width="2"/><rect x="-50" y="20" width="100" height="16" rx="5" fill="url(#pCopper)" stroke="#2A160A" stroke-width="2"/>`;
 h+=`<g transform="translate(0 -60)">${o.jam?`<path d="M-10 -2 q4 4 8 0 M2 -2 q4 4 8 0" stroke="#fff" stroke-width="2" fill="none"/>`:`<circle cx="-7" cy="-1" r="3" fill="#fff"/><circle cx="7" cy="-1" r="3" fill="#fff"/><circle cx="-6" r="1.5"/><circle cx="8" r="1.5"/>`}</g>`;
 if(o.jam) h+=ibuM(0,-32,0.9,0)+`<circle cx="30" cy="-84" r="${6+4*Math.sin(t*4)}" fill="#888" opacity=".5" filter="url(#blur2)"/>`;
 return h+`</g>`}
PR.factory=t=>{const a=A.factory.t0, tj=aw('factory','jams')-0.3, tc=aw('factory','calms')-0.3;
 let h=`<rect width="360" height="640" fill="url(#pBg)"/>`;
 h+=molar(180,305,1.4,t,{sick:1,cut:1,pain:t<tj&&Math.sin(t*14)>0.3?1:0,mol:t<tj?6:2,blue:t>tj?12:0,calm:t>tc});
 const jam=t>tj+0.3;
 [[62,300],[298,300]].forEach((p,i)=>{h+=cpress(p[0],p[1],0.7,t+i*0.3,{jam});
  if(!jam) for(let k=0;k<3;k++){const q=((t*1.2+k/3+i*0.5)%1); h+=prostM(p[0]+q*90*(i?-1:1),p[1]+30+q*40,0.6,t+k);}});
 if(t>tj&&!jam) h+=ibuM(lerp(20,62,clamp((t-tj)/0.3)),lerp(190,272,clamp((t-tj)/0.3)),0.9,t)+ibuM(lerp(340,298,clamp((t-tj)/0.3)),lerp(190,272,clamp((t-tj)/0.3)),0.9,t);
 if(jam) h+=stamp(180,180,'JAMMED!','#2A7AE8',pop(t,tj+0.3,0.3),-6,18);
 h+=at(t,a+0.4,180,575,t<tj?'🏭 ENZYMES (COX) MAKE THEM NONSTOP':'💊 IBUPROFEN BLOCKS THE ENZYMES',t<tj?'#8A5A34':'#2A7AE8','#fff',-3,12);
 if(t>tc) h+=bub(t,tc+0.2,250,300,'Ahh... better 😌',{sz:12});
 return pfin(h)};
PR.both=t=>{const a=A.both.t0, te=aw('both','everywhere')-0.3, td=aw('both','difference')-0.3;
 let h=`<rect width="360" height="640" fill="url(#pBg)"/>`;
 h+=molar(105,290,1.1,t,{cut:1,blue:8,mol:t>td?0:1})+molar(255,290,1.1,t,{sick:1,cut:1,blue:8,mol:t>td?1:5,calm:t>td});
 if(t>te) h+=T(180,170,'💊 = 💊',24,'#fff',{st:'#0B1020',sw:4});
 // pain lines
 const p=clamp((t-a)/2.2); let l1='',l2=''; for(let i=0;i<=40;i++){const x=i/40; l1+=`${i?'L':'M'}${40+x*120} ${440}`; const amp=x<0.5?18:18*Math.max(0,1-(x-0.5)*2.2); l2+=`${i?'L':'M'}${200+x*120} ${440-Math.abs(Math.sin(x*30))*amp}`;}
 h+=`<g opacity="${pop(t,td,0.3)}"><path d="${l1}" stroke="#2FA866" stroke-width="3" fill="none"/><path d="${l2}" stroke="#E5322D" stroke-width="3" fill="none"/></g>`;
 return pfin(h+at(t,td+0.2,180,575,'YOU ONLY FEEL IT WHERE IT HURT','#FFD84A','#0B1020',-3,13))};
PR.hole=t=>{const a=A.hole.t0, td=aw('hole','dentist')-0.3;
 let h=`<rect width="360" height="640" fill="url(#pBg)"/>`;
 const z=lerp(2.6,1.4,eo(clamp((t-a)/1.6)));
 h+=scam(180,280,z,molar(180,330,1.3,t,{sick:1,face:'calm'}));
 h+=`<g transform="translate(110 200)" opacity="${pop(t,a+1.0,0.3)}">${T(0,0,'STILL HERE 👇',16,'#FFD84A',{st:'#0B1020',sw:4})}</g>`;
 if(t>td){const k=pop(t,td,0.35); h+=`<g opacity="${k}" transform="translate(260 200) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-70" y="-28" width="140" height="56" rx="14" fill="#2FA866" stroke="#fff" stroke-width="3"/>${T(0,8,'🦷 DENTIST',18,'#fff')}</g>`;}
 return pfin(h+at(t,a+0.4,180,575,'💊 PAINKILLERS DON\'T FIX CAVITIES','#E5322D','#fff',-3,13))};
PR.end=t=>{const tl=aw('end','like')-0.15, tc=aw('end','comment')-0.15, tsd=aw('end','send')-0.15, tsb=aw('end','subscribe')-0.15;
 let h=`<rect width="360" height="640" fill="url(#pBg)"/>`;
 let inner=`<rect x="-30" y="-60" width="60" height="14" fill="#0B1020"/>${T(0,-50,'💬 Comments',6,'#fff')}`;
 const C=[['mia.sweets','3 days of ibuprofen, then dentist 💀'],['jake_99','so it doesn\'t know?? 🤯'],['ana_k','sending to my mom']]; C.forEach((c,i)=>{const k=pop(t,tc+0.2+i*0.35,0.25); if(k>0) inner+=`<g opacity="${k}"><circle cx="-22" cy="${-34+i*24}" r="5" fill="${['#E5322D','#2A7AE8','#2FA866'][i]}"/>${T(-14,-36+i*24,c[0],4.2,'#AEB8C4',{a:'start',w:700})}${T(-14,-29+i*24,c[1],4.2,'#fff',{a:'start'})}</g>`;});
 const hide=1-clamp((t-aw('end','more')-0.15)/0.3); h+=`<g opacity="${hide}"><g transform="translate(180 ${300+10*Math.sin(t*1.5)})">${phoneR(0,0,2.1,-4,inner,{bg:'#14182A'})}</g>${pill(300,440,0.55,t,{mood:'happy'})}</g>`;
 const B=[[tl,'👍 LIKE','#3E8EDE',70],[tc,'💬 COMMENT','#FFD84A',180],[tsb,'SUBSCRIBE 🔔','#E5322D',290]];
 B.forEach((b,i)=>{const k=pop(t,b[0],0.3)*hide; if(k<=0) return; const pr=t>b[0]+0.35&&t<b[0]+0.6?0.9:1; h+=`<g opacity="${k}" transform="translate(${b[3]} 160) scale(${(0.6+0.4*eob(k))*pr})" filter="url(#drop)"><rect x="-54" y="-20" width="108" height="40" rx="14" fill="${b[2]}" stroke="#0B1020" stroke-width="3"/>${T(0,6,b[1],13,i===1?'#0B1020':'#fff')}</g>`;});
 return pfin(h+(hide>0?`<g opacity="${hide}">${at(t,tsd,180,575,'📤 SEND TO A TOOTHACHE IGNORER','#2A7AE8','#fff',-3,13)}</g>`:''))};
// ---------- hook into fastshort ----------
const _plSetup=window.setup; window.setup=function(d){_plSetup(d); if(!d.scenes.some(s=>s.act==='factory')) return;
 RH=RH_PILL; for(const k in R) delete R[k]; Object.assign(R,PR);
 const v=$('#v defs'); if(v&&!v.dataset.pl){v.dataset.pl=1; v.insertAdjacentHTML('beforeend',sdefs()+gdefs()+pdefs());}
 const st=document.createElement('style'); st.textContent='#head b{background:#5AA8F0;color:#06142A}#head b.r{background:#E5322D;color:#fff}#sub .e{color:#FFD84A}#logo{border-color:#5AA8F0}'; document.head.appendChild(st);
 $('#disc').innerHTML='Animated illustration, not medical advice. Follow the label. Sources: NCBI StatPearls — Ibuprofen (non-selective COX inhibitor, reduces prostaglandin synthesis); NCBI StatPearls — Prostaglandins (sensitize pain nerves); MedlinePlus — Ibuprofen. Painkillers don\'t treat cavities — see a dentist.';};
