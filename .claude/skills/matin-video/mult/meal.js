// ===== After-meal Short (XRAY LAB): what happens to your body after you eat =====
const RH_MEAL={hook:'WHAT HAPPENS<br>*AFTER YOU EAT?* 😳',mouth:'STEP 1: *MOUTH* 👄',stomach:'STEP 2: *STOMACH*',glucose:'STEP 3: *BLOOD SUGAR*',insulin:'*INSULIN* 🔑',soda:'**SODA** VS PASTA',sleepy:'THE *FOOD COMA* 😴',walk:'THE *FIX:* WALK 👟',end:''};
const MR={};
function mdefs(){return `
<radialGradient id="mPlate" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".75" stop-color="#E4EAF2"/><stop offset="1" stop-color="#A9B4C4"/></radialGradient>
<linearGradient id="mNood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A0"/><stop offset="1" stop-color="#E0A63A"/></linearGradient>
<radialGradient id="mSauce" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FF7A5A"/><stop offset=".6" stop-color="#D8301E"/><stop offset="1" stop-color="#8A1408"/></radialGradient>
<linearGradient id="mGut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB0B8"/><stop offset="1" stop-color="#C85A6A"/></linearGradient>
<linearGradient id="mVein" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5A5A"/><stop offset="1" stop-color="#9A0A1A"/></linearGradient>
<linearGradient id="mCup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B81020"/><stop offset=".45" stop-color="#F03A3A"/><stop offset="1" stop-color="#8A0816"/></linearGradient>
<radialGradient id="mPanc" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFE0B0"/><stop offset="1" stop-color="#D88A4A"/></radialGradient>`}
const mbg=t=>`<rect width="360" height="640" fill="#071232"/><radialGradient id="mBgG" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#16306E"/><stop offset="1" stop-color="#071232" stop-opacity="0"/></radialGradient><rect width="360" height="640" fill="url(#mBgG)"/>`+Array.from({length:18},(_,k)=>{const p=(t*0.03+rnd(k))%1; return `<circle cx="${360*rnd(k+40)}" cy="${640-p*640}" r="${1+2*rnd(k+7)}" fill="#7FB8FF" opacity="${0.35*Math.sin(Math.PI*p)}"/>`}).join('');
const memo=h=>h.replace(/(\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)/gu,'<tspan font-style="normal">$1</tspan>');
const mfin=h=>memo(h)+svign()+grain();
// camera: slow push-in per scene
const mcam=(t,t0,inner,cx=180,cy=300,z=0.06)=>{const k=1+z*eio(clamp((t-t0)/4)); return `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${inner}</g>`};
// plate of pasta, s scale, eaten 0..1
function pasta(x,y,s,t,o={}){const e=o.eaten||0; let h=`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="18" rx="112" ry="40" fill="#000" opacity=".35" filter="url(#blur5)"/><ellipse cx="0" cy="6" rx="110" ry="44" fill="url(#mPlate)"/><ellipse cx="0" cy="2" rx="78" ry="30" fill="#EEF2F8" stroke="#C8D0DC" stroke-width="2"/>`;
 const n=Math.round(26*(1-e)); for(let i=0;i<n;i++){const a=rnd(i)*6.28, r=10+46*rnd(i+50), x1=Math.cos(a)*r, y1=-8+Math.sin(a)*r*0.4; h+=`<path d="M${x1-22} ${y1} q${11} ${-14+8*rnd(i+9)} 22 0 t22 0" stroke="url(#mNood)" stroke-width="4" fill="none" stroke-linecap="round"/>`;}
 if(e<0.9){h+=`<ellipse cx="0" cy="-16" rx="${34*(1-e)}" ry="${14*(1-e)}" fill="url(#mSauce)"/><circle cx="-12" cy="-20" r="${5*(1-e)}" fill="#FFB0A0" opacity=".6"/>`; h+=`<path d="M6 -30 q10 -8 18 0 q-8 8 -18 0Z" fill="#3FAA4A" opacity="${1-e}"/><path d="M-20 -26 q8 -10 16 -2 q-8 8 -16 2Z" fill="#2E8A3A" opacity="${1-e}"/>`;
  for(let k=0;k<3;k++){const p=(t*0.5+k/3)%1; h+=`<path d="M${-20+k*20} ${-40-p*60} q8 -10 0 -20 q-8 -10 0 -20" stroke="#fff" stroke-width="3" fill="none" opacity="${0.35*Math.sin(Math.PI*p)}" stroke-linecap="round"/>`;}}
 return h+`</g>`}
// starch chain of hexagons; split 0..1
function hexa(x,y,r,col){let p=''; for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6; p+=(i?'L':'M')+(x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1);} return `<path d="${p}Z" fill="${col}" stroke="#fff" stroke-width="2" filter="url(#glow2)"/>`}
function starch(x,y,t,split){let h=''; for(let i=0;i<7;i++){const dx=(i-3)*26*(1+split*0.9), dy=Math.sin(i*1.7+t*2)*split*30; const cx=x+dx, cy=y+dy+(i%2?6:-6);
  if(i<6&&split<0.3) h+=`<path d="M${cx} ${cy} L${x+(i-2)*26} ${y+((i+1)%2?6:-6)}" stroke="#fff" stroke-width="3" opacity="${1-split*3}"/>`;
  h+=hexa(cx,cy,11,split>0.5?'#FFC23A':'#F0E6C8');} return h}
// blood sugar gauge (vertical)
function sugarM(x,y,v,t,lbl='BLOOD SUGAR'){const c=v>0.75?'#FF4A4A':v>0.45?'#FFB02A':'#3FD07A'; return `<g transform="translate(${x} ${y})" filter="url(#drop)"><rect x="-22" y="-110" width="44" height="220" rx="22" fill="#0B1020" stroke="#fff" stroke-width="3"/><rect x="-14" y="${102-204*clamp(v)}" width="28" height="${204*clamp(v)}" rx="14" fill="${c}" filter="url(#glow2)"/>${[0.25,0.5,0.75].map(q=>`<path d="M-22 ${102-204*q} h8" stroke="#fff" stroke-width="2"/>`).join('')}${T(0,135,lbl,10,'#fff',{st:'#0B1020',sw:3})}${T(0,-120,'🍬',18,'#fff',{w:400})}</g>`}
// battery
function batt(x,y,v,s=1){const c=v<0.25?'#FF4A4A':v<0.6?'#FFB02A':'#3FD07A'; return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><rect x="-46" y="-24" width="88" height="48" rx="10" fill="#0B1020" stroke="#fff" stroke-width="3"/><rect x="42" y="-9" width="8" height="18" rx="3" fill="#fff"/><rect x="-40" y="-18" width="${76*clamp(v)}" height="36" rx="6" fill="${c}" filter="url(#glow2)"/>${T(-2,7,Math.round(v*100)+'%',15,'#fff',{st:'#0B1020',sw:3})}</g>`}
function mchart(x,y,w,hh,t,p,o={}){let h=`<g transform="translate(${x} ${y})"><rect x="-8" y="${-hh-14}" width="${w+16}" height="${hh+40}" rx="12" fill="#0B1020" opacity=".85" stroke="#2A3A6A" stroke-width="2"/><path d="M0 0 H${w} M0 0 V${-hh}" stroke="#AEB8C4" stroke-width="2"/>${T(w/2,22,'TIME AFTER EATING →',9,'#AEB8C4')}`;
 (o.lines||[]).forEach(L=>{let d=''; const N=40; for(let i=0;i<=N*clamp(p);i++){const u=i/N; d+=(i?' L':'M')+(u*w).toFixed(1)+' '+(-L.f(u)*hh).toFixed(1);} h+=`<path d="${d}" stroke="${L.c}" stroke-width="4" fill="none" stroke-linecap="round" filter="url(#glow2)"/>`; if(p>0.95) h+=T(L.lx*w,-L.f(L.lx)*hh-10,L.n,11,L.c,{st:'#0B1020',sw:3});});
 return h+`</g>`}
const spike=u=>0.08+0.9*Math.exp(-Math.pow((u-0.22)/0.1,2))-0.12*Math.exp(-Math.pow((u-0.48)/0.1,2));
const gentle=u=>0.08+0.42*Math.exp(-Math.pow((u-0.42)/0.22,2));
// ---------- scenes ----------
MR.hook=t=>{const a=A.hook.t0, tp=aw('hook','pasta')-0.3; let h=mbg(t);
 const k=pop(t,a,0.4), z=t>tp?1+0.25*eio(clamp((t-tp)/0.6)):1;
 h+=`<g transform="translate(180 330) scale(${(0.6+0.4*eob(k))*z}) translate(-180 -330)">`+gbody(180,330,1.05,{col:'#5AA8F0'})+`</g>`;
 h+=pasta(180,330,0.9*eob(k)*z,t);
 h+=`<g opacity="${pop(t,a+0.5,0.3)}">${T(70,200,'❓',34,'#fff',{w:400})}${T(295,230,'😳',34,'#fff',{w:400})}</g>`;
 if(t>tp) h+=stamp(180,430,'🍝 FOLLOW THE PASTA','#FFB02A',pop(t,tp,0.3),-4,16);
 return mfin(mcam(t,a,h))};
MR.mouth=t=>{const a=A.mouth.t0, ts=aw('mouth','starch')-0.3; let h=mbg(t)+gbody(110,360,0.95,{col:'#5AA8F0'});
 h+=`<circle cx="110" cy="218" r="12" fill="#FF5A7A" filter="url(#glow2)" opacity="${0.6+0.4*Math.sin(t*6)}"/><path d="M122 214 L200 190" stroke="#9FDBFF" stroke-width="2" stroke-dasharray="5 4"/>`;
 h+=`<g transform="translate(250 270)"><circle r="${100*eob(pop(t,a+0.2,0.4))}" fill="#0E2250" stroke="#9FDBFF" stroke-width="3" filter="url(#drop)"/></g>`;
 if(t>a+0.4){for(let k=0;k<8;k++){const p=(t*0.8+rnd(k))%1; h+=`<ellipse cx="${190+120*rnd(k+3)}" cy="${190+p*150}" rx="5" ry="7" fill="#8FD8FF" opacity="${0.7*Math.sin(Math.PI*p)}"/>`;}
  const sp=t>ts?eio(clamp((t-ts)/1.0)):0; h+=`<g transform="translate(250 265) scale(.8)">${starch(0,0,t,sp)}</g>`;
  h+=T(250,355,sp>0.5?'SUGAR ✓':'STARCH',13,sp>0.5?'#FFC23A':'#F0E6C8',{st:'#0B1020',sw:3});}
 return mfin(mcam(t,a,h+at(t,a+0.5,180,575,'💧 SALIVA STARTS BREAKING STARCH','#5AA8F0','#fff',-3,13)))};
MR.stomach=t=>{const a=A.stomach.t0, tf=aw('stomach','but')-0.2, tt=aw('stomach','twenty')-0.3, to=aw('stomach','overeat')-0.4; let h=mbg(t);
 if(t<tf){const sq=1+0.06*Math.sin(t*5); h+=`<g transform="translate(180 300) scale(${sq} ${2-sq})">${stomach(0,0,1.25,t,{acid:0.45})}</g>`;
  for(let k=0;k<6;k++){const an=t*1.5+k; h+=`<path d="M${180+Math.cos(an)*30} ${320+Math.sin(an)*25} q8 -8 16 0" stroke="url(#mNood)" stroke-width="5" fill="none" stroke-linecap="round"/>`;}
  return mfin(mcam(t,a,h+at(t,a+0.6,180,575,'🧪 STRETCH · CHURN · ACID','#E5322D','#fff',-3,14)));}
 h+=stomach(110,380,0.6,t,{acid:0.4})+nbrain(250,200,0.85,t);
 const p=clamp((t-tf)/((to>tf+1?to:tf+3)-tf)); const sx=lerp(130,240,p), sy=lerp(330,230,p);
 h+=`<path d="M130 330 Q150 250 240 230" stroke="#9FDBFF" stroke-width="2" stroke-dasharray="4 5" fill="none"/>`+`<g transform="translate(${sx} ${sy})" filter="url(#glow2)"><rect x="-40" y="-13" width="80" height="26" rx="13" fill="#3FD07A"/>${T(0,5,"I'M FULL",11,'#0B1020')}</g>`;
 if(t>tt){const k=pop(t,tt,0.3); h+=`<g opacity="${k}" transform="translate(90 190)" filter="url(#drop)"><circle r="40" fill="#0B1020" stroke="#FFD84A" stroke-width="4"/><path d="M0 0 L0 -28" stroke="#fff" stroke-width="4" stroke-linecap="round" transform="rotate(${(t-tt)*200})"/><path d="M0 0 L18 0" stroke="#FFD84A" stroke-width="4" stroke-linecap="round"/></g>${T(90,260,'~20 MIN ⏳',16,'#FFD84A',{st:'#0B1020',sw:4})}`;}
 if(t>to){h+=`<g opacity="${pop(t,to,0.3)}">${pasta(250,400,0.45,t)}${T(250,450,'+1 PLATE 😬',13,'#fff',{st:'#E5322D',sw:4})}</g>`;}
 return mfin(h)};
MR.glucose=t=>{const a=A.glucose.t0, tg=aw('glucose','glucose')-0.3, tr=aw('glucose','rises')-0.4; let h=mbg(t);
 // intestine tube
 let d='M20 200'; for(let i=1;i<=6;i++) d+=` Q${20+i*40-20} ${i%2?150:250} ${20+i*40} 200`; h+=`<path d="${d}" stroke="url(#mGut)" stroke-width="44" fill="none" stroke-linecap="round" filter="url(#drop)"/><path d="${d}" stroke="#FFD0D8" stroke-width="6" fill="none" opacity=".5" stroke-dasharray="2 10"/>`;
 h+=`<rect x="0" y="330" width="270" height="44" rx="22" fill="url(#mVein)" filter="url(#drop)"/>${T(30,322,'🩸 BLOOD',12,'#FF8A8A',{a:'start',st:'#0B1020',sw:3})}`;
 for(let k=0;k<7;k++){const p=(t*0.6+k/7)%1; const x=30+k*34; const st=t>tg?1:0;
  if(st){const yy=p<0.5?lerp(200,352,p*2):352; const xx=p<0.5?x:x+((p-0.5)*2)*80; if(xx<262) h+=hexa(xx,yy,8,'#FFC23A');} else h+=hexa(40+((t*40+k*34)%240),200,8,'#F0E6C8');}
 const v=t>tr?lerp(0.2,0.8,eio(clamp((t-tr)/1))):0.2; h+=sugarM(318,270,v,t,'SUGAR');
 if(t>tr) h+=T(318,128,'⬆️',22,'#fff',{w:400});
 return mfin(mcam(t,a,h+at(t,tg+0.2,150,575,'🍬 STARCH → GLUCOSE → BLOOD','#FFB02A','#0B1020',-3,13)))};
MR.insulin=t=>{const a=A.insulin.t0, tk=aw('insulin','key')-0.3, tc=aw('insulin','cells')-0.3; let h=mbg(t);
 h+=`<g transform="translate(90 200)" filter="url(#drop)"><path d="M-60 10 Q-70 -20 -30 -24 Q10 -30 40 -18 Q70 -8 64 12 Q50 26 10 20 Q-30 30 -60 10Z" fill="url(#mPanc)"/>${T(0,52,'PANCREAS',11,'#FFD0A0',{st:'#0B1020',sw:3})}</g>`;
 const kp=t>a+0.5?eio(clamp((t-a-0.5)/1.4)):0; const kx=lerp(110,215,kp), ky=lerp(220,320,kp);
 if(t>a+0.4) h+=`<g transform="translate(${kx} ${ky}) rotate(${kp>0.95?90*clamp((t-a-1.9)/0.3):-30})">${T(0,10,'🔑',30,'#fff',{w:400})}</g>`;
 const open=t>tc?eio(clamp((t-tc)/0.5)):0;
 h+=`<g transform="translate(250 330)" filter="url(#drop)"><circle r="70" fill="#1A3A7A" stroke="#7FB8FF" stroke-width="4" opacity=".95"/><circle r="22" fill="#5A3AA8" opacity=".8"/>${T(0,98,'YOUR CELL',11,'#9FDBFF',{st:'#0B1020',sw:3})}<rect x="-80" y="-14" width="20" height="28" rx="4" fill="#FFD84A" transform="translate(0 ${-open*30})"/></g>`;
 for(let k=0;k<4;k++){const p=clamp((t-tc-0.3-k*0.25)/0.6); if(p>0&&p<1) h+=hexa(lerp(150,230,p),330+(k-1.5)*10,8,'#FFC23A');}
 h+=batt(250,215,t>tc?lerp(0.15,1,eio(clamp((t-tc-0.4)/1.2))):0.15,0.9);
 return mfin(mcam(t,a,h+(t>tk?at(t,tk,180,575,'🔑 INSULIN LETS SUGAR INTO CELLS','#3FD07A','#0B1020',-3,13):'')))};
MR.soda=t=>{const a=A.soda.t0, ts=aw('soda','spikes')-0.3; let h=mbg(t);
 h+=`<g transform="translate(80 200)" filter="url(#drop)"><path d="M-30 -50 L30 -50 L22 50 L-22 50Z" fill="url(#mCup)"/><rect x="-32" y="-58" width="64" height="12" rx="4" fill="#fff"/><path d="M6 -58 L18 -96" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M-20 -10 h40" stroke="#fff" stroke-width="3" opacity=".5"/>${[0,1,2].map(k=>{const p=(t*0.8+k/3)%1; return `<circle cx="${-10+k*10}" cy="${40-p*80}" r="3" fill="#fff" opacity="${0.6*(1-p)}"/>`}).join('')}</g>${T(80,280,'SODA 🥤',13,'#FF6A6A',{st:'#0B1020',sw:3})}`;
 h+=pasta(270,200,0.55,t)+T(270,280,'PASTA 🍝',13,'#FFD84A',{st:'#0B1020',sw:3});
 const p=clamp((t-a-0.6)/2.4); h+=mchart(40,418,280,120,t,p,{lines:[{f:spike,c:'#FF4A4A',n:'SPIKE',lx:0.22},{f:gentle,c:'#FFD84A',n:'PASTA',lx:0.62}]});
 if(t>ts) h+=stamp(250,330,'SPIKE → CRASH','#E5322D',pop(t,ts,0.3),-6,15);
 return mfin(h)};
MR.sleepy=t=>{const a=A.sleepy.t0, td=aw('sleepy','debate')-0.3; let h=kitchen(t)+bust(180,330,1.0,t,{mood:t<td?'yawn':'calm',lid:0.75});
 h+=batt(280,170,lerp(0.7,0.2,eio(clamp((t-a)/2.5))),0.8)+T(280,210,'🧠 ENERGY',11,'#fff',{st:'#0B1020',sw:3});
 for(let k=0;k<3;k++){const p=(t*0.6+k/3)%1; h+=T(120-p*30,200-p*60,'z',16+p*10,'#fff',{w:400,op:1-p});}
 return mfin(h+(t>td?at(t,td,180,575,'🔬 WHY? SCIENTISTS STILL DEBATE IT','#5AA8F0','#fff',-3,13):''))};
MR.walk=t=>{const a=A.walk.t0, tm=aw('walk','few')-0.3; let h=mbg(t);
 for(let k=0;k<8;k++){const p=clamp((t-a-0.3-k*0.25)/0.2); if(p>0) h+=`<g opacity="${p}" transform="translate(${40+k*38} ${230+(k%2?-14:14)}) rotate(0)">${T(0,8,'👟',24,'#fff',{w:400})}</g>`;}
 const fl=t>tm?eio(clamp((t-tm)/1.2)):0;
 h+=mchart(40,418,280,120,t,1,{lines:[{f:u=>spike(u)*(1-0.45*fl)+0.04*fl,c:fl>0.5?'#3FD07A':'#FF4A4A',n:fl>0.5?'LOWER SPIKE ✓':'AFTER A MEAL',lx:0.22}]});
 return mfin(mcam(t,a,h+(t>tm?at(t,tm,180,575,'👟 EVEN 2–5 MIN OF WALKING HELPS','#3FD07A','#0B1020',-3,13):'')))};
MR.end=t=>{const tl=aw('end','like')-0.15, tc=aw('end','comment')-0.15, tsd=aw('end','send')-0.15, tsb=aw('end','follow')-0.15;
 let h=mbg(t); const hide=1-clamp((t-aw('end','more')-0.15)/0.3);
 let inner=`<rect x="-30" y="-60" width="60" height="14" fill="#0B1020"/>${T(0,-50,'💬 Comments',6,'#fff')}`;
 const C=[['mike.r','pasta every day lol 🍝'],['jess_fit','walk after dinner = game changer'],['dan.k','sending to my dad who naps']]; C.forEach((c,i)=>{const k=pop(t,tc+0.2+i*0.35,0.25); if(k>0) inner+=`<g opacity="${k}"><circle cx="-22" cy="${-34+i*24}" r="5" fill="${['#E5322D','#3FD07A','#5AA8F0'][i]}"/>${T(-14,-36+i*24,c[0],4.2,'#AEB8C4',{a:'start',w:700})}${T(-14,-29+i*24,c[1],4.2,'#fff',{a:'start'})}</g>`;});
 h+=`<g opacity="${hide}"><g transform="translate(180 ${300+10*Math.sin(t*1.5)})">${phoneR(0,0,2.1,-4,inner,{bg:'#14182A'})}</g></g>`;
 const B=[[tl,'👍 LIKE','#3E8EDE',70],[tc,'💬 COMMENT','#FFD84A',180],[tsb,'FOLLOW ➕','#E5322D',290]];
 B.forEach((b,i)=>{const k=pop(t,b[0],0.3)*hide; if(k<=0) return; h+=`<g opacity="${k}" transform="translate(${b[3]} 160) scale(${0.6+0.4*eob(k)})" filter="url(#drop)"><rect x="-54" y="-20" width="108" height="40" rx="14" fill="${b[2]}" stroke="#0B1020" stroke-width="3"/>${T(0,6,b[1],13,i===1?'#0B1020':'#fff')}</g>`;});
 return mfin(h+(hide>0?`<g opacity="${hide}">${at(t,tsd,180,575,'📤 SEND TO YOUR NAP-AFTER-LUNCH FRIEND','#E5322D','#fff',-3,12)}</g>`:''))};
// ---------- hook into fastshort ----------
const _mealSetup=window.setup; window.setup=function(d){_mealSetup(d); if(!d.scenes.some(s=>s.act==='insulin')) return;
 RH=RH_MEAL; for(const k in R) delete R[k]; Object.assign(R,MR);
 const v=$('#v defs'); if(v&&!v.dataset.ml){v.dataset.ml=1; v.insertAdjacentHTML('beforeend',sdefs()+gdefs()+ndefs()+mdefs());}
 const st=document.createElement('style'); st.textContent='#head b{background:#FFD84A;color:#0B1020}#head b.r{background:#E5322D;color:#fff}#sub .e{color:#FFD84A}#logo{border-color:#FFD84A}'; document.head.appendChild(st);
 $('#endtxt').innerHTML='<b>FOLLOW</b> ➕<br>FOR MORE<br>HEALTH<br>FACTS!'; $('#subs').dataset.f=1;
 $('#disc').innerHTML='Animated illustration, not medical advice. Sources: NIDDK — Your Digestive System &amp; How It Works; Harvard Health — Why eating slowly may help you feel full; NIDDK — Insulin, Blood Sugar &amp; Type 2 Diabetes; Buffey et al., Sports Medicine 2022 (light walking after meals lowers blood glucose).';};
