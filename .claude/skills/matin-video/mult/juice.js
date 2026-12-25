// ===== Orange juice Short (XRAY LAB, dark + orange neon) =====
const RH_JUICE={hook:'WHAT DISAPPEARS<br>*IN JUICE?* 🍊',juicer:'JUICER =<br>*FILTER*',sugar:'1 GLASS =<br>*~3 ORANGES*',full:'NO FIBER =<br>*NOT FULL*',speed:'SUGAR<br>**ROCKET** 🚀',insulin:'INSULIN<br>*OVERTIME* 🔑',study:'HARVARD STUDY<br>*187,000 PEOPLE*',who:'NO SUGAR ADDED?<br>**STILL SUGAR**',cola:'JUICE ≈<br>**COLA?** 🥤',end:''};
const JR={};
const SOFIA={skin:'tan',hair:'bun',hairCol:'#2A1A10',beard:0,browCol:'#2A1A10',top:'black',eyeCol:'#5A3A1E',lashes:1,lips:1,real:1,pants:'#23232E',pants2:'#15151C',shoe:'#F4F7FA'};
function jdefs(){return `<radialGradient id="jBg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#4A2206"/><stop offset=".55" stop-color="#1C0C04"/><stop offset="1" stop-color="#080402"/></radialGradient>
<radialGradient id="orG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFC14A"/><stop offset=".55" stop-color="#FF8A12"/><stop offset="1" stop-color="#C85A00"/></radialGradient>
<radialGradient id="orIn" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#FFF2C0"/><stop offset=".6" stop-color="#FFB43A"/><stop offset="1" stop-color="#FF8A12"/></radialGradient>
<linearGradient id="ojG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB636"/><stop offset="1" stop-color="#F07A0A"/></linearGradient>
<linearGradient id="colaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A2A14"/><stop offset="1" stop-color="#1E0A04"/></linearGradient>
<filter id="glwO" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`}
function jbg(t,o={}){let h=`<rect width="360" height="640" fill="url(#jBg)"/>`;
 for(let i=-16;i<12;i++) h+=`<path d="M${i*40} 640 L${i*40+460} 0" stroke="#FF8A1E" stroke-width="1" opacity=".06"/>`;
 const fl=0.8+0.2*Math.sin(t*7)*Math.sin(t*1.9);
 h+=`<ellipse cx="180" cy="300" rx="240" ry="220" fill="#FF8A1E" opacity="${0.09*fl}"/><rect x="6" y="6" width="348" height="628" rx="18" fill="none" stroke="#FF9A2E" stroke-width="2.5" opacity="${0.55*fl}" filter="url(#glwO)"/>`;
 for(let i=0;i<14;i++){const p=(t*0.05+rnd(i))%1; h+=`<circle cx="${360*rnd(i+9)}" cy="${640-p*640}" r="${0.8+1.8*rnd(i+3)}" fill="#FFC14A" opacity="${0.35*(1-p)}"/>`;}
 return h}
// orange character
function orange(x,y,s,t,o={}){const sad=o.sad, bob=Math.sin(t*3)*3*(sad?0.4:1);
 let h=`<g transform="translate(${x} ${y+bob}) scale(${s})" filter="url(#drop)">`;
 if(o.half){h+=`<circle r="60" fill="url(#orG)" stroke="#8A3E00" stroke-width="3"/><circle r="50" fill="#FFF4DA"/><circle r="45" fill="url(#orIn)"/>`;for(let k=0;k<10;k++){const a=k*Math.PI/5; h+=`<path d="M0 0 L${44*Math.cos(a)} ${44*Math.sin(a)}" stroke="#FFF4DA" stroke-width="3"/>`;} h+=`<circle r="6" fill="#FFF4DA"/>`;}
 else {h+=`<circle r="60" fill="url(#orG)" stroke="#8A3E00" stroke-width="3"/>`; for(let k=0;k<26;k++) h+=`<circle cx="${-44+88*rnd(k)}" cy="${-44+88*rnd(k+40)}" r="1.4" fill="#C85A00" opacity=".45"/>`;
  h+=`<ellipse cx="-22" cy="-30" rx="16" ry="9" fill="#fff" opacity=".35" transform="rotate(-30 -22 -30)"/><path d="M0 -58 q4 -12 2 -18" stroke="#5A3A1A" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M2 -70 Q30 -88 44 -66 Q20 -60 2 -70Z" fill="#3E9A3A" stroke="#1E5A1E" stroke-width="2"/>`;}
 const fy=o.half?-4:6;
 if(!o.noface){const bl=(t%3.3)<0.12?0.15:1;
  h+=`<ellipse cx="-20" cy="${fy-8}" rx="9" ry="${11*bl}" fill="#fff" stroke="#3A1A04" stroke-width="2"/><ellipse cx="20" cy="${fy-8}" rx="9" ry="${11*bl}" fill="#fff" stroke="#3A1A04" stroke-width="2"/><circle cx="${-20+(o.look||0)}" cy="${fy-6}" r="${5*bl}" fill="#1A0A02"/><circle cx="${20+(o.look||0)}" cy="${fy-6}" r="${5*bl}" fill="#1A0A02"/>`;
  if(sad) h+=`<path d="M-30 ${fy-24} L-12 ${fy-18} M30 ${fy-24} L12 ${fy-18}" stroke="#3A1A04" stroke-width="3" stroke-linecap="round"/><path d="M-16 ${fy+26} Q0 ${fy+14} 16 ${fy+26}" stroke="#3A1A04" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M24 ${fy+2} q4 10 0 14 q-4 -4 0 -14Z" fill="#7FD0FF"/>`;
  else if(o.shock) h+=`<ellipse cx="0" cy="${fy+20}" rx="9" ry="12" fill="#3A1004"/>`;
  else h+=`<path d="M-20 ${fy+14} Q0 ${fy+34} 20 ${fy+14} Q0 ${fy+24} -20 ${fy+14}Z" fill="#3A1004" stroke="#3A1A04" stroke-width="2"/><ellipse cx="-34" cy="${fy+8}" rx="8" ry="5" fill="#FF5A3A" opacity=".45"/><ellipse cx="34" cy="${fy+8}" rx="8" ry="5" fill="#FF5A3A" opacity=".45"/>`;}
 if(o.arms){h+=`<path d="M-58 10 Q-80 ${-10+Math.sin(t*5)*8} -86 -20" stroke="#3A1A04" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M58 10 Q80 ${-10-Math.sin(t*5)*8} 86 -20" stroke="#3A1A04" stroke-width="5" fill="none" stroke-linecap="round"/>`;}
 return h+`</g>`}
function ojGlass(x,y,s,lv=0.85,o={}){const top=-70+140*(1-lv);
 return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-34 -72 L34 -72 L28 70 Q0 76 -28 70Z" fill="#FFF" opacity=".12"/>${lv>0?`<path d="M${-34+6*(1-lv)} ${top} L${34-6*(1-lv)} ${top} L28 70 Q0 76 -28 70Z" fill="${o.cola?'url(#colaG)':'url(#ojG)'}"/>`:''}<path d="M-34 -72 L34 -72 L28 70 Q0 76 -28 70Z" fill="none" stroke="#FFF4E0" stroke-width="3" opacity=".8"/><rect x="-24" y="-60" width="7" height="120" rx="3" fill="#fff" opacity=".3"/>${o.straw?`<path d="M8 -40 L24 -104 L40 -104" stroke="#E5322D" stroke-width="7" fill="none" stroke-linejoin="round"/>`:''}${o.cola?[0,1,2,3].map(k=>`<circle cx="${-14+9*k}" cy="${40-((t_||0)*30+k*20)%90}" r="2" fill="#fff" opacity=".5"/>`).join(''):''}</g>`}
let t_=0;
function cube(x,y,s,t,o={}){return `<g transform="translate(${x} ${y}) rotate(${o.rot||0}) scale(${s})" filter="url(#drop)"><path d="M-18 -12 L0 -22 L18 -12 L18 12 L0 22 L-18 12Z" fill="#F4F7FA" stroke="#B9C2CC" stroke-width="2"/><path d="M-18 -12 L0 -2 L18 -12 M0 -2 V22" stroke="#C9D2DC" stroke-width="2" fill="none"/>${o.face?`<circle cx="-8" cy="4" r="2.4" fill="#1A1A22"/><circle cx="8" cy="4" r="2.4" fill="#1A1A22"/><path d="M-6 11 Q0 16 6 11" stroke="#1A1A22" stroke-width="2" fill="none"/>`:''}</g>`}
const jt=(t,t0,x,y,txt,bg,fg='#fff',rot=-3,sz=15,t1)=>rtag(t,t0,x,y,txt,bg,fg,rot,sz,t1);
function sofia(x,y,s,t,o={}){return walker(x,y,s,t,Object.assign({},SOFIA,o))}
// ---------- scenes ----------
JR.hook=t=>{t_=t; const a=A.hook.t0, tq=aw('hook','squeeze')-0.1; let h=jbg(t);
 if(t<tq){h+=orange(180,300,1.6,t,{half:t>aw('hook','fiber')-0.3});
  h+=jt(t,aw('hook','fiber')-0.1,90,190,'🌾 FIBER','#0B1020','#FFC14A',-4,15)+jt(t,aw('hook','vitamin')-0.1,272,200,'🍊 VITAMIN C','#0B1020','#fff',4,14)+jt(t,aw('hook','potassium')-0.1,180,420,'⚡ POTASSIUM','#0B1020','#fff',-3,15);}
 else {h+=ojGlass(180,320,1.6,0.85,{straw:1})+orange(110,410,0.6,t,{shock:1});
  h+=stamp(180,575,'❓ ONE DISAPPEARS','#FF8A1E',pop(t,aw('hook','disappears')-0.1,0.3),-4,19);}
 return h};
JR.juicer=t=>{t_=t; const a=A.juicer.t0; let h=jbg(t);
 // juicer machine
 h+=`<g transform="translate(150 300)" filter="url(#drop)"><path d="M-70 -40 L70 -40 L50 70 L-50 70Z" fill="#C9D2DC" stroke="#59607A" stroke-width="3"/><rect x="-80" y="-70" width="160" height="34" rx="10" fill="#E9EEF3" stroke="#59607A" stroke-width="3"/><ellipse cx="0" cy="-70" rx="56" ry="12" fill="#59607A"/><rect x="-60" y="70" width="120" height="20" rx="6" fill="#59607A"/><path d="M50 30 L84 40 L84 52 L46 50" fill="#C9D2DC" stroke="#59607A" stroke-width="3"/><g transform="rotate(${t*400} 0 10)"><path d="M0 -20 L0 40 M-30 10 L30 10" stroke="#8A949E" stroke-width="6"/></g></g>`;
 const fall=clamp((t-a-0.1)/0.6); if(fall<1) h+=orange(150,lerp(140,240,eo(fall)),0.55,t,{shock:1});
 // juice stream to glass, pulp to trash
 const tf=aw('juicer','filter')-0.2; if(t>tf){h+=`<path d="M234 348 Q246 360 250 ${360+40*clamp((t-tf)/0.4)}" stroke="#FFB636" stroke-width="7" fill="none" stroke-linecap="round"/>`;}
 h+=ojGlass(256,440,0.7,clamp((t-tf)/2)*0.8);
 h+=`<g transform="translate(70 470)" filter="url(#drop)"><path d="M-38 -40 L38 -40 L30 44 L-30 44Z" fill="#3A3F4A" stroke="#1A1D24" stroke-width="3"/><rect x="-44" y="-50" width="88" height="12" rx="4" fill="#4A505C"/>${[0,1,2].map(k=>`<path d="M${-16+16*k} -26 V34" stroke="#2A2E36" stroke-width="3"/>`).join('')}</g>`;
 const tt=aw('juicer','trash')-0.5, pk=clamp((t-tt)/0.7); if(pk>0){const px=lerp(110,70,pk), py=lerp(380,420,pk)-50*Math.sin(Math.PI*pk); h+=`<g transform="translate(${px} ${py})"><ellipse rx="22" ry="14" fill="#FFD68A" stroke="#C88A2A" stroke-width="2"/>${[0,1,2,3].map(k=>`<path d="M${-14+8*k} -8 q3 8 0 16" stroke="#E0A040" stroke-width="2" fill="none"/>`).join('')}</g>`+jt(t,tt+0.2,80,360,'🌾 FIBER','#E5322D','#fff',-6,13);}
 h+=stamp(180,575,'FIBER → TRASH 🗑️','#E5322D',pop(t,aw('juicer','trash')-0.1,0.3),-4,19);
 return h};
JR.sugar=t=>{t_=t; const a=A.sugar.t0; let h=jbg(t);
 h+=cube(80,230,1.8,t,{face:1,rot:Math.sin(t*3)*6});
 h+=jt(t,a+0.2,80,180,'SUGAR STAYS','#FF8A1E','#0B1020',-4,13);
 const t3=aw('sugar','three')-0.1; [0,1,2].forEach(i=>{const k=pop(t,t3+i*0.15,0.3); if(k>0) h+=`<g opacity="${k}" transform="translate(${206+i*52} ${200}) scale(${0.6+0.4*eob(k)})">${orange(0,0,0.34,t)}</g>`;});
 if(t>t3) h+=T(258,262,'= 1 GLASS',15,'#FFC14A');
 h+=ojGlass(180,390,1.15,0.85);
 const tg=aw('sugar','twenty')-0.2; for(let i=0;i<5;i++){const k=clamp((t-tg-i*0.35)/0.5); if(k>0&&k<1) h+=cube(150+15*i,lerp(150,330,eio(k)),0.6,t); }
 const tsp=aw('sugar','five')-0.1;
 h+=jt(t,tg+0.2,290,330,'≈ 21 g SUGAR','#E5322D','#fff',5,14);
 if(t>tsp) h+=`<g>${[0,1,2,3,4].map(i=>{const k=pop(t,tsp+i*0.1,0.25);return k>0?`<g opacity="${k}" transform="translate(${88+46*i} 575)">${T(0,10,'🥄',30,'#fff')}</g>`:''}).join('')}</g>`+jt(t,tsp+0.6,180,615,'5 TEASPOONS','#0B1020','#FFC14A',-2,12);
 return h};
JR.full=t=>{t_=t; const a=A.full.t0; let h=rk(430,{night:1});
 h+=sofia(110,206,0.52,t,{pose:'stand',mood:t<aw('full','glass')?'happy':'shock',armR:{a1:-100,a2:-80},hold:(hx,hy)=>t<aw('full','glass')-0.1?orange(hx,hy-14,0.3,t,{noface:1}):ojGlass(hx,hy-24,0.45,clamp(1-(t-aw('full','glass'))/1.4)*0.85)});
 const tm=aw('full','minutes')-0.2, tg=aw('full','ten')-0.2;
 h+=`<g transform="translate(262 262)">${timer(0,0,0.62,t<tg?'🍊 3–5 MIN':'🥤 10 SEC',t<tg?'#2FA866':'#E5322D')}</g>`;
 h+=jt(t,tm,272,350,'🍊 CHEW = FULL','#2FA866','#fff',-4,13)+jt(t,tg,272,390,'🥤 GONE FAST','#E5322D','#fff',4,13);
 return h};
JR.speed=t=>{t_=t; const a=A.speed.t0, tr=aw('speed','rocket')-0.4; let h=jbg(t);
 // graph
 h+=`<g transform="translate(40 180)"><rect x="0" y="0" width="280" height="250" rx="14" fill="#0B0704" stroke="#FF9A2E" stroke-width="2" opacity=".9"/><path d="M30 220 H260 M30 220 V20" stroke="#8A6A4A" stroke-width="2"/>${T(150,244,'TIME →',10,'#8A6A4A')}<text x="18" y="120" font-family="MS" font-weight="900" font-size="10" fill="#8A6A4A" transform="rotate(-90 18 120)">BLOOD SUGAR</text>`;
 const k1=clamp((t-a-0.3)/2.5), k2=clamp((t-tr)/1.0); let p1='M30 200', p2='M30 200';
 for(let i=0;i<=40;i++){const x=30+i*5.75, u=i/40; if(u<=k1) p1+=` L${x} ${200-60*Math.sin(Math.PI*Math.min(1,u*1.1))}`; if(u<=k2) p2+=` L${x} ${200-170*Math.exp(-Math.pow((u-0.22)/0.1,2))+ (u>0.4?25*Math.exp(-Math.pow((u-0.55)/0.12,2)):0)}`;}
 h+=`<path d="${p1}" stroke="#2FA866" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if(k2>0) h+=`<path d="${p2}" stroke="#FF5A2A" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#glwO)"/>`;
 if(k2>0.2) h+=`<g transform="translate(${30+0.22*230} ${30-10*Math.sin(t*10)})">${T(0,0,'🚀',30,'#fff')}</g>`;
 h+=`</g>`;
 h+=jt(t,aw('speed','speed')-0.1,110,470-30,'🍊 ORANGE: SMOOTH','#2FA866','#fff',-3,12)+jt(t,tr+0.3,262,470-30,'🥤 JUICE: SPIKE','#E5322D','#fff',3,12);
 h+=stamp(180,575,'FIBER = SPEED BUMP','#FF8A1E',pop(t,aw('speed','bump')-0.1,0.3),-4,18);
 return h};
JR.insulin=t=>{t_=t; const a=A.insulin.t0; let h=jbg(t);
 // pancreas
 h+=`<g transform="translate(110 260)" filter="url(#drop)"><path d="M-70 10 Q-80 -30 -30 -30 Q20 -36 60 -20 Q90 -8 70 18 Q30 30 -10 26 Q-60 40 -70 10Z" fill="#F2A27A" stroke="#A85A3A" stroke-width="3"/>${[0,1,2,3,4].map(k=>`<circle cx="${-50+25*k}" cy="${-4+6*Math.sin(k)}" r="5" fill="#E08860" opacity=".7"/>`).join('')}${T(0,62,'PANCREAS',12,'#FFC14A')}</g>`;
 const tw=aw('insulin','extra')-0.2, tired=t>tw;
 if(tired) h+=`<g transform="translate(110 210)">${T(0,0,'💦',22,'#fff')}</g>`;
 // keys flying to cells
 for(let i=0;i<(tired?7:3);i++){const p=((t*(tired?1.4:0.8))+i/(tired?7:3))%1; const x=lerp(170,280,p), y=lerp(260,250+(i%3-1)*70,p); h+=`<g transform="translate(${x} ${y}) rotate(${p*360})" opacity="${1-p*0.3}">${T(0,6,'🔑',18,'#fff')}</g>`;}
 [180,250,320].forEach((y,i)=>{h+=`<g transform="translate(300 ${y})" filter="url(#drop)"><circle r="30" fill="#5A3A6A" stroke="#C8A6FF" stroke-width="2.5"/><circle r="10" fill="#8A5AA6"/><rect x="-6" y="-32" width="12" height="10" rx="2" fill="#FFD84A"/></g>`;});
 h+=jt(t,aw('insulin','insulin')-0.1,110,170,'🔑 INSULIN','#0B1020','#FFC14A',-4,15);
 h+=stamp(180,575,'EVERY DAY = OVERTIME','#E5322D',pop(t,aw('insulin','every')-0.1,0.3),-4,17);
 return h};
JR.study=t=>{t_=t; const a=A.study.t0; let h=jbg(t);
 h+=`<g transform="translate(180 270)" filter="url(#drop)"><rect x="-140" y="-110" width="280" height="220" rx="14" fill="#F8F4EC"/><rect x="-140" y="-110" width="280" height="40" rx="14" fill="#A41E22"/><rect x="-140" y="-84" width="280" height="14" fill="#A41E22"/>${T(0,-84,'BMJ · 2013',16,'#fff')}`;
 const tp=aw('study','one')-0.1, np=Math.round(187000*eo(clamp((t-tp)/1.2)));
 h+=T(0,-32,(t>tp?np.toLocaleString('en-US'):'…')+' PEOPLE',20,'#1A1A22');
 // bars
 const tl=aw('study','lower')-0.1, th=aw('study','higher')-0.1, kl=eo(clamp((t-tl)/0.5)), kh=eo(clamp((t-th)/0.5));
 h+=`<path d="M-110 90 H110" stroke="#59607A" stroke-width="2"/><path d="M-110 30 H110" stroke="#59607A" stroke-dasharray="4 4"/>${T(118,34,'',9,'#59607A')}`;
 h+=`<rect x="-90" y="${30}" width="70" height="${30*kl}" fill="#2FA866"/>${kl>0?T(-55,82,'🍊 WHOLE',12,'#1A1A22'):''}${kl>0.9?T(-55,22,'↓ RISK',13,'#2FA866'):''}`;
 h+=`<rect x="20" y="${30-30*kh}" width="70" height="${30*kh}" fill="#E5322D"/>${kh>0?T(55,82,'🥤 JUICE',12,'#1A1A22'):''}${kh>0.9?T(55,-6,'↑ RISK',13,'#E5322D'):''}`;
 h+=`</g>`;
 h+=jt(t,aw('study','type')-0.1,180,430,'TYPE 2 DIABETES','#0B1020','#fff',-3,14);
 h+=jt(t,A.study.t0+0.3,180,575,'HARVARD · NURSES & DOCTORS','#FF8A1E','#0B1020',-2,12);
 return h};
JR.who=t=>{t_=t; const a=A.who.t0; let h=jbg(t);
 // carton
 h+=`<g transform="translate(110 300) rotate(-5)" filter="url(#drop)"><path d="M-50 -90 L0 -120 L50 -90 L50 100 L-50 100Z" fill="#FFF4E0" stroke="#C88A2A" stroke-width="3"/><path d="M-50 -90 L50 -90" stroke="#C88A2A" stroke-width="3"/><circle cx="0" cy="-10" r="32" fill="url(#orG)"/>${T(0,52,'100% JUICE',13,'#C85A00')}<rect x="-44" y="62" width="88" height="22" rx="4" fill="#2FA866"/>${T(0,78,'NO SUGAR ADDED',8.5,'#fff')}</g>`;
 h+=xmark(110,370,0.8,pop(t,aw('who','doesnt')-0.1,0.3));
 h+=`<g transform="translate(270 300) rotate(5)" filter="url(#drop)"><rect x="-38" y="-80" width="76" height="160" rx="14" fill="#C8202A" stroke="#7A0E12" stroke-width="3"/><rect x="-38" y="-30" width="76" height="40" fill="#fff" opacity=".9"/>${T(0,-3,'SODA',16,'#C8202A')}<rect x="-30" y="-86" width="60" height="10" rx="3" fill="#C9D2DC"/></g>`;
 const tf=aw('who','free')-0.1; h+=stamp(190,190,'= FREE SUGAR','#E5322D',pop(t,tf,0.3),-4,22);
 if(t>tf) h+=`<path d="M150 300 H230" stroke="#FFD84A" stroke-width="5" stroke-dasharray="8 6"/>${T(190,290,'=',34,'#FFD84A')}`;
 h+=jt(t,aw('who','world')-0.1,180,575,'🌍 WORLD HEALTH ORGANIZATION','#0B1020','#fff',-2,12);
 return h};
JR.cola=t=>{t_=t; const a=A.cola.t0; let h=jbg(t);
 // balance scale
 const tilt=Math.sin(t*2)*2;
 h+=`<g transform="translate(180 260)"><path d="M0 -20 V170" stroke="#C9D2DC" stroke-width="8"/><path d="M-60 170 H60" stroke="#C9D2DC" stroke-width="10" stroke-linecap="round"/><g transform="rotate(${tilt})"><path d="M-130 0 H130" stroke="#E9EEF3" stroke-width="7"/><path d="M-110 0 L-140 70 H-80Z M110 0 L80 70 H140Z" fill="none" stroke="#C9D2DC" stroke-width="2"/></g></g>`;
 h+=ojGlass(70,290+tilt*-2,0.6,0.85)+ojGlass(290,290+tilt*2,0.6,0.85,{cola:1});
 h+=jt(t,aw('cola','twenty')-0.1,70,375,'21 g','#FF8A1E','#0B1020',-3,18)+jt(t,aw('cola','twenty',1)-0.1,290,375,'26 g','#3A1A0A','#fff',3,18);
 h+=jt(t,aw('cola','bad')-0.1,290,190,'😈 BAD GUY','#E5322D','#fff',4,14)+jt(t,aw('cola','healthy')-0.1,70,190,'😇 HEALTHY?','#2FA866','#fff',-4,14);
 h+=orange(180,575-10,0.45,t,{sad:t>aw('cola','healthy')-0.2,shock:t<aw('cola','healthy')-0.2});
 return h};
JR.end=t=>{t_=t; const a=A.end.t0; let h=rk(430);
 h+=sofia(110,206,0.52,t,{pose:'stand',mood:'happy',armR:{a1:-100,a2:-80},hold:(hx,hy)=>orange(hx,hy-14,0.3,t,{noface:1})});
 h+=`<g transform="translate(270 280)">${orange(0,0,0.6,t,{arms:1})}</g>`;
 h+=jt(t,a+0.2,270,200,'✅ EAT IT WHOLE','#2FA866','#fff',-4,14)+jt(t,aw('end','send')-0.1,180,560,'📲 SEND TO A JUICE LOVER','#FF8A1E','#0B1020',-3,15);
 return h};
// ---------- hook into fastshort ----------
const _juSetup=window.setup; window.setup=function(d){_juSetup(d); if(!d.scenes.some(s=>s.act==='juicer')) return;
 RH=RH_JUICE; window.HERO=SOFIA; for(const k in R) delete R[k]; Object.assign(R,JR);
 const v=$('#v defs'); if(v&&!v.dataset.ju){v.dataset.ju=1; v.insertAdjacentHTML('beforeend',jdefs()+(typeof fdefs==='function'?fdefs():''));}
 const st=document.createElement('style'); st.textContent='#head b{background:#FF8A1E;color:#0B1020}#head b.r{background:#E5322D;color:#fff}#sub .e{color:#FFB43A}#logo{border-color:#FF9A2E}'; document.head.appendChild(st);
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: USDA FoodData Central (1 cup orange juice ≈21 g sugar, &lt;1 g fiber; medium orange ≈3 g fiber; 8 fl oz cola ≈26 g sugar); Muraki et al., BMJ 2013 (187,382 adults; whole fruit vs fruit juice and type 2 diabetes); WHO Guideline: Sugars intake (2015) — free sugars include fruit juices.';};
