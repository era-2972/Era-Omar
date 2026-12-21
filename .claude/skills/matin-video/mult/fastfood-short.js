// Vertical Short (360x640) built on fastfood.js props
const _ffSetup = window.setup;
const VH = {hook:'*24 HOURS* AFTER<br>FAST FOOD 🍔', brain:'MINUTE 1:<br>*DOPAMINE* 🧠', sugar:'MINUTE 20:<br>*SUGAR BOMB* 🥤', teeth:'MINUTE 30:<br>*ACID ATTACK* 🦷',
 fat:'HOUR 3:<br>**CLOUDY BLOOD** 🩸', crash:'HOUR 5:<br>*THE CRASH* 😴', burn:'BURN IT OFF? 🚶', end:''};
const V = {};
function vk(cy){let h=`<rect width="360" height="640" fill="#2F4A52"/><g filter="url(#blurBg)" opacity=".9">`;
 for(let r=0;r<17;r++) for(let c=0;c<6;c++) h+=`<rect x="${c*80-(r%2)*40-10}" y="${r*40-6}" width="78" height="38" rx="4" fill="#4C6E78" stroke="#263C43" stroke-width="2.5"/>`;
 h+=`<rect x="230" y="150" width="140" height="150" rx="6" fill="#FFE7B0" opacity=".75"/><path d="M300 150 V300 M230 225 H370" stroke="#E9EEF0" stroke-width="6"/>`;
 for(let i=0;i<5;i++) h+=`<circle cx="${360*rnd(i+3)}" cy="${120+300*rnd(i+4)}" r="${14+20*rnd(i)}" fill="url(#bokeh)" opacity=".4"/>`;
 h+=`</g><rect x="0" y="${cy}" width="360" height="${640-cy}" fill="url(#wood)"/><rect x="0" y="${cy-3}" width="360" height="6" fill="#D9B48A"/>`;
 for(let i=0;i<10;i++) h+=`<path d="M0 ${cy+18+i*22} Q180 ${cy+10+i*22} 360 ${cy+20+i*22}" fill="none" stroke="#5E3A20" stroke-width="1" opacity=".25"/>`;
 return h}
function vlab(t){let h=`<rect width="360" height="640" fill="url(#lab)"/>`;
 for(let i=-16;i<12;i++) h+=`<path d="M${i*40} 640 L${i*40+460} 0" stroke="#2A4A8A" stroke-width="1" opacity=".25"/><path d="M${i*40} 0 L${i*40+460} 640" stroke="#2A4A8A" stroke-width="1" opacity=".25"/>`;
 for(let i=0;i<16;i++){const p=(t*0.05+rnd(i))%1; h+=`<circle cx="${360*rnd(i+20)}" cy="${640-p*640}" r="${1+2*rnd(i+21)}" fill="#7FD0FF" opacity="${0.3*(1-p)}"/>`;}
 return h}
const ptag=(t,t0,x,y,txt,bg,fg,rot=-3,sz=15,t1=1e9)=>{const k=pop(t,t0-0.05,0.3)*clamp(1-(t-t1)/0.3); return k>0?`<g opacity="${k}" transform="translate(${x} ${y}) scale(${0.6+0.4*eob(clamp(k))})">${tag(0,0,txt,bg,fg,rot,sz)}</g>`:''};
const scanH=(y)=>`<rect x="0" y="${y-4}" width="360" height="8" fill="#7CFF6B" opacity=".9"/><rect x="0" y="${y-44}" width="360" height="40" fill="#7CFF6B" opacity=".14"/>`;
// man at kitchen counter (eater coords shifted into vertical frame)
const MDX=-140, MDY=110;
function manScene(t,st,extra=''){const M=eater(t,st); let h=vk(270+MDY);
 h+=`<g transform="translate(${MDX} ${MDY})">${M.back}</g><rect x="0" y="${270+MDY}" width="360" height="${640-270-MDY}" fill="url(#wood)"/><rect x="0" y="${267+MDY}" width="360" height="6" fill="#D9B48A"/>`;
 h+=`<g transform="translate(${MDX} ${MDY})">${tray(320,318,560)}${fries(140,300,0.6)}${cup(505,282,0.6)}${M.front}${extra}</g>`;
 return {h,M}}
V.hook=(t)=>{const tW=aw('hook','watch'), tB=aw('hook','meal')-0.2, tX=aw('hook','24')-0.1;
 const bite=(t0)=>{const u=(t-t0)/0.55; return u<0||u>1?0:Math.sin(Math.PI*u)};
 let lift,mo=0,chew=0,lid=0,brow=0,bites=0;
 if(t<tW){lift=lerp(0.35,0.55,eo(clamp(t/0.2))); mo=eo(clamp(t/0.2)); brow=clamp((t-0.1)/0.2);}
 else {lift=lerp(0.55,0.32,eio(clamp((t-tW)/0.3))); brow=clamp(1-(t-tW)/0.3); const k=bite(tB); lift=Math.max(lift,lerp(0.32,1,k)); if(k>0.1&&t<tB+0.3) mo=k;
  bites=t>tB+0.3?1:0; if(t>tB+0.35){chew=clamp((t-tB-0.35)/0.2); lid=0.8*chew; }
  if(mo<0.05&&chew>0.2){const j=Math.max(0,Math.sin(t*7)); if(j>0.55) mo=0.08+0.22*(j-0.55)/0.45*chew;}}
 const {h:base,M}=manScene(t,{lift,mo,chew,lid,brow,smile:lid,bites,look:0});
 let h=base;
 for(const b of [tB+0.3]){const u=(t-b)/0.6; if(u>0&&u<1) for(let i=0;i<7;i++){const a=rnd(i+3)*Math.PI; h+=`<circle cx="${M.mouth[0]+MDX+Math.cos(a)*50*u*(rnd(i)+.4)}" cy="${M.mouth[1]+MDY+10-Math.sin(a)*30*u+60*u*u}" r="${2+2*rnd(i+3)}" fill="#D99A4E" opacity="${1-u}"/>`;}}
 const ks=pop(t,0.03,0.2)*clamp(1-(t-tW+0.05)/0.25); if(ks>0) h+=`<g opacity="${ks}" transform="translate(255 350) rotate(-12) scale(${0.6+0.4*eob(clamp(ks))})"><rect x="-82" y="-34" width="164" height="68" rx="14" fill="#E5322D" stroke="#fff" stroke-width="5"/>${T(0,16,'STOP ✋',42,'#fff')}</g>`;
 h+=ptag(t,aw('hook','one'),80,250,'🍔 1 MEAL','#FFD84A','#0B1020',-5,16,tX);
 // x-ray scan from top
 if(t>tX){const sy=lerp(-20,680,eio(clamp((t-tX)/0.9)));
  h+=`<clipPath id="xcv"><rect x="0" y="0" width="360" height="${Math.max(0,sy)}"/></clipPath><g clip-path="url(#xcv)">${vlab(t)}<rect width="360" height="640" fill="#0B1020" opacity=".45"/>${body(180,288+MDY,1.27,t,'stomach',{full:1})}</g>`;
  if(sy<660) h+=scanH(sy);
  h+=ptag(t,tX+0.5,180,560,'⏱ 0 → 24 HOURS','#E5322D','#fff',-3,17);}
 return h};
V.brain=(t)=>{const a=A.brain, tF=aw('brain','thats')-0.15; let h='';
 const fk=eio(clamp((t-tF)/0.35));
 if(fk<1){h+=`<g transform="translate(${-360*fk} 0)">${vlab(t)}${body(180,600,2.6,t,'brain')}`;
  const dp=pop(t,aw('brain','dopamine')-0.2,0.3);
  h+=`<g transform="translate(180 236)"><ellipse rx="${130+5*Math.sin(t*4)}" ry="100" fill="url(#glowY)" opacity="${0.55*dp}"/>`;
  for(let i=0;i<16;i++){const p=(t*0.9+rnd(i))%1; const an=rnd(i+4)*6.283; h+=`<circle cx="${Math.cos(an)*p*150}" cy="${Math.sin(an)*p*120}" r="${3+4*(1-p)}" fill="#FFD84A" opacity="${dp*(1-p)}"/>`;}
  h+=`</g>${ptag(t,aw('brain','dopamine'),180,400,'⚡ DOPAMINE HIT','#FFD84A','#0B1020',-3,20)}</g>`;}
 if(fk>0){h+=`<g transform="translate(${360*(1-fk)} 0)">${vk(420)}${tray(180,470,330)}${fries(180,440,1.5)}`;
  const n=Math.max(1,Math.floor((t-tF-0.2)/0.12)+1), ff=Math.min(n,24);
  for(let i=0;i<5;i++){const p=((t-tF)*3.2+i/5)%1; if(t>tF+0.2) h+=`<g transform="translate(${150+60*rnd(i+9)+p*30} ${260-p*260}) rotate(${p*200})" opacity="${1-p}"><rect x="-5" y="-40" width="10" height="80" rx="2" fill="url(#fry)"/></g>`;}
  h+=`<g transform="translate(180 220)">${tag(0,0,'🍟 × '+ff,'#E5322D','#fff',-3,28)}</g>${ptag(t,aw('brain','stop'),180,560,'CAN\'T STOP AT ONE 😅','#FFD84A','#0B1020',-2,17)}</g>`;}
 return h};
V.sugar=(t)=>{const tN=aw('sugar','nearly')-0.15; let h=vk(430);
 const pk=pop(t,tN,0.4);
 h+=`<g transform="translate(0 ${-30*pk})">${cup(105,330,1.15)}`;
 const k=clamp((t-aw('sugar','soda')+0.1)/1.6); h+=`<g transform="translate(170 425) scale(1.4)">${cubes(0,0,18,k)}</g>`;
 const g=Math.round(72*eo(clamp((t-aw('sugar','seventy')+0.5)/0.7)));
 h+=`<g transform="translate(250 230)">${TX(0,0,(g>=70?'70+':g)+' g',46,'#fff',{sw:6})}${T(0,26,'SUGAR',18,'#FFD84A',{st:'#0B1020',sw:4})}</g>${ptag(t,aw('sugar','sugar'),250,300,'≈ 17 CUBES','#fff','#0B1020',-3,15)}</g>`;
 if(pk>0){const bk=eo(clamp((t-tN-0.2)/0.8)), x3=pop(t,aw('sugar','three')-0.1,0.3);
  let inner=`${T(20,70,'WOMEN: DAILY LIMIT',14,'#0B1020',{a:'start'})}<rect x="20" y="80" width="${270*25/72*bk}" height="30" rx="15" fill="#2FA866"/>${T(20+270*25/72*bk+8,102,'25 g',16,'#2FA866',{a:'start'})}`;
  inner+=`${T(20,140,'1 LARGE SODA',14,'#0B1020',{a:'start'})}<rect x="20" y="150" width="${270*bk}" height="30" rx="15" fill="#E5322D"/>${T(20+270*bk-10,172,'70+ g',16,'#fff',{a:'end'})}`;
  inner+=`<g opacity="${x3}" transform="translate(155 232) scale(${0.6+0.4*eob(x3)})">${TX(0,0,'≈ 3×',48,'#E5322D',{sw:0})}</g>${T(155,262,'American Heart Association',11,'#59607A',{w:600})}`;
  h+=`<g opacity="${pk}"><rect width="360" height="640" fill="#0B1020" opacity=".45"/>${panel(25,165+20*(1-eo(pk)),310,275,'🥤 SUGAR vs LIMIT',inner)}</g>`;}
 return h};
V.teeth=(t)=>{let h=vlab(t);
 h+=`<g transform="translate(180 345) scale(1.7)"><path d="M-60 -60 Q-70 -90 -40 -96 Q-20 -100 0 -86 Q20 -100 40 -96 Q70 -90 60 -60 Q58 -20 46 0 Q40 40 30 80 Q22 96 14 70 Q8 40 0 30 Q-8 40 -14 70 Q-22 96 -30 80 Q-40 40 -46 0 Q-58 -20 -60 -60Z" fill="url(#tooth)" stroke="#9AA090" stroke-width="2"/><path d="M-40 -80 Q-46 -50 -38 -20" stroke="#fff" stroke-width="6" opacity=".7" fill="none" stroke-linecap="round"/>`;
 const ac=pop(t,aw('teeth','acid')-0.2,0.4);
 for(let i=0;i<7;i++){const x=-50+100*rnd(i+3), y=-96+8*Math.sin(t*3+i); h+=`<g opacity="${ac}">${bact(x,y-10,'#9B59D0',t,i,0.9)}</g>`;}
 for(let i=0;i<14;i++){const p=(t*0.9+rnd(i+20))%1; h+=`<path d="M${-50+100*rnd(i+21)} ${-90+p*50} q3 5 0 8 q-3 -3 0 -8Z" fill="#9BFF6B" opacity="${ac*(1-p)}"/>`;}
 h+=`<path d="M-56 -70 Q-60 -88 -38 -92 Q-10 -96 10 -88" stroke="#C9B87A" stroke-width="6" fill="none" opacity="${ac*0.7}" stroke-dasharray="4 4"/></g>`;
 const tw=aw('teeth','twenty'), tm=pop(t,tw-0.2); const sec=Math.max(0,1200-Math.round((t-tw)*480));
 h+=`<g opacity="${tm}" transform="translate(180 545) scale(${0.6+0.4*eob(tm)})">${tag(0,0,`⏱ ${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`,'#E5322D','#fff',0,30)}</g>`;
 h+=ptag(t,aw('teeth','acid'),180,205,'🧪 ACID ATTACK','#9BFF6B','#0B1020',-3,18)+ptag(t,aw('teeth','sip'),180,606,'EVERY SIP · ADA','#fff','#0B1020',0,12);
 return h};
V.fat=(t)=>{let h=vlab(t); const tT=aw('fat','test')-0.15, sw=eio(clamp((t-tT)/0.35));
 if(sw<1){const pk=u=>Math.exp(-Math.pow((u-0.4)/0.22,2)); const k=clamp((t-A.fat.t0-0.3)/1.8);
  let inner=curve(25,60,260,170,u=>0.12+0.8*pk(u),k,'#FFB020',{grid:1})+T(25,262,'0h',12,'#59607A')+T(129,262,'3–4h',14,'#E5322D')+T(285,262,'8h',12,'#59607A')+T(155,52,'BLOOD FATS (TRIGLYCERIDES)',11,'#59607A',{w:800});
  const pp=pop(t,aw('fat','peak')-0.1); inner+=`<g opacity="${pp}"><circle cx="129" cy="${60+170-0.92*170}" r="9" fill="#E5322D"/>${tag(200,74,'📈 PEAK!','#E5322D','#fff',-3,13)}</g>`;
  h+=`<g transform="translate(${-360*sw} 0)">${panel(25,175,310,285,'🩸 AFTER A FATTY MEAL',inner)}</g>`;}
 if(sw>0){const cl=pop(t,aw('fat','cloudy')-0.35,0.6);
  const tube=(x,lab,cloud)=>`<g transform="translate(${x} 290) scale(1.4)"><rect x="-24" y="-110" width="48" height="190" rx="22" fill="url(#glassG)" stroke="#C9F1FF" stroke-width="2.5"/><rect x="-20" y="-40" width="40" height="114" rx="18" fill="#B8323A"/><rect x="-20" y="-80" width="40" height="44" rx="6" fill="${cloud>0.5?'#F2E2B0':'#F4E8C8'}" opacity="${0.35+0.65*cloud}"/>${cloud>0?[...Array(10)].map((_,i)=>`<circle cx="${-14+28*rnd(i+5)}" cy="${-76+36*rnd(i+6)+Math.sin(t*2+i)*2}" r="${2+3*rnd(i)}" fill="#FFF8E0" opacity="${cloud*0.8}"/>`).join(''):''}<rect x="-28" y="-118" width="56" height="14" rx="4" fill="#59607A"/></g>${tag(x,428,lab,cloud>0.5?'#FFB020':'#2FA866','#0B1020',0,15)}`;
  h+=`<g transform="translate(${360*(1-sw)} 0)">${tube(105,'BEFORE',0)}${tube(255,'HOUR 3',cl)}${cl>0?`<g opacity="${cl}" transform="translate(255 175) scale(${0.6+0.4*eob(cl)})">${tag(0,0,'☁️ CLOUDY!','#fff','#0B1020',-5,20)}</g>`:''}</g>`;}
 return h};
V.crash=(t)=>{const tN=aw('crash','nih')-0.2, nk=eio(clamp((t-tN)/0.35)); let h='';
 if(nk<1){const sl=clamp((t-A.crash.t0)/0.6); const {h:b}=manScene(t,{lift:0.28,mo:0,chew:0,lid:0.55+0.35*sl+0.1*Math.sin(t*3),brow:0,smile:0,bites:2,look:0});
  h+=`<g transform="translate(${-360*nk} 0) rotate(${4*sl} 180 500)">${b}<rect width="360" height="640" fill="#0B1020" opacity="${0.25*sl}"/>${T(275,200,'Z z z',30,'#fff',{op:sl*(0.6+0.4*Math.sin(t*3)),st:'#0B1020',sw:4})}${ptag(t,aw('crash','crash'),180,410,'📉 ENERGY CRASH','#E5322D','#fff',-3,18)}</g>`;}
 if(nk>0){const kc=Math.round(500*eo(pop(t,aw('crash','five')-0.2,1.0)));
  let inner=`<g transform="translate(80 110)"><ellipse rx="66" ry="18" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/>${burger(-16,-12,0.22)}${fries(30,-4,0.22)}${T(0,50,'ULTRA-',13,'#E5322D')}${T(0,66,'PROCESSED',13,'#E5322D')}</g><g transform="translate(230 110)"><ellipse rx="66" ry="18" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/><circle cx="-20" cy="-10" r="12" fill="#3E7A2E"/><circle cx="6" cy="-14" r="12" fill="#F08A24"/><ellipse cx="28" cy="-8" rx="16" ry="9" fill="#C8A06A"/>${T(0,50,'UNPRO-',13,'#2FA866')}${T(0,66,'CESSED',13,'#2FA866')}</g>`;
  inner+=`${TX(155,230,'+'+kc,52,'#E5322D',{sw:0})}${T(155,256,'kcal / DAY',16,'#0B1020')}${T(155,290,'Hall et al., Cell Metabolism, 2019',10,'#59607A',{w:600})}`;
  h+=`<g transform="translate(${360*(1-nk)} 0)">${vlab(t)}${panel(25,160,310,305,'🔬 NIH EXPERIMENT',inner)}</g>`;}
 return h};
V.burn=(t)=>{let h=vk(470); const ph=t*7;
 for(let i=0;i<8;i++){const x=((i*60-t*160)%480+480)%480-60; h+=`<rect x="${x}" y="520" width="34" height="6" rx="3" fill="#fff" opacity=".5"/>`;}
 h+=`<g transform="translate(0 ${-Math.abs(Math.sin(ph))*8})"><rect width="0" height="0"/>${body(180,370,1.15,t,'heart')}</g>`;
 const tf=aw('burn','four'), k=clamp((t-tf+0.6)/1.4); const mins=Math.round(240*eo(k));
 h+=`<g transform="translate(180 200)">${tag(0,0,`⏱ ${Math.floor(mins/60)}:${String(mins%60).padStart(2,'0')} WALKING`,'#0B1020','#FFD84A',0,22)}</g>`;
 h+=ptag(t,tf+0.2,180,430,'≈ 4 HOURS 🚶','#E5322D','#fff',-4,24)+ptag(t,tf+0.4,180,606,'~1,000+ kcal · Harvard Health','#fff','#0B1020',0,11);
 return h};
V.end=(t)=>{const th=aw('end','hit'); let h=vk(430)+tray(180,480,340)+burger(180,410,0.95)+fries(55,440,0.7)+cup(300,410,0.75);
 h+=`<rect width="360" height="640" fill="#0B1020" opacity="${0.45+0.35*pop(t,th-0.3)}"/>`;
 return h};
function vBar(t,act){const bar=$('#lsbar'); bar.style.opacity=(act==='end'&&t>aw('end','hit')-0.5)?0:1;
 const tl=0.7, tsb=1.4; const L=$('#mlike'), S2=$('#msub'), cur=$('#mcur');
 const pulse=k=>1+0.22*Math.sin(Math.PI*clamp(k));
 const beat=t>2?pulse((t%6)/0.35):1, beat2=t>2?pulse(((t+0.4)%6)/0.35):1;
 L.style.transform=`scale(${(t<tl+0.3?pulse((t-tl)/0.3):1)*beat})`; S2.style.transform=`scale(${(t<tsb+0.3?pulse((t-tsb)/0.3):1)*beat2})`;
 const liked=t>=tl; L.style.background=liked?'#3E8EDE':'#fff'; L.style.color=liked?'#fff':'#0B1020';
 $('#bell').style.transform=`rotate(${Math.sin(t*18)*18*Math.max(0,1-((t%6)/0.8))}deg)`;
 const rl=L.getBoundingClientRect(), rs=S2.getBoundingClientRect();
 const a=[260,140], b=[rl.left+rl.width/2-6,rl.top+rl.height/2-4], c=[rs.left+rs.width/2-6,rs.top+rs.height/2-4]; let x,y;
 if(t<tl){const k=eio(clamp(t/tl));x=lerp(a[0],b[0],k);y=lerp(a[1],b[1],k);} else if(t<tsb){const k=eio(clamp((t-tl-0.15)/(tsb-tl-0.15)));x=lerp(b[0],c[0],k);y=lerp(b[1],c[1],k);} else {const k=eio(clamp((t-tsb-0.3)/0.5));x=lerp(c[0],380,k);y=lerp(c[1],140,k);}
 cur.style.opacity=t<tsb+0.8?1:0; cur.style.left=x+'px'; cur.style.top=y+'px';}
window.setup=function(d){_ffSetup(d);};
window.draw=function(t){
 const si=Math.max(0,D.scenes.findIndex(s=>t>=s.t0&&t<s.t1)), s=D.scenes[si]||D.scenes[D.scenes.length-1], act=s.act, a=A[act], ta=t-a.t0;
 $('#L').innerHTML=(V[act]||V.hook)(t);
 const kick=Math.exp(-ta*4)*((Object.keys(A).indexOf(act))%2?1:-1)*6; const zk=1+0.025*clamp(ta/4)+0.04*Math.exp(-ta*7);
 $('#v').style.transform=`perspective(900px) rotateY(${kick+Math.sin(t*0.5)*2}deg) rotateX(${Math.sin(t*0.35)*1.5}deg) scale(${zk})`;
 const h=$('#head'), hd=VH[act]||''; if(h.dataset.a!=act){h.dataset.a=act; h.innerHTML=hd.replace(/\*\*([^*]+)\*\*/g,'<b class="r">$1</b>').replace(/\*([^*]+)\*/g,'<b>$1</b>');}
 const hk=clamp(ta/0.25); h.style.opacity=hd?clamp(hk*3):0; h.style.transform=`scale(${(0.6+0.4*eob(hk))*(1+0.02*Math.sin(t*4))}) rotate(${-2+2*hk+Math.sin(t*2)*1}deg)`;
 const ws=s.words; let ci=0; const ch=[]; for(let i=0;i<ws.length;i+=3) ch.push(ws.slice(i,i+3));
 for(let i=0;i<ch.length;i++) if(t>=ch[i][0].t-0.08) ci=i;
 const last=ws[ws.length-1]; const subOn=!(last&&t>last.t+0.8)&&!(act==='end'&&t>aw('end','hit')-0.4);
 const sub=$('#sub'); sub.style.opacity=subOn?1:0;
 sub.innerHTML=(ch[ci]||[]).map(w=>{const p=clamp((t-w.t)/0.12);return `<span class="${w.e?'e':''}" style="opacity:${0.35+0.65*p};transform:scale(${t>=w.t?1+0.12*(1-p):1})">${w.w}${w.p||''}</span>`}).join(' ');
 const th=act==='end'?aw('end','hit'):1e9;
 const fk=act==='end'?clamp((t-A.end.t0)/0.3)*clamp(1-(t-th+0.3)/0.25):0; const F=$('#full'); F.style.opacity=fk; F.style.transform=`scale(${0.7+0.3*eob(clamp(fk))}) rotate(-2deg) translateY(${Math.sin(t*5)*3}px)`;
 const endOn=act==='end'&&t>th-0.4; const ek=endOn?clamp((t-th+0.4)/0.3):0; $('#end').style.opacity=ek; $('#end').style.transform=`scale(${0.8+0.2*eob(ek)})`; $('#disc').style.opacity=ek;
 if(endOn){const tl=aw('end','like'), tsb=aw('end','subscribe'); const cu=$('#cursor'); cu.style.opacity=ek;
  const rl=$('#like').getBoundingClientRect(), rs=$('#subs').getBoundingClientRect(); const pL=[rl.left+rl.width*0.6,rl.top+rl.height*0.5], pS=[rs.left+rs.width*0.6,rs.top+rs.height*0.5];
  const tgt=t<tsb-0.35?pL:pS, from=t<tsb-0.35?[300,600]:pL; const mk=eio(clamp((t-(t<tsb-0.35?tl-0.5:tsb-0.5))/0.45)); cu.style.left=lerp(from[0],tgt[0],mk)+'px'; cu.style.top=lerp(from[1],tgt[1],mk)+'px';
  const pl=clamp((t-tl)/0.25), ps=clamp((t-tsb)/0.25);
  $('#like').style.transform=`scale(${t>=tl?1+0.18*Math.sin(Math.PI*pl):1})`; $('#like').style.background=t>=tl?'#3E8EDE':'#fff'; $('#like').style.color=t>=tl?'#fff':'#0B1020';
  $('#subs').style.transform=`scale(${(t>=tsb?1+0.18*Math.sin(Math.PI*ps):1)*(1.08+0.05*Math.sin(t*10))})`; $('#subs').textContent=t>=tsb?'SUBSCRIBED ✓':'SUBSCRIBE 🔔'; $('#subs').style.background=t>=tsb?'#59607A':'#E5322D';
 } else $('#cursor').style.opacity=0;
 $('#flash').style.opacity=act==='hook'?0.7*(1-clamp(ta/0.15)):0.3*(1-clamp(ta/0.12));
 vBar(t,act);
};
