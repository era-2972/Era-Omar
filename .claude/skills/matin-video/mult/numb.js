// ===== Arm numbness Short (XRAY LAB) — fun x-ray micro world =====
const RH_NUMB={hook:'WHY DOES YOUR ARM<br>*GO NUMB?* 😴',cable:'THE NERVE<br>*CABLE* 🔌',press:'**SQUEEZED**<br>AGAINST BONE',lost:'*NO SIGNAL* 📵',wake:'*REBOOT* ⚡',pins:'*PINS & NEEDLES*',fine:'WIGGLE IT 👋',stroke:'**CALL 911** 🚑',end:''};
const NR={};
function ndefs(){return `
<linearGradient id="nNerve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE98A"/><stop offset=".5" stop-color="#F5B800"/><stop offset="1" stop-color="#A86A00"/></linearGradient>
<linearGradient id="nNerveD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A7AB8"/><stop offset="1" stop-color="#1A2A5A"/></linearGradient>
<linearGradient id="nBone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#B8C4D8"/></linearGradient>
<radialGradient id="nBrain" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFD0E0"/><stop offset=".6" stop-color="#F48AB0"/><stop offset="1" stop-color="#A83A6A"/></radialGradient>
<linearGradient id="nSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6CFB2"/><stop offset=".55" stop-color="#DFA684"/><stop offset="1" stop-color="#B9785A"/></linearGradient><linearGradient id="nSkinB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8C8F8"/><stop offset=".55" stop-color="#6A98E0"/><stop offset="1" stop-color="#3A64B0"/></linearGradient><pattern id="nGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0 H0 V24" fill="none" stroke="#2A4A8A" stroke-width=".8" opacity=".55"/></pattern>`}
const nbg=(t)=>`<rect width="360" height="640" fill="url(#gBg)"/><rect width="360" height="640" fill="url(#nGrid)"/>`;
// realistic arm (top view, right hand palm-down): elbow x=-210, wrist x=0, fingertips ~x=125
const NF=[[-24,50,14,-6],[-8,57,14.5,-2],[8,53,14,2],[23,41,12,8]];
function nfinger(L,w,o={}){const tip=L, r=w*0.42; let h=`<path d="M0 ${-w/2} C${L*0.4} ${-w/2-1} ${L-w*0.6} ${-r} ${L-w*0.45} ${-r} Q${L} ${-r} ${L} 0 Q${L} ${r} ${L-w*0.45} ${r} C${L-w*0.6} ${r} ${L*0.4} ${w/2+1} 0 ${w/2}Z"/>`;
 if(o.det) h+=`<ellipse cx="${L-7}" cy="0" rx="6" ry="${w*0.3}" fill="#FFE4D4" opacity=".75"/><path d="M${L*0.36} ${-w*0.3} q2 ${w*0.3} 0 ${w*0.6} M${L*0.68} ${-w*0.27} q2 ${w*0.27} 0 ${w*0.54}" stroke="#9A5A40" stroke-width="1.2" fill="none" opacity=".55"/>`;
 return h}
function narmShape(wig,det){let h=`<path d="M-215 -36 C-170 -42 -110 -34 -40 -26 Q-14 -23 0 -22 L0 22 Q-14 24 -40 27 C-110 34 -170 40 -215 38Z"/>`;
 h+=`<path d="M-4 -23 Q28 -31 64 -33 Q74 -33 74 -24 L74 27 Q74 33 64 32 Q28 30 -4 23Z"/>`;
 NF.forEach((f,i)=>{h+=`<g transform="translate(66 ${f[0]}) rotate(${f[3]+wig*(i%2?9:-9)})">${nfinger(f[1],f[2],{det})}</g>`;});
 h+=`<g transform="translate(14 -21) rotate(${-40+wig*6})">${nfinger(44,17,{det})}</g>`;
 return h}
function narm(x,y,s,t,o={}){const xr=o.xray||0, N=9, wig=o.wig?Math.sin(t*10):0;
 let h=`<g transform="translate(${x} ${y}) rotate(${o.rot||0}) scale(${s})">`;
 h+=`<g fill="url(#${o.blue?'nSkinB':'nSkin'})" opacity="${1-0.75*xr}" filter="url(#drop)">${narmShape(wig,!xr)}</g>`;
 if(!xr) h+=`<g fill="none" stroke="${o.blue?'#2A4A8A':'#9A5A40'}" stroke-width="1.6" opacity=".45">${NF.map(f=>`<path d="M60 ${f[0]-4} q6 4 0 8"/>`).join('')}<path d="M-4 -18 q4 18 0 36"/><path d="M-200 -20 C-140 -16 -80 -14 -30 -10" stroke-width="1" opacity=".5"/></g><path d="M-180 -30 C-120 -32 -60 -26 -10 -18" stroke="#fff" stroke-width="5" opacity=".18" fill="none" stroke-linecap="round"/>`;
 if(xr>0){h+=`<g opacity="${xr}"><g fill="#4A8AE8" fill-opacity=".25" stroke="#9FDBFF" stroke-width="1.6">${narmShape(wig,0)}</g>`;
  h+=`<g fill="url(#nBone)" opacity=".9"><rect x="-205" y="-20" width="198" height="11" rx="5.5"/><rect x="-205" y="9" width="198" height="11" rx="5.5"/><circle cx="-8" cy="-14" r="8"/><circle cx="-8" cy="14" r="8"/>${[[6,-12],[6,0],[6,12],[18,-14],[18,-2],[18,10]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="5.5"/>`).join('')}</g>`;
  NF.forEach((f,i)=>{h+=`<path d="M24 ${f[0]*0.45} L64 ${f[0]}" stroke="url(#nBone)" stroke-width="5.5" stroke-linecap="round"/><g transform="translate(66 ${f[0]}) rotate(${f[3]+wig*(i%2?9:-9)})">${[[3,0.36],[f[1]*0.4,0.66],[f[1]*0.7,0.93]].map((b,j,arr)=>`<path d="M${b[0]} 0 L${f[1]*b[1]-3} 0" stroke="url(#nBone)" stroke-width="${5-j}" stroke-linecap="round"/>`).join('')}</g>`;});
  h+=`<g transform="translate(14 -21) rotate(${-40+wig*6})"><path d="M2 0 L18 0 M22 0 L40 0" stroke="url(#nBone)" stroke-width="5" stroke-linecap="round"/></g>`;
  const bd=(o.bend||0)*12, lit=o.fib==null?1:o.fib;
  h+=`<path d="M-215 -2 Q-110 ${-2+bd} -60 ${-2+bd} Q-20 ${-2+bd} 6 -2" stroke="url(#${lit>0.3?'nNerve':'nNerveD'})" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  for(let k=0;k<N;k++){const on=(k/N)<lit; const fl=o.chaos?(Math.sin(t*40+k*7)>0.1):on; const yy=-6+k*1.2;
   h+=`<path d="M-215 ${yy} Q-110 ${yy+bd} -60 ${yy+bd} Q-20 ${yy+bd} 6 ${yy}" stroke="${fl?'#FFF2A0':'#2A3A6A'}" stroke-width="1" fill="none" opacity="${fl?0.95:0.8}" ${fl?'filter="url(#glow2)"':''}/>`;}
  const on=lit>0.4||o.chaos;
  NF.forEach((f,i)=>{h+=`<g transform="translate(66 ${f[0]}) rotate(${f[3]+wig*(i%2?9:-9)})"><path d="M-60 ${-f[0]*0.9} Q-30 ${-f[0]*0.3} 0 0 L${f[1]-6} 0" transform="translate(0 2)" stroke="${on?'#FFD84A':'#3A4A7A'}" stroke-width="2.6" fill="none" ${on?'filter="url(#glow2)"':''}/></g>`;});
  if(o.chaos) for(let k=0;k<6;k++){const xx=-190+rnd(k+Math.floor(t*12))*290, yy=-30+rnd(k+3+Math.floor(t*12))*50; h+=`<path d="M${xx} ${yy} l6 10 l-5 2 l8 12" stroke="#fff" stroke-width="2.2" fill="none" filter="url(#glow2)"/>`;}
  h+=`</g>`;}
 if(o.stars) for(let k=0;k<14;k++){const tw=0.5+0.5*Math.sin(t*6+k*2); h+=`<path d="M${-190+rnd(k)*300} ${-24+rnd(k+5)*48} m0 -5 l1.4 3.6 l3.6 1.4 l-3.6 1.4 l-1.4 3.6 l-1.4 -3.6 l-3.6 -1.4 l3.6 -1.4z" fill="#fff" opacity="${tw*o.stars}"/>`;}
 if(o.pins){const n=Math.floor(26*o.pins); for(let k=0;k<n;k++){const px=-190+rnd(k+40)*300, py=-22+rnd(k+60)*42, a=-30+rnd(k+80)*60; h+=`<g transform="translate(${px} ${py}) rotate(${a})"><path d="M0 0 V-26" stroke="#D8DCE2" stroke-width="1.6"/><circle cy="-28" r="4" fill="#E5322D"/><circle cx="-1.2" cy="-29.5" r="1.3" fill="#fff" opacity=".7"/></g>`;}}
 if(o.gold) h+=`<g fill="#FFD84A" opacity="${0.35*o.gold}" filter="url(#glow2)">${narmShape(wig,0)}</g>`;
 return h+`</g>`}
// nerve character face (plug head)
function nface(x,y,s,t,o={}){const m=o.mood||'happy', dark=o.dark;
 let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><rect x="-40" y="-8" width="30" height="16" fill="url(#${dark?'nNerveD':'nNerve'})"/><circle r="26" fill="url(#${dark?'nNerveD':'nNerve'})" stroke="#7A4A00" stroke-width="2"/><ellipse cx="-8" cy="-12" rx="9" ry="5" fill="#fff" opacity=".45"/>`;
 if(m==='sleep'||m==='weak') h+=`<path d="M-13 -3 q5 4 10 0 M3 -3 q5 4 10 0" stroke="#3A2000" stroke-width="2.5" fill="none"/>`;
 else h+=`<ellipse cx="-8" cy="-4" rx="5.5" ry="${m==='shock'?8:6.5}" fill="#fff"/><ellipse cx="8" cy="-4" rx="5.5" ry="${m==='shock'?8:6.5}" fill="#fff"/><circle cx="-7" cy="-3" r="3" fill="#1A1000"/><circle cx="9" cy="-3" r="3" fill="#1A1000"/>`;
 if(m==='crazy') h+=`<circle cx="-7" cy="-3" r="4" fill="none" stroke="#1A1000" stroke-width="1.2"/><circle cx="9" cy="-3" r="4" fill="none" stroke="#1A1000" stroke-width="1.2"/>`;
 h+=m==='weak'?`<path d="M-7 13 Q0 8 7 13" stroke="#3A2000" stroke-width="2.5" fill="none"/>`:m==='shock'?`<ellipse cx="0" cy="12" rx="4" ry="5" fill="#3A2000"/>`:`<path d="M-10 8 Q0 18 10 8 Q0 12 -10 8Z" fill="#3A2000" stroke="#3A2000" stroke-width="2"/>`;
 if(m==='crazy') for(let k=0;k<4;k++){const a=k*1.6+t*6; h+=`<path d="M${Math.cos(a)*30} ${Math.sin(a)*30} l5 6 l-4 1 l6 8" stroke="#fff" stroke-width="2" fill="none"/>`;}
 return h+`</g>`}
function nbrain(x,y,s,t,o={}){let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-60 10 Q-70 -40 -30 -52 Q0 -70 30 -54 Q70 -44 62 4 Q60 40 20 42 Q0 50 -24 42 Q-60 40 -60 10Z" fill="url(#nBrain)" stroke="#8A2A5A" stroke-width="2.5"/>`;
 [[-40,-20,-10,-40,10,-26],[-30,10,0,-6,30,8],[10,-40,30,-20,50,-30],[-50,20,-20,30,0,24]].forEach(p=>h+=`<path d="M${p[0]} ${p[1]} Q${p[2]} ${p[3]} ${p[4]} ${p[5]}" stroke="#B84A7A" stroke-width="3" fill="none" stroke-linecap="round"/>`);
 if(o.spark) for(let k=0;k<5;k++){const a=k*1.3+t*9; h+=`<path d="M${Math.cos(a)*64} ${Math.sin(a)*48} l6 8 l-5 1 l7 10" stroke="#FFF27A" stroke-width="2.5" fill="none" filter="url(#glow2)"/>`;}
 return h+`</g>`}
function sleeper(t,o={}){let h=`<ellipse cx="120" cy="330" rx="120" ry="44" fill="#F2F4F8" filter="url(#drop)"/><ellipse cx="110" cy="320" rx="90" ry="24" fill="#fff" opacity=".6"/>`;
 h+=bust(o.x||140,o.y||300,0.62,t,{mood:o.mood||'calm',lid:o.lid==null?1:o.lid,rot:o.rot==null?-75:o.rot,light:'phone',dark:0.15});
 h+=`<ellipse cx="300" cy="300" rx="150" ry="130" fill="#2E52A0"/><path d="M-20 395 Q140 300 380 225 V640 H-20Z" fill="#2E52A0"/><path d="M-20 395 Q140 300 380 225" stroke="#5A7AC8" stroke-width="5" fill="none"/>`;
 if(o.zz!==0) for(let k=0;k<3;k++){const p=(t*0.6+k/3)%1; h+=`<text x="${200+p*40}" y="${240-p*60}" font-family="MS" font-weight="900" font-size="${16+p*10}" fill="#fff" opacity="${1-p}">z</text>`;}
 return h}
const nfin=h=>h+svign()+grain();
// ---------- scenes ----------
NR.hook=t=>{const a=A.hook.t0, tb=aw('hook','blood')-0.3, tn=aw('hook','nerve')-0.3;
 if(t<tb){const bl=clamp((t-a-0.6)/1.2); let h=bedroom(t)+sleeper(t)+`<ellipse cx="300" cy="330" rx="140" ry="100" fill="#2E52A0"/><path d="M170 300 Q300 220 400 240" stroke="#5A7AC8" stroke-width="5" fill="none"/>`+narm(190,352,0.62,t,{rot:4})+`<g opacity="${bl}">${narm(190,352,0.62,t,{rot:4,blue:1,stars:1})}</g>`+`<ellipse cx="70" cy="344" rx="70" ry="26" fill="#F2F4F8"/>`;
  return nfin(scam(180,320,sZ(t,a,tb,0.1),h));}
 let h=nbg(t);
 // vessel clamp vs nerve clamp
 const k2=t>tn;
 h+=`<g transform="translate(180 ${k2?380:270})" opacity="${k2?0.5:1}"><rect x="-140" y="-16" width="280" height="32" rx="16" fill="#C8202A" stroke="#7A0A10" stroke-width="2"/>${[0,1,2,3,4,5].map(i=>`<ellipse cx="${-120+((t*60+i*48)%240)}" cy="0" rx="10" ry="6" fill="#FF5A5A"/>`).join('')}${T(0,-30,'BLOOD VESSEL',13,'#fff')}</g>`;
 if(!k2) h+=`<g transform="translate(180 270)"><rect x="-14" y="-50" width="28" height="100" rx="6" fill="#FF8A2A" stroke="#7A3A00" stroke-width="2"/></g>${T(270,240,'?',40,'#FFD84A',{st:'#0B1020',sw:5})}`;
 if(k2){h+=`<g transform="translate(180 250)"><rect x="-140" y="-16" width="280" height="32" rx="16" fill="url(#nNerve)" stroke="#7A4A00" stroke-width="2"/>${Array.from({length:6},(_,k)=>`<path d="M-140 ${-10+k*4} H140" stroke="${k<3?'#FFF2A0':'#2A3A6A'}" stroke-width="1.2"/>`).join('')}<rect x="-14" y="-50" width="28" height="100" rx="6" fill="#FF8A2A" stroke="#7A3A00" stroke-width="2"/>${T(0,-60,'NERVE ✓',16,'#FFD84A',{st:'#0B1020',sw:4})}</g>`+nface(320,250,0.7,t,{mood:'shock'});
  h+=`<g stroke="#E5322D" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M150 356 L210 404 M210 356 L150 404"/></g>`;}
 return nfin(h+flashK(t,tn))};
NR.cable=t=>{const a=A.cable.t0, tw=aw('cable','wires')-0.3, tt=aw('cable','touch')-0.3;
 let h=nbg(t);
 if(t<tw){h+=nbrain(260,200,0.8,t)+`<circle cx="260" cy="200" r="74" fill="#5AC8FF" opacity=".12" stroke="#9FDBFF" stroke-width="2"/>`;
  h+=narm(110,380,0.6,t,{xray:1,rot:-30});
  const p=(t-a)*0.8%1; h+=`<path d="M150 340 Q200 300 230 240" stroke="#FFD84A" stroke-width="4" fill="none" stroke-dasharray="6 8" stroke-dashoffset="${-t*40}" filter="url(#glow2)"/><circle cx="${lerp(150,230,p)}" cy="${lerp(340,240,p)}" r="6" fill="#FFF2A0" filter="url(#glow2)"/>`;
  h+=nface(80,250,0.8,t,{mood:'happy'})+bub(t,a+0.4,120,190,'Hi! I\'m the nerve 🔌',{sz:12});
  return nfin(h);}
 // cross-section with thousands of fibers fanning out
 const k=eo(clamp((t-tw)/0.6)); h+=`<g transform="translate(180 290)"><circle r="${100*k+10}" fill="url(#nNerve)" stroke="#7A4A00" stroke-width="3" filter="url(#drop)"/>`;
 for(let i=0;i<90;i++){const r=Math.sqrt(rnd(i))*90*k, an=rnd(i+100)*Math.PI*2; h+=`<circle cx="${Math.cos(an)*r}" cy="${Math.sin(an)*r}" r="3.4" fill="#FFF2A0" opacity="${0.6+0.4*Math.sin(t*6+i)}"/>`;}
 h+=`</g>`;
 if(t>tt){const f=pop(t,tt,0.3); h+=`<g opacity="${f}">${T(180,445,'👆 TOUCH = ⚡ SIGNAL',16,'#fff',{st:'#0B1020',sw:4})}</g>`+flash2(t,tt,'#FFF2A0');}
 h+=at(t,tw,180,575,'⚡ THOUSANDS OF TINY WIRES','#FFD84A','#0B1020',-3,14);
 return nfin(scam(180,300,sZ(t,a,A.cable.t1,0.1),h))};
NR.press=t=>{const a=A.press.t0, tq=aw('press','squeezed')-0.3, td=aw('press','dark')-0.4;
 let h=nbg(t);
 const drop=eob(clamp((t-tq+0.2)/0.5)), bend=clamp((t-tq)/0.4);
 const lit=t<td?1:Math.max(0.05,1-(t-td)/1.6*0.95);
 h+=narm(210,360,0.95,t,{xray:1,bend,fib:lit});
 h+=`<g transform="translate(150 ${lerp(190,300,drop)}) ${sshake(t,tq+0.3,0.4,6)}" opacity="${pop(t,a+0.2,0.3)}" filter="url(#drop)"><path d="M-40 -30 Q-44 -64 0 -64 Q44 -64 40 -30" stroke="#2A2E36" stroke-width="10" fill="none"/><path d="M-60 -30 H60 Q74 30 40 50 H-40 Q-74 30 -60 -30Z" fill="#3A3E48" stroke="#14161C" stroke-width="3"/>${T(0,18,'YOUR HEAD',13,'#fff')}${T(0,38,'~11 LB',15,'#FFD84A')}</g>`;
 h+=nface(60,250,0.7,t,{mood:t>td?'weak':t>tq?'shock':'happy',dark:lit<0.4});
 if(t>tq) h+=bub(t,tq+0.4,120,200,'Can\'t... breathe...',{sz:11,t1:td+0.6});
 const n=t>td?Math.min(3,1+Math.floor((t-td)/0.55)):0; if(n) h+=T(290,240,['ONE','TWO','THREE'][n-1]+' 💡',20,'#9FC8FF',{st:'#0B1020',sw:4});
 h+=at(t,tq+0.2,180,575,'🦴 PRESSED AGAINST THE BONE','#FF8A2A','#fff',-3,14);
 return nfin(h)};
NR.lost=t=>{const a=A.lost.t0, tl=aw('lost','lift')-0.3;
 let h=nbg(t);
 if(t<tl){h+=nbrain(180,330,1.2,t);
  const k=clamp((t-a)/0.8); h+=`<g transform="translate(240 190) rotate(-20) scale(.45)" opacity="${1-0.6*k}"><g fill="none" stroke="#9FDBFF" stroke-width="4" stroke-dasharray="${8+10*k} ${4+14*k}"><path d="M-200 -30 Q-80 -34 0 -34 L30 -30 L30 34 L0 34 Q-80 34 -200 32Z"/><ellipse cx="50" cy="0" rx="40" ry="38"/></g></g>`;
  h+=`<g transform="translate(110 210)" filter="url(#drop)"><rect x="-70" y="-20" width="140" height="40" rx="10" fill="#14161C" stroke="#E5322D" stroke-width="3"/>${T(0,7,'📵 NO SIGNAL',16,'#E5322D')}</g>`;
  return nfin(h+at(t,a+0.3,180,575,'🧠 BRAIN: "WHAT ARM?"','#9FC8FF','#0B1020',-3,15));}
 // close-up: other hand lifts the limp arm by the wrist, then lets go
 const p=clamp((t-tl)/1.5);
 h=bedroom(t)+bust(270,250,0.6,t,{mood:p>0.6?'shock':'frown',lid:0.3,light:'phone'})+`<path d="M-20 420 Q180 396 380 414 V640 H-20Z" fill="#2E52A0"/>`;
 const _p=p, up=p<0.5?eo(p/0.5):p<0.62?1:Math.max(0,1-eob(clamp((p-0.62)/0.2)));
 const ang=-28*up; h+=narm(170,420-10*up,0.82,t,{rot:ang,blue:1,stars:1});
 const wx=170+Math.cos(ang*Math.PI/180)*0, wy=420-10*up;
 if(p<0.62) h+=narm(wx+22,wy-10,0.56,t,{rot:172});
 if(p>0.64){h+=T(270,470,'FLOP!',24,'#fff',{st:'#0B1020',sw:5});}
 
 h+=bub(t,tl+0.9,240,220,'Whose arm is this?! 😳',{sz:12});
 return nfin(h+at(t,tl+0.4,180,575,'🫠 LIKE SOMEONE ELSE\'S','#FF8A2A','#fff',-3,15))};
NR.wake=t=>{const a=A.wake.t0, tr=aw('wake','gone')-0.3, ts=aw('wake','switch')-0.3;
 let h;
 if(t<tr){h=bedroom(t)+sleeper(t,{rot:lerp(-75,-105,eio(clamp((t-a)/0.8))),x:lerp(140,170,clamp((t-a)/0.8))}); h+=T(260,200,'*roll*',18,'#fff',{st:'#0B1020',sw:4}); return nfin(h);}
 h=nbg(t)+narm(210,340,0.95,t,{xray:1,bend:Math.max(0,1-(t-tr)/0.4),fib:t<ts?0.1:1,chaos:t>ts});
 h+=nface(60,250,0.8,t,{mood:t>ts?'crazy':'shock'})+bub(t,ts+0.2,130,195,'I\'M BAAACK!!! ⚡',{sz:12});
 h+=flash2(t,ts,'#FFF2A0');
 return nfin(`<g transform="${sshake(t,ts,1.2,4)}">${h}</g>`+at(t,ts+0.4,180,575,'⚡ ALL AT ONCE · RANDOM','#FFD84A','#0B1020',-3,15))};
NR.pins=t=>{const a=A.pins.t0, tp=aw('pins','pins')-0.3, tn=aw('pins','no')-0.2, tw=aw('pins','waking')-0.3;
 let h=nbg(t);
 if(t<tp){h+=nbrain(180,320,1.25,t,{spark:1})+T(90,220,'?',60,'#FF8A2A',{st:'#0B1020',sw:5})+T(280,240,'?',50,'#FF8A2A',{st:'#0B1020',sw:5}); h+=bub(t,a+0.3,240,180,'Uhh... error? 🤯',{sz:12}); return nfin(h);}
 const pins=t<tn?clamp((t-tp)/0.8):Math.max(0,1-(t-tn)/0.4);
 h+=narm(210,330,0.95,t,{stars:pins,pins,gold:t>tw?clamp((t-tw)/0.5):0});
 if(t<tn) h+=`<g transform="translate(90 220) rotate(30)"><rect x="-6" y="-60" width="12" height="80" fill="#FF8A2A"/><path d="M-6 20 L0 34 L6 20Z" fill="#F2D0A0"/></g>`;
 if(t>tn) h+=bub(t,tn+0.2,240,230,'No needles. Just me! ✨',{sz:12})+nface(80,440,0.7,t,{mood:'happy'});
 return nfin(h+at(t,tp+0.3,180,575,'📌 DOCTORS CALL IT "PARESTHESIA"','#FF8A2A','#fff',-3,13))};
NR.fine=t=>{const a=A.fine.t0, te=aw('fine','every')-0.3;
 let h=nbg(t);
 if(t<te){h+=narm(200,330,0.95,t,{wig:1,stars:Math.max(0,1-(t-a)/1.6)});
  h+=`<g transform="translate(270 200)" filter="url(#drop)"><circle r="40" fill="#14161C" stroke="#2FA866" stroke-width="5"/><path d="M0 0 L0 -26" stroke="#fff" stroke-width="4" stroke-linecap="round" transform="rotate(${(t-a)*120})"/>${T(0,60,'~2 MIN',16,'#2FA866',{st:'#0B1020',sw:4})}</g>`;
  return nfin(h+at(t,a+0.4,180,575,'👋 WIGGLE YOUR FINGERS','#2FA866','#fff',-3,15));}
 for(let i=0;i<3;i++){const k=pop(t,te+i*0.25,0.25); h+=`<g opacity="${k}" transform="translate(${90+i*90} 210)"><path d="M10 -22 A24 24 0 1 0 10 22 A18 18 0 1 1 10 -22Z" fill="#FFD84A" filter="url(#glow2)"/></g>`;}
 h+=narm(170,380,0.75,t,{});
 const hk=Math.max(0,Math.sin((t-te-0.8)*8)); if(t>te+0.8) h+=`<g transform="translate(240 ${300-20*hk}) rotate(${-30+20*hk})" filter="url(#drop)"><rect x="-4" y="0" width="8" height="80" rx="4" fill="#AEB8C4"/><path d="M-26 -10 L26 -10 L20 8 L-20 8Z" fill="#E5322D"/></g>`;
 return nfin(h+at(t,te+0.3,180,575,'🌙 EVERY NIGHT? SEE A DOCTOR','#9FC8FF','#0B1020',-3,14))};
NR.stroke=t=>{const a=A.stroke.t0, tc=aw('stroke','nine')-0.2;
 const pulse=Math.sin(t*10)>0; let h=`<rect width="360" height="640" fill="#060C24"/><rect width="360" height="640" fill="${pulse?'#E5322D':'#2A5AFF'}" opacity=".14"/>`;
 const L=[['⚡','SUDDEN'],['↔️','ONE SIDE'],['😐','FACE DROOP'],['🗣️','SLURRED SPEECH']];
 L.forEach((l,i)=>{const k=pop(t,a+0.3+i*0.45,0.3); h+=`<g opacity="${k}" transform="translate(180 ${190+i*52}) scale(${0.7+0.3*eob(k)})" filter="url(#drop)"><rect x="-120" y="-20" width="240" height="40" rx="12" fill="#14182A" stroke="#E5322D" stroke-width="2.5"/>${T(-96,8,l[0],18,'#fff')}${T(14,7,l[1],16,'#fff')}</g>`;});
 if(t>tc){const k=pop(t,tc,0.3); h+=`<g opacity="${k}" transform="translate(180 430) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-90" y="-34" width="180" height="68" rx="18" fill="#E5322D" stroke="#fff" stroke-width="4"/>${T(0,15,'📞 911',38,'#fff')}</g>`;}
 return nfin(h+at(t,a+0.4,180,575,'⚠️ COULD BE A STROKE','#E5322D','#fff',-3,15))};
NR.end=t=>{const tl=aw('end','like')-0.15, tc=aw('end','comment')-0.15, tsd=aw('end','send')-0.15, tsb=aw('end','subscribe')-0.15;
 let h=nbg(t);
 let inner=`<rect x="-30" y="-60" width="60" height="14" fill="#0B1020"/>${T(0,-50,'💬 Comments',6,'#fff')}`;
 const C=[['sam.codes','my arm is asleep RIGHT NOW 💀'],['lily_b','"whose arm is this" lmao'],['tom_r','sending to my brother']]; C.forEach((c,i)=>{const k=pop(t,tc+0.2+i*0.35,0.25); if(k>0) inner+=`<g opacity="${k}"><circle cx="-22" cy="${-34+i*24}" r="5" fill="${['#FF8A2A','#9A3FE0','#3E8EDE'][i]}"/>${T(-14,-36+i*24,c[0],4.2,'#AEB8C4',{a:'start',w:700})}${T(-14,-29+i*24,c[1],4.4,'#fff',{a:'start'})}</g>`;});
 h+=`<g transform="translate(180 ${300+10*Math.sin(t*1.5)})">${phoneR(0,0,2.1,-4,inner,{bg:'#14182A'})}</g>`+nface(310,430,0.6,t,{mood:'happy'});
 const B=[[tl,'👍 LIKE','#3E8EDE',70],[tc,'💬 COMMENT','#FFD84A',180],[tsb,'SUBSCRIBE 🔔','#E5322D',290]];
 B.forEach((b,i)=>{const k=pop(t,b[0],0.3); if(k<=0) return; const press=t>b[0]+0.35&&t<b[0]+0.6?0.9:1; h+=`<g opacity="${k}" transform="translate(${b[3]} 160) scale(${(0.6+0.4*eob(k))*press})" filter="url(#drop)"><rect x="-54" y="-20" width="108" height="40" rx="14" fill="${b[2]}" stroke="#0B1020" stroke-width="3"/>${T(0,6,b[1],13,i===1?'#0B1020':'#fff')}</g>`;});
 return nfin(h+at(t,tsd,180,575,'📤 SEND TO AN ARM SLEEPER','#FF8A2A','#fff',-3,14))};
// ---------- hook into fastshort ----------
const _nbSetup=window.setup; window.setup=function(d){_nbSetup(d); if(!d.scenes.some(s=>s.act==='pins')) return;
 RH=RH_NUMB; for(const k in R) delete R[k]; Object.assign(R,NR);
 const v=$('#v defs'); if(v&&!v.dataset.nb){v.dataset.nb=1; v.insertAdjacentHTML('beforeend',sdefs()+gdefs()+ndefs());}
 const st=document.createElement('style'); st.textContent='#head b{background:#FF8A2A;color:#14080A}#head b.r{background:#E5322D;color:#fff}#sub .e{color:#FFB04A}#logo{border-color:#FF8A2A}'; document.head.appendChild(st);
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: NIH NINDS — Paresthesia; Cleveland Clinic — Why does my arm/hand fall asleep (nerve compression); CDC — Stroke signs and symptoms (sudden numbness on one side, face drooping, trouble speaking: call 911).';};
