// ===== Christmas tree roommates Short (XRAY LAB, cozy winter apartment) =====
const RH_TREE={hook:'YOUR TREE HAS<br>*ROOMMATES* 🎄',tap:'TAP TEST:<br>*WHITE SHEET*',freeze:'WINTER MODE:<br>*ANTIFREEZE* ❄️',wake:'WARM HOUSE =<br>*FAKE SPRING*',calm:'DON\'T<br>*PANIC* 🙅',dry:'A VERY<br>*SHORT SPRING*',shake:'NEXT YEAR:<br>*SHAKE IT OUTSIDE*',end:''};
const TR={};
function tdefs(){return `<linearGradient id="twall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E4A6A"/><stop offset="1" stop-color="#22374F"/></linearGradient>
<linearGradient id="tfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6A3E"/><stop offset="1" stop-color="#6A4222"/></linearGradient>
<linearGradient id="fir" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1E5A2E"/><stop offset=".5" stop-color="#2F7A3E"/><stop offset="1" stop-color="#1A4A26"/></linearGradient>
<radialGradient id="mitG" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFB25A"/><stop offset="1" stop-color="#E5641A"/></radialGradient>
<radialGradient id="aphG" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#B8F06A"/><stop offset="1" stop-color="#4E9A2A"/></radialGradient>
<radialGradient id="glassMite" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#E8F6FF" stop-opacity=".75"/><stop offset="1" stop-color="#9FD0EE" stop-opacity=".45"/></radialGradient>
<radialGradient id="nightF" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="#1E3A66"/><stop offset="1" stop-color="#060E22"/></radialGradient>
<filter id="glwT" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`}
// ---------- room ----------
function snowWin(x,y,w,h,t){let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#16264A" stroke="#F4F7FA" stroke-width="7"/>`;
 for(let i=0;i<18;i++){const p=(t*0.12+rnd(i))%1; s+=`<circle cx="${x+6+(w-12)*rnd(i+4)+Math.sin(t+i)*4}" cy="${y+4+p*(h-8)}" r="${1.2+1.4*rnd(i+7)}" fill="#fff" opacity=".85"/>`;}
 return s+`<path d="M${x+w/2} ${y} V${y+h} M${x} ${y+h/2} H${x+w}" stroke="#F4F7FA" stroke-width="4"/><path d="M${x+4} ${y+h-10} Q${x+w/2} ${y+h-22} ${x+w-4} ${y+h-10} V${y+h-4} H${x+4}Z" fill="#fff"/>`}
function radiator(x,y,s,t,heat){let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><rect x="-50" y="-30" width="100" height="60" rx="6" fill="#E9EEF3" stroke="#9AA6B4" stroke-width="2.5"/>`;
 for(let k=0;k<7;k++) h+=`<rect x="${-44+k*13.5}" y="-26" width="9" height="52" rx="4" fill="#F7FAFC" stroke="#B8C2CE" stroke-width="1.5"/>`;
 h+=`</g>`; if(heat) for(let k=0;k<4;k++){const p=(t*0.8+k/4)%1; h+=`<path d="M${x-30+k*20} ${y-36-p*60} q8 -10 0 -20 q-8 -10 0 -20" stroke="#FF8A5A" stroke-width="3" fill="none" opacity="${heat*(1-p)}"/>`;}
 return h}
function gift(x,y,w,h,c1,c2){return `<g filter="url(#drop)"><rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h}" rx="3" fill="${c1}" stroke="#0B1020" stroke-width="2"/><rect x="${x-4}" y="${y-h}" width="8" height="${h}" fill="${c2}"/><path d="M${x} ${y-h} q-14 -14 -18 -2 q4 6 18 2 q14 -14 18 -2 q-4 6 -18 2" fill="${c2}" stroke="#0B1020" stroke-width="1.5"/></g>`}
function xtree(x,y,s,t,o={}){const lit=o.lit==null?1:o.lit; let h=`<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.wob||0} 0 0)">`;
 h+=`<rect x="-10" y="-20" width="20" height="40" fill="#6A3E1E"/><path d="M-34 14 H34 L28 44 H-28Z" fill="#B8302A" stroke="#6A1410" stroke-width="2.5"/>`;
 const tiers=[[-30,92,70],[-90,76,74],[-150,58,70],[-200,38,60]];
 tiers.forEach(([ty,w,hh],i)=>{h+=`<path d="M0 ${ty-hh} L${w} ${ty} Q0 ${ty+12} ${-w} ${ty}Z" fill="url(#fir)" stroke="#123A1C" stroke-width="2.5"/>`;
  for(let k=0;k<6;k++){const u=-0.8+k*0.32; h+=`<path d="M${u*w*0.9} ${ty-4} l${4*Math.sign(u||1)} ${-10}" stroke="#4E9A4E" stroke-width="2" opacity=".6"/>`;}});
 // garland
 const L=[[-80,-40],[-40,-34],[0,-30],[40,-34],[80,-40],[-64,-100],[-22,-94],[22,-94],[64,-100],[-46,-158],[0,-152],[46,-158],[-22,-206],[22,-206]];
 const cols=['#FFD84A','#FF5A5A','#5AC8FF','#7CFF6B','#FF8AE0'];
 h+=`<path d="M-84 -42 Q0 -20 84 -42 M-66 -102 Q0 -84 66 -102 M-48 -160 Q0 -144 48 -160 M-26 -208 Q0 -198 26 -208" stroke="#2A2A2A" stroke-width="1.2" fill="none"/>`;
 L.forEach((p,i)=>{const on=lit*(0.55+0.45*Math.sin(t*5+i*1.7)); h+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${lit>0?cols[i%5]:'#5A5A5A'}" ${lit>0?'filter="url(#glwT)"':''} opacity="${lit>0?0.6+0.4*on:0.8}"/>`;});
 // baubles
 [[-56,-58,'#E5322D'],[48,-62,'#FFD84A'],[-30,-120,'#3E8EDE'],[34,-118,'#E5322D'],[0,-176,'#FFD84A'],[-60,-12,'#3E8EDE'],[60,-14,'#E5322D']].forEach(b=>{h+=`<circle cx="${b[0]}" cy="${b[1]}" r="9" fill="${b[2]}" stroke="#0B1020" stroke-width="1.5"/><circle cx="${b[0]-3}" cy="${b[1]-3}" r="2.5" fill="#fff" opacity=".7"/>`;});
 h+=`<path d="M0 -284 l6 14 h15 l-12 9 l5 15 l-14 -9 l-14 9 l5 -15 l-12 -9 h15z" fill="#FFD84A" stroke="#B88A10" stroke-width="2" ${lit>0?'filter="url(#glwT)"':''}/>`;
 if(o.sign){const k=o.sign; h+=`<g opacity="${k}" transform="translate(0 ${-6}) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-58" y="-22" width="116" height="40" rx="5" fill="#C89A5A" stroke="#6A3E1E" stroke-width="3"/>${T(0,-6,'1 FIR STREET',11,'#3A1E0A')}${T(0,10,'UP TO 25,000 RESIDENTS',7.2,'#6A1410')}</g>`;}
 return h+`</g>`}
function troom(t,o={}){let h=`<rect width="360" height="640" fill="url(#twall)"/><g filter="url(#blurBg)">`+snowWin(30,110,130,150,t);
 for(let i=0;i<9;i++) h+=`<path d="M${i*44} 0 V430" stroke="#3A5A7E" stroke-width="2" opacity=".4"/>`;
 h+=`</g><rect x="0" y="430" width="360" height="210" fill="url(#tfloor)"/>`; for(let k=0;k<6;k++) h+=`<path d="M0 ${446+k*30} H360" stroke="#5A361A" stroke-width="2" opacity=".5"/>`;
 h+=radiator(95,300,0.9,t,o.heat||0);
 if(o.tree!==false) h+=xtree(262,410,o.ts||0.92,t,{lit:o.lit,sign:o.sign,wob:o.wob})+gift(222,452,36,28,'#E5322D','#FFD84A')+gift(300,456,44,34,'#3E8EDE','#fff')+gift(262,462,30,22,'#2FA866','#E5322D');
 if(o.dim) h+=`<rect width="360" height="640" fill="#050A18" opacity="${o.dim}"/>`;
 return h}
// ---------- bugs ----------
function legs(n,r,col,t,sp){let h=''; for(let k=0;k<n;k++){const side=k<n/2?-1:1, j=k%(n/2), a=(-40+j*(80/(n/2-1||1)))*Math.PI/180, w=Math.sin(t*sp+k)*0.15; h+=`<path d="M0 0 Q${side*r*1.3*Math.cos(a+w)} ${r*0.9*Math.sin(a+w)-6} ${side*r*1.8*Math.cos(a+w)} ${r*1.2*Math.sin(a+w)+4}" stroke="${col}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;} return h}
function face(r,t,o){const sl=o.sleep, ey=-r*0.15; if(sl) return `<path d="M${-r*0.42} ${ey} q${r*0.15} ${r*0.12} ${r*0.3} 0 M${r*0.12} ${ey} q${r*0.15} ${r*0.12} ${r*0.3} 0" stroke="#1A0A02" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 const bl=(t%2.8)<0.12?0.2:1; return `<ellipse cx="${-r*0.28}" cy="${ey}" rx="${r*0.2}" ry="${r*0.24*bl}" fill="#fff"/><ellipse cx="${r*0.28}" cy="${ey}" rx="${r*0.2}" ry="${r*0.24*bl}" fill="#fff"/><circle cx="${-r*0.26}" cy="${ey+1}" r="${r*0.11*bl}" fill="#1A0A02"/><circle cx="${r*0.3}" cy="${ey+1}" r="${r*0.11*bl}" fill="#1A0A02"/>${o.shock?`<ellipse cx="0" cy="${r*0.35}" rx="${r*0.12}" ry="${r*0.16}" fill="#3A1004"/>`:`<path d="M${-r*0.2} ${r*0.28} q${r*0.2} ${r*0.18} ${r*0.4} 0" stroke="#3A1004" stroke-width="1.8" fill="none" stroke-linecap="round"/>`}`}
function zz(x,y,t,k=1){let h=''; for(let i=0;i<3;i++){const p=(t*0.5+i/3)%1; h+=T(x+p*18*k,y-p*30*k,'z',(8+5*i)*k,'#BFD8FF').replace('<text',`<text opacity="${(1-p)*0.9}"`);} return h}
function bug(kind,x,y,s,t,o={}){const bob=o.sleep?Math.sin(t*1.5)*1:Math.sin(t*6)*1.5; let h=`<g transform="translate(${x} ${y+bob}) scale(${s}) rotate(${o.rot||0})">`;
 if(kind==='mite'){const glass=o.glass; h+=legs(8,20,glass?'#7AB8D8':'#B8481A',t,o.sleep?0:6)+`<ellipse rx="22" ry="19" fill="${glass?'url(#glassMite)':'url(#mitG)'}" stroke="${glass?'#5A9AC0':'#8A2A0A'}" stroke-width="2.5"/>`;
  if(glass){const lv=o.level==null?1:o.level; h+=`<clipPath id="mc${Math.round(x)}"><ellipse rx="19" ry="16"/></clipPath><g clip-path="url(#mc${Math.round(x)})"><rect x="-22" y="${16-32*lv}" width="44" height="40" fill="#3CE06A" opacity=".8"/></g>`;}
  h+=`<ellipse cx="-7" cy="-8" rx="6" ry="3.5" fill="#fff" opacity=".45"/>`+face(20,t,o);}
 else if(kind==='aphid'){h+=legs(6,16,'#3E7A1E',t,o.sleep?0:6)+`<path d="M0 -20 Q22 -14 20 8 Q16 24 0 24 Q-16 24 -20 8 Q-22 -14 0 -20Z" fill="url(#aphG)" stroke="#2E6A1A" stroke-width="2.5"/><path d="M-4 -20 q-10 -16 -20 -18 M4 -20 q10 -16 20 -18" stroke="#2E6A1A" stroke-width="2" fill="none"/>`+face(18,t,o);}
 else if(kind==='spring'){h+=legs(6,12,'#6A6A7A',t,o.sleep?0:6)+`<ellipse rx="12" ry="22" fill="#B8BCD0" stroke="#5A5E72" stroke-width="2.5"/><path d="M-3 -20 q-8 -14 -16 -16 M3 -20 q8 -14 16 -16" stroke="#5A5E72" stroke-width="2" fill="none"/><path d="M-6 18 q6 12 12 0" stroke="#5A5E72" stroke-width="2.5" fill="none"/>`+`<g transform="translate(0 -6)">${face(12,t,o)}</g>`;}
 else if(kind==='spider'){h+=legs(8,22,'#2A2A34',t,o.sleep?0:8)+`<circle cy="8" r="16" fill="#3A3A48" stroke="#1A1A22" stroke-width="2.5"/><circle cy="-10" r="11" fill="#4A4A5A" stroke="#1A1A22" stroke-width="2.5"/>`+`<g transform="translate(0 -10)">${face(11,t,o)}</g>`;}
 h+=`</g>`; if(o.sleep&&o.z!==false) h+=zz(x+10*s,y-18*s,t,Math.max(0.6,s));
 return h}
const BUGS=['aphid','spring','spider','mite'];
function scarf(x,y,t){return `<g filter="url(#drop)"><path d="M${x-30} ${y-4} Q${x} ${y+12} ${x+30} ${y-4} L${x+30} ${y+8} Q${x} ${y+24} ${x-30} ${y+8}Z" fill="#E5322D" stroke="#7A1410" stroke-width="2.5"/><path d="M${x+12} ${y+10} L${x+20+Math.sin(t*3)*2} ${y+62} L${x+6+Math.sin(t*3)*2} ${y+64} L${x+2} ${y+12}Z" fill="#C8201A" stroke="#7A1410" stroke-width="2.5"/>${[0,1,2].map(k=>`<path d="M${x-24+k*20} ${y+2} l6 10" stroke="#fff" stroke-width="3" opacity=".8"/>`).join('')}</g>`}
const alexS=(x,y,s,t,o)=>alex(x,y,s,t,o)+scarf(x,y+57,t);
function branch(x,y,s,frost){let h=`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-140 10 Q0 -6 140 4" stroke="#5A3A1A" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 for(let k=0;k<26;k++){const u=-130+k*10.4, yy=6-Math.abs(u)*0.02; h+=`<path d="M${u} ${yy} l${-10} ${-26}" stroke="${frost?'#9FC8B8':'#2F7A3E'}" stroke-width="4" stroke-linecap="round"/><path d="M${u} ${yy} l${12} ${-22}" stroke="${frost?'#B8DCCE':'#3E8E4A'}" stroke-width="4" stroke-linecap="round"/>`;
  if(frost) h+=`<circle cx="${u-8}" cy="${yy-22}" r="2.5" fill="#fff" opacity=".9"/>`;}
 return h+`</g>`}
function macro(cx,cy,r,inner){return inset(cx,cy,r,`<rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" fill="#1E3A2A"/>${inner}`)}
function chips(t,L){let h=''; L.forEach((c,i)=>{h+=at(t,c[0],c[1]||180,c[2]||(568+i*0),c[3],c[4]||'#fff',c[5]||'#0B1020',c[6]||-3,c[7]||14);}); return h}
function gauge(x,y,s,lv,lab){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><rect x="-26" y="-80" width="52" height="160" rx="12" fill="#0B1020" stroke="#fff" stroke-width="3"/><rect x="-16" y="${-70+140*(1-lv)}" width="32" height="${140*lv}" rx="6" fill="#3CE06A"/>${T(44,-62,'MAX',13,'#fff',{a:'start'})}${T(44,74,'MIN',13,'#FF6A5A',{a:'start'})}<path d="M26 -66 h12 M26 70 h12" stroke="#fff" stroke-width="3"/>${lab?T(0,104,lab,12,'#fff'):''}</g>`}
// ---------- scenes ----------
TR.hook=t=>{const a=A.hook.t0, tz=aw('hook','sleeping')-0.3; let h=troom(t,{sign:pop(t,aw('hook','twentyfive')-0.15,0.35),lit:1});
 h+=alexS(92,216,0.56,t,{pose:'stand',mood:t>aw('hook','congrats')-0.1?'excited':'happy',gesture:t>aw('hook','moved')-0.1?'point':null});
 const k=pop(t,tz,0.4); if(k>0){h+=`<g opacity="${k}">${macro(262,250,88,`${branch(262,268,0.9,0)}${bug('aphid',222,238,0.7,t,{sleep:1})}${bug('mite',268,246,0.55,t,{sleep:1})}${bug('spring',306,232,0.6,t,{sleep:1,rot:20})}`)}</g>`;}
 return h};
TR.tap=t=>{const a=A.tap.t0, tt=aw('tap','tap')-0.1, tw=aw('tap','out')-0.2; let h=troom(t,{lit:1,ts:0.92});
 // white sheet under tree
 h+=`<path d="M150 540 L350 534 L360 608 L136 614Z" fill="#F7FAFC" stroke="#C9D2DC" stroke-width="2"/>`;
 h+=alexS(80,216,0.56,t,{pose:'stand',mood:t>tw?'shock':'happy',gesture:t<tt?'point':null});
 h+=at(t,aw('tap','norwegian')-0.1,180,170,'🇳🇴 NORWAY: UP TO 25,000','#fff','#0B1020',-3,13,tt);
 // tapping hand (from right) with flag cuff
 if(t>tt){const hit=Math.abs(Math.sin((t-tt)*9)); h+=`<g transform="translate(${330-6*hit} ${300-10*hit}) rotate(-20)" filter="url(#drop)"><rect x="0" y="-12" width="60" height="24" rx="8" fill="#3E8E4A"/><rect x="0" y="-12" width="14" height="24" fill="#BA0C2F"/><path d="M4 -12 v24 M0 0 h14" stroke="#fff" stroke-width="4"/><path d="M4 -12 v24 M0 0 h14" stroke="#00205B" stroke-width="2"/><ellipse cx="-8" cy="0" rx="16" ry="12" fill="url(#sk_light)" stroke="#9A6248" stroke-width="2"/></g>`;}
 // falling bugs
 if(t>tw){for(let i=0;i<10;i++){const st=tw+i*0.18, p=clamp((t-st)/0.7); if(p<=0) continue; const x=180+160*rnd(i+3), y=lerp(280+60*rnd(i),556+40*rnd(i+8),eo(p)); h+=bug(BUGS[i%4],x,y,0.32,t,{rot:p<1?(t*300+i*40)%360:0});}
  const km=pop(t,aw('tap','aphids')-0.1,0.3); if(km>0){h+=`<g opacity="${km}">${inset(262,200,74,`<rect x="188" y="126" width="148" height="148" fill="#F7FAFC"/>${[['aphid','aphids',220,186],['spring','springtails',290,176],['spider','spiders',232,240],['mite','mites',296,240]].map(b=>pop(t,aw('tap',b[1])-0.1,0.25)>0?bug(b[0],b[2],b[3],0.62,t,{shock:1}):'').join('')}`)}</g>`;}}
 h+=at(t,aw('tap','poppy')-0.1,262,296,'🔬 SMALLER THAN A POPPY SEED','#FFD84A','#0B1020',-3,13);
 return h};
TR.freeze=t=>{const a=A.freeze.t0; let h=`<rect width="360" height="640" fill="url(#nightF)"/>`;
 for(let i=0;i<30;i++){const p=(t*0.08+rnd(i))%1; h+=`<circle cx="${360*rnd(i+2)}" cy="${p*640}" r="${1+1.5*rnd(i)}" fill="#fff" opacity=".7"/>`;}
 h+=branch(180,170,1.2,1)+branch(180,560,1.1,1);
 const af=clamp((t-aw('freeze','antifreeze')+0.4)/1.2);
 h+=bug('mite',140,340,2.6,t,{sleep:t>aw('freeze','shut')-0.1,glass:1,level:af,z:true});
 h+=gauge(276,340,0.9,af,'ANTIFREEZE');
 h+=at(t,aw('freeze','car')-0.1,180,575,'🚗 LIKE YOUR CAR','#3CE06A','#0B1020',-3,15);
 return h};
TR.wake=t=>{const a=A.wake.t0, tl=aw('wake','lights')-0.15, ts=aw('wake','spring')-0.1, tn=aw('wake','snacks')-0.6;
 const lit=t>tl?1:0; let h=troom(t,{lit,heat:pop(t,aw('wake','warm')-0.1,0.5)*0.8});
 // table with snacks
 h+=`<g filter="url(#drop)"><rect x="150" y="440" width="120" height="10" rx="3" fill="#8A5A30"/><rect x="160" y="450" width="8" height="40" fill="#6A3E1E"/><rect x="252" y="450" width="8" height="40" fill="#6A3E1E"/><ellipse cx="210" cy="436" rx="44" ry="10" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/>${[0,1,2,3].map(k=>`<circle cx="${186+k*16}" cy="${428-(k%2)*6}" r="10" fill="#FF9A1E" stroke="#C85A00" stroke-width="1.5"/>`).join('')}${[0,1].map(k=>`<ellipse cx="${196+k*28}" cy="${418-k*2}" rx="11" ry="4" fill="#C8884A" stroke="#7A4A1A" stroke-width="1.5"/>`).join('')}</g>`;
 h+=alexS(78,216,0.56,t,{pose:'stand',mood:t>tn+0.4?'shock':'happy'});
 if(t>tn){const dk=clamp((t-tn)/1.2); h+=`<path d="M210 190 V${190+200*eo(dk)}" stroke="#fff" stroke-width="1.2" opacity=".8"/>`+bug('spider',210,198+200*eo(dk),0.5,t,{});}
 const ki=pop(t,ts,0.3)*(t<tn?1:clamp(1-(t-tn)/0.3)); if(ki>0) h+=`<g opacity="${ki}">${macro(262,230,80,`${branch(262,250,0.85,0)}${bug('aphid',226,222,0.65,t,{})}${bug('mite',270,230,0.5,t,{shock:1})}${bug('spring',304,216,0.55,t,{rot:15})}`)}</g>`+at(t,ts,262,330,'🌸 IT\'S SPRING?!','#FF8AE0','#0B1020',-4,14);
 h+=at(t,aw('wake','lights')-0.1,180,575,'🔥 WARM + 💡 LIGHTS','#FFD84A','#0B1020',-3,14);
 return h};
TR.calm=t=>{const a=A.calm.t0; let h=troom(t,{lit:1});
 h+=alexS(92,216,0.56,t,{pose:'stand',mood:'proud',gesture:'point'});
 const tb=aw('calm','bite')-0.2;
 if(t>tb){const k=pop(t,tb,0.3); h+=`<g opacity="${k}">${inset(262,230,80,`<rect x="182" y="150" width="160" height="160" fill="#2A3A5A"/><path d="M190 300 Q240 250 300 236 Q330 230 340 244 Q330 262 300 266 Q260 280 230 310Z" fill="url(#sk_light)" stroke="#9A6248" stroke-width="2.5"/>${bug('mite',300,232,0.62,t,{})}<path d="M318 210 q8 -10 0 -18" stroke="#fff" stroke-width="2" fill="none"/>`)}</g>`;}
 const C=[['bite','🚫 NO BITES',162],['furniture','🪑 FURNITURE IS SAFE',172],['branches','🌲 THEY STAY IN THE TREE',182]];
 let ci=-1; C.forEach((c,i)=>{if(t>aw('calm',c[0])-0.1) ci=i;}); if(ci>=0) h+=at(t,aw('calm',C[ci][0])-0.1,180,575,C[ci][1],ci===0?'#2FA866':'#fff',ci===0?'#fff':'#0B1020',-3,14);
 return h};
TR.dry=t=>{const a=A.dry.t0, th=aw('dry','heater')-0.2; let h=troom(t,{lit:1,heat:pop(t,th,0.5)});
 h+=`<g transform="translate(110 460)" filter="url(#drop)" opacity="${pop(t,aw('dry','food')-0.1,0.3)}"><ellipse rx="44" ry="12" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/><ellipse rx="30" ry="7" fill="#DDE3EA"/>${T(0,34,'NO FOOD',12,'#fff',{st:'#0B1020',sw:3})}</g>`;
 const lv=1-0.85*clamp((t-th-0.3)/2.4); h+=`<g transform="translate(262 240)">${bug('mite',-30,0,1.6,t,{glass:1,level:lv,sleep:lv<0.4,z:false})}</g>`+gauge(318,240,0.62,lv,'');
 h+=at(t,th+0.3,180,575,'🌵 DRY AIR','#FF8A5A','#0B1020',-3,15);
 h+=at(t,aw('dry','short')-0.1,262,350,'⏳ SHORT SPRING','#fff','#0B1020',3,13);
 return h};
TR.shake=t=>{const a=A.shake.t0, ts=aw('shake','shake')-0.1; let h=`<rect width="360" height="640" fill="#1E2E52"/>`;
 // building entrance
 h+=`<g filter="url(#blurBg)"><rect x="40" y="90" width="280" height="350" fill="#7A4A3A"/>${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${58+c*66}" y="${110+r*62}" width="44" height="40" fill="${rnd(r*4+c)>0.4?'#FFD88A':'#2A3A5A'}" stroke="#4A2A1E" stroke-width="3"/>`).join('')).join('')}<rect x="150" y="350" width="60" height="90" fill="#3A2A1E"/><circle cx="180" cy="340" r="8" fill="#FFE08A"/></g>`;
 h+=`<rect x="0" y="440" width="360" height="200" fill="#EEF4FA"/>`; for(let i=0;i<40;i++){const p=(t*0.1+rnd(i))%1; h+=`<circle cx="${360*rnd(i+5)+Math.sin(t+i)*5}" cy="${p*640}" r="${1+1.6*rnd(i)}" fill="#fff" opacity=".9"/>`;}
 const sh=t>ts?Math.sin((t-ts)*16)*6*clamp(1-(t-ts-1.6)/0.6):0;
 h+=xtree(205,440,0.62,t,{lit:0,wob:sh});
 h+=alexS(80,216,0.56,t,{pose:'stand',mood:'excited',gesture:'point'});
 if(t>ts){for(let i=0;i<12;i++){const st=ts+i*0.12, p=clamp((t-st)/0.6); if(p<=0) continue; const x=150+120*rnd(i+11), y=lerp(330+60*rnd(i),452+12*rnd(i+3),eo(p)); h+=bug(BUGS[i%4],x,y,0.3,t,{rot:p<1?(t*260+i*50)%360:0});}}
 h+=at(t,aw('shake','outside')-0.1,180,575,'❄️ SHAKE IT OUTSIDE','#3E8EDE','#fff',-3,15);
 return h};
TR.end=t=>{const a=A.end.t0; let h=troom(t,{lit:1});
 h+=alexS(92,216,0.56,t,{pose:'stand',mood:'excited',gesture:'wave'});
 const kp=pop(t,a+0.1,0.4); h+=`<g opacity="${kp}" transform="translate(262 ${250+20*(1-eo(kp))}) rotate(4)" filter="url(#drop)"><rect x="-74" y="-130" width="148" height="260" rx="18" fill="#1A1A22" stroke="#59607A" stroke-width="3"/><rect x="-66" y="-118" width="132" height="236" rx="10" fill="#EEF2F7"/><rect x="-66" y="-118" width="132" height="30" fill="#2A3A5A"/>${T(0,-98,'Mike 🎄',12,'#fff')}`+
  `<g opacity="${pop(t,aw('end','send')-0.1,0.3)}"><rect x="-60" y="-80" width="114" height="44" rx="10" fill="#fff" stroke="#C9D2DC"/>${T(-3,-62,'Got a real tree, 7 ft! 🎄',8.5,'#0B1020')}${T(-3,-46,'Barely fit in the elevator',8,'#59607A',{w:700})}</g>`+
  `<g opacity="${pop(t,aw('end','amazing')-0.1,0.3)}"><rect x="-60" y="-26" width="114" height="44" rx="10" fill="#fff" stroke="#C9D2DC"/>${T(-3,-8,'Now there are',8.5,'#0B1020')}${T(-3,8,'25,003 of us 🐛',10,'#E5322D')}</g></g>`;
 h+=at(t,aw('end','send')-0.1,180,575,'📲 SEND TO THAT FRIEND','#FFD84A','#0B1020',-3,15);
 return h};
// ---------- hook into fastshort ----------
const _trSetup=window.setup; window.setup=function(d){_trSetup(d); if(!d.scenes.some(s=>s.act==='freeze')) return;
 RH=RH_TREE; window.HERO=ALEX; for(const k in R) delete R[k]; Object.assign(R,TR);
 const v=$('#v defs'); if(v&&!v.dataset.tr){v.dataset.tr=1; v.insertAdjacentHTML('beforeend',adefs()+tdefs());}
 const st=document.createElement('style'); st.textContent='#head b{background:#FFD84A;color:#0B1020}#head b.r{background:#E5322D;color:#fff}#sub .e{color:#FFD84A}#logo{border-color:#7CFF6B}'; document.head.appendChild(st);
 $('#disc').innerHTML='Animated illustration. Sources: Bjarte Jordal, University Museum of Bergen (up to 25,000 small creatures found in Norwegian Christmas trees), via ScienceDaily 2012; Naturalis Biodiversity Center. Most are tiny dormant mites, springtails, aphids and spiders; many insects survive winter using natural antifreeze compounds such as glycerol.';};
