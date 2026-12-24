// ===== Dried fish & botulism Short (XRAY LAB, noir / red neon) =====
const RH_FISH={hook:'ARE YOU<br>**KIDDING ME?!**',nosmell:'NO TASTE<br>**NO SMELL**',killer:'HITMAN<br>**#1** 🕵️',taxi:'SPORES SLEEP<br>**IN RIVER MUD**',ambush:'NOT GUTTED =<br>**PERFECT AMBUSH**',toxin:'IT BREWS<br>**TOXIN** ☠️',salt:'CAN YOU<br>**STOP IT?**',receipt:'YOUR<br>**RECEIPT** 🧾',case:'REAL CASE<br>**NEW YORK 1987**',body:'IT SHUTS DOWN<br>**YOUR MUSCLES**',stat:'WEEKS ON A<br>**VENTILATOR**',steps:'**3 RULES** ✅',end:''};
const FR={};
function fdefs(){return `<radialGradient id="nRed" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#5A0B12"/><stop offset=".55" stop-color="#22060A"/><stop offset="1" stop-color="#080306"/></radialGradient>
<linearGradient id="fishG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E4116"/><stop offset=".4" stop-color="#C98B3E"/><stop offset=".75" stop-color="#E7B866"/><stop offset="1" stop-color="#9A6428"/></linearGradient>
<linearGradient id="fishL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E5A52"/><stop offset=".45" stop-color="#9DB8AE"/><stop offset=".8" stop-color="#E6EEEA"/><stop offset="1" stop-color="#8AA39A"/></linearGradient>
<linearGradient id="kilG" x1="0" x2="1"><stop offset="0" stop-color="#0E0E16"/><stop offset=".45" stop-color="#3A3450"/><stop offset=".7" stop-color="#26223A"/><stop offset="1" stop-color="#0A0A12"/></linearGradient>
<linearGradient id="beerG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC23E"/><stop offset="1" stop-color="#C46A0A"/></linearGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E4A4A"/><stop offset=".6" stop-color="#0E2A2E"/><stop offset="1" stop-color="#061416"/></linearGradient>
<radialGradient id="meat" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#E08A58"/><stop offset=".7" stop-color="#A4482A"/><stop offset="1" stop-color="#4A160C"/></radialGradient>
<linearGradient id="paperG" x1="0" x2="1"><stop offset="0" stop-color="#D9D2C0"/><stop offset="1" stop-color="#EFE9DA"/></linearGradient>
<filter id="glwR" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`}
// ---------- backgrounds ----------
function noir(t,o={}){let h=`<rect width="360" height="640" fill="url(#nRed)"/>`;
 for(let i=0;i<22;i++) h+=`<rect x="0" y="${i*30}" width="360" height="1.2" fill="#FF2A3A" opacity=".05"/>`;
 const fl=0.75+0.25*Math.sin(t*9)*Math.sin(t*2.3);
 h+=`<ellipse cx="180" cy="170" rx="260" ry="200" fill="#FF1E2E" opacity="${0.10*fl}"/>`;
 h+=`<rect x="6" y="6" width="348" height="628" rx="18" fill="none" stroke="#FF2A3A" stroke-width="2.5" opacity="${0.55*fl}" filter="url(#glwR)"/>`;
 for(let i=0;i<14;i++){const p=(t*0.04+rnd(i))%1; h+=`<circle cx="${360*rnd(i+9)}" cy="${640-p*640}" r="${0.8+1.6*rnd(i+3)}" fill="#FF6A6A" opacity="${0.35*(1-p)}"/>`;}
 if(o.table){const y=o.table; h+=`<path d="M0 ${y} L360 ${y} L360 640 L0 640Z" fill="#2A140C"/>`; for(let k=0;k<12;k++) h+=`<path d="M0 ${y+8+k*16} Q180 ${y+4+k*16+5*rnd(k)} 360 ${y+10+k*16}" stroke="#4A2614" stroke-width="1.4" fill="none" opacity=".7"/>`; h+=`<rect x="0" y="${y}" width="360" height="4" fill="#FF4A4A" opacity=".35"/>`;}
 return h}
const vign=()=>`<rect width="360" height="640" fill="url(#vg)" opacity="0"/>`;
// ---------- props ----------
function newspaper(x,y,s=1,r=-4){let h=`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-150 -70 L150 -78 L156 74 L-146 80Z" fill="url(#paperG)" stroke="#A89E86" stroke-width="2"/>`;
 h+=`<rect x="-130" y="-62" width="150" height="14" fill="#3A3428" opacity=".8"/>`;
 for(let i=0;i<9;i++) h+=`<rect x="${-130+(i%3)*96}" y="${-40+Math.floor(i/3)*30}" width="86" height="4" fill="#6E6656" opacity=".55"/><rect x="${-130+(i%3)*96}" y="${-32+Math.floor(i/3)*30}" width="70" height="4" fill="#6E6656" opacity=".45"/>`;
 return h+`</g>`}
function dfish(x,y,s=1,o={}){const live=o.live, g=live?'url(#fishL)':'url(#fishG)', r=o.rot||0, mo=o.mouth||0;
 let h=`<g transform="translate(${x} ${y}) rotate(${r}) scale(${o.flip?-s:s} ${s})" ${o.nf?'':'filter="url(#drop)"'}>`;
 h+=`<path d="M100 -6 L138 -34 Q128 0 138 32 L100 6Z" fill="${live?'#5E7A70':'#7A4A1C'}" stroke="#2A1406" stroke-width="2"/>`;
 h+=`<path d="M-30 -36 Q0 -62 46 -34Z" fill="${live?'#5E7A70':'#7A4A1C'}" stroke="#2A1406" stroke-width="2"/><path d="M10 34 Q30 52 54 32Z" fill="${live?'#5E7A70':'#7A4A1C'}" stroke="#2A1406" stroke-width="2"/>`;
 h+=`<path d="M-112 ${-4-mo*6} Q-64 -44 30 -38 Q82 -30 104 -6 L104 6 Q82 30 30 38 Q-64 44 -112 ${4+mo*6} Q-100 0 -112 ${-4-mo*6}Z" fill="${g}" stroke="#2A1406" stroke-width="2.5"/>`;
 if(mo>0.05) h+=`<path d="M-114 ${-4-mo*8} L-90 0 L-114 ${4+mo*8}Z" fill="#1A0804"/>`;
 for(let i=0;i<8;i++) for(let j=0;j<3;j++){const sx=-56+i*18, sy=-16+j*15; h+=`<path d="M${sx} ${sy-6} q7 6 0 12" stroke="${live?'#4E6A62':'#7A4A1C'}" stroke-width="1.6" fill="none" opacity=".55"/>`;}
 h+=`<path d="M-70 -26 Q-58 0 -70 26" stroke="#2A1406" stroke-width="2.4" fill="none" opacity=".7"/>`;
 h+=`<circle cx="-88" cy="-8" r="8" fill="${live?'#F4F7FA':'#D8C8A0'}" stroke="#2A1406" stroke-width="2"/><circle cx="-89" cy="-8" r="4" fill="#141010"/><circle cx="-91" cy="-10" r="1.6" fill="#fff"/>`;
 if(!live) h+=`<path d="M-40 -20 Q20 -30 80 -14" stroke="#FFE2A0" stroke-width="3" opacity=".35" fill="none"/>`;
 if(o.taxi){h+=`<g transform="translate(-10 -44) scale(${1/(s*1.4)})"><rect x="-34" y="-20" width="68" height="22" rx="5" fill="#FFD84A" stroke="#0B1020" stroke-width="2.5"/><text x="0" y="-4" text-anchor="middle" font-family="MS" font-weight="900" font-style="italic" font-size="15" fill="#0B1020">TAXI</text><path d="M-30 -20 h60" stroke="#0B1020" stroke-width="0" /></g>`;}
 return h+`</g>`}
function beer(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M34 -50 q30 0 30 30 q0 30 -30 30" fill="none" stroke="#E8EEF2" stroke-width="9" opacity=".75"/><path d="M-36 -70 L36 -70 L32 40 Q0 48 -32 40Z" fill="url(#beerG)" opacity=".92"/><path d="M-36 -70 L36 -70 L32 40 Q0 48 -32 40Z" fill="none" stroke="#FFF4D8" stroke-width="3" opacity=".7"/>${[0,1,2,3,4].map(k=>`<circle cx="${-18+9*k}" cy="${10-k*14}" r="2" fill="#FFF4C8" opacity=".8"/>`).join('')}<path d="M-40 -66 Q-44 -92 -18 -88 Q-8 -104 10 -92 Q30 -102 40 -84 Q48 -70 38 -64Z" fill="#FFF8EC" stroke="#E2D6BE" stroke-width="2"/><rect x="-26" y="-56" width="8" height="84" rx="4" fill="#fff" opacity=".25"/></g>`}
// killer bacterium: rod body, fedora, glowing eyes, tie, briefcase
function killer(x,y,s,t,o={}){const sl=o.sleep, bob=sl?Math.sin(t*2)*2:Math.sin(t*3)*3, lean=o.lean||0;
 let h=`<g transform="translate(${x} ${y+bob}) rotate(${lean}) scale(${o.flip?-s:s} ${s})">`;
 if(sl) h+=`<ellipse cx="0" cy="-38" rx="54" ry="80" fill="#C8B6FF" opacity=".16" stroke="#C8B6FF" stroke-width="3" stroke-opacity=".5"/>`;
 h+=`<ellipse cx="0" cy="34" rx="34" ry="7" fill="#000" opacity=".4"/>`;
 if(!sl) h+=`<path d="M-10 20 L-14 34 M10 20 L14 34" stroke="#0E0E16" stroke-width="7" stroke-linecap="round"/><ellipse cx="-17" cy="35" rx="9" ry="4" fill="#0E0E16"/><ellipse cx="17" cy="35" rx="9" ry="4" fill="#0E0E16"/>`;
 for(let k=0;k<4;k++){const a=-1+k*0.7; h+=`<path d="M${-22*Math.cos(a)} ${-30+40*Math.sin(a)} q${-12} ${6*Math.sin(t*6+k)} ${-24} 0" stroke="#3A3450" stroke-width="2.2" fill="none" opacity=".8"/>`;}
 h+=`<rect x="-24" y="-96" width="48" height="122" rx="24" fill="url(#kilG)" stroke="#000" stroke-width="2.5"/>`;
 h+=`<path d="M-12 -86 Q-16 -40 -12 10" stroke="#8A7AB8" stroke-width="3" opacity=".35" fill="none"/>`;
 // collar + tie
 h+=`<path d="M-16 -36 L0 -24 L16 -36 L12 -30 L0 -18 L-12 -30Z" fill="#F4F7FA"/><path d="M0 -24 L-6 -18 L0 4 L6 -18Z" fill="#E5322D" stroke="#7A0E12" stroke-width="1.2"/>`;
 // eyes
 if(sl) h+=`<path d="M-15 -60 q7 5 13 0 M3 -60 q7 5 13 0" stroke="#FF5A5A" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 else {const bl=(t%3.1)<0.12?0.2:1; h+=`<g filter="url(#glwR)"><ellipse cx="-9" cy="-60" rx="7" ry="${4*bl}" fill="#FF2A3A"/><ellipse cx="9" cy="-60" rx="7" ry="${4*bl}" fill="#FF2A3A"/></g><ellipse cx="-9" cy="-60" rx="2.4" ry="${2*bl}" fill="#FFE0E0"/><ellipse cx="9" cy="-60" rx="2.4" ry="${2*bl}" fill="#FFE0E0"/><path d="M-19 -70 L-2 -65 M19 -70 L2 -65" stroke="#000" stroke-width="3.4" stroke-linecap="round"/>`;
  h+=o.grin?`<path d="M-10 -46 Q0 -38 12 -48" stroke="#FF8A8A" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:`<path d="M-8 -45 L9 -47" stroke="#8A7AB8" stroke-width="2.4" stroke-linecap="round"/>`;}
 // fedora
 h+=`<g transform="rotate(${-6+(sl?8:0)} 0 -92)"><ellipse cx="0" cy="-90" rx="40" ry="9" fill="#141420" stroke="#000" stroke-width="2"/><path d="M-24 -90 Q-26 -124 -4 -120 Q0 -112 4 -120 Q26 -124 24 -90Z" fill="#1C1C2C" stroke="#000" stroke-width="2"/><rect x="-24" y="-100" width="48" height="8" fill="#E5322D"/></g>`;
 // arm + briefcase
 if(o.flask){h+=`<path d="M22 -20 Q40 -26 46 -44" stroke="#26223A" stroke-width="8" stroke-linecap="round" fill="none"/>${flask(52,-48,0.8,t)}`;}
 else if(!sl&&!o.nocase) h+=`<path d="M22 -16 Q34 -4 36 8" stroke="#26223A" stroke-width="8" stroke-linecap="round" fill="none"/><g transform="translate(36 22)"><path d="M-8 -12 v-5 h16 v5" stroke="#2A1406" stroke-width="3" fill="none"/><rect x="-20" y="-12" width="40" height="28" rx="4" fill="#5A3418" stroke="#2A1406" stroke-width="2.5"/><rect x="-3" y="-4" width="6" height="5" fill="#E2B866"/></g>`;
 if(o.shine) h+=`<path d="M-30 -80 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4Z" fill="#fff" opacity="${0.5+0.5*Math.sin(t*8)}"/>`;
 if(o.cuffs) h+=`<g transform="translate(0 -6)"><circle cx="-10" cy="0" r="8" fill="none" stroke="#C9D2DC" stroke-width="4"/><circle cx="10" cy="0" r="8" fill="none" stroke="#C9D2DC" stroke-width="4"/></g>`;
 h+=`</g>`;
 if(sl) for(let k=0;k<3;k++){const p=((t*0.6+k/3)%1); h+=T(x+18*s+p*30,y-110*s-p*50,'Z',14+8*k,'#C8B6FF').replace('<text',`<text opacity="${1-p}"`);}
 return h}
function flask(x,y,s,t){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 -26 h16 v14 l16 30 q4 10 -8 10 h-32 q-12 0 -8 -10 l16 -30Z" fill="#FF6AC8" opacity=".85" stroke="#fff" stroke-width="2.5" filter="url(#glwR)"/>${[0,1,2].map(k=>{const p=(t*1.2+k/3)%1;return `<circle cx="${-6+6*k}" cy="${14-p*40}" r="${2+k}" fill="#FFD0F0" opacity="${1-p}"/>`}).join('')}</g>`}
const ft=(t,t0,x,y,txt,bg,fg='#fff',rot=-3,sz=15,t1)=>rtag(t,t0,x,y,txt,bg,fg,rot,sz,t1);
function xmark(x,y,s,k){return k<=0?'':`<g transform="translate(${x} ${y}) scale(${s*(0.6+0.4*eob(clamp(k)))})" opacity="${clamp(k*2)}"><path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke="#FF2A3A" stroke-width="10" stroke-linecap="round" filter="url(#glwR)"/></g>`}
// ---------- scenes ----------
FR.hook=t=>{const a=A.hook.t0; let h=noir(t,{table:350});
 h+=newspaper(180,392,1.0,-3)+dfish(170,372,1.05,{rot:-6})+beer(300,300,0.82);
 const td=aw('hook','deadliest')-0.1; if(t>td) h+=`<g opacity="${clamp((t-td)/0.3)}">${T(250,410,'☠️',34,'#fff')}</g>`;
 h+=stamp(175,382,'TOXIN #1','#E5322D',pop(t,td,0.3),-6,26);
 const to=aw('hook','off')-0.1; const k=pop(t,to,0.35);
 if(k>0) h+=`<g opacity="${k}" transform="translate(${-140+200*eob(k)} 0)"><g transform="translate(-30 222) scale(.85)"><rect x="40" y="-46" width="150" height="92" rx="6" fill="#6E4A28" stroke="#2A1406" stroke-width="3"/>${[0,1,2].map(i=>`<rect x="44" y="${-40+i*30}" width="142" height="4" fill="#2A1406" opacity=".6"/>`).join('')}${tag(115,-6,'OFF THE STREET',"#0B1020",'#fff',-4,11)}${tag(115,24,'$5',"#FFD84A",'#0B1020',3,16)}</g></g>`;
 const tn=aw('hook','checks')-0.15; const kc=pop(t,tn,0.3);
 if(kc>0) h+=`<g opacity="${kc}">${tag(180,575,'CHECKED ✓','#2FA866','#fff',-5,18)}<path d="M108 587 L254 555" stroke="#FF2A3A" stroke-width="7" stroke-linecap="round" filter="url(#glwR)"/></g>`;
 return h};
FR.nosmell=t=>{let h=noir(t); h+=dfish(185,300,1.25,{rot:-3});
 const sx=40+((t*0.9)%1)*280; h+=`<rect x="${sx-3}" y="210" width="6" height="180" fill="#3EFF9A" opacity=".8" filter="url(#glwR)"/><rect x="${sx-40}" y="210" width="40" height="180" fill="#3EFF9A" opacity=".08"/>`;
 const rows=[['taste','TASTE: NORMAL ✅'],['smell','SMELL: NORMAL ✅'],['normal','LOOKS: NORMAL ✅']];
 rows.forEach((r,i)=>{h+=ft(t,aw('nosmell',r[0])-0.1,[95,180,270][i],[400,430,400][i],r[1],i===2?'#0B1020':'#13361F','#3EFF9A',i%2?3:-3,13);});
 h+=stamp(180,575,'☠️ TOXIN INSIDE','#E5322D',pop(t,aw('nosmell','normal')+0.35,0.3),-4,20);
 return h};
FR.killer=t=>{const a=A.killer.t0; let h=noir(t);
 h+=`<g transform="translate(180 300) rotate(-3)" filter="url(#drop)"><path d="M-140 -130 L-40 -130 L-26 -146 L60 -146 L70 -130 L140 -130 L140 140 L-140 140Z" fill="#C9A15E" stroke="#6E4A28" stroke-width="3"/><rect x="-118" y="-104" width="120" height="150" fill="#1A1A22" stroke="#fff" stroke-width="5"/>${T(60,-90,'CASE FILE',14,'#3A2414')}${[0,1,2,3,4].map(i=>`<rect x="18" y="${-70+i*22}" width="${100-10*(i%3)}" height="5" fill="#6E4A28" opacity=".7"/>`).join('')}<rect x="-10" y="70" width="130" height="34" fill="none" stroke="#E5322D" stroke-width="3" transform="rotate(-6 55 87)"/><text x="55" y="94" text-anchor="middle" font-family="MS" font-weight="900" font-style="italic" font-size="17" fill="#E5322D" transform="rotate(-6 55 87)">WANTED</text></g>`;
 const th=aw('killer','hitman')-0.15, k=eob(clamp((t-th)/0.45));
 h+=killer(118,330-28*k,0.78+0.32*k,t,{grin:t>aw('killer','free')});
 h+=ft(t,aw('killer','clostridium')-0.1,180,548,'C. BOTULINUM','#0B1020','#FF5A5A',-3,17);
 h+=ft(t,aw('killer','no')-0.1,100,600,'EVIDENCE: 0','#E5322D','#fff',4,13);
 h+=ft(t,aw('killer','free')-0.1,262,600,'FEE: $0','#FFD84A','#0B1020',-4,15);
 return h};
FR.taxi=t=>{const a=A.taxi.t0, ts=aw('taxi','swallows'), tx=aw('taxi','taxis'), tn=aw('taxi','next');
 let h=`<rect width="360" height="640" fill="url(#water)"/>`;
 for(let i=0;i<7;i++) h+=`<path d="M${i*60-40+Math.sin(t+i)*10} 0 L${i*60+20} 640" stroke="#7FE0D0" stroke-width="18" opacity=".035"/>`;
 h+=`<path d="M0 410 Q60 396 120 408 T240 402 T360 410 L360 640 L0 640Z" fill="#2A2418"/><path d="M0 418 Q90 408 180 420 T360 416" stroke="#4A3E28" stroke-width="3" fill="none"/>`;
 for(let i=0;i<18;i++) h+=`<ellipse cx="${20*i+10*rnd(i)}" cy="${430+40*rnd(i+5)}" rx="${4+6*rnd(i+2)}" ry="${2+3*rnd(i+4)}" fill="#3E3424"/>`;
 for(let i=0;i<5;i++){const x=30+i*80; h+=`<path d="M${x} 412 Q${x+Math.sin(t*1.5+i)*14} 360 ${x+4} 320" stroke="#2E5A2E" stroke-width="5" fill="none" stroke-linecap="round"/>`;}
 for(let i=0;i<10;i++){const p=(t*0.25+rnd(i))%1; h+=`<circle cx="${40+280*rnd(i+11)}" cy="${400-p*300}" r="${1.5+2*rnd(i)}" fill="none" stroke="#BFF" stroke-width="1" opacity="${0.5*(1-p)}"/>`;}
 const eaten=t>ts+0.25; const sx=210, sy=398;
 if(!eaten) h+=killer(sx-30,sy,0.62,t,{sleep:1});
 // fish approaches, swallows, swims off with TAXI
 let fx, fy=330+Math.sin(t*3)*6, mo=0;
 if(t<ts){const k=eio(clamp((t-ts+1.4)/1.4)); fx=lerp(460,sx+96,k); fy=lerp(300,sy-34,k); mo=clamp((t-ts+0.6)/0.4);}
 else if(t<tx){fx=sx+96; fy=sy-34; mo=clamp(1-(t-ts)/0.3);}
 else {const k=eio(clamp((t-tx)/1.6)); fx=lerp(sx+96,-160,k); fy=lerp(sy-34,280,k);}
 h+=dfish(fx,fy,0.75,{live:1,mouth:mo,taxi:t>tx,rot:Math.sin(t*4)*2});
 if(t>ts&&t<ts+0.5) h+=T(fx-80,fy-40,'GULP!',22,'#FFD84A');
 h+=ft(t,aw('taxi','spores')-0.1,110,240,'💤 SPORE','#0B1020','#C8B6FF',-4,14);
 h+=ft(t,aw('taxi','mud')-0.1,90,452,'RIVER MUD','#3E3424','#fff',-3,15);
 h+=stamp(220,575,'NEXT STOP: YOU','#E5322D',pop(t,tn,0.3),-5,19);
 return h};
FR.ambush=t=>{const a=A.ambush.t0, ti=aw('ambush','inside')-0.2; let h=noir(t);
 if(t<ti){ // drying line under awning
  h+=`<path d="M-10 160 L370 190 L370 210 L-10 182Z" fill="#5A3418" stroke="#2A1406" stroke-width="3"/>`; for(let i=0;i<9;i++) h+=`<path d="M${i*42} ${164+i*3} L${i*42+10} ${186+i*3}" stroke="#2A1406" stroke-width="2"/>`;
  h+=`<path d="M20 230 Q180 250 340 236" stroke="#C9B48A" stroke-width="2.5" fill="none"/>`;
  [70,180,290].forEach((x,i)=>{const sw=Math.sin(t*1.6+i)*4; h+=`<path d="M${x} ${238+i*2} L${x} ${262}" stroke="#C9B48A" stroke-width="2"/>`+dfish(x,350,0.55,{rot:-90+sw});});
  for(let i=0;i<26;i++){const p=(t*0.8+rnd(i))%1; h+=`<rect x="${40+280*rnd(i+3)}" y="${240+p*200}" width="3" height="3" fill="#fff" opacity="${0.8*(1-p)}" transform="rotate(45 ${40+280*rnd(i+3)} ${240+p*200})"/>`;}
  h+=`<circle cx="320" cy="120" r="26" fill="#FFB43E" opacity=".5" filter="url(#glwR)"/>`;
  h+=stamp(180,560,'NOT GUTTED','#E5322D',pop(t,aw('ambush','gutted')-0.1,0.3),-5,22);
  h+=ft(t,aw('ambush','salted')-0.1,100,440,'🧂 SALTED','#F4F7FA','#0B1020',-4,13)+ft(t,aw('ambush','dried')-0.1,260,440,'☀️ DRIED WHOLE','#FFD84A','#0B1020',4,13);
 } else { // x-ray cross-section, killer moves gut -> meat
  const z=eob(clamp((t-ti)/0.4)); h+=`<g transform="translate(180 300) scale(${0.6+0.4*z}) translate(-180 -300)">`;
  h+=`<path d="M-30 300 Q60 170 250 180 Q340 196 370 290 L370 310 Q340 404 250 420 Q60 430 -30 300Z" fill="url(#meat)" stroke="#FF5A5A" stroke-width="3" filter="url(#glwR)"/>`;
  h+=`<path d="M40 300 Q90 352 170 350 Q210 340 200 316 Q170 300 130 318 Q90 326 40 300Z" fill="#4A1A2A" stroke="#2A0A14" stroke-width="2"/>`;
  h+=T(120,388,'BELLY',13,'#FFD0D0')+T(270,250,'MEAT',13,'#FFE0C0');
  const tm=aw('ambush','no')-0.3, mk=eio(clamp((t-tm)/1.0)); const kx=lerp(130,250,mk), ky=lerp(336,290,mk);
  h+=`<path d="M140 330 Q200 300 250 292" stroke="#FFD84A" stroke-width="3.5" stroke-dasharray="7 6" fill="none" opacity=".9"/><path d="M244 284 L256 292 L242 300" stroke="#FFD84A" stroke-width="3.5" fill="none"/>`;
  h+=killer(kx,ky,0.32,t,{nocase:1})+`</g>`;
  h+=ft(t,aw('ambush','dark')-0.1,92,190,'🌑 DARK','#0B1020','#fff',-4,15)+ft(t,aw('ambush','no')-0.1,268,190,'🚫 NO AIR','#0B1020','#fff',4,15);
  h+=stamp(180,570,'PERFECT AMBUSH','#E5322D',pop(t,aw('ambush','ambush')-0.1,0.3),-4,21);
 }
 return h};
FR.toxin=t=>{let h=`<rect width="360" height="640" fill="url(#meat)"/><rect width="360" height="640" fill="#200608" opacity=".55"/>`;
 for(let i=0;i<9;i++) h+=`<path d="M${-20+i*48} 140 Q${30+i*48} 300 ${-10+i*48} 460" stroke="#FFB08A" stroke-width="2" fill="none" opacity=".18"/>`;
 const tw=aw('toxin','wake')-0.1, aw1=t>tw;
 h+=killer(150,370,0.95,t,{sleep:!aw1,flask:aw1,grin:aw1});
 if(aw1) h+=flask(290,350,1.1,t)+flask(250,388,0.8,t+1);
 h+=ft(t,aw('toxin','smell')-0.1,95,190,'NO SMELL','#0B1020','#fff',-4,15)+ft(t,aw('toxin','taste')-0.1,265,190,'NO TASTE','#0B1020','#fff',4,15);
 h+=stamp(180,570,'NO EVIDENCE','#E5322D',pop(t,aw('toxin','evidence')-0.1,0.3),-4,22);
 return h};
FR.salt=t=>{let h=noir(t);
 const L=[['salt','🧂','SALT','NOT ALWAYS ENOUGH'],['drying','☀️','DRYING','SPORES SURVIVE'],['sniff','👃','SNIFF TEST','USELESS']];
 L.forEach((r,i)=>{const t0=aw('salt',r[0])-0.1, k=pop(t,t0,0.3); if(k<=0) return; const y=184+i*82;
  h+=`<g opacity="${k}" transform="translate(${-60*(1-eo(k))} 0)"><g transform="translate(180 ${y})" filter="url(#drop)"><rect x="-150" y="-32" width="300" height="64" rx="14" fill="#140A0E" stroke="#FF2A3A" stroke-width="2.5"/>${T(-118,12,r[1],30,'#fff')}${T(-20,-2,r[2],18,'#fff')}${T(-20,20,r[3],12,'#FF8A8A')}</g></g>`+xmark(296,y,0.55,pop(t,t0+0.35,0.25));});
 h+=killer(180,445,0.5,t,{grin:1,shine:1,nocase:1});
 return h};
FR.receipt=t=>{const th=aw('receipt','hitman')-0.15, tp=aw('receipt','paid')-0.1; let h=noir(t,{table:330});
 h+=newspaper(180,360,0.8,-3)+dfish(150,350,0.75,{rot:-6})+beer(290,300,0.6);
 const k=eob(clamp((t-th)/0.4)); if(t>th) h+=killer(150,330-80*k,0.5*clamp(k*1.2),t,{grin:1});
 const rk2=clamp((t-A.receipt.t0-0.2)/1.4), rh=40+200*eo(rk2);
 h+=`<g transform="translate(250 150) rotate(4)" filter="url(#drop)"><path d="M-70 0 H70 V${rh} l-10 6 l-10 -6 l-10 6 l-10 -6 l-10 6 l-10 -6 l-10 6 l-10 -6 l-10 6 l-10 -6 l-10 6 l-10 -6 l-10 6 l-10 -6 Z" fill="#F8F6F0"/>`;
 const lines=[['DRIED FISH','$5.00',0],['BEER','$4.00',0],['HITMAN ×1','FREE',1]];
 lines.forEach((l,i)=>{const y=34+i*34; if(y<rh-10) h+=`<text x="-60" y="${y}" font-family="MS" font-weight="800" font-size="13" fill="${l[2]?'#E5322D':'#1A1A22'}">${l[0]}</text><text x="60" y="${y}" text-anchor="end" font-family="MS" font-weight="800" font-size="13" fill="${l[2]?'#E5322D':'#1A1A22'}">${l[1]}</text>`;});
 if(rh>150) h+=`<path d="M-60 140 H60" stroke="#1A1A22" stroke-dasharray="4 4"/>`;
 h+=`</g>`;
 h+=stamp(250,330,'PAID BY: YOU','#E5322D',pop(t,tp,0.3),-6,18);
 return h};
FR.case=t=>{let h=noir(t);
 h+=`<g transform="translate(180 300) rotate(-2)" filter="url(#drop)"><rect x="-150" y="-150" width="300" height="290" fill="url(#paperG)" stroke="#A89E86" stroke-width="2"/><rect x="-136" y="-138" width="272" height="34" fill="#1A1A22"/>${T(0,-114,'NEW YORK · 1987',20,'#fff')}`;
 // mini map: NYC -> Israel
 h+=`<path d="M-126 -84 H126 V20 H-126Z" fill="#CFE0E8" stroke="#8AA0AA"/><path d="M-126 -84 Q-110 -40 -84 -50 Q-70 -20 -96 20 H-126Z" fill="#B9C9A0"/><path d="M60 -84 Q70 -50 100 -40 Q120 -60 126 -84Z M70 20 Q90 -10 126 -14 V20Z" fill="#B9C9A0"/>`;
 const fl=eio(clamp((t-aw('case','same')+0.2)/0.9));
 h+=`<path d="M-90 -40 Q10 -110 ${lerp(-90,96,fl)} ${lerp(-40,-28,fl)}" stroke="#E5322D" stroke-width="3" stroke-dasharray="6 5" fill="none"/>`;
 h+=`<circle cx="-90" cy="-40" r="7" fill="#E5322D" stroke="#fff" stroke-width="2"/>${T(-90,-56,'NYC',11,'#1A1A22')}`;
 if(fl>0.95) h+=`<circle cx="96" cy="-28" r="7" fill="#E5322D" stroke="#fff" stroke-width="2"/>${T(96,-44,'ISRAEL',11,'#1A1A22')}`;
 h+=dfish(0,74,0.55,{rot:-4})+`</g>`;
 h+=ft(t,aw('case','never')-0.1,180,470-60,'UNGUTTED · SALT-CURED','#0B1020','#FFD84A',-3,12);
 h+=ft(t,aw('case','both')-0.1,90,560,'2 SICK (NY)','#E5322D','#fff',-4,14)+ft(t,aw('case','six')-0.1,262,560,'+6 SICK (ISRAEL)','#E5322D','#fff',4,13);
 h+=stamp(180,606,'1 DIED','#0B1020',pop(t,aw('case','died')-0.1,0.3),-3,18);
 h+=ft(t,A.case.t0+0.4,280,160,'CDC REPORT','#F4F7FA','#0B1020',5,11);
 return h};
FR.body=t=>{let h=noir(t)+'<g transform="translate(0 44)">'; const td=aw('body','double')-0.1, tsw=aw('body','swallow')-0.1, tb=aw('body','breathe')-0.1;
 h+=`<g transform="translate(180 0)" filter="url(#glwR)"><path d="M-60 120 Q-60 168 -40 190 Q-30 214 -32 232 Q-104 246 -118 300 L-130 440 L130 440 L118 300 Q104 246 32 232 Q30 214 40 190 Q60 168 60 120 Q60 76 0 76 Q-60 76 -60 120Z" fill="#160A10" stroke="#FF5A6A" stroke-width="2.5"/></g>`;
 for(let i=0;i<8;i++){const p=(t*0.8+i/8)%1; h+=`<path d="M180 200 L${120+i*17} 420" stroke="#FFD84A" stroke-width="1.4" opacity="${0.15+0.35*(1-p)}" stroke-dasharray="3 6"/>`;}
 const dv=t>td?4+3*Math.sin(t*6):0;
 [[-20],[20]].forEach(([dx])=>{h+=`<ellipse cx="${180+dx}" cy="138" rx="9" ry="6" fill="#fff"/><circle cx="${180+dx}" cy="138" r="3.5" fill="#000"/>`; if(dv) h+=`<g opacity=".5"><ellipse cx="${180+dx+dv}" cy="${138+dv/2}" rx="9" ry="6" fill="#fff"/><circle cx="${180+dx+dv}" cy="${138+dv/2}" r="3.5" fill="#000"/></g>`;});
 if(t>tsw) h+=`<ellipse cx="180" cy="212" rx="22" ry="8" fill="none" stroke="#FF2A3A" stroke-width="${4+2*Math.sin(t*9)}" filter="url(#glwR)"/>`;
 const lb=t>tb?0.6+0.4*Math.sin(t*7):0;
 h+=`<path d="M176 250 Q140 250 132 300 Q128 350 168 352 Q176 320 176 250Z M184 250 Q220 250 228 300 Q232 350 192 352 Q184 320 184 250Z" fill="${lb?'#FF2A3A':'#6A2A3A'}" opacity="${lb?0.4+0.5*lb:0.7}" stroke="#FF8A9A" stroke-width="2"/>`;
 h+=ft(t,td,290,140,'👀 DOUBLE VISION','#0B1020','#fff',4,12)+ft(t,tsw,70,212,'HARD TO SWALLOW','#0B1020','#fff',-4,11)+'</g>'+ft(t,tb,180,575,'🫁 HARD TO BREATHE','#E5322D','#fff',-3,18);
 return h};
FR.stat=t=>{let h=noir(t);
 h+=`<g filter="url(#drop)"><rect x="30" y="330" width="250" height="26" rx="8" fill="#DDE6EE"/><rect x="40" y="356" width="8" height="70" fill="#8A949E"/><rect x="262" y="356" width="8" height="70" fill="#8A949E"/><rect x="30" y="300" width="250" height="34" rx="10" fill="#F4F7FA"/><ellipse cx="70" cy="300" rx="30" ry="14" fill="#fff"/></g>`;
 h+=`<circle cx="80" cy="282" r="20" fill="#B07A50"/><path d="M96 286 Q130 292 160 300" stroke="#8ABED0" stroke-width="5" fill="none"/><path d="M70 286 q10 8 20 0" stroke="#5A3A2A" stroke-width="2" fill="none"/>`;
 h+=`<path d="M60 296 Q140 270 290 290 L290 320 L60 320Z" fill="#7FA8D0"/>`;
 h+=`<g transform="translate(296 250)" filter="url(#drop)"><rect x="-26" y="-70" width="56" height="150" rx="8" fill="#C9D2DC" stroke="#59607A" stroke-width="2"/><rect x="-18" y="-60" width="40" height="34" rx="4" fill="#0B1020"/>${(()=>{let p='M-16 -43';for(let i=0;i<10;i++){const x=-16+i*4, ph=(t*2+i*0.25)%1; p+=` L${x} ${-43-(ph<0.3?10*Math.sin(ph/0.3*Math.PI):0)}`;}return `<path d="${p}" stroke="#3EFF9A" stroke-width="1.8" fill="none"/>`})()}<path d="M-26 0 Q-120 20 -200 36" stroke="#8ABED0" stroke-width="5" fill="none"/><circle cx="2" cy="20" r="${9+3*Math.sin(t*3)}" fill="#59607A"/></g>`;
 h+=ft(t,aw('stat','survive')-0.1,180,200,'✅ MOST SURVIVE WITH TREATMENT','#2FA866','#fff',-3,12);
 h+=stamp(180,570,'WEEKS ON A VENTILATOR','#E5322D',pop(t,aw('stat','weeks')-0.1,0.3),-4,17);
 return h};
FR.steps=t=>{let h=noir(t);
 const C=[[aw('steps','one')-0.1,'1','🚫 NO FISH FROM','RANDOM SELLERS','#E5322D'],[aw('steps','two')-0.1,'2','🔪 GUT IT FIRST','🧊 KEEP IT ICE COLD','#3E8EDE'],[aw('steps','three',1)-0.1,'3','🚑 DOUBLE VISION?','CALL 911 NOW','#2FA866']];
 C.forEach((c,i)=>{const k=pop(t,c[0],0.3); if(k<=0) return; const y=190+i*96;
  h+=`<g opacity="${k}" transform="translate(180 ${y}) scale(${0.6+0.4*eob(k)}) rotate(${i%2?2:-2})" filter="url(#drop)"><rect x="-155" y="-38" width="310" height="76" rx="16" fill="#fff" stroke="${c[4]}" stroke-width="4"/><circle cx="-122" cy="0" r="24" fill="${c[4]}"/>${T(-122,10,c[1],28,'#fff')}${T(16,-6,c[2],17,'#0B1020')}${T(16,22,c[3],17,c[4])}</g>`;});
 const tsl=aw('steps','sleep')-0.1, ks=pop(t,tsl,0.3);
 if(ks>0) h+=`<g opacity="${ks}" transform="translate(180 575) rotate(-3)"><rect x="-130" y="-24" width="260" height="46" rx="12" fill="#0B1020" stroke="#FF2A3A" stroke-width="3"/>${T(-96,10,'🛏️',22,'#fff')}${T(18,8,"DON'T SLEEP IT OFF",16,'#fff')}<path d="M-118 -12 L-74 18" stroke="#FF2A3A" stroke-width="5" stroke-linecap="round"/></g>`;
 return h};
FR.end=t=>{let h=noir(t,{table:380}); h+=newspaper(180,420,0.85,-3)+dfish(160,410,0.8,{rot:-6})+beer(292,350,0.6);
 h+=killer(180,300,0.7,t,{cuffs:1,nocase:1});
 h+=ft(t,A.end.t0+0.2,180,200,'📲 SEND TO THAT FRIEND','#FFD84A','#0B1020',-3,16);
 return h};
// ---------- hook into fastshort ----------
const _fiSetup=window.setup; window.setup=function(d){_fiSetup(d); if(!d.scenes.some(s=>s.act==='taxi')) return;
 RH=RH_FISH; for(const k in R) delete R[k]; Object.assign(R,FR);
 const v=$('#v defs'); if(v&&!v.dataset.fi){v.dataset.fi=1; v.insertAdjacentHTML('beforeend',fdefs());}
 const st=document.createElement('style'); st.textContent='#head b{background:#0B0B10;color:#fff;box-shadow:3px 3px 0 #FF2A3A}#head b.r{background:#E5322D;color:#fff;box-shadow:3px 3px 0 #0B0B10}#logo{border-color:#FF2A3A}'; document.head.appendChild(st);
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: CDC MMWR 36(49), 1987 (type E botulism, ungutted salted whitefish: 2 cases NY, 6 Israel, 1 death); CDC botulism surveillance (≈5% fatality); FDA Fish &amp; Fishery Products Hazards Guidance (C. botulinum, evisceration, refrigeration).';};
