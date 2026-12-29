// ===== Five alarms Short (XRAY LAB) =====
const RH_ALARM={hook:'*5* ALARMS? ⏰',waves:'*SLEEP INERTIA* 🌫️',five:'**×5** WAKE-UPS',auto:'*AUTOPILOT* 🤖',late:'"IT NEVER RANG!" 😤',heart:'MORNING *MOOD* 😡',sound:'*BEEP* VS *MELODY*',fix:'THE *FIX* ✅',end:''};
const ALR={};
const ATIMES=['6:00','6:05','6:10','6:15','6:20'];
// phone with alarm list. on: array of booleans; o.hl index highlighted
function alist(x,y,s,t,on,o={}){let inner=`<rect x="-30" y="-60" width="60" height="14" fill="#0B1020"/>${T(0,-50,'⏰ Alarms',6,'#fff')}`;
 ATIMES.forEach((tm,i)=>{const yy=-38+i*19, v=on[i]; inner+=`<rect x="-27" y="${yy-7}" width="54" height="16" rx="4" fill="${o.hl===i?'#2A3A6A':'#1A2036'}"/>${T(-24,yy+4,tm,8,v?'#fff':'#6A7088',{a:'start'})}<rect x="10" y="${yy-4}" width="14" height="8" rx="4" fill="${v?'#2FA866':'#4A5068'}"/><circle cx="${v?20:14}" cy="${yy}" r="3.2" fill="#fff"/>`;});
 return `<g transform="translate(${x} ${y})">${phoneR(0,0,s,o.rot||0,inner,{bg:'#14182A'})}</g>`}
function aring(x,y,s,t,col='#E5322D'){let h='';for(let k=0;k<3;k++){const p=(t*1.6+k/3)%1; h+=`<circle cx="${x}" cy="${y}" r="${s*(20+40*p)}" fill="none" stroke="${col}" stroke-width="3" opacity="${1-p}"/>`;} return h}
function meter(x,y,lbl,v,col){return `<g transform="translate(${x} ${y})" filter="url(#drop)"><rect x="-110" y="-26" width="220" height="52" rx="12" fill="#14161C" stroke="#fff" stroke-width="2"/>${T(-96,-6,lbl,11,'#fff',{a:'start'})}${T(96,-6,Math.round(v*100)+'%',13,col,{a:'end'})}<rect x="-96" y="4" width="192" height="12" rx="6" fill="#2A2E36"/><rect x="-96" y="4" width="${192*clamp(v)}" height="12" rx="6" fill="${col}"/></g>`}
function stars(x,y,t){let h='';for(let k=0;k<5;k++){const a=t*4+k*1.256; h+=T(x+Math.cos(a)*40,y+Math.sin(a)*12,'⭐',14,'#FFD84A',{w:400});} return h}
function asleeper(t,o){return sleeper(t,o).replace(/#2E52A0/g,'url(#aCheck)').replace(/#5A7AC8/g,'#E05058')}
function aSleeve(){return `<path d="M-215 -41 C-150 -45 -80 -37 -18 -30 Q-8 -29 -8 -20 L-8 22 Q-8 31 -18 31 C-80 37 -150 45 -215 43Z" fill="url(#aSlv)"/><path d="M-200 -30 C-140 -33 -80 -27 -30 -21" stroke="#fff" stroke-width="4" opacity=".18" fill="none" stroke-linecap="round"/><path d="M-120 -8 q20 6 40 0 M-170 10 q24 6 46 -2" stroke="#4A525E" stroke-width="2" fill="none" opacity=".6"/><rect x="-26" y="-31" width="18" height="62" rx="7" fill="#5E6672"/><path d="M-22 -26 V26 M-16 -26 V26" stroke="#4A525E" stroke-width="1.4" opacity=".7"/>`}
// arm coming out from under the duvet at the shoulder (bx,by)
function finger(x,y,rot,sz=40){return `<g transform="translate(${x} ${y+sz*0.55})" filter="url(#drop)">${T(0,sz*0.35,'☝️',sz,'#fff',{w:400})}</g>`}
function duvArm(bx,by,rot,s,t){const L=(215+70)*s, r=rot*Math.PI/180; return finger(bx+L*Math.cos(r),by+L*Math.sin(r),rot)}
function tapFx(x,y,t,t0){const p=clamp((t-t0)/0.5); if(p<=0||p>=1) return ''; return `<circle cx="${x}" cy="${y}" r="${6+26*p}" fill="none" stroke="#fff" stroke-width="3" opacity="${1-p}"/><circle cx="${x}" cy="${y}" r="9" fill="#fff" opacity="${0.6*(1-p)}"/>`}
const aEmo=h=>h.replace(/(\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)/gu,'<tspan font-style="normal">$1</tspan>');
const afin=h=>aEmo(h.includes('url(#aCheck)')?h+'<rect y="400" width="360" height="240" fill="url(#aShade)"/>':h)+svign()+grain();
// ---------- scenes ----------
ALR.hook=t=>{const a=A.hook.t0, tw=aw('hook','wrecked')-0.4;
 if(t<tw){let h=bedroom(t)+asleeper(t,{zz:0});
  const n=Math.min(5,Math.floor((t-a)/0.35)+1); const on=ATIMES.map((_,i)=>i<n);
  h+=alist(255,250,1.75,t,on,{rot:-6})+duvArm(160,335,lerp(30,-12,eio(clamp((t-a-0.3)/1.0))),0.42,t);
  return afin(h);}
 let h=bedroom(t)+bust(180,300,1.05,t,{mood:'frown',lid:0.65,bags:2.5,light:'phone'});
 const k=pop(t,tw,0.3); h+=stamp(180,190,'WRECKED','#E5322D',k,-8,24);
 if(t>tw+0.5) h+=`<path d="M130 175 l14 14 l-8 6 l14 16 M230 180 l-12 16 l8 4 l-10 18" stroke="#fff" stroke-width="3" fill="none"/>`;
 return afin(h)};
ALR.waves=t=>{const a=A.waves.t0, ty=aw('waves','yanked')-0.3, tf=aw('waves','fog')-0.3, ti=aw('waves','inertia')-0.4;
 if(t<tf){let h=`<rect width="360" height="640" fill="#060C24"/><circle cx="290" cy="190" r="34" fill="#F2F4E0" filter="url(#glow2)"/><circle cx="278" cy="182" r="7" fill="#D8DCC8"/>`;
  // sleep waves graph
  let p='M0 260'; for(let x=0;x<=360;x+=6){const yy=320+70*Math.sin(x/60-t*0.8); p+=` L${x} ${yy}`;} p+=' V640 H0Z';
  h+=`<path d="${p}" fill="#1E3A8A" opacity=".9"/>`; let p2='M0 300'; for(let x=0;x<=360;x+=6) p2+=` L${x} ${360+60*Math.sin(x/50-t*1.1+1)}`; p2+=' V640 H0Z'; h+=`<path d="${p2}" fill="#2E52A0"/>`;
  h+=T(50,250,'LIGHT ☁️',14,'#9FC8FF',{st:'#0B1020',sw:3})+T(70,440,'DEEP 🌊',14,'#5A8AE8',{st:'#0B1020',sw:3});
  const pull=t>ty?eio(clamp((t-ty)/0.7)):0, by=lerp(420,260,pull);
  h+=`<g transform="translate(200 ${by+Math.sin(t*2)*6})"><rect x="-50" y="-10" width="100" height="22" rx="6" fill="#E9EEF3"/><rect x="-50" y="2" width="100" height="16" rx="4" fill="#C8202A"/><ellipse cx="-34" cy="-10" rx="16" ry="8" fill="#fff"/>${T(-30,-14,'😴',14,'#fff')}</g>`;
  if(t>ty-0.3){h+=`<path d="M200 0 V${by-30}" stroke="#AEB8C4" stroke-width="2.5"/><path d="M200 ${by-30} q0 14 -10 14" stroke="#AEB8C4" stroke-width="3" fill="none"/>${T(214,by-44,'🔔',22,'#fff',{w:400})}`+aring(214,by-50,0.6,t);}
  return afin(h);}
 let h=bedroom(t)+bust(180,300,1.0,t,{mood:'shock',lid:0.5,bags:2,look:Math.sin(t*3)})+stars(180,200,t);
 for(let k=0;k<6;k++){const q=(t*0.3+k/6)%1; h+=`<ellipse cx="${40+k*56+Math.sin(t+k)*10}" cy="${230+40*Math.sin(k)}" rx="${50+20*q}" ry="22" fill="#C8D0E0" opacity="${0.25*(1-Math.abs(q-0.5)*2)}" filter="url(#blur5)"/>`;}
 if(t>ti) h+=at(t,ti,180,575,'🌫️ SLEEP INERTIA = MORNING FOG','#9FC8FF','#0B1020',-3,14);
 return afin(h)};
ALR.five=t=>{const a=A.five.t0, tb=aw('five','boom')-0.2, tz=aw('five','zero')-0.4;
 let h=bedroom(t);
 const per=(A.five.t1-a)/5, idx=Math.min(4,Math.floor((t-a)/per)), lt=(t-a)-idx*per;
 const v=t>tz?0.02:Math.min(0.45,lt*0.35);
 h+=asleeper(t,{zz:0,mood:idx>=3?'sad':'frown',lid:0.6+idx*0.08});
 const ringing=lt<0.45;
 const on=ATIMES.map((_,i)=>i>idx); h+=`<g transform="translate(${ringing?Math.sin(t*60)*3:0} 0)">${alist(285,280,1.3,t,on,{hl:idx})}</g>`;
 if(ringing) h+=aring(285,280,1.1,t)+T(285,180,ATIMES[idx]+' 🔔',18,'#FFD84A',{st:'#0B1020',sw:4});
 const sl=lt<0.45?0:clamp((lt-0.45)/0.25); const back=clamp((lt-0.9)/0.3); h+=duvArm(160,335,lt<0.45?8:lerp(lerp(8,-20,eio(sl)),8,eio(back)),0.42,t)+(lt>0.6&&lt<0.8?T(285,250,'SLAP!',16,'#fff',{st:'#E5322D',sw:4}):'');
 h+=T(70,180,'×'+(idx+1),30,'#E5322D',{st:'#fff',sw:4});
 h+=meter(180,445,'🧠 BRAIN ONLINE',v,v<0.15?'#E5322D':'#FFB02A');
 return afin(h)};
ALR.auto=t=>{const a=A.auto.t0, tf=aw('auto','forget')-0.3, tp=aw('auto','autopilot')-0.4;
 let h=bedroom(t)+asleeper(t,{});
 // brain fried egg thought
 if(t<tf+0.8){h+=`<g transform="translate(110 180)" filter="url(#drop)"><ellipse rx="52" ry="34" fill="#fff"/><circle cx="-14" cy="34" r="8" fill="#fff"/><circle cx="-24" cy="50" r="5" fill="#fff"/><path d="M-36 0 Q-30 -24 -4 -22 Q26 -28 34 -4 Q40 18 10 20 Q-20 26 -36 0Z" fill="#FFF8E8" stroke="#E8DCC0" stroke-width="2"/><circle cx="0" cy="-2" r="12" fill="#FFC02A"/><circle cx="-4" cy="-6" r="3" fill="#fff" opacity=".6"/></g>${T(110,236,'🧠 = 🍳',12,'#fff',{st:'#0B1020',sw:3})}`;}
 const tapP=clamp((t-a-0.4)/0.6);
 h+=alist(280,250,1.4,t,[false,false,t<tp,t<tp,t<tp],{hl:2})+duvArm(160,335,lerp(20,-34,eo(tapP>0.5?1-tapP:tapP*2)),0.42,t);
 if(t>tf){const k=pop(t,tf,0.25)*Math.max(0,1-(t-tf-0.6)/0.6); if(k>0) h+=`<g opacity="${k}">${bub(t,tf,230,160,'Snoozed till 6:15 💭',{sz:12})}</g>`;}
 if(t>tp){h+=at(t,tp,180,575,'🤖 SWITCHED OFF ON AUTOPILOT','#9FC8FF','#0B1020',-3,13); h+=`<g transform="translate(100 200)" opacity="${pop(t,tp+0.15,0.3)}" filter="url(#drop)"><rect x="-56" y="-22" width="112" height="44" rx="10" fill="#14161C" stroke="#E5322D" stroke-width="3"/>${T(0,9,'8:47 😱',22,'#E5322D')}</g>`;}
 return afin(h)};
ALR.late=t=>{const a=A.late.t0; let h=bedroom(t,{dawn:1})+bust(150,320,0.95,t,{mood:'angry',lid:0.2,red:0.4});
 h+=bub(t,a+0.2,140,190,'It NEVER rang! 😤',{sz:13});
 // replay inset
 const k=pop(t,a+0.8,0.3); if(k>0){h+=`<g opacity="${k}" transform="translate(270 360)" filter="url(#drop)"><rect x="-80" y="-60" width="160" height="120" rx="10" fill="#0A0E1A" stroke="#fff" stroke-width="2"/><clipPath id="rpl"><rect x="-78" y="-58" width="156" height="116" rx="8"/></clipPath><g clip-path="url(#rpl)">${alist(30,0,0.8,t,[false,false,false,false,true])}${finger(8+10*Math.sin(t*4),14,-14,26)}</g><circle cx="-62" cy="-44" r="5" fill="#E5322D" opacity="${Math.sin(t*6)>0?1:0.2}"/>${T(-40,-40,'REPLAY 6:20',9,'#fff',{a:'start'})}</g>`;}
 return afin(h+at(t,a+0.9,180,575,'📼 IT DID. YOU TURNED IT OFF.','#E5322D','#fff',-3,13))};
ALR.heart=t=>{const a=A.heart.t0, tr=aw('heart','races')-0.3, tl=aw('heart','last')-0.6, tg=aw('heart','good')-0.3;
 let h=`<rect width="360" height="640" fill="#060C24"/>`;
 if(t<tl){h+=gbody(180,330,0.95,{col:'#5AA8F0'}); const b=1+0.18*Math.max(0,Math.sin(t*(t>tr?16:8)));
  h+=`<g transform="translate(192 230) scale(${b})" filter="url(#glow2)"><path d="M0 12 C-24 -4 -22 -24 -8 -24 C-2 -24 0 -18 0 -16 C0 -18 2 -24 8 -24 C22 -24 24 -4 0 12Z" fill="#E5322D"/></g>`;
  let e='M20 470'; for(let x=20;x<=340;x+=4){const ph=((x+t*(t>tr?260:120))%80); const yy=ph<6?470-34:ph<10?470+20:470; e+=` L${x} ${yy}`;} h+=`<path d="${e}" stroke="#2FA866" stroke-width="3" fill="none" filter="url(#glow2)"/>`;
  h+=`<g transform="translate(70 170)" opacity="${pop(t,a+0.3,0.3)}">${T(0,0,'😱 ⏰',28,'#fff',{w:400})}</g>`;
  return afin(h+(t>tr?at(t,tr,180,575,'💓 HEART RACES · BP JUMPS','#E5322D','#fff',-3,14):''));}
 if(t<tg){h+=nbrain(180,300,1.6,t);
  h+=`<path d="M-60 10 Q-70 -40 -30 -52 Q-20 -54 -14 -50 Q-30 -10 -40 40 Q-60 40 -60 10Z" transform="translate(180 300) scale(1.6)" fill="#6A6E78" opacity=".85"/>`;
  const P=[['👟 MOVEMENT',0],['👁️ VISION',0.3],['👂 HEARING',0.6]]; P.forEach((p,i)=>{const k=pop(t,tl+p[1],0.25); h+=`<g opacity="${k}">${T(65+i*115,395,'✅ '+p[0],10,'#2FA866',{st:'#0B1020',sw:3})}</g>`;});
  h+=`<g opacity="${pop(t,tl+1,0.3)}">${T(70,175,'❌ CALM ZONE',12,'#E5322D',{st:'#0B1020',sw:3})}<path d="M70 182 L85 225" stroke="#E5322D" stroke-width="2.5"/></g>`;
  h+=meter(180,440,'🧘 EMOTION CONTROL',0.01+0.02*clamp((t-tl)/1.5),'#E5322D');
  return afin(h);}
 h=kitchen(t)+bust(130,320,0.95,t,{mood:'angry',lid:0.35,red:0.5,bags:2});
 h+=`<g transform="translate(290 400)">${T(0,0,'☕',40,'#fff',{w:400})}</g>`+bub(t,tg,270,250,'Good morning! ☀️',{sz:13});
 if(t>tg+0.7) h+=T(110,190,'GRRR!',26,'#fff',{st:'#E5322D',sw:5});
 return afin(h)};
ALR.sound=t=>{const a=A.sound.t0, tm=aw('sound','melody')-0.3;
 let h=`<rect width="360" height="640" fill="#0A1028"/><rect x="0" y="0" width="180" height="640" fill="#2A0A14" opacity=".6"/><rect x="180" y="0" width="180" height="640" fill="#0A2A1A" opacity=".6"/><path d="M180 140 V460" stroke="#fff" stroke-width="2" opacity=".5"/>`;
 h+=T(90,170,'📢 BEEP',18,'#E5322D',{st:'#0B1020',sw:4})+T(270,170,'🎵 MELODY',18,'#2FA866',{st:'#0B1020',sw:4});
 h+=bust(90,330,0.6,t,{mood:'frown',lid:0.65,bags:2.5})+bust(270,330,0.6,t,{mood:'calm',lid:0.15});
 for(let k=0;k<3;k++){const p=(t*1.8+k/3)%1; h+=`<path d="M${50-p*20} ${230-p*20} l10 -10 l-6 0 l10 -10" stroke="#E5322D" stroke-width="3" fill="none" opacity="${1-p}"/><path d="M${130+p*20} ${230-p*20} l-10 -10 l6 0 l-10 -10" stroke="#E5322D" stroke-width="3" fill="none" opacity="${1-p}"/>`;
  h+=T(240+30*k+Math.sin(t*3+k)*6,230-((t*30+k*20)%40),'♪',18,'#7CFF6B',{w:400});}
 h+=`<g transform="translate(90 250)" opacity="${pop(t,a+0.6,0.3)}">${''}</g>`;
 if(t>tm) h+=meter(90,440,'GROGGY',0.8,'#E5322D').replace('translate(90 440)','translate(90 440) scale(.75)')+meter(270,440,'GROGGY',0.4,'#2FA866').replace('translate(270 440)','translate(270 440) scale(.75)');
 return afin(h+at(t,a+0.5,180,575,'🔬 1 STUDY: MELODY = LESS GROGGY','#2FA866','#fff',-3,13))};
ALR.fix=t=>{const a=A.fix.t0, t2=aw('fix','phone')-0.3, t3=aw('fix','swap')-0.3;
 let h=bedroom(t,{dawn:1});
 const step=t<t2?1:t<t3?2:3;
 h+=`<g transform="translate(60 180)" filter="url(#drop)"><circle r="30" fill="#2FA866" stroke="#fff" stroke-width="3"/>${T(0,12,String(step),32,'#fff')}</g>`;
 if(step===1){const n=Math.min(4,Math.floor((t-a-0.5)/0.3)); h+=alist(220,320,1.8,t,ATIMES.map((_,i)=>i===4||i>=n));
  return afin(h+at(t,a+0.6,180,575,'1️⃣ ONE ALARM · REAL WAKE-UP TIME','#2FA866','#fff',-3,13));}
 if(step===2){const p=eio(clamp((t-t2)/0.9)); h+=`<rect x="250" y="330" width="100" height="10" fill="#8A5A34"/><rect x="250" y="340" width="10" height="120" fill="#6A4424"/><rect x="340" y="340" width="10" height="120" fill="#6A4424"/>`;
  h+=bust(110,330,0.75,t,{mood:'calm',lid:0.3})+`<g transform="translate(${lerp(170,300,p)} ${lerp(380,300,p)})">${phoneR(0,0,0.5,0,'',{bg:'#2A5AA8'})}</g>`;
  h+=T(230,250,'➡️ ACROSS THE ROOM',13,'#fff',{st:'#0B1020',sw:3});
  return afin(h+at(t,t2+0.3,180,575,'2️⃣ PHONE ACROSS THE ROOM','#2FA866','#fff',-3,14));}
 const sw=clamp((t-t3-0.4)/0.4); let inner=`<rect x="-30" y="-60" width="60" height="14" fill="#0B1020"/>${T(0,-50,'🔔 Alarm sound',5.5,'#fff')}`;
 [['📢 Beep',0],['🎵 Melody',1]].forEach((r,i)=>{const sel=(i===1)===(sw>0.5); inner+=`<rect x="-27" y="${-34+i*22}" width="54" height="18" rx="4" fill="${sel?'#2FA866':'#1A2036'}"/>${T(-22,-22+i*22,r[0],7,'#fff',{a:'start'})}${sel?T(20,-22+i*22,'✓',8,'#fff'):''}`;});
 h+=`<g transform="translate(200 270)">${phoneR(0,0,1.9,0,inner,{bg:'#14182A'})}</g>`+tapFx(200,270,t,t3+0.3)+finger(lerp(150,205,eio(clamp((t-t3)/0.3))),lerp(330,262,eio(clamp((t-t3)/0.3))),-60);
 return afin(h+at(t,t3+0.3,180,575,'3️⃣ A SONG YOU LOVE INSTEAD OF A BEEP','#2FA866','#fff',-3,12))};
ALR.end=t=>{const tl=aw('end','like')-0.15, tc=aw('end','comment')-0.15, tsd=aw('end','send')-0.15, tsb=aw('end','subscribe')-0.15;
 let h=bedroom(t,{dawn:1});
 const hide=1-clamp((t-aw('end','more')-0.15)/0.3);
 let inner=`<rect x="-30" y="-60" width="60" height="14" fill="#0B1020"/>${T(0,-50,'💬 Comments',6,'#fff')}`;
 const C=[['sleepy.sam','7 alarms and still late 💀'],['kate_m','"it never rang" — me daily'],['leo.b','sending to my roommate']]; C.forEach((c,i)=>{const k=pop(t,tc+0.2+i*0.35,0.25); if(k>0) inner+=`<g opacity="${k}"><circle cx="-22" cy="${-34+i*24}" r="5" fill="${['#E5322D','#9A3FE0','#2FA866'][i]}"/>${T(-14,-36+i*24,c[0],4.2,'#AEB8C4',{a:'start',w:700})}${T(-14,-29+i*24,c[1],4.4,'#fff',{a:'start'})}</g>`;});
 h+=`<g opacity="${hide}"><g transform="translate(180 ${300+10*Math.sin(t*1.5)})">${phoneR(0,0,2.1,-4,inner,{bg:'#14182A'})}</g></g>`;
 const B=[[tl,'👍 LIKE','#3E8EDE',70],[tc,'💬 COMMENT','#FFD84A',180],[tsb,'SUBSCRIBE 🔔','#E5322D',290]];
 B.forEach((b,i)=>{const k=pop(t,b[0],0.3)*hide; if(k<=0) return; const pr=t>b[0]+0.35&&t<b[0]+0.6?0.9:1; h+=`<g opacity="${k}" transform="translate(${b[3]} 160) scale(${(0.6+0.4*eob(k))*pr})" filter="url(#drop)"><rect x="-54" y="-20" width="108" height="40" rx="14" fill="${b[2]}" stroke="#0B1020" stroke-width="3"/>${T(0,6,b[1],13,i===1?'#0B1020':'#fff')}</g>`;});
 return afin(h+(hide>0?`<g opacity="${hide}">${at(t,tsd,180,575,'📤 SEND TO YOUR SNOOZE FRIEND','#E5322D','#fff',-3,13)}</g>`:''))};
// ---------- hook into fastshort ----------
const _alrmSetup=window.setup; window.setup=function(d){_alrmSetup(d); if(!d.scenes.some(s=>s.act==='auto')) return;
 RH=RH_ALARM; for(const k in R) delete R[k]; Object.assign(R,ALR);
 const v=$('#v defs'); if(v&&!v.dataset.al){v.dataset.al=1; v.insertAdjacentHTML('beforeend',sdefs()+gdefs()+ndefs()+'<pattern id="aCheck" patternUnits="userSpaceOnUse" width="34" height="34"><rect width="34" height="34" fill="#C41E28"/><rect y="15" width="34" height="4" fill="#F6E6E6" opacity=".85"/><rect x="15" width="4" height="34" fill="#F6E6E6" opacity=".85"/></pattern><linearGradient id="aShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1020" stop-opacity="0"/><stop offset=".4" stop-color="#0B1020" stop-opacity=".55"/><stop offset="1" stop-color="#0B1020" stop-opacity=".75"/></linearGradient><linearGradient id="aSlv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A2AAB6"/><stop offset=".6" stop-color="#7A828E"/><stop offset="1" stop-color="#56606C"/></linearGradient>');}
 const st=document.createElement('style'); st.textContent='#head b{background:#FFD84A;color:#0B1020}#head b.r{background:#E5322D;color:#fff}#sub .e{color:#FFD84A}#logo{border-color:#FFD84A}'; document.head.appendChild(st);
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: Sleep Foundation — Sleep Inertia; Balkin et al., Brain 2002 (brain regions reactivate in stages after waking); McFarlane et al., PLOS ONE 2020 (melodic alarms and reduced grogginess); Sundelin et al., J Sleep Res 2023 (snoozing effects are debated).';};
