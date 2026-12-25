// ===== Alcohol: 3 stages Short (XRAY LAB, warm room + bar) =====
const RH_ALC={hook:'ALCOHOL<br>*3 STAGES* 🧠',stage1:'STAGE 1<br>*BRAKES OFF*',stage2:'STAGE 2<br>*BALANCE OFF*',liver:'YOUR LIVER<br>*1 DRINK / HOUR*',stage3:'STAGE 3<br>**DANGER**',help:'**CALL 911** 🚑',hangover:'HANGOVER<br>*DRINK WATER* 💧',end:''};
const AR={};
const ALEX={skin:'light',hair:'wavy',hairCol:'#6A4020',beard:0,stubble:1,browCol:'#4A2A14',top:'teal',eyeCol:'#3E8E4A',real:1,pants:'#3A4A5E',pants2:'#2A3646',shoe:'#F4F7FA'};
function adefs(){return `<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2D9B4"/><stop offset="1" stop-color="#E2BC8A"/></linearGradient>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B57A44"/><stop offset="1" stop-color="#7A4A22"/></linearGradient>
<linearGradient id="barW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2214"/><stop offset="1" stop-color="#1E120A"/></linearGradient>
<linearGradient id="amber" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8A040"/><stop offset="1" stop-color="#A8601A"/></linearGradient>
<radialGradient id="brainG" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFC6D2"/><stop offset=".7" stop-color="#F28AA6"/><stop offset="1" stop-color="#C85A7A"/></radialGradient>
<radialGradient id="livG" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#C8584A"/><stop offset="1" stop-color="#6A1E1A"/></radialGradient>
<radialGradient id="xr" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#173A5E"/><stop offset="1" stop-color="#050B18"/></radialGradient>
<filter id="glwP" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`}
// ---------- backgrounds ----------
function wroom(t,o={}){const ty=o.ty||430; let h=`<rect width="360" height="640" fill="url(#wall)"/><g filter="url(#blurBg)">`;
 // window
 h+=`<rect x="200" y="${ty-330}" width="130" height="150" rx="6" fill="${o.morning?'#CFE8FF':'#2A3A6A'}" stroke="#FFF4E0" stroke-width="8"/><path d="M265 ${ty-330} V${ty-180} M200 ${ty-255} H330" stroke="#FFF4E0" stroke-width="5"/>`;
 if(!o.morning) h+=`<circle cx="300" cy="${ty-300}" r="10" fill="#FFF4C8"/>`; else h+=`<circle cx="230" cy="${ty-300}" r="22" fill="#FFE07A" opacity=".9"/>`;
 // bookshelf
 h+=`<rect x="14" y="${ty-340}" width="150" height="250" fill="#8A5A30" stroke="#5A3418" stroke-width="3"/>`;
 for(let r=0;r<4;r++){const y=ty-334+r*62; h+=`<rect x="20" y="${y+52}" width="138" height="6" fill="#5A3418"/>`; let x=24; for(let b=0;b<9;b++){const w=8+8*rnd(r*9+b), hh=30+18*rnd(r*9+b+50); if(x+w>154) break; h+=`<rect x="${x}" y="${y+52-hh}" width="${w}" height="${hh}" fill="${['#C84A3A','#3E7AB8','#E8B040','#4E9A5A','#8A5AA6','#F2E3C6'][(r*9+b)%6]}"/>`; x+=w+2;}}
 // plant
 h+=`<g transform="translate(330 ${ty-6})">${[...Array(9)].map((_,k)=>`<ellipse cx="${-18+4*k}" cy="${-60-14*rnd(k+5)}" rx="8" ry="24" fill="${k%2?'#3E7A2E':'#5A9A3E'}" transform="rotate(${-40+10*k} ${-18+4*k} -40)"/>`).join('')}<path d="M-20 0 L-16 -34 H16 L20 0Z" fill="#C8643A"/></g>`;
 h+=`<g transform="translate(180 ${ty-360})"><path d="M0 0 V30" stroke="#3A2A1A" stroke-width="2"/><path d="M-22 30 H22 L14 50 H-14Z" fill="#F2C46A"/><ellipse cx="0" cy="60" rx="60" ry="30" fill="#FFE0A0" opacity=".25"/></g>`;
 h+=`</g><rect x="0" y="${ty}" width="360" height="${640-ty}" fill="#A8743E"/>`;
 if(o.table!==false){h+=`<rect x="0" y="${ty-4}" width="360" height="16" fill="url(#wood)"/><rect x="0" y="${ty+12}" width="360" height="${640-ty}" fill="#6A3E1E" opacity=".9"/>`; for(let k=0;k<8;k++) h+=`<path d="M0 ${ty+22+k*18} Q180 ${ty+18+k*18+6*rnd(k)} 360 ${ty+24+k*18}" stroke="#5A3418" stroke-width="1.4" fill="none" opacity=".6"/>`;}
 if(o.dim) h+=`<rect width="360" height="640" fill="#0A0418" opacity="${o.dim}"/>`;
 return h}
function bar(t,o={}){const ty=o.ty||440; let h=`<rect width="360" height="640" fill="url(#barW)"/><g filter="url(#blurBg)">`;
 for(let r=0;r<3;r++){const y=120+r*90; h+=`<rect x="0" y="${y+60}" width="360" height="6" fill="#6A4220"/>`; for(let b=0;b<11;b++){const x=14+b*32, hh=40+14*rnd(b+r*11); h+=`<path d="M${x} ${y+60} V${y+60-hh+14} Q${x} ${y+60-hh} ${x+5} ${y+60-hh} V${y+60-hh-10} H${x+9} V${y+60-hh} Q${x+14} ${y+60-hh} ${x+14} ${y+60-hh+14} V${y+60}Z" fill="${['#3E7A3A','#A8601A','#7AB8D8','#8A2A3A','#D8C8A0'][(b+r)%5]}" opacity=".85"/>`;}}
 for(let i=0;i<4;i++){const x=45+i*90; h+=`<path d="M${x} 0 V60" stroke="#2A1A10" stroke-width="2"/><ellipse cx="${x}" cy="70" rx="14" ry="10" fill="#FFC46A"/><ellipse cx="${x}" cy="100" rx="60" ry="40" fill="#FFB43E" opacity="${0.12+0.04*Math.sin(t*3+i)}"/>`;}
 h+=`</g><rect x="0" y="${ty}" width="360" height="22" fill="url(#wood)"/><rect x="0" y="${ty+22}" width="360" height="${640-ty}" fill="#3A2214"/>`;
 for(let k=0;k<6;k++) h+=`<path d="M${k*64} ${ty+26} V640" stroke="#2A160A" stroke-width="3"/>`;
 return h}
function xbg(t){let h=`<rect width="360" height="640" fill="url(#xr)"/>`; for(let i=0;i<14;i++){const p=(t*0.05+rnd(i))%1; h+=`<circle cx="${360*rnd(i+3)}" cy="${640-p*640}" r="${1+1.5*rnd(i)}" fill="#7FD0FF" opacity="${0.3*(1-p)}"/>`;} return h}
// ---------- props ----------
function shot(x,y,s,lv=0.7){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -24 L14 -24 L11 18 H-11Z" fill="#fff" opacity=".2" stroke="#fff" stroke-width="2"/>${lv>0?`<path d="M${-14+3*(1-lv)} ${-24+42*(1-lv)} L${14-3*(1-lv)} ${-24+42*(1-lv)} L11 18 H-11Z" fill="url(#amber)"/>`:''}<rect x="-11" y="14" width="22" height="6" fill="#fff" opacity=".5"/></g>`}
function bottle(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-22 60 V-10 Q-22 -30 -8 -40 V-70 H8 V-40 Q22 -30 22 -10 V60Z" fill="url(#amber)" opacity=".9" stroke="#5A3010" stroke-width="2.5"/><rect x="-10" y="-80" width="20" height="12" rx="3" fill="#2A1A10"/><rect x="-20" y="4" width="40" height="30" rx="4" fill="#F2E3C6"/><rect x="-14" y="14" width="28" height="4" fill="#A8601A"/><rect x="-14" y="22" width="18" height="3" fill="#A8601A"/><rect x="-16" y="-20" width="6" height="70" rx="3" fill="#fff" opacity=".25"/></g>`}
function alex(x,y,s,t,o={}){return walker(x,y,s,t,Object.assign({},ALEX,o))}
// side-view brain, floors: 0 cortex, 1 cerebellum, 2 brain stem; off[i] 0..1 dims floor; alarm on stem
function brain3(x,y,s,t,o={}){const off=o.off||[0,0,0], hl=o.hl;
 const dim=k=>`opacity="${1-0.7*off[k]}"`;
 let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)">`;
 // stem
 h+=`<path d="M10 40 Q14 80 6 120 L-14 120 Q-8 80 -12 40Z" fill="${o.alarm?'#FF3A4A':'#E89AB0'}" stroke="#8A2A4A" stroke-width="3" ${dim(2)} ${o.alarm?'filter="url(#glwP)"':''}/>`;
 // cerebellum
 h+=`<g ${dim(1)}><path d="M30 30 Q60 18 88 34 Q100 58 76 74 Q44 80 26 60Z" fill="#E87A98" stroke="#8A2A4A" stroke-width="3"/>${[0,1,2,3].map(k=>`<path d="M${36+k*12} ${36+k*2} Q${50+k*10} ${56} ${40+k*12} ${70-k*2}" stroke="#A84A6A" stroke-width="2" fill="none"/>`).join('')}</g>`;
 // cortex
 h+=`<g ${dim(0)}><path d="M-110 10 Q-120 -70 -50 -96 Q10 -118 70 -92 Q120 -66 110 -6 Q104 30 70 34 Q30 40 0 36 Q-40 44 -80 40 Q-108 34 -110 10Z" fill="url(#brainG)" stroke="#8A2A4A" stroke-width="3"/>`;
 [[-80,-40,-40,-70,0,-60],[-60,0,-20,-30,20,-10],[10,-80,40,-50,80,-60],[30,-10,60,-30,90,-10],[-100,0,-70,10,-40,0]].forEach(p=>{h+=`<path d="M${p[0]} ${p[1]} Q${p[2]} ${p[3]} ${p[4]} ${p[5]}" stroke="#B85A7A" stroke-width="3" fill="none" stroke-linecap="round"/>`;});
 h+=`<path d="M-60 -60 Q-40 -76 -20 -70" stroke="#fff" stroke-width="5" opacity=".4" fill="none" stroke-linecap="round"/></g>`;
 // highlight ring on target floor
 if(hl!=null&&hl>=0&&hl<3){const P=[[-10,-30,120,72],[58,52,42,30],[-2,80,22,46]][hl]; h+=`<ellipse cx="${P[0]}" cy="${P[1]}" rx="${P[2]}" ry="${P[3]}" fill="none" stroke="#FFD84A" stroke-width="4" stroke-dasharray="10 7" opacity="${0.6+0.4*Math.sin(t*6)}"/>`;}
 // off sparks
 off.forEach((k,i)=>{if(k>0.5){const P=[[-10,-40],[60,50],[0,90]][i]; h+=`<g transform="translate(${P[0]} ${P[1]})">${T(0,8,'⚡',22,'#fff')}</g>`;}});
 return h+`</g>`}
const at=(t,t0,x,y,txt,bg,fg='#fff',rot=-3,sz=15,t1)=>rtag(t,t0,x,y,txt,bg,fg,rot,sz,t1);
function inset(x,y,r,inner){return `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="#0B1428" stroke="#F2E3C6" stroke-width="5"/><clipPath id="ic${x}${y}"><circle cx="${x}" cy="${y}" r="${r-3}"/></clipPath><g clip-path="url(#ic${x}${y})">${inner}</g></g>`}
// ---------- scenes ----------
AR.hook=t=>{const a=A.hook.t0, tz=aw('hook','brain')-0.15; let h='';
 if(t<tz){h+=wroom(t)+bottle(250,370,0.8)+shot(205,410,0.9,t<a+1.2?0.8:0.1);
  const dr=clamp((t-a-0.4)/0.8); h+=alex(100,206,0.56,t,{pose:'stand',mood:t>a+1.4?'excited':'happy',fx:t>a+1.4?['blush']:[],armR:{a1:-100-40*Math.sin(Math.PI*dr),a2:-80-30*Math.sin(Math.PI*dr)},hold:(hx,hy)=>shot(hx,hy-20,0.7,t<a+1.2?0.8:0)});
  h+=at(t,aw('hook','funnier')-0.1,240,250,'😄 FUNNIER?','#FFD84A','#0B1020',4,15);}
 else {const z=eob(clamp((t-tz)/0.5)); h+=xbg(t)+brain3(180,300,1.1+0.25*z,t,{hl:t>aw('hook','floor')-0.1?Math.max(0,Math.floor(((t-aw('hook','floor'))*2.2)))%3:null});
  h+=at(t,aw('hook','floor')-0.1,180,470-40,'⬇️ TOP TO BOTTOM','#F2E3C6','#2A1A10',-3,15);}
 return h};
AR.stage1=t=>{const a=A.stage1.t0; let h=bar(t);
 const loud=t>aw('stage1','brave')-0.1;
 h+=alex(110,216,0.56,t,{pose:'stand',mood:loud?'excited':'happy',fx:['blush'],gesture:loud?'cheer':null});
 const off0=clamp((t-aw('stage1','frontal'))/1.0);
 h+=inset(272,215,72,`<rect x="190" y="140" width="170" height="160" fill="#0B1428"/>${brain3(272,226,0.55,t,{off:[off0,0,0],hl:0})}`);
 h+=at(t,aw('stage1','self')-0.1,272,312,'🛑 SELF-CONTROL ↓','#0B1020','#fff',3,12);
 const te=aw('stage1','ex')-0.2, ke=pop(t,te,0.3);
 if(ke>0) h+=`<g opacity="${ke}" transform="translate(258 380) rotate(6) scale(${0.6+0.4*eob(ke)})" filter="url(#drop)"><rect x="-38" y="-56" width="76" height="112" rx="12" fill="#1A1A22" stroke="#59607A" stroke-width="3"/><rect x="-32" y="-46" width="64" height="88" rx="6" fill="#E9EEF3"/>${T(0,-22,'2:00 AM',10,'#59607A')}<rect x="-26" y="-12" width="52" height="22" rx="10" fill="#3E8EDE"/>${T(0,4,'hey u up? 😅',8,'#fff')}${T(0,32,'📱 EX',12,'#E5322D')}</g>`;
 h+=stamp(180,575,'🚗 BRAKES OFF','#E5322D',pop(t,aw('stage1','brakes')-0.1,0.3),-4,22);
 return h};
AR.stage2=t=>{const a=A.stage2.t0; let h=bar(t);
 const k=t-a, zx=110+Math.sin(k*2.2)*44, lean=Math.sin(k*2.2+0.6)*10;
 h+=`<g transform="rotate(${lean} ${zx} 420)">${alex(zx,216,0.56,t,{pose:'walk',mood:'tired',fx:['blush']})}</g>`;
 const tdrop=aw('stage2','slurred')-0.2; const dk=clamp((t-tdrop)/0.6);
 if(t>tdrop-1.5){if(dk<1) h+=`<g transform="translate(${zx+50} ${300+150*dk*dk}) rotate(${dk*200})">${shot(0,0,1,0.6*(1-dk))}</g>`; else h+=`<g>${T(zx+60,440,'💥',26,'#fff')}</g>`;}
 h+=inset(272,215,72,`<rect x="190" y="140" width="170" height="160" fill="#0B1428"/>${brain3(272,226,0.55,t,{off:[1,clamp((t-aw('stage2','cerebellum'))/1.0),0],hl:1})}`);
 h+=at(t,aw('stage2','balance')-0.1,272,312,'⚖️ BALANCE ↓','#0B1020','#fff',3,13);
 h+=at(t,aw('stage2','slurred')-0.1,90,150+30,'🗣️ SLURRED','#F2E3C6','#2A1A10',-4,14);
 h+=stamp(180,575,'🐢 SLOW REACTIONS','#E5322D',pop(t,aw('stage2','reactions')-0.1,0.3),-4,20);
 return h};
AR.liver=t=>{const a=A.liver.t0; let h=xbg(t);
 h+=`<g transform="translate(180 290)" filter="url(#drop)"><path d="M-130 -20 Q-120 -90 -20 -86 Q80 -84 130 -50 Q150 -30 120 0 Q60 50 -20 70 Q-100 84 -126 30Z" fill="url(#livG)" stroke="#FF8A7A" stroke-width="3"/><path d="M-80 -50 Q-40 -66 0 -60" stroke="#fff" stroke-width="5" opacity=".25" fill="none" stroke-linecap="round"/>${T(0,104,'LIVER',13,'#FFC0B0')}</g>`;
 const ta=aw('liver','acetaldehyde')-0.3;
 for(let i=0;i<6;i++){const p=((t-a)*0.45+i/6)%1, x=lerp(30,330,p), y=290+Math.sin(p*6+i)*40, tox=t>ta&&x>180;
  h+=`<g transform="translate(${x} ${y})"><circle r="12" fill="${tox?'#8AE05A':'#FFC46A'}" stroke="#0B1020" stroke-width="2" ${tox?'filter="url(#glwP)"':''}/>${T(0,4,tox?'☠':'🍺',tox?13:11,'#0B1020')}</g>`;}
 h+=at(t,a+0.3,90,170,'🍺 ALCOHOL','#FFC46A','#0B1020',-4,14)+at(t,ta+0.2,262,170,'☠️ ACETALDEHYDE','#8AE05A','#0B1020',4,13);
 const th=aw('liver','one')-0.1; if(t>th) h+=`<g transform="translate(180 440)">${timer(0,0,0.7,'1 DRINK / 1 HR','#3E8EDE')}</g>`;
 h+=stamp(180,575,'TOXIC 🤢','#E5322D',pop(t,aw('liver','toxic')-0.1,0.3),-4,20);
 return h};
AR.stage3=t=>{const a=A.stage3.t0; const CH=`<g filter="url(#drop)"><rect x="50" y="372" width="96" height="14" rx="4" fill="#7A4A22"/><rect x="50" y="250" width="12" height="130" rx="4" fill="#7A4A22"/><rect x="56" y="386" width="8" height="60" fill="#5A3418"/><rect x="132" y="386" width="8" height="60" fill="#5A3418"/></g>`; let h=wroom(t,{dim:0.45})+CH;
 h+=alex(100,226,0.56,t,{pose:'sit',mood:'tired',lid:0.9});
 const tp=aw('stage3','pass')-0.2; const slump=clamp((t-tp)/0.6);
 if(slump>0) h=wroom(t,{dim:0.5})+CH+`<g transform="rotate(${14*eo(slump)} 100 380)">${alex(100,226,0.56,t,{pose:'sit',mood:'tired',lid:1})}</g>`;
 const al=t>aw('stage3','brain')-0.2;
 h+=inset(272,215,72,`<rect x="190" y="140" width="170" height="160" fill="#0B1428"/>${brain3(272,226,0.55,t,{off:[1,1,al?0.3:0],hl:2,alarm:al})}`);
 if(al) h+=`<rect width="360" height="640" fill="#FF1E2E" opacity="${0.08+0.06*Math.sin(t*6)}"/>`;
 // slow monitor
 h+=`<g transform="translate(272 340)"><rect x="-70" y="-22" width="140" height="44" rx="8" fill="#0B1020" stroke="#59607A" stroke-width="2"/>${(()=>{let p='M-64 0';for(let i=0;i<=32;i++){const x=-64+i*4, ph=((t*0.45)+i/32)%1; p+=` L${x} ${ph<0.06?-16*Math.sin(ph/0.06*Math.PI):0}`;}return `<path d="${p}" stroke="#FF5A5A" stroke-width="2" fill="none"/>`})()}${T(44,-6,'♥ 48',10,'#FF5A5A')}</g>`;
 h+=at(t,aw('stage3','breathing')-0.1,272,400,'🫁 BREATHING ↓','#0B1020','#fff',3,13);
 h+=stamp(180,575,'☠️ ALCOHOL POISONING','#E5322D',pop(t,aw('stage3','poisoning')-0.1,0.3),-4,18);
 return h};
AR.help=t=>{const a=A.help.t0; let h=wroom(t,{dim:0.6});
 const C=[[aw('help','wont')-0.1,'😴 WON\'T WAKE UP'],[aw('help','breathes')-0.1,'🫁 SLOW BREATHING']];
 C.forEach((c,i)=>{const k=pop(t,c[0],0.3); if(k>0) h+=`<g opacity="${k}" transform="translate(180 ${180+i*70}) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-140" y="-28" width="280" height="56" rx="14" fill="#fff" stroke="#E5322D" stroke-width="4"/>${T(0,8,c[1],19,'#0B1020')}</g>`;});
 const tc=aw('help','call')-0.1, kc=pop(t,tc,0.3);
 if(kc>0) h+=`<g opacity="${kc}" transform="translate(180 370) scale(${(0.6+0.4*eob(kc))*(1+0.04*Math.sin(t*10))})" filter="url(#drop)"><rect x="-70" y="-50" width="140" height="100" rx="20" fill="#E5322D" stroke="#fff" stroke-width="4"/>${T(0,-8,'📞',30,'#fff')}${T(0,34,'911',30,'#fff')}</g>`;
 const ts=aw('help','sleep')-0.1, ks=pop(t,ts,0.3);
 if(ks>0) h+=`<g opacity="${ks}" transform="translate(180 575) rotate(-3)"><rect x="-140" y="-24" width="280" height="46" rx="12" fill="#0B1020" stroke="#FF2A3A" stroke-width="3"/>${T(-104,10,'🛏️',22,'#fff')}${T(18,8,"DON'T LET THEM SLEEP IT OFF",12.5,'#fff')}<path d="M-126 -12 L-82 18" stroke="#FF2A3A" stroke-width="5" stroke-linecap="round"/></g>`;
 return h};
AR.hangover=t=>{const a=A.hangover.t0; let h=wroom(t,{morning:1});
 h+=alex(110,206,0.56,t,{pose:'stand',mood:'pain',fx:['sweat'],gesture:t<aw('hangover','head')?null:'head',armR:t<aw('hangover','head')?{a1:-100,a2:-80}:undefined,hold:t<aw('hangover','head')?(hx,hy)=>glass(hx,hy-30,0.5,0.6):undefined});
 const tp=aw('hangover','pounds')-0.1; if(t>tp){const p=(t*2)%1; h+=`<g transform="translate(110 70)" opacity="${1-p}">${[0,1,2].map(k=>`<path d="M${-40-10*p} ${20+k*14} q-8 -6 -14 0" stroke="#E5322D" stroke-width="3" fill="none"/><path d="M${40+10*p} ${20+k*14} q8 -6 14 0" stroke="#E5322D" stroke-width="3" fill="none"/>`).join('')}</g>`;}
 h+=at(t,aw('hangover','dehydrated')-0.1,262,230,'💧 DEHYDRATED','#3E8EDE','#fff',4,15)+at(t,tp,262,280,'🤕 HEADACHE','#E5322D','#fff',-3,15);
 h+=stamp(180,575,'STILL CLEARING TOXINS','#0B1020',pop(t,aw('hangover','toxins')-0.1,0.3),-4,17);
 return h};
AR.end=t=>{const a=A.end.t0; let h=wroom(t);
 h+=alex(110,206,0.56,t,{pose:'stand',mood:'excited',gesture:'wave'});
 h+=`<g transform="translate(262 230)" opacity="${pop(t,a+0.2,0.3)}" filter="url(#drop)"><path d="M-80 -34 H80 Q92 -34 92 -22 V22 Q92 34 80 34 H-30 L-50 54 L-46 34 H-80 Q-92 34 -92 22 V-22 Q-92 -34 -80 -34Z" fill="#fff" stroke="#0B1020" stroke-width="3"/>${T(0,-4,'"I KNOW',15,'#0B1020')}${T(0,18,'MY LIMIT" 🙄',15,'#E5322D')}</g>`;
 h+=at(t,aw('end','send')-0.1,180,560,'📲 SEND TO THAT FRIEND','#F2E3C6','#2A1A10',-3,15);
 return h};
// ---------- hook into fastshort ----------
const _alSetup=window.setup; window.setup=function(d){_alSetup(d); if(!d.scenes.some(s=>s.act==='stage2')) return;
 RH=RH_ALC; window.HERO=ALEX; for(const k in R) delete R[k]; Object.assign(R,AR);
 const v=$('#v defs'); if(v&&!v.dataset.al){v.dataset.al=1; v.insertAdjacentHTML('beforeend',adefs());}
 const st=document.createElement('style'); st.textContent='#head{color:#F2E3C6}#head b{background:#F2E3C6;color:#2A1A10}#head b.r{background:#E5322D;color:#fff}#sub .e{color:#FFD84A}#sub .e:nth-of-type(even){color:#FF7AB8}'; document.head.appendChild(st);
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: NIH NIAAA — Alcohol\'s effects on the body; Understanding the dangers of alcohol overdose (brain stem, breathing); CDC — Alcohol poisoning (call 911); NIAAA — Hangovers (dehydration, acetaldehyde). Liver clears roughly one standard drink per hour.';};
