// ===== Christmas tree Short v2: bugs as characters, macro "Fir Street", jokes, faster cuts =====
// ---- bug with accessories ----
const HAT_Y={mite:-19,aphid:-20,spring:-28,spider:-21};
function bugX(kind,x,y,s,t,o={}){let h=bug(kind,x,y,s,t,o); const bob=o.sleep?Math.sin(t*1.5)*1:Math.sin(t*6)*1.5, hy=HAT_Y[kind];
 let a=`<g transform="translate(${x} ${y+bob}) scale(${s}) rotate(${o.rot||0})">`;
 if(o.hat==='night') a+=`<path d="M-14 ${hy+4} Q0 ${hy-6} 14 ${hy+4} Q8 ${hy-18} 22 ${hy-24}" fill="#3E8EDE" stroke="#1A3A6A" stroke-width="2"/><path d="M-14 ${hy+4} Q4 ${hy-26} 22 ${hy-24} Q10 ${hy-8} 14 ${hy+4}Z" fill="#3E8EDE" stroke="#1A3A6A" stroke-width="2"/><circle cx="23" cy="${hy-24}" r="4" fill="#fff"/><rect x="-16" y="${hy+1}" width="32" height="6" rx="3" fill="#fff"/>`;
 if(o.hat==='santa') a+=`<path d="M-14 ${hy+4} Q-2 ${hy-30} 20 ${hy-18} Q8 ${hy-10} 14 ${hy+4}Z" fill="#E5322D" stroke="#7A1410" stroke-width="2"/><circle cx="21" cy="${hy-18}" r="4.5" fill="#fff"/><rect x="-16" y="${hy+1}" width="32" height="7" rx="3.5" fill="#fff"/>`;
 if(o.shades){const ey=kind==='spider'?-12:kind==='spring'?-9:hy+14; a+=`<path d="M-12 ${ey} h10 v5 q-5 4 -10 0Z M2 ${ey} h10 v5 q-5 4 -10 0Z M-2 ${ey+1} h4" fill="#0B1020" stroke="#0B1020" stroke-width="2"/>`;}
 if(o.chomp){const my=kind==='spider'?-6:kind==='spring'?-2:6; a+=`<ellipse cx="0" cy="${my}" rx="10" ry="${8+3*Math.abs(Math.sin(t*14))}" fill="#7A1A2A" stroke="#3A0A10" stroke-width="2"/><ellipse cx="0" cy="${my+4}" rx="6" ry="3" fill="#FF7A9A"/>`;}
 if(o.coat) a+=`<path d="M-16 4 Q0 18 16 4 L18 22 Q0 30 -18 22Z" fill="#fff" stroke="#9AA6B4" stroke-width="1.5"/>`;
 if(o.case) a+=`<g transform="translate(20 10)"><rect x="-8" y="-6" width="18" height="14" rx="3" fill="#B8742A" stroke="#5A3410" stroke-width="2"/><path d="M-3 -6 v-4 h8 v4" stroke="#5A3410" stroke-width="2" fill="none"/></g>`;
 return h+a+`</g>`}
function bub(t,t0,x,y,txt,o={}){const k=pop(t,t0,0.25)*(o.t1?clamp(1-(t-o.t1)/0.2):1); if(k<=0) return ''; const sz=o.sz||14, w=txt.length*sz*0.6+24, hh=sz*2+8, tx=o.tx==null?-w/4:o.tx;
 return `<g transform="translate(${x} ${y}) scale(${0.5+0.5*eob(clamp(k))}) rotate(${o.rot||-3})" opacity="${clamp(k*2)}" filter="url(#drop)"><path d="M${-w/2} ${-hh/2} H${w/2} Q${w/2+8} ${-hh/2} ${w/2+8} ${-hh/2+8} V${hh/2-8} Q${w/2+8} ${hh/2} ${w/2} ${hh/2} H${tx+10} L${tx-6} ${hh/2+16} L${tx-2} ${hh/2} H${-w/2} Q${-w/2-8} ${hh/2} ${-w/2-8} ${hh/2-8} V${-hh/2+8} Q${-w/2-8} ${-hh/2} ${-w/2} ${-hh/2}Z" fill="${o.bg||'#fff'}" stroke="#0B1020" stroke-width="2.5"/>${T(4,sz*0.36,txt,sz,o.fg||'#0B1020')}</g>`}
const tcam=(cx,cy,z,inner)=>`<g transform="translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})">${inner}</g>`;
const flashK=(t,t0)=>t>=t0&&t<t0+0.18?`<rect width="360" height="640" fill="#fff" opacity="${0.7*(1-(t-t0)/0.18)}"/>`:'';
function shotZ(t,t0,t1){return 1+0.08*clamp((t-t0)/Math.max(0.5,t1-t0))}
// macro bokeh background (inside the tree)
function bokeh(t,o={}){let h=`<rect width="360" height="640" fill="${o.night?'#06142A':'#0E2A1C'}"/>`; const cols=['#FFD84A','#FF5A5A','#5AC8FF','#7CFF6B','#FF8AE0'];
 for(let i=0;i<16;i++){const x=360*rnd(i+1), y=640*rnd(i+30), r=18+30*rnd(i+5), f=o.lit===0?0.15:0.25+0.15*Math.sin(t*2+i); h+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.lit===0?'#5A7A9A':cols[i%5]}" opacity="${f}" filter="url(#blurBg)"/>`;}
 for(let i=0;i<7;i++){const y=60+i*95; h+=`<path d="M-20 ${y} L380 ${y+30}" stroke="#1E5A2E" stroke-width="14" opacity=".35" filter="url(#blurBg)"/>`;}
 return h}
// big bark log with tiny homes = "1 Fir Street"
function firStreet(t,o={}){let h=bokeh(t,o); const y=o.y||380;
 h+=`<path d="M-30 ${y-70} Q180 ${y-92} 390 ${y-64} L390 ${y+70} Q180 ${y+52} -30 ${y+76}Z" fill="#6A4222" stroke="#3A2210" stroke-width="4"/>`;
 for(let k=0;k<9;k++) h+=`<path d="M${-10+k*45} ${y-60+6*rnd(k)} q20 40 0 110" stroke="#4A2A12" stroke-width="3" fill="none" opacity=".6"/>`;
 // needles on top
 for(let k=0;k<30;k++){const x=-20+k*14; h+=`<path d="M${x} ${y-74} l-12 -38 M${x} ${y-74} l12 -34" stroke="${o.frost?'#9FC8B8':'#2F8A44'}" stroke-width="6" stroke-linecap="round"/>`;}
 // homes: doors + lit windows
 const D=[[60,0],[180,-6],[300,0]];
 D.forEach(([x,dy],i)=>{const lit=o.lit!==0; h+=`<g transform="translate(${x} ${y+dy})"><path d="M-26 40 V0 A26 26 0 0 1 26 0 V40Z" fill="#2A1608" stroke="#C89A5A" stroke-width="4"/><circle cx="-14" cy="-38" r="13" fill="${lit?'#FFD88A':'#2A3A5A'}" stroke="#C89A5A" stroke-width="3"/><path d="M-27 -38 h26 M-14 -51 v26" stroke="#C89A5A" stroke-width="2"/><circle cx="14" cy="-40" r="10" fill="${lit?'#FFD88A':'#2A3A5A'}" stroke="#C89A5A" stroke-width="3"/>${T(0,58,'№ '+(i+1),11,'#F2E3C6')}</g>`;});
 if(o.sign!=null){const k=o.sign; h+=`<g opacity="${k}" transform="translate(180 ${y-150}) scale(${0.6+0.4*eob(k)}) rotate(-3)" filter="url(#drop)"><path d="M0 40 V90" stroke="#5A3410" stroke-width="6"/><rect x="-110" y="-30" width="220" height="74" rx="8" fill="#C89A5A" stroke="#5A3410" stroke-width="4"/>${T(0,0,'1 FIR STREET',22,'#3A1E0A')}${T(0,30,'RESIDENTS: '+(o.count||'25,000'),15,'#B8302A')}</g>`;}
 return h}
// ---------- scenes ----------
TR.hook=t=>{const a=A.hook.t0, z0=a+0.9, z1=aw('hook','you')-0.1, tm=aw('hook','moved')-0.1;
 if(t<tm){// giant mite face -> zoom out to room
  const k=eio(clamp((t-z0)/Math.max(0.6,z1-z0))), z=lerp(20,1,k), wx=262+0, wy=268;
  const cx=lerp(wx,180,k), cy=lerp(wy,320,k);
  let w=troom(t,{lit:1})+alexS(92,216,0.56,t,{pose:'stand',mood:k>0.85?'shock':'happy'})+bugX('mite',wx,wy,0.32,t,{hat:'santa'});
  let h=`<g transform="translate(180 320) scale(${z}) translate(${-cx} ${-cy})">${w}</g>`;
  h+=bub(t,a+0.2,240,190,'Hi, roommate! 👋',{t1:z0+0.4,sz:16});
  if(k>0.8) h+=bub(t,z1-0.2,120,170,'WHAT?!',{bg:'#FFD84A',sz:16,rot:4});
  return h;}
 const tc=aw('hook','twentyfive')-0.2, cnt=Math.round(25000*eo(clamp((t-tc)/1.0)));
 let h=firStreet(t,{sign:pop(t,tm,0.35),count:cnt.toLocaleString('en-US')});
 const B=[['aphid',60,300,'night'],['spring',180,296,'night'],['mite',300,304,'santa']];
 B.forEach((b,i)=>{h+=bugX(b[0],b[1]-14,b[2]+56,1.0,t,{sleep:1,hat:b[3]});});
 return tcam(180,380,shotZ(t,tm,A.hook.t1),h)};
TR.tap=t=>{const a=A.tap.t0, tt=aw('tap','tap')-0.15, tw=aw('tap','out')-0.15;
 if(t<tt){// counting shot: magnifier over Fir Street
  let h=firStreet(t,{lit:1}); const mx=60+240*((t-a)/Math.max(1,tt-a)), n=Math.round(25000*clamp((t-a-0.3)/Math.max(1,tt-a-0.6)));
  [['aphid',46],['spring',166],['spider',286]].forEach((b,i)=>h+=bugX(b[0],b[1],420,0.9,t,{shock:Math.abs(mx-b[1])<50}));
  h+=`<g transform="translate(${mx} 300) rotate(-20)" filter="url(#drop)"><circle r="58" fill="#BFE4FF" opacity=".25" stroke="#2A2A34" stroke-width="10"/><rect x="-8" y="58" width="16" height="80" rx="6" fill="#5A3410"/></g>`;
  h+=`<g transform="translate(180 200) rotate(-3)" filter="url(#drop)"><rect x="-120" y="-30" width="240" height="62" rx="12" fill="#0B1020" stroke="#fff" stroke-width="3"/>${T(0,-6,'🇳🇴 SCIENTIST COUNT',13,'#9FD8FF')}${T(0,20,n.toLocaleString('en-US'),24,'#FFD84A')}</g>`;
  return h;}
 if(t<tw){// room: tap the branch over a white sheet
  let h=troom(t,{lit:1})+`<path d="M150 540 L350 534 L360 608 L136 614Z" fill="#F7FAFC" stroke="#C9D2DC" stroke-width="2"/>`+alexS(80,216,0.56,t,{pose:'stand',mood:'happy',gesture:'point'});
  const hit=Math.abs(Math.sin((t-tt)*9)); h+=`<g transform="translate(${330-6*hit} ${300-10*hit}) rotate(-20)" filter="url(#drop)"><rect x="0" y="-12" width="60" height="24" rx="8" fill="#3E8E4A"/><ellipse cx="-8" cy="0" rx="16" ry="12" fill="url(#sk_light)" stroke="#9A6248" stroke-width="2"/></g>`;
  h+=T(300,250,'TAP! TAP!',18,'#FFD84A',{st:'#0B1020',sw:4});
  return tcam(250,420,1+0.12*clamp((t-tt)/0.8),h)+flashK(t,tt);}
 // bug POV: falling onto the white sheet
 let h=`<rect width="360" height="640" fill="#F4F7FA"/>`; for(let i=0;i<10;i++) h+=`<path d="M0 ${80+i*60} Q180 ${70+i*60} 360 ${86+i*60}" stroke="#E2E8F0" stroke-width="3" fill="none"/>`;
 const L=[['aphid','aphids',90,250,'APHID'],['spring','springtails',270,240,'SPRINGTAIL'],['spider','spiders',90,380,'SPIDER'],['mite','mites',200,392,'MITE']];
 L.forEach((b,i)=>{const t0=Math.max(tw,aw('tap',b[1])-0.5), p=clamp((t-t0)/0.5); if(p<=0) return; const y=lerp(-60,b[3],eob(p)), sq=p>=1?1-0.25*Math.exp(-(t-t0-0.5)*10):1;
  if(p<1) h+=`<path d="M${b[2]-10} ${y-60} v40 M${b[2]+10} ${y-70} v40" stroke="#9AA6B4" stroke-width="3" opacity=".7"/>`;
  h+=`<g transform="translate(0 0)">${bugX(b[0],b[2],y,1.5*sq,t,{shock:p<1||t<t0+0.9,rot:p<1?Math.sin(t*20)*20:0,hat:i===2?'santa':null})}</g>`;
  if(p<1) h+=bub(t,t0,b[2]+40,y-50,'AAAA!',{sz:13,bg:'#FFD84A'}); else h+=`<g opacity="${pop(t,t0+0.5,0.2)}">${tag(b[2],b[3]+52,b[4],'#0B1020','#fff',-2,12)}</g>`;});
 const tp=aw('tap','poppy')-0.2, kp=pop(t,tp,0.3); if(kp>0) h+=`<g opacity="${kp}"><ellipse cx="295" cy="385" rx="${44*eob(kp)}" ry="${34*eob(kp)}" fill="#3A3A48" stroke="#1A1A22" stroke-width="3"/><ellipse cx="283" cy="373" rx="12" ry="7" fill="#fff" opacity=".25"/>${tag(295,440,'POPPY SEED','#fff','#0B1020',2,12)}</g>`+bub(t,tp+0.3,200,318,"I'm smaller! 😅",{sz:13});
 return tcam(180,320,shotZ(t,tw,A.tap.t1),h)};
TR.freeze=t=>{const a=A.freeze.t0, ta=aw('freeze','antifreeze')-0.4, tc=aw('freeze','car')-0.15;
 let h=`<rect width="360" height="640" fill="url(#nightF)"/>`; for(let i=0;i<30;i++){const p=(t*0.08+rnd(i))%1; h+=`<circle cx="${360*rnd(i+2)}" cy="${p*640}" r="${1+1.5*rnd(i)}" fill="#fff" opacity=".7"/>`;}
 h+=branch(180,170,1.2,1)+branch(180,560,1.1,1);
 const af=clamp((t-ta)/1.2), drink=t>ta&&t<ta+1.4;
 h+=bugX('mite',130,340,2.4,t,{sleep:t>tc+0.8,glass:1,level:af,hat:'night',z:true});
 // antifreeze jug
 const tilt=drink?-55:0; h+=`<g transform="translate(${drink?196:236} ${drink?270:410}) rotate(${tilt})" filter="url(#drop)" opacity="${pop(t,a+0.3,0.3)}"><path d="M-26 -40 H16 L26 -26 V44 H-26Z" fill="#3CE06A" stroke="#1A6A2A" stroke-width="3"/><rect x="-6" y="-54" width="16" height="16" fill="#E5322D" stroke="#7A1410" stroke-width="2"/><rect x="-20" y="-6" width="40" height="26" fill="#fff"/>${T(0,6,'ANTI',9,'#0B1020')}${T(0,16,'FREEZE',8,'#0B1020')}</g>`;
 if(drink) h+=bub(t,ta,240,200,'Glug glug 😋',{sz:13});
 h+=gauge(320,360,0.7,af,'');
 const kc=pop(t,tc,0.3); if(kc>0) h+=`<g opacity="${kc}" transform="translate(240 215) scale(${0.6+0.4*eob(kc)})" filter="url(#drop)"><rect x="-70" y="-26" width="140" height="44" rx="18" fill="#E5322D" stroke="#0B1020" stroke-width="3"/><rect x="-46" y="-48" width="80" height="30" rx="12" fill="#E5322D" stroke="#0B1020" stroke-width="3"/><rect x="-36" y="-42" width="28" height="20" rx="4" fill="#BFE4FF"/><rect x="-2" y="-42" width="28" height="20" rx="4" fill="#BFE4FF"/><circle cx="-38" cy="20" r="14" fill="#2A2A34"/><circle cx="38" cy="20" r="14" fill="#2A2A34"/></g>`+bub(t,tc+0.2,200,170,'Same as my car! 🚗',{sz:13});
 return tcam(180,320,shotZ(t,a,A.freeze.t1),h)};
TR.wake=t=>{const a=A.wake.t0, tl=aw('wake','lights')-0.15, ts=aw('wake','spring')-0.25, tw=aw('wake','wake')-0.15;
 if(t<ts){const lit=t>tl?1:0; let h=troom(t,{lit,heat:pop(t,aw('wake','warm')-0.1,0.5)}); h+=alexS(92,216,0.56,t,{pose:'stand',mood:'happy'});
  h+=T(262,195,lit?'💡 CLICK!':'',20,'#FFD84A',{st:'#0B1020',sw:4}); return tcam(220,330,shotZ(t,a,ts),h)+flashK(t,tl);}
 if(t<tw){let h=firStreet(t,{lit:1}); const ring=Math.sin(t*40)*8;
  h+=`<g transform="translate(180 205) rotate(${ring})" filter="url(#drop)"><circle r="40" fill="#FFD84A" stroke="#0B1020" stroke-width="4"/><circle r="30" fill="#fff"/><path d="M0 0 V-20 M0 0 H14" stroke="#0B1020" stroke-width="4" stroke-linecap="round"/><circle cx="-30" cy="-34" r="12" fill="#FFD84A" stroke="#0B1020" stroke-width="3"/><circle cx="30" cy="-34" r="12" fill="#FFD84A" stroke="#0B1020" stroke-width="3"/></g>`+T(180,282,'RIIING!',22,'#fff',{st:'#0B1020',sw:5});
  const j=k=>-Math.abs(Math.sin(t*7+k))*30;
  h+=bugX('aphid',60,430+j(0),1.1,t,{hat:'night'})+bugX('spider',180,426+j(1),1.1,t,{shades:1})+bugX('mite',300,432+j(2),1.1,t,{hat:'santa'});
  h+=bub(t,ts+0.15,100,320,"IT'S SPRING!! 🌸",{sz:14,bg:'#FF8AE0'})+bub(t,ts+0.5,270,330,'PARTY! 🎉',{sz:14,bg:'#7CFF6B'});
  return tcam(180,380,shotZ(t,ts,tw),h)+flashK(t,ts);}
 // spider descends onto the snacks, Alex screams
 const dk=clamp((t-tw)/1.0); let h=troom(t,{lit:1})+alexS(70,216,0.56,t,{pose:'stand',mood:dk>0.7?'shock':'happy'});
 h+=`<g filter="url(#drop)"><rect x="140" y="430" width="140" height="10" rx="3" fill="#8A5A30"/><ellipse cx="210" cy="426" rx="54" ry="11" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/>${[0,1,2].map(k=>`<circle cx="${180+k*22}" cy="${418}" r="11" fill="#FF9A1E" stroke="#C85A00" stroke-width="1.5"/>`).join('')}<ellipse cx="236" cy="408" rx="16" ry="6" fill="#C8884A" stroke="#7A4A1A" stroke-width="2"/>${[0,1,2].map(k=>`<circle cx="${228+k*7}" cy="${406}" r="1.8" fill="#3A1A0A"/>`).join('')}</g>`;
 h+=`<path d="M236 120 V${120+270*eo(dk)}" stroke="#fff" stroke-width="1.5" opacity=".8"/>`+bugX('spider',236,126+270*eo(dk),0.7,t,{hat:'santa'});
 h+=bub(t,tw+0.9,290,330,'Snack? 🍪',{sz:13})+bub(t,tw+1.0,120,205,'AAAH!',{sz:18,bg:'#FFD84A',rot:5});
 return tcam(200,360,1.1+0.1*dk,h)};
TR.calm=t=>{const a=A.calm.t0, tf=aw('calm','furniture')-0.2, tb=aw('calm','branches')-0.2;
 if(t<tf){let h=`<rect width="360" height="640" fill="#2A3A5A"/>`+`<path d="M-20 560 Q120 420 300 380 Q380 366 400 400 Q380 440 320 450 Q200 480 120 660Z" fill="url(#sk_light)" stroke="#9A6248" stroke-width="4"/><path d="M300 392 q30 -4 40 12" stroke="#C48A6A" stroke-width="3" fill="none"/>`;
  const tc=aw('calm','bite')-0.3, ch=t>tc&&t<tc+1.0; h+=bugX('mite',250,350,2.4,t,{chomp:ch,shock:t>tc+1.0});
  if(ch) h+=T(150,250,'CHOMP!',26,'#FFD84A',{st:'#0B1020',sw:5});
  h+=bub(t,tc+1.05,180,220,'...I have no teeth 😅',{sz:14});
  h+=at(t,tc,180,575,'🚫 NO BITES','#2FA866','#fff',-3,15);
  return tcam(250,350,shotZ(t,a,tf),h);}
 if(t<tb){let h=troom(t,{lit:1,tree:false}); h+=`<g transform="translate(180 330) scale(2.2)" filter="url(#drop)"><rect x="-40" y="-10" width="80" height="12" rx="3" fill="#8A5A30" stroke="#4A2A12" stroke-width="2"/><rect x="-40" y="-80" width="10" height="72" fill="#8A5A30" stroke="#4A2A12" stroke-width="2"/><rect x="30" y="-80" width="10" height="72" fill="#8A5A30" stroke="#4A2A12" stroke-width="2"/><rect x="-40" y="-84" width="80" height="14" rx="4" fill="#9A6A3E" stroke="#4A2A12" stroke-width="2"/><rect x="-36" y="2" width="8" height="50" fill="#6A3E1E"/><rect x="28" y="2" width="8" height="50" fill="#6A3E1E"/></g>`;
  h+=bugX('aphid',180,290,1.6,t,{});
  h+=bub(t,tf+0.2,200,200,'Eat wood? Nah. 🙅',{sz:14}); h+=at(t,tf,180,575,'🪑 FURNITURE IS SAFE','#fff','#0B1020',-3,15);
  return tcam(180,330,shotZ(t,tf,tb),h)+flashK(t,tf);}
 let h=firStreet(t,{lit:1}); [['aphid',60,'night'],['spider',180,'santa'],['mite',300,null]].forEach((b,i)=>h+=bugX(b[0],b[1],436,1.0,t,{hat:b[2]}));
 h+=bub(t,tb+0.2,180,240,"We'll stay right here! 🏠",{sz:14});
 h+=at(t,tb,180,575,'🌲 THEY STAY IN THE TREE','#fff','#0B1020',-3,14);
 return tcam(180,380,shotZ(t,tb,A.calm.t1),h)+flashK(t,tb)};
TR.dry=t=>{const a=A.dry.t0, th=aw('dry','heater')-0.2;
 if(t<th){let h=`<rect width="360" height="640" fill="#3A2A20"/><ellipse cx="180" cy="360" rx="160" ry="52" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="4"/><ellipse cx="180" cy="356" rx="110" ry="30" fill="#DDE3EA"/>`;
  h+=bugX('aphid',90,320,1.2,t,{shock:1})+bugX('spider',180,300,1.2,t,{shock:1})+bugX('mite',270,322,1.2,t,{shock:1});
  h+=bub(t,a+0.3,180,200,"Where's the food?! 😭",{sz:15}); h+=at(t,aw('dry','food')-0.1,180,575,'🍽️ NO FOOD','#fff','#0B1020',-3,15);
  return tcam(180,330,shotZ(t,a,th),h);}
 let h=troom(t,{lit:1,heat:1}); const lv=1-0.85*clamp((t-th-0.2)/2.2);
 h+=`<rect width="360" height="640" fill="#FF8A3A" opacity="${0.1*(1-lv)}"/>`;
 h+=bugX('mite',230,250,2.2,t,{glass:1,level:lv,sleep:lv<0.35,z:false})+gauge(320,250,0.6,lv,'');
 for(let k=0;k<3;k++){const p=(t*1.2+k/3)%1; h+=`<path d="M${200+k*30} ${190-p*40} q4 6 0 10 q-4 -4 0 -10Z" fill="#9FD8FF" opacity="${1-p}"/>`;}
 h+=bub(t,th+0.6,170,150,'So... dry... 🥵',{sz:14});
 h+=at(t,aw('dry','short')-0.1,180,575,'⏳ A VERY SHORT SPRING','#FF8A5A','#0B1020',-3,14);
 return tcam(220,300,shotZ(t,th,A.dry.t1),h)+flashK(t,th)};
TR.shake=t=>{const a=A.shake.t0, ts=aw('shake','shake')-0.1; let h=`<rect width="360" height="640" fill="#1E2E52"/>`;
 h+=`<g filter="url(#blurBg)"><rect x="40" y="90" width="280" height="350" fill="#7A4A3A"/>${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${58+c*66}" y="${110+r*62}" width="44" height="40" fill="${rnd(r*4+c)>0.4?'#FFD88A':'#2A3A5A'}" stroke="#4A2A1E" stroke-width="3"/>`).join('')).join('')}</g>`;
 h+=`<rect x="0" y="440" width="360" height="200" fill="#EEF4FA"/>`; for(let i=0;i<40;i++){const p=(t*0.1+rnd(i))%1; h+=`<circle cx="${360*rnd(i+5)+Math.sin(t+i)*5}" cy="${p*640}" r="${1+1.6*rnd(i)}" fill="#fff" opacity=".9"/>`;}
 const sh=t>ts?Math.sin((t-ts)*18)*9:0;
 h+=xtree(205,440,0.62,t,{lit:0,wob:sh})+alexS(80,216,0.56,t,{pose:'stand',mood:'excited',gesture:'point'});
 if(t>ts) for(let i=0;i<6;i++){const st=ts+0.15+i*0.22, p=clamp((t-st)/0.6); if(p<=0) continue; const x=lerp(205,150+40*i,p)+ (i%2?20:-10), y=lerp(330,448,eob(p)); h+=bugX(BUGS[i%4],x,y-Math.sin(Math.PI*p)*60,0.55,t,{case:1,hat:i%2?'santa':'night'});}
 h+=bub(t,ts+0.6,280,330,'BYE! 👋',{sz:15,bg:'#FFD84A'});
 h+=at(t,aw('shake','outside')-0.1,180,575,'❄️ SHAKE IT OUTSIDE','#3E8EDE','#fff',-3,15);
 return tcam(180,380,shotZ(t,a,A.shake.t1),h)};
TR.end=t=>{const a=A.end.t0; let h=troom(t,{lit:1})+alexS(92,216,0.56,t,{pose:'stand',mood:'excited',gesture:'wave'});
 const kp=pop(t,a+0.1,0.4); h+=`<g opacity="${kp}" transform="translate(262 ${250+20*(1-eo(kp))}) rotate(4)" filter="url(#drop)"><rect x="-74" y="-130" width="148" height="260" rx="18" fill="#1A1A22" stroke="#59607A" stroke-width="3"/><rect x="-66" y="-118" width="132" height="236" rx="10" fill="#EEF2F7"/><rect x="-66" y="-118" width="132" height="30" fill="#2A3A5A"/>${T(0,-98,'Mike 🎄',12,'#fff')}`+
  `<g opacity="${pop(t,aw('end','send')-0.1,0.3)}"><rect x="-60" y="-80" width="114" height="44" rx="10" fill="#fff" stroke="#C9D2DC"/>${T(-3,-62,'Got a real tree, 7 ft! 🎄',8.5,'#0B1020')}${T(-3,-46,'Barely fit in the elevator',8,'#59607A',{w:700})}</g>`+
  `<g opacity="${pop(t,aw('end','amazing')-0.1,0.3)}"><rect x="-60" y="-26" width="114" height="44" rx="10" fill="#fff" stroke="#C9D2DC"/>${T(-3,-8,'Now there are',8.5,'#0B1020')}${T(-3,8,'25,003 of us 🐛',10,'#E5322D')}</g></g>`;
 h+=bugX('mite',196,388,0.8,t,{hat:'santa'})+bugX('spider',326,140,0.7,t,{shades:1})+bub(t,aw('end','amazing')+0.2,250,430,'Hi Mike! 👋',{sz:12});
 h+=at(t,aw('end','send')-0.1,180,575,'📲 SEND TO THAT FRIEND','#FFD84A','#0B1020',-3,15);
 return h};
