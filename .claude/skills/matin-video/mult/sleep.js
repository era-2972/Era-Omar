// ===== Sleep deprivation Short (XRAY LAB) — semi-realistic cinematic style =====
const RH_SLEEP={hook:'NOT SLEEPING ENOUGH?<br>*6 PROBLEMS* 😴',mood:'#1<br>*MOOD SWINGS*',anger:'#2<br>**SHORT FUSE**',memory:'#3<br>*MEMORY SLIPS*',focus:'#4<br>*ZERO FOCUS*',sad:'#5<br>*FEELING DOWN*',tired:'#6<br>*TIRED ALL DAY*',end:''};
const SR={};
function sdefs(){return `
<radialGradient id="rSkin" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#F3CDB2"/><stop offset=".55" stop-color="#DFA888"/><stop offset="1" stop-color="#B57A5C"/></radialGradient>
<linearGradient id="rNeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8684C"/><stop offset="1" stop-color="#D49A7A"/></linearGradient>
<linearGradient id="rHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A4228"/><stop offset=".6" stop-color="#4A2C18"/><stop offset="1" stop-color="#2E1A0C"/></linearGradient>
<linearGradient id="rHood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A4250"/><stop offset=".45" stop-color="#6A7484"/><stop offset="1" stop-color="#2E3440"/></linearGradient>
<radialGradient id="rIris" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#8ABF7A"/><stop offset=".6" stop-color="#4E8A44"/><stop offset="1" stop-color="#1E3A1A"/></radialGradient>
<radialGradient id="phoneL" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#9FD8FF" stop-opacity=".75"/><stop offset=".6" stop-color="#4A8AD8" stop-opacity=".25"/><stop offset="1" stop-color="#0A1430" stop-opacity="0"/></radialGradient>
<radialGradient id="warmL" cx="0" cy=".3" r="1"><stop offset="0" stop-color="#FFC07A" stop-opacity=".55"/><stop offset="1" stop-color="#FFC07A" stop-opacity="0"/></radialGradient>
<radialGradient id="vig2" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
<radialGradient id="redBrain" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FF8A8A"/><stop offset=".6" stop-color="#E5322D"/><stop offset="1" stop-color="#7A0A10"/></radialGradient>
<linearGradient id="nightRoom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1834"/><stop offset="1" stop-color="#050912"/></linearGradient>
<linearGradient id="kitchenM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9D4DC"/><stop offset="1" stop-color="#8C98A4"/></linearGradient>
<linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7A8490"/><stop offset=".3" stop-color="#E9EEF3"/><stop offset=".6" stop-color="#AEB8C4"/><stop offset="1" stop-color="#5A626E"/></linearGradient>
<linearGradient id="woodR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5A34"/><stop offset="1" stop-color="#4A2A14"/></linearGradient>
<linearGradient id="dawn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3A6A"/><stop offset=".6" stop-color="#C87A5A"/><stop offset="1" stop-color="#F2B07A"/></linearGradient>
<filter id="blur2"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="blur5"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="glow2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .07 0"/></filter>`}
// ---------- semi-realistic bust ----------
// o: mood (calm|frown|angry|sad|yawn|shock), look (-1..1), lid (0 open .. 1 closed), red (0..1), light ('phone'|'warm'|'laptop'|null), xray (0..1), t
function bust(x,y,s,t,o={}){const m=o.mood||'calm', lid=o.lid==null?0.25:o.lid, lk=(o.look||0)*5, red=o.red||0, br=Math.sin(t*1.8)*1.2;
 let h=`<g transform="translate(${x} ${y+br}) scale(${s}) rotate(${o.rot||0})">`;
 // hoodie body
 h+=`<path d="M-150 270 Q-150 140 -70 112 Q-30 100 0 102 Q30 100 70 112 Q150 140 150 270Z" fill="url(#rHood)"/><path d="M-60 112 Q0 150 60 112 Q40 128 0 132 Q-40 128 -60 112Z" fill="#2A303A"/><path d="M-16 132 L-20 200 M16 132 L20 200" stroke="#D8DCE2" stroke-width="3"/><circle cx="-20" cy="203" r="4" fill="#D8DCE2"/><circle cx="20" cy="203" r="4" fill="#D8DCE2"/><path d="M-110 170 Q-100 220 -104 270 M110 170 Q100 220 104 270" stroke="#2A303A" stroke-width="3" fill="none" opacity=".6"/>`;
 // neck
 h+=`<path d="M-26 60 L-28 112 Q0 124 28 112 L26 60Z" fill="url(#rNeck)"/><path d="M-26 80 Q0 96 26 80" stroke="#8A4E36" stroke-width="3" fill="none" opacity=".5"/>`;
 // ears
 h+=`<ellipse cx="-58" cy="6" rx="10" ry="17" fill="#D49A7A"/><ellipse cx="58" cy="6" rx="10" ry="17" fill="#D49A7A"/><path d="M-60 -2 q-4 8 0 16 M60 -2 q4 8 0 16" stroke="#9A5E44" stroke-width="2" fill="none"/>`;
 // head
 h+=`<path d="M-56 -20 Q-58 -76 0 -80 Q58 -76 56 -20 Q56 26 40 50 Q22 72 0 74 Q-22 72 -40 50 Q-56 26 -56 -20Z" fill="url(#rSkin)"/>`;
 h+=`<path d="M-50 20 Q-44 50 -20 66 Q-40 44 -46 18Z" fill="#A8684C" opacity=".35"/><path d="M50 20 Q44 50 20 66 Q40 44 46 18Z" fill="#A8684C" opacity=".35"/>`;
 if(red>0) h+=`<path d="M-56 -20 Q-58 -76 0 -80 Q58 -76 56 -20 Q56 26 40 50 Q22 72 0 74 Q-22 72 -40 50 Q-56 26 -56 -20Z" fill="#E5322D" opacity="${0.35*red}"/>`;
 // stubble
 h+=`<path d="M-44 30 Q-30 66 0 70 Q30 66 44 30 Q30 52 0 54 Q-30 52 -44 30Z" fill="#5A3A2A" opacity=".18"/>`;
 // eyes
 const ey=-6, shut=m==='yawn'?0.9:lid;
 [-1,1].forEach(sd=>{const ex=sd*22;
  h+=`<path d="M${ex-15} ${ey} Q${ex} ${ey-11} ${ex+15} ${ey} Q${ex} ${ey+9} ${ex-15} ${ey}Z" fill="#F4F0EC"/>`;
  h+=`<clipPath id="ec${sd>0?'r':'l'}"><path d="M${ex-15} ${ey} Q${ex} ${ey-11} ${ex+15} ${ey} Q${ex} ${ey+9} ${ex-15} ${ey}Z"/></clipPath><g clip-path="url(#ec${sd>0?'r':'l'})"><circle cx="${ex+lk}" cy="${ey}" r="7.5" fill="url(#rIris)"/><circle cx="${ex+lk}" cy="${ey}" r="3.4" fill="#0A0A0A"/><circle cx="${ex+lk-2.5}" cy="${ey-2.5}" r="1.8" fill="#fff"/>`;
  h+=`<path d="M${ex-16} ${ey-12} H${ex+16} V${ey-12+20*shut} Q${ex} ${ey-6+20*shut} ${ex-16} ${ey-12+20*shut}Z" fill="#D9A486"/></g>`;
  h+=`<path d="M${ex-15} ${ey-1+18*shut*0.5} Q${ex} ${ey-11+18*shut} ${ex+15} ${ey-1+18*shut*0.5}" stroke="#4A2A1A" stroke-width="2.2" fill="none"/>`;
  // bags under eyes
  h+=`<path d="M${ex-13} ${ey+7} Q${ex} ${ey+15} ${ex+13} ${ey+7}" stroke="#7A4A5A" stroke-width="${2+1.5*(o.bags||1)}" fill="none" opacity=".45"/>`;
  // brows
  const bA=m==='angry'?-sd*12:m==='sad'?sd*12:m==='frown'?sd*6:m==='shock'?0:0, bY=m==='shock'?-30:m==='angry'?-18:-23;
  h+=`<path d="M${ex-16} ${bY+(m==='angry'?(-sd*-4):0)} Q${ex} ${bY-6} ${ex+16} ${bY}" transform="rotate(${bA} ${ex} ${bY})" stroke="#3A2214" stroke-width="5.5" fill="none" stroke-linecap="round"/>`;});
 // nose
 h+=`<path d="M2 -2 Q6 18 12 26 Q4 32 -6 28" stroke="#A8684C" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="-2" cy="22" rx="10" ry="6" fill="#C8886A" opacity=".35"/>`;
 // mouth
 if(m==='yawn') h+=`<ellipse cx="0" cy="46" rx="14" ry="${14+3*Math.sin(t*3)}" fill="#4A1A1A"/><ellipse cx="0" cy="54" rx="8" ry="4" fill="#C85A5A"/>`;
 else if(m==='shock') h+=`<ellipse cx="0" cy="46" rx="9" ry="11" fill="#4A1A1A"/>`;
 else if(m==='angry') h+=`<path d="M-18 42 H18 V50 H-18Z" fill="#F4F0EC" stroke="#7A3A2A" stroke-width="2"/><path d="M-18 46 H18 M-9 42 V50 M0 42 V50 M9 42 V50" stroke="#C8B8A8" stroke-width="1"/>`;
 else if(m==='frown'||m==='sad') h+=`<path d="M-16 ${m==='sad'?50:46} Q0 ${m==='sad'?40:40} 16 ${m==='sad'?50:46}" stroke="#9A4A3A" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else h+=`<path d="M-14 46 Q0 49 14 46" stroke="#9A4A3A" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 // vein
 if(o.vein){const p=1+0.15*Math.sin(t*12); h+=`<path d="M22 -50 q6 6 2 12 q-4 6 2 12" stroke="#B8302A" stroke-width="${3.5*p}" fill="none" stroke-linecap="round"/>`;}
 // hair
 h+=`<path d="M-60 -18 Q-66 -70 -30 -88 Q0 -100 34 -90 Q66 -76 60 -18 Q56 -46 40 -58 Q20 -48 -6 -56 Q-30 -48 -50 -50 Q-58 -40 -60 -18Z" fill="url(#rHair)"/>`;
 for(let k=0;k<9;k++) h+=`<path d="M${-44+k*11} ${-60+Math.abs(k-4)*2} q6 -16 16 -22" stroke="#8A5A38" stroke-width="2" fill="none" opacity=".55"/>`;
 // xray brain
 if(o.xray){const k=o.xray; h+=`<g opacity="${k}"><path d="M-56 -20 Q-58 -76 0 -80 Q58 -76 56 -20 Q56 26 40 50 Q22 72 0 74 Q-22 72 -40 50 Q-56 26 -56 -20Z" fill="#0A1A3A" opacity=".45"/><g filter="url(#glow2)"><path d="M-40 -30 Q-44 -66 -8 -70 Q30 -74 42 -44 Q50 -20 30 -12 Q0 -6 -28 -10 Q-44 -14 -40 -30Z" fill="url(#redBrain)"/>${[[-30,-40,-10,-58,10,-46],[-20,-24,6,-36,28,-28],[0,-62,14,-46,34,-52]].map(p=>`<path d="M${p[0]} ${p[1]} Q${p[2]} ${p[3]} ${p[4]} ${p[5]}" stroke="#7A0A10" stroke-width="2.5" fill="none"/>`).join('')}</g></g>`;}
 // lighting overlay
 if(o.light==='phone') h+=`<path d="M-150 270 Q-150 140 -70 112 L-28 112 L-26 60 Q-56 26 -56 -20 Q-58 -76 0 -80 Q58 -76 56 -20 Q56 26 26 60 L28 112 L70 112 Q150 140 150 270Z" fill="url(#phoneL)" style="mix-blend-mode:screen"/>`;
 if(o.light==='warm') h+=`<path d="M-150 270 Q-150 140 -70 112 L-28 112 L-26 60 Q-56 26 -56 -20 Q-58 -76 0 -80 Q58 -76 56 -20 Q56 26 26 60 L28 112 L70 112 Q150 140 150 270Z" fill="url(#warmL)" style="mix-blend-mode:screen"/>`;
 if(o.dark) h+=`<path d="M-150 270 Q-150 140 -70 112 L-28 112 L-26 60 Q-56 26 -56 -20 Q-58 -76 0 -80 Q58 -76 56 -20 Q56 26 26 60 L28 112 L70 112 Q150 140 150 270Z" fill="#0A1028" opacity="${o.dark}"/>`;
 return h+`</g>`}
function rhand(x,y,s,rot,o={}){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-30 60 L-26 0 Q-30 -30 -10 -34 Q10 -38 22 -26 Q34 -12 28 6 L26 60Z" fill="url(#rSkin)"/>${o.fist?`<path d="M-24 -6 Q0 -16 24 -6 M-24 6 Q0 -4 24 6" stroke="#A8684C" stroke-width="2" fill="none"/>`:`<path d="M-8 -32 L-10 -60 Q-6 -66 -2 -60 L0 -32" fill="url(#rSkin)" stroke="#A8684C" stroke-width="1.5"/>`}<path d="M-30 60 H26 V110 H-30Z" fill="url(#rHood)"/></g>`}
// ---------- cinematic helpers ----------
const grain=()=>`<rect width="360" height="640" filter="url(#grain)" opacity=".6"/>`;
const svign=()=>`<rect width="360" height="640" fill="url(#vig2)"/>`;
const scam=(cx,cy,z,inner)=>`<g transform="translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})">${inner}</g>`;
const flash2=(t,t0,col='#fff')=>t>=t0&&t<t0+0.16?`<rect width="360" height="640" fill="${col}" opacity="${0.6*(1-(t-t0)/0.16)}"/>`:'';
const sZ=(t,t0,t1,a=0.1)=>1+a*clamp((t-t0)/Math.max(0.5,t1-t0));
const sshake=(t,t0,d=0.4,amp=8)=>t>t0&&t<t0+d?`translate(${Math.sin(t*90)*amp*(1-(t-t0)/d)} ${Math.cos(t*70)*amp*(1-(t-t0)/d)})`:'';
function finish(h){return h+svign()+grain()}
function clock(x,y,s,txt,col='#FF3A3A'){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><rect x="-80" y="-36" width="160" height="72" rx="14" fill="#14161C" stroke="#3A3E48" stroke-width="3"/><rect x="-70" y="-26" width="140" height="52" rx="8" fill="#0A0A0E"/><g filter="url(#glow2)">${T(0,16,txt,40,col)}</g></g>`}
function phoneR(x,y,s,rot,inner,o={}){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-34" y="-66" width="68" height="132" rx="12" fill="#14161C" stroke="#4A4E58" stroke-width="2"/><rect x="-30" y="-60" width="60" height="120" rx="8" fill="${o.bg||'#1E3A6A'}"/>${inner||''}<rect x="-30" y="-60" width="60" height="120" rx="8" fill="#fff" opacity=".06"/></g>`}
function bedroom(t,o={}){let h=`<rect width="360" height="640" fill="url(#nightRoom)"/><g filter="url(#blur5)"><rect x="200" y="60" width="130" height="170" fill="#0A1430" stroke="#2A3A5A" stroke-width="8"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${215+20*i}" cy="${120+50*rnd(i)}" r="${2+2*rnd(i+4)}" fill="#FFD88A" opacity=".7"/>`).join('')}<rect x="0" y="300" width="360" height="340" fill="#121C3A"/></g>`;
 if(o.dawn) h=`<rect width="360" height="640" fill="url(#dawn2)"/><g filter="url(#blur5)"><rect x="200" y="60" width="130" height="170" fill="#F2B07A" stroke="#6A4A5A" stroke-width="8"/><rect x="0" y="300" width="360" height="340" fill="#4A3A4A"/></g>`;
 return h}
// ---------- scenes ----------
SR.hook=t=>{const a=A.hook.t0, tc=a+1.0, tb=a+1.8, tx=aw('hook','six')-0.3, ts=aw('hook','one')-0.2;
 if(t<tb){const txt=t<tc?'2:59':'3:00'; let h=`<rect width="360" height="640" fill="#050810"/>`+scam(180,300,1.25-0.1*clamp((t-a)/1.8),clock(180,300,1.6,txt))+flash2(t,tc,'#FF3A3A'); return finish(h);}
 // in bed, phone glow
 let h=bedroom(t)+`<path d="M-20 360 Q180 330 380 352 V640 H-20Z" fill="#2A4A8A"/><path d="M-20 360 Q180 330 380 352" stroke="#4A6AAA" stroke-width="6" fill="none"/><ellipse cx="120" cy="300" rx="120" ry="40" fill="#E9EEF3" opacity=".9" filter="url(#blur2)"/>`;
 h+=bust(130,300,0.95,t,{mood:'calm',lid:0.45,light:'phone',xray:pop(t,tx,0.5),rot:-12,look:0.6});
 h+=`<path d="M-20 400 Q180 372 380 392 V640 H-20Z" fill="#2E52A0"/>`+phoneR(250,330,0.9,-18,`${[0,1,2,3].map(k=>`<rect x="-24" y="${-50+((t*40+k*30)%120)}" width="48" height="22" rx="4" fill="#fff" opacity=".35"/>`).join('')}`);
 h+=`<ellipse cx="230" cy="300" rx="90" ry="120" fill="#7AB8FF" opacity=".12" filter="url(#blur5)"/>`;
 h+=clock(300,215,0.45,'3:00');
 if(t>ts) h+=at(t,ts,180,575,'🇺🇸 1 IN 3 ADULTS DON\'T SLEEP ENOUGH','#FFD84A','#0B1020',-3,12);
 return finish(scam(150,320,sZ(t,tb,A.hook.t1,0.12),h))};
function kitchen(t){let h=`<rect width="360" height="640" fill="url(#kitchenM)"/><g filter="url(#blur5)">`;
 for(let r=0;r<6;r++) for(let c=0;c<5;c++) h+=`<rect x="${c*76-(r%2)*38}" y="${120+r*36}" width="74" height="34" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="1.5"/>`;
 h+=`<rect x="0" y="0" width="360" height="110" fill="#5A4030"/><rect x="230" y="20" width="110" height="80" fill="#FFF2D8"/></g><rect x="0" y="380" width="360" height="260" fill="url(#woodR)"/><rect x="0" y="380" width="360" height="10" fill="#B8865A"/>`;
 return h+`<rect width="360" height="640" fill="url(#warmL)"/>`}
SR.mood=t=>{const a=A.mood.t0, tp=a+0.5, tf=aw('mood','every')-0.2;
 let h=kitchen(t);
 // toaster
 const pk=clamp((t-tp)/0.35), up=Math.sin(Math.PI*Math.min(1,pk))*90*(pk<1?1:0)+ (pk>=1?40:0);
 h+=`<g transform="translate(${t<tf?180:260} ${t<tf?370:360}) scale(${t<tf?1.3:0.8})"><g transform="translate(0 ${-up})">${[-22,22].map(x=>`<g transform="translate(${x} -40) rotate(${x/4})"><rect x="-18" y="-24" width="36" height="44" rx="10" fill="#2A1A10" stroke="#120A04" stroke-width="2"/><rect x="-13" y="-19" width="26" height="34" rx="7" fill="#1A0E06"/></g>`).join('')}</g><path d="M-70 -40 Q-70 -60 -50 -60 H50 Q70 -60 70 -40 V20 H-70Z" fill="url(#steel)" stroke="#4A525E" stroke-width="2.5"/><rect x="-46" y="-62" width="36" height="6" rx="3" fill="#2A2E36"/><rect x="10" y="-62" width="36" height="6" rx="3" fill="#2A2E36"/><rect x="60" y="-30" width="14" height="22" rx="4" fill="#2A2E36"/></g>`;
 for(let k=0;k<6;k++){const p=((t-tp)*0.6+k/6)%1; if(t>tp) h+=`<circle cx="${180+Math.sin(k*2+t)*30*(t<tf?1:0.5)+(t<tf?0:80)}" cy="${290-p*200}" r="${14+20*p}" fill="#4A4A4A" opacity="${0.35*(1-p)}" filter="url(#blur5)"/>`;}
 if(t>tf){h+=bust(110,250,0.95,t,{mood:'frown',lid:0.35,light:'warm'}); h+=`<g transform="translate(220 420)">${[0,1].map(k=>`<rect x="${-30+k*24}" y="-20" width="34" height="30" rx="8" fill="#2A1A10" transform="rotate(${k*14})"/>`).join('')}<ellipse cy="14" rx="60" ry="12" fill="#E9EEF3" opacity=".9"/></g>`;}
 h+=at(t,aw('mood','nerves')-0.2,180,575,'😤 EVERY LITTLE THING','#fff','#0B1020',-3,15);
 return finish(scam(180,320,sZ(t,a,A.mood.t1),h))};
SR.anger=t=>{const a=A.anger.t0, ts=aw('anger','snap')-0.15;
 let h=kitchen(t)+`<rect width="360" height="640" fill="#B8302A" opacity="${0.15+0.1*clamp((t-a)/1)}"/>`;
 h+=`<g transform="${sshake(t,ts,0.5,10)}">`+bust(180,250,1.15,t,{mood:'angry',lid:0.2,red:clamp((t-a)/1.2),vein:t>a+0.6,light:'warm'});
 const jump=t>ts?Math.max(0,Math.sin(Math.PI*clamp((t-ts)/0.5)))*60:0;
 h+=`<rect x="0" y="470" width="360" height="170" fill="url(#woodR)"/><rect x="0" y="470" width="360" height="10" fill="#B8865A"/>`;
 h+=`<g transform="translate(270 ${462-jump}) rotate(${jump*0.3})" filter="url(#drop)"><path d="M-26 -50 H26 L22 10 H-22Z" fill="#C8201A" stroke="#7A0A08" stroke-width="2.5"/><path d="M26 -36 q22 0 22 18 q0 18 -24 18" stroke="#C8201A" stroke-width="7" fill="none"/><ellipse cx="0" cy="-48" rx="24" ry="6" fill="#3A1A08"/></g>`;
 if(t>ts+0.2){const sp=clamp((t-ts-0.2)/0.5); for(let k=0;k<7;k++) h+=`<circle cx="${270+(k-3)*14*sp}" cy="${420-40*Math.sin(Math.PI*sp)+k%2*6}" r="${4+3*rnd(k)}" fill="#5A2A0A" opacity="${1-sp*0.3}"/>`; h+=`<ellipse cx="260" cy="478" rx="${60*sp}" ry="8" fill="#5A2A0A" opacity=".8"/>`;}
 const fy=t<ts?lerp(330,440,eio(clamp((t-ts+0.35)/0.35))):440; h+=`<g transform="translate(110 ${fy})" filter="url(#drop)"><path d="M-34 40 L-30 80 H30 L34 40Z" fill="url(#rHood)"/><rect x="-36" y="-34" width="72" height="76" rx="22" fill="url(#rSkin)"/>${[-24,-8,8,24].map(x=>`<path d="M${x-7} -30 Q${x} -38 ${x+7} -30" stroke="#A8684C" stroke-width="2" fill="none"/><path d="M${x} -30 V-6" stroke="#A8684C" stroke-width="1.5" opacity=".6"/>`).join('')}<path d="M-36 4 Q-10 -6 10 10" stroke="#A8684C" stroke-width="3" fill="none"/></g>`;
 if(t>ts) h+=T(150,440,'BAM!',30,'#FFD84A',{st:'#0B1020',sw:5});
 h+=`</g>`+flash2(t,ts,'#FF6A5A');
 h+=at(t,aw('anger','nothing')-0.2,180,575,'💥 OVER NOTHING','#E5322D','#fff',-3,15);
 return finish(h)};
SR.memory=t=>{const a=A.memory.t0, tc=a+1.2;
 let h=`<rect width="360" height="640" fill="#3A3428"/><g filter="url(#blur2)"><rect x="60" y="80" width="170" height="380" fill="#6A4A30" stroke="#3A2414" stroke-width="6"/><circle cx="210" cy="280" r="8" fill="#C8A040"/><rect x="80" y="100" width="130" height="150" rx="4" fill="#5A3A22"/></g>`;
 const door=clamp((t-a)/1.0); h+=`<rect x="60" y="80" width="${170*(1-eo(door))}" height="380" fill="#D8C8A8" opacity=".7"/>`;
 if(t<tc) h+=`<g opacity="${1-door}"><path d="M120 460 Q130 300 150 260 Q190 250 200 300 L210 460Z" fill="#2A303A"/><rect x="150" y="300" width="50" height="80" rx="10" fill="#2A5AA8"/></g>`;
 h+=flash2(t,tc,'#000');
 // cabinet with keys + wallet (camera pans)
 const pan=eio(clamp((t-tc)/0.8)); let c=`<rect x="200" y="380" width="200" height="120" fill="url(#woodR)"/><rect x="200" y="372" width="200" height="12" fill="#B8865A"/>`;
 c+=`<g transform="translate(250 364)" filter="url(#drop)"><circle r="10" fill="none" stroke="#C8C8D0" stroke-width="4"/><path d="M8 4 L40 12 L40 18 L34 18 L34 14 L28 14 L28 18 L8 10Z" fill="#C8C8D0" stroke="#7A7A84" stroke-width="1.5"/></g><g transform="translate(320 362)" filter="url(#drop)"><rect x="-26" y="-14" width="52" height="28" rx="6" fill="#4A2A1A" stroke="#2A160A" stroke-width="2"/><rect x="6" y="-10" width="20" height="20" rx="4" fill="#5A3624"/></g>`;
 h+=`<g transform="translate(${-120*pan} ${-60*pan}) scale(${1+0.5*pan})" style="transform-origin:300px 380px">${c}</g>`;
 if(t>tc+0.8) h+=`<g opacity="${pop(t,tc+0.8,0.3)}">${T(300,250,'?',90,'#FFD84A',{st:'#0B1020',sw:6})}</g>`;
 h+=at(t,aw('memory','little')-0.2,180,575,'🔑 KEYS? 👛 WALLET?','#fff','#0B1020',-3,15);
 return finish(h)};
SR.focus=t=>{const a=A.focus.t0; let h=`<rect width="360" height="640" fill="#070B18"/>`;
 h+=`<g filter="url(#blur5)">${[0,1,2,3,4].map(i=>`<circle cx="${40+70*i}" cy="${120+40*rnd(i)}" r="${8+8*rnd(i+3)}" fill="#FFD88A" opacity=".25"/>`).join('')}</g>`;
 const lookR=Math.sin(t*5)>0?1:-1;
 h+=bust(180,270,1.0,t,{mood:'frown',lid:0.4,look:lookR,light:'phone'});
 h+=`<rect x="0" y="420" width="360" height="220" fill="#2A1E16"/><rect x="0" y="420" width="360" height="8" fill="#5A3E2A"/>`;
 // laptop
 h+=`<g transform="translate(110 420)"><path d="M-80 0 L-64 -90 H64 L80 0Z" fill="#2A2E36"/><path d="M-60 -6 L-50 -84 H50 L60 -6Z" fill="#9FC8FF"/><g opacity=".6">${[0,1,2,3].map(k=>`<rect x="-40" y="${-74+k*16}" width="${60-12*k}" height="6" rx="2" fill="#2A4A8A"/>`).join('')}</g><rect x="-90" y="0" width="180" height="10" rx="3" fill="#4A4E58"/></g>`;
 // phone buzzing
 const bz=Math.sin(t*60)*(Math.sin(t*3)>0?3:0); h+=`<g transform="translate(${270+bz} 440) rotate(${-70})">${phoneR(0,0,0.6,0,`<rect x="-24" y="-40" width="48" height="16" rx="4" fill="#fff" opacity=".8"/><rect x="-24" y="-18" width="48" height="16" rx="4" fill="#fff" opacity=".6"/>`,{bg:'#2A5A3A'})}</g>`;
 if(Math.sin(t*3)>0) h+=`<path d="M300 400 q8 -8 0 -16 M310 404 q12 -12 0 -24" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>`;
 h+=`<g transform="translate(300 470)"><rect x="-30" y="-14" width="60" height="14" fill="#B8201A"/><rect x="-26" y="-28" width="54" height="14" fill="#8A1410"/></g><g transform="translate(40 466)"><path d="M-14 -24 H14 L12 0 H-12Z" fill="#C8201A"/></g>`;
 h+=`<g opacity="${clamp(Math.sin(t*5)*2)}">${T(lookR>0?300:70,230,lookR>0?'📱':'💻',30,'#fff')}</g>`;
 h+=at(t,aw('focus','jumping')-0.2,180,575,'💻 ↔️ 📱 ↔️ 💻','#fff','#0B1020',-3,15);
 return finish(scam(180,330,sZ(t,a,A.focus.t1,0.14),h))};
SR.sad=t=>{const a=A.sad.t0; let h=`<rect width="360" height="640" fill="#0A1428"/><g filter="url(#blur5)">${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${20+34*i}" y="${200-100*rnd(i)}" width="26" height="${300}" fill="#1A2440"/><circle cx="${30+34*i}" cy="${220+60*rnd(i+3)}" r="4" fill="#FFD88A" opacity=".6"/>`).join('')}</g>`;
 for(let i=0;i<40;i++){const p=(t*0.8+rnd(i))%1; h+=`<path d="M${360*rnd(i+7)} ${p*640} l-3 18" stroke="#9FC8FF" stroke-width="1.5" opacity=".5"/>`;}
 for(let i=0;i<14;i++){const p=(t*0.15+rnd(i+20))%1; h+=`<path d="M${30+300*rnd(i+11)} ${60+p*400} q2 10 0 18" stroke="#CFE4FF" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>`;}
 h+=`<rect x="0" y="0" width="360" height="640" fill="#0A1428" opacity=".25"/><rect x="0" y="0" width="18" height="640" fill="#1A1E28"/><rect x="342" y="0" width="18" height="640" fill="#1A1E28"/><rect x="0" y="420" width="360" height="220" fill="#2A3448"/>`;
 h+=bust(180,300,0.95,t,{mood:'sad',lid:0.55,look:-0.4,dark:0.1});
 h+=`<g transform="translate(180 430)" filter="url(#drop)"><path d="M-70 -50 Q0 -70 70 -50 Q84 0 70 50 Q0 66 -70 50 Q-84 0 -70 -50Z" fill="#B8201A" stroke="#6A0A08" stroke-width="3"/><path d="M-50 -30 Q0 -40 50 -30" stroke="#E5322D" stroke-width="4" fill="none" opacity=".6"/></g>`+rhand(110,430,0.7,40,{})+rhand(250,430,0.7,-40,{});
 h+=at(t,aw('sad','anything')-0.2,180,575,'🌧️ NO ENERGY FOR ANYTHING','#3E5A8A','#fff',-3,14);
 return finish(scam(180,320,sZ(t,a,A.sad.t1,0.1),h))};
SR.tired=t=>{const a=A.tired.t0, tr=aw('tired','recharge')-0.4, ts=aw('tired','seven')-0.2;
 let h=bedroom(t,{dawn:1});
 h+=bust(150,290,0.95,t,{mood:t<tr?'yawn':'calm',lid:0.6,light:'warm',bags:2});
 if(t<tr) h+=rhand(80,330,0.75,30,{});
 h+=`<path d="M-20 420 Q180 396 380 414 V640 H-20Z" fill="#E9DCCA"/>`+clock(290,170,0.5,'6:00');
 // brain battery
 const lv=0.14; const kb=pop(t,a+0.8,0.3); if(kb>0) h+=`<g opacity="${kb}" transform="translate(280 330)" filter="url(#drop)"><rect x="-50" y="-26" width="100" height="52" rx="10" fill="#14161C" stroke="#fff" stroke-width="3"/><rect x="50" y="-10" width="8" height="20" rx="2" fill="#fff"/><rect x="-44" y="-20" width="${88*lv}" height="40" rx="5" fill="#E5322D" opacity="${0.6+0.4*Math.sin(t*8)}"/>${T(10,8,'🧠 14%',16,'#fff')}</g>`;
 if(t>ts){const k=pop(t,ts,0.35); h+=`<g opacity="${k}" transform="translate(180 220) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-110" y="-34" width="220" height="68" rx="16" fill="#2FA866" stroke="#0B1020" stroke-width="3"/>${T(0,-6,'ADULTS NEED',14,'#fff')}${T(0,20,'7+ HOURS 😴',22,'#fff')}</g>`;}
 h+=at(t,aw('tired','recharge')-0.2,180,575,'🔋 NO TIME TO RECHARGE','#fff','#0B1020',-3,15);
 return finish(scam(180,320,sZ(t,a,A.tired.t1,0.1),h))};
SR.end=t=>{const a=A.end.t0, tl=aw('end','like')-0.15, tc=aw('end','comment')-0.15, tsd=aw('end','send')-0.15, tsb=aw('end','subscribe')-0.15;
 let h=bedroom(t)+`<rect width="360" height="640" fill="#000" opacity=".25"/>`;
 // big phone in hand with comments
 let inner=`<rect x="-30" y="-60" width="60" height="14" fill="#0B1020"/>${T(0,-50,'💬 Comments',6,'#fff')}`;
 const C=[['night_owl_jay','2:47 AM 💀'],['sarah.k','3:15... every night 😭'],['mike_77','why is this me']]; C.forEach((c,i)=>{const k=pop(t,tc+0.2+i*0.35,0.25); if(k>0) inner+=`<g opacity="${k}"><circle cx="-22" cy="${-34+i*24}" r="5" fill="${['#3E8EDE','#E5322D','#2FA866'][i]}"/>${T(-14,-36+i*24,c[0],4.2,'#AEB8C4',{a:'start',w:700})}${T(-14,-29+i*24,c[1],5.2,'#fff',{a:'start'})}</g>`;});
 h+=`<g transform="translate(180 ${300+10*Math.sin(t*1.5)})">${phoneR(0,0,2.1,-4,inner,{bg:'#14182A'})}</g>`+rhand(200,470,1.3,-8,{});
 // like / comment / subscribe buttons
 const B=[[tl,'👍 LIKE','#3E8EDE',70],[tc,'💬 COMMENT','#FFD84A',180],[tsb,'SUBSCRIBE 🔔','#E5322D',290]];
 B.forEach((b,i)=>{const k=pop(t,b[0],0.3); if(k<=0) return; const press=t>b[0]+0.35&&t<b[0]+0.6?0.9:1; h+=`<g opacity="${k}" transform="translate(${b[3]} 160) scale(${(0.6+0.4*eob(k))*press})" filter="url(#drop)"><rect x="-54" y="-20" width="108" height="40" rx="14" fill="${b[2]}" stroke="#0B1020" stroke-width="3"/>${T(0,6,b[1],13,i===1?'#0B1020':'#fff')}</g>`;});
 h+=at(t,tsd,180,575,'🦉 SEND TO YOUR NIGHT OWL FRIEND','#FFD84A','#0B1020',-3,13);
 return finish(h)};
// ---------- hook into fastshort ----------
const _slSetup=window.setup; window.setup=function(d){_slSetup(d); if(!d.scenes.some(s=>s.act==='anger')) return;
 RH=RH_SLEEP; for(const k in R) delete R[k]; Object.assign(R,SR);
 const v=$('#v defs'); if(v&&!v.dataset.sl){v.dataset.sl=1; v.insertAdjacentHTML('beforeend',sdefs());}
 const st=document.createElement('style'); st.textContent='#head b{background:#9FC8FF;color:#0B1020}#head b.r{background:#E5322D;color:#fff}#sub .e{color:#9FC8FF}#logo{border-color:#9FC8FF}'; document.head.appendChild(st);
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: CDC — About Sleep (about 1 in 3 U.S. adults don\'t get enough sleep; adults need 7+ hours); NIH NHLBI — Sleep Deprivation and Deficiency (mood, irritability, memory, attention); American Academy of Sleep Medicine & Sleep Research Society consensus (2015).';};
