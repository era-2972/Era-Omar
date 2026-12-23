// Roach Short (360x640) — helpers from fastfood.js
const _rSetup = window.setup;
const RH = {hook:'THEY KEEP<br>*COMING BACK?* 🪳', fear:'THEY FEAR<br>*3 THINGS*', water:'1. *DRY SINK* 💧', cold:'2. *COLD* ❄️', poison:'3. **NOT SPRAY** ❌', gel:'USE *GEL BAIT* ✅', end:''};
const R = {};
// ---------- backgrounds ----------
function rk(cy,o={}){const cb=Math.max(90,cy-250); let h=`<rect width="360" height="640" fill="#E8DCC8"/><g filter="url(#blurBg)">`;
 for(let i=0;i<3;i++){const x=i*120+3; h+=`<rect x="${x}" y="-10" width="114" height="${cb+8}" rx="4" fill="url(#cabG)" stroke="#6E4A28" stroke-width="2"/><rect x="${x+12}" y="6" width="90" height="${cb-28}" rx="3" fill="none" stroke="#7E5630" stroke-width="2.5" opacity=".55"/><rect x="${x+(i%2?14:94)}" y="${cb-40}" width="6" height="26" rx="3" fill="#D9DEE4" stroke="#8A949E"/>`;}
 h+=`<rect x="0" y="${cb-2}" width="360" height="10" fill="#5A3A1E"/>`;
 for(let r=0;r<12;r++){const y=cb+8+r*30; if(y>cy) break; for(let c=0;c<9;c++) h+=`<rect x="${c*48-(r%2)*24-6}" y="${y}" width="46" height="28" rx="3" fill="#F8F6F1" stroke="#D3CBBC" stroke-width="2"/>`;}
 if(!o.night) h+=`<rect x="0" y="${cb+8}" width="360" height="140" fill="url(#ucl)"/>`;
 h+=`<g transform="translate(308 ${cy-4})"><path d="M-30 0 Q-34 -56 0 -60 Q34 -56 30 0Z" fill="url(#chrome)"/><rect x="-12" y="-70" width="24" height="10" rx="4" fill="#2E343C"/><path d="M30 -42 q22 4 16 28" stroke="#2E343C" stroke-width="7" fill="none"/></g>`;
 h+=`<g transform="translate(44 ${cy-4})">${[...Array(8)].map((_,k)=>`<ellipse cx="${-16+5*k}" cy="${-56-12*rnd(k)}" rx="7" ry="20" fill="${k%2?'#3E7A2E':'#4E8E36'}" transform="rotate(${-42+12*k} ${-16+5*k} -40)"/>`).join('')}<path d="M-22 0 L-18 -36 H18 L22 0Z" fill="#C8643A"/><rect x="-21" y="-38" width="42" height="7" rx="2" fill="#A84E2A"/></g>`;
 h+=`<g transform="translate(110 ${cy-4})"><rect x="-14" y="-44" width="28" height="44" rx="5" fill="#EAF2F6" opacity=".85" stroke="#B9C6CE"/><rect x="-14" y="-24" width="28" height="24" rx="4" fill="#D9A050" opacity=".8"/><rect x="-15" y="-50" width="30" height="8" rx="3" fill="#59607A"/></g>`;
 h+=`</g>`;
 const ch=Math.min(170,640-cy);
 h+=`<rect x="0" y="${cy}" width="360" height="${ch}" fill="url(#ctop)"/>`;
 for(let k=0;k<14;k++) h+=`<path d="M0 ${cy+6+k*12} Q120 ${cy+2+k*12+6*rnd(k)} 240 ${cy+8+k*12} T360 ${cy+5+k*12}" fill="none" stroke="#6E4220" stroke-width="${0.6+rnd(k+3)}" opacity=".28"/>`;
 h+=`<ellipse cx="190" cy="${cy+26}" rx="170" ry="14" fill="#fff" opacity=".12"/><rect x="0" y="${cy}" width="360" height="5" fill="#E2B888" opacity=".8"/>`;
 if(cy+ch<640){h+=`<rect x="0" y="${cy+ch}" width="360" height="12" fill="#6E4220"/>`; for(let k=0;k<3;k++) h+=`<rect x="${k*120+3}" y="${cy+ch+14}" width="114" height="200" rx="4" fill="url(#cabG)" stroke="#6E4A28" stroke-width="2"/>`;}
 if(o.night) h+=`<rect width="360" height="640" fill="#081232" opacity=".62"/><ellipse cx="300" cy="120" rx="200" ry="160" fill="#7FA8FF" opacity=".1"/>`;
 else h+=`<rect width="360" height="640" fill="#FFB347" opacity=".07"/>`;
 return h}
function rlab(t){let h=`<rect width="360" height="640" fill="url(#lab)"/>`;
 for(let i=-16;i<12;i++) h+=`<path d="M${i*40} 640 L${i*40+460} 0" stroke="#2A4A8A" stroke-width="1" opacity=".25"/>`;
 for(let i=0;i<16;i++){const p=(t*0.05+rnd(i))%1; h+=`<circle cx="${360*rnd(i+20)}" cy="${640-p*640}" r="${1+2*rnd(i+21)}" fill="#7FD0FF" opacity="${0.3*(1-p)}"/>`;}
 return h}
const rtag=(t,t0,x,y,txt,bg,fg,rot=-3,sz=15,t1=1e9)=>{const k=pop(t,t0-0.05,0.3)*clamp(1-(t-t1)/0.3); return k>0?`<g opacity="${k}" transform="translate(${x} ${y}) scale(${0.6+0.4*eob(clamp(k))})">${tag(0,0,txt,bg,fg,rot,sz)}</g>`:''};
const card3=(t,ts,labels,y,col)=>labels.map((L,i)=>{const k=pop(t,ts[i]-0.05,0.3); if(k<=0) return ''; const x=62+118*i; return `<g opacity="${k}" transform="translate(${x} ${y+20*(1-eo(k))}) scale(${0.6+0.4*eob(k)}) rotate(${(i-1)*3})" filter="url(#drop)"><rect x="-52" y="-46" width="104" height="92" rx="14" fill="#fff" stroke="#0B1020" stroke-width="3"/><rect x="-52" y="-46" width="104" height="26" rx="14" fill="${col[i]}"/><rect x="-52" y="-32" width="104" height="12" fill="${col[i]}"/>${T(0,-27,String(i+1),16,'#fff')}${T(0,14,L[0],28,'#0B1020')}${T(0,36,L[1],13,'#0B1020')}</g>`}).join('');
// ---------- the roach (top 3/4 view, facing right) ----------
function roach(x,y,s,o={}){const t=o.t||0, w=o.walk||0, ph=t*16*(w||0.0001), mood=o.mood||'smug', lk=o.look||0, dead=o.dead||0, sq=o.sq||0.86;
 let h=`<g transform="translate(${x} ${y}) rotate(${o.rot||0}) scale(${s*(o.fx||1)} ${s*sq})">`;
 h+=`<ellipse cx="-4" cy="10" rx="${78}" ry="${30}" fill="#000" opacity="${0.22*(1-dead*0.5)}"/>`;
 // legs
 const ax=[24,6,-14], kn=[22,4,-20], ft=[40,2,-40];
 for(const sd of [-1,1]) for(let i=0;i<3;i++){const sw=Math.sin(ph+i*2.1+(sd>0?Math.PI:0))*12*(w?1:0) + (dead?Math.sin(t*25+i+sd)*8*dead:0); const curl=dead?0.55:1;
  const p0=[ax[i],sd*12], p1=[ax[i]+kn[i]*curl+sw*0.4, sd*(36*curl)], p2=[ax[i]+ft[i]*curl+sw, sd*(58*curl)+(i==1?sd*4:0)];
  const d=`M${p0[0]} ${p0[1]} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`; h+=`<path d="${d}" fill="none" stroke="#4A2208" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#B06A30" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${[0.35,0.7].map(u=>`<path d="M${lerp(p1[0],p2[0],u)} ${lerp(p1[1],p2[1],u)} l${sd*0+3} ${sd*3}" stroke="#4A2208" stroke-width="1.4"/>`).join('')}`;}
 // abdomen + wings
 const mus=o.muscle||0;
 h+=`<ellipse cx="-16" cy="0" rx="${54}" ry="${28+2*mus}" fill="url(#roachG)" stroke="#3A1A06" stroke-width="2"/>`;
 h+=`<path d="M12 -2 Q-24 -30 -68 -4" fill="none" stroke="#5E2A0A" stroke-width="1.6" opacity=".7"/><path d="M12 2 Q-24 30 -68 4" fill="none" stroke="#5E2A0A" stroke-width="1.6" opacity=".7"/><path d="M14 0 L-70 0" stroke="#3A1A06" stroke-width="1.8"/>`;
 for(let i=0;i<5;i++) h+=`<path d="M${-6-i*12} -${20-i*2} Q${-10-i*12} 0 ${-6-i*12} ${20-i*2}" fill="none" stroke="#7A3A12" stroke-width="1" opacity=".35"/>`;
 h+=`<ellipse cx="-24" cy="-12" rx="28" ry="6" fill="#fff" opacity=".3" transform="rotate(-6 -24 -12)"/><path d="M-70 -6 L-82 -14 M-70 6 L-82 14" stroke="#4A2208" stroke-width="3" stroke-linecap="round"/>`;
 // pronotum
 h+=`<ellipse cx="30" cy="0" rx="${19+2*mus}" ry="${23+3*mus}" fill="url(#pronG)" stroke="#3A1A06" stroke-width="2"/><ellipse cx="32" cy="-8" rx="11" ry="3.6" fill="#3A1A06" opacity=".85"/><ellipse cx="32" cy="8" rx="11" ry="3.6" fill="#3A1A06" opacity=".85"/><ellipse cx="26" cy="-12" rx="7" ry="3" fill="#fff" opacity=".35"/>`;
 if(o.band) h+=`<path d="M40 -24 Q46 0 40 24" stroke="#E5322D" stroke-width="7" fill="none"/>`;
 // head
 h+=`<ellipse cx="52" cy="0" rx="13" ry="14" fill="#8A4A1C" stroke="#3A1A06" stroke-width="2"/>`;
 // antennae
 for(const sd of [-1,1]){const sw=Math.sin(t*3.2+sd)*10+(o.antUp||0)*sd*-10; h+=`<path d="M60 ${sd*5} Q${96} ${sd*(12+sw*0.3)} ${128+sw*0.5} ${sd*(44+sw)}" fill="none" stroke="#4A2208" stroke-width="2.6" stroke-linecap="round"/><path d="M60 ${sd*5} Q${96} ${sd*(12+sw*0.3)} ${128+sw*0.5} ${sd*(44+sw)}" fill="none" stroke="#B06A30" stroke-width="1" stroke-linecap="round"/>`;}
 // eyes (cartoon, on top) — counter-scale y so eyes stay round
 h+=`<g transform="scale(1 ${1/sq})">`;
 if(dead>0.5){h+=[-7,7].map(yy=>`<path d="M47 ${yy-5} l10 10 M57 ${yy-5} l-10 10" stroke="#0B1020" stroke-width="2.6"/>`).join('');}
 else {const lid=mood==='sleepy'?0.6:mood==='sad'?0.35:mood==='smug'?0.42:0; const sc=mood==='scared'?1.25:1;
  for(const yy of [-7.5,7.5]){h+=`<ellipse cx="53" cy="${yy}" rx="${6.5*sc}" ry="${7*sc}" fill="#fff" stroke="#3A1A06" stroke-width="1.4"/><circle cx="${55+lk*2}" cy="${yy+(mood==='sad'?1.5:0)}" r="${3.2}" fill="#120A06"/><circle cx="${56+lk*2}" cy="${yy-1.4}" r="1.1" fill="#fff"/>`;
   if(lid>0) h+=`<path d="M${46.5} ${yy-7} H${59.5} V${yy-7+14*lid} Q53 ${yy-5+14*lid} 46.5 ${yy-7+14*lid}Z" fill="#8A4A1C" stroke="#3A1A06" stroke-width="1"/>`;}
  const br=mood==='smug'?[[-1,-3],[1,1]]:mood==='sad'?[[1,-2],[-1,-2]]:mood==='angry'?[[1,2],[-1,2]]:[[0,-3],[0,-3]];
  h+=`<path d="M45 ${-15+br[0][1]} L60 ${-14+br[0][0]*3}" stroke="#2A1206" stroke-width="2.4" stroke-linecap="round"/><path d="M45 ${15-br[1][1]} L60 ${14-br[1][0]*3}" stroke="#2A1206" stroke-width="2.4" stroke-linecap="round"/>`;
  if(o.shades) h+=`<rect x="45" y="-14" width="16" height="28" rx="5" fill="#0B1020"/><rect x="47" y="-12" width="5" height="8" rx="2" fill="#fff" opacity=".35"/>`;
  const sm=mood==='sad'||mood==='scared'?-1:1; h+=`<path d="M63 -5 Q${63+4*sm} 0 63 5" fill="none" stroke="#2A1206" stroke-width="2" stroke-linecap="round"/>`;}
 h+=`</g>`;
 if(o.ice>0){h+=`<g opacity="${o.ice}"><ellipse cx="0" cy="0" rx="78" ry="40" fill="#DDF3FF" opacity=".45"/>${[...Array(14)].map((_,i)=>`<path d="M${-70+140*rnd(i+2)} ${-30+60*rnd(i+3)} l4 -7 l4 7 l-4 7z" fill="#fff" opacity=".9"/>`).join('')}</g>`;}
 return h+'</g>'}
// spray can (generic, no brand)
function spray(x,y,s,rot=0){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#drop)"><rect x="-28" y="-80" width="56" height="150" rx="10" fill="url(#canG)" stroke="#3A0608" stroke-width="2"/><rect x="-28" y="-30" width="56" height="50" fill="#fff"/>${T(0,-8,'BUG',13,'#E5322D')}${T(0,10,'SPRAY',13,'#E5322D')}<path d="M-22 -92 H22 L16 -80 H-16Z" fill="#C9D2DC" stroke="#59607A"/><rect x="-9" y="-104" width="18" height="14" rx="3" fill="#F4F7FA" stroke="#59607A"/><rect x="-22" y="-104" width="14" height="5" rx="2" fill="#59607A"/>
 <path d="M10 -112 q30 -10 40 18 q10 30 -10 50 l-16 -8 q14 -20 4 -40Z" fill="url(#skinG)" stroke="#9A6248" stroke-width="1.5"/><path d="M34 -60 q20 20 6 60 l-20 0 q10 -30 -4 -56Z" fill="url(#skinG)" stroke="#9A6248" stroke-width="1.5"/></g>`}
function mist(x,y,k,t,dir=-1){let h=''; for(let i=0;i<26;i++){const p=(t*1.4+rnd(i))%1; const a=(rnd(i+5)-.5)*0.7; h+=`<circle cx="${x+dir*p*180*Math.cos(a)}" cy="${y+p*180*Math.sin(a)}" r="${4+14*p}" fill="#B8C8D8" stroke="#8AA0B8" stroke-width="1" opacity="${k*0.6*(1-p)}"/>`;} return h}
// ---------- scenes ----------
R.hook=(t)=>{const tD=aw('hook','coming')-0.1, tW=aw('hook','wrong')-0.1;
 const jump=eio(clamp((t-0.38)/0.32)), back=eio(clamp((t-tW+0.1)/0.4));
 const sc=lerp(lerp(2.5,3.9,jump),3.0,back), rx=lerp(lerp(160,180,jump),180,back), ry=lerp(lerp(480,510,jump),470,back), rot=lerp(lerp(-15,-90,jump),-70,back);
 const shake=t>0.6&&t<1.1?Math.sin(t*90)*7*(1-(t-0.6)/0.5):0;
 let h=`<g transform="translate(${shake} ${shake*0.6})">`+rk(400);
 h+=`<ellipse cx="205" cy="485" rx="70" ry="16" fill="#fff" opacity=".9"/><ellipse cx="205" cy="482" rx="56" ry="11" fill="#F1ECE4"/>`;
 h+=roach(rx,ry,sc,{t,walk:t<0.35?0.7:0,mood:t<0.38?'scared':'smug',look:t<0.38?1:0,rot});
 const sk=clamp(t/0.08)*clamp(1-(t-0.9)/0.3); h+=`<g opacity="${clamp(1-(t-1.0)/0.3)}">${spray(lerp(340,316,eo(clamp(t/0.2))),250,1.1,-22)}</g>${mist(286,160,sk,t,-1)}`;
 h+=rtag(t,0.05,250,430,'PSSHH! 💨','#fff','#0B1020',8,18,0.6);
 h+=rtag(t,tD,265,190,'😏 STILL HERE','#FFD84A','#0B1020',-5,22,tW);
 const ks=pop(t,tW,0.22); if(ks>0) h+=`<g opacity="${ks}" transform="translate(180 575) rotate(-6) scale(${0.6+0.4*eob(ks)})"><rect x="-150" y="-30" width="300" height="60" rx="14" fill="#E5322D" stroke="#fff" stroke-width="4"/>${T(0,11,'YOU\'RE AIMING WRONG ❌',22,'#fff')}</g>`;
 const fl=Math.exp(-Math.abs(t-0.6)*14); h+=`<rect width="360" height="640" fill="#fff" opacity="${0.35*fl}"/>`;
 return h+'</g>'};
R.fear=(t)=>{let h=`<rect width="360" height="640" fill="url(#skyA)"/>`; const a=A.fear;
 const mk=clamp((t-a.t0)/1.2); h+=`<g transform="translate(${lerp(320,190,mk)} ${lerp(60,250,mk)})"><path d="M0 0 L120 -90" stroke="#FFD08A" stroke-width="22" opacity=".35" stroke-linecap="round"/><circle r="22" fill="#FFE3A0"/><circle r="34" fill="url(#glowY)" opacity=".7"/></g>`;
 if(mk>=1){const e=clamp((t-a.t0-1.2)/0.5); h+=`<circle cx="190" cy="270" r="${40+300*eo(e)}" fill="#FFD08A" opacity="${0.55*(1-e)}"/>`;}
 h+=`<path d="M0 360 L40 300 L80 330 L130 270 L170 320 L220 280 L270 330 L320 290 L360 320 V640 H0Z" fill="#3A1412"/><path d="M0 420 Q180 380 360 420 V640 H0Z" fill="#24100C"/>`;
 // dino silhouette (generic)
 const dr=Math.sin(t*14)*4; h+=`<g transform="translate(70 ${330+dr}) scale(1.05)"><path d="M0 0 Q20 -40 60 -44 Q84 -46 92 -30 Q100 -18 88 -12 L70 -14 Q66 0 74 10 L60 14 Q50 4 46 12 L52 46 L40 46 L34 18 Q20 22 10 16 L14 46 L2 46 L-2 14 Q-30 4 -70 20 Q-40 -4 0 0Z" fill="#120806"/><circle cx="80" cy="-34" r="3" fill="#FF6A3A"/></g>`;
 h+=`<g transform="translate(240 470)"><ellipse rx="130" ry="30" fill="#4A2A1C"/><ellipse rx="60" ry="14" cy="-6" fill="#6A3A22"/></g>`;
 h+=roach(240,420,2.0,{t,mood:'smug',shades:1,look:0,rot:-90});
 const ph=pop(t,aw('fear','dinosaurs'),0.3); if(ph>0) h+=`<g opacity="${ph}" transform="translate(268 300) rotate(-6) scale(${0.6+0.4*eob(ph)})"><rect x="-70" y="-30" width="140" height="56" rx="12" fill="#fff" stroke="#0B1020" stroke-width="3"/>${T(0,-6,'Why the panic? 😏',12,'#0B1020',{w:800})}${T(0,12,'u won\'t last bro',12,'#59607A',{w:800})}<path d="M-10 26 l-8 14 l20 -14" fill="#fff" stroke="#0B1020" stroke-width="3"/></g>`;
 const tt=aw('fear','three'); h+=card3(t,[tt,tt+0.25,tt+0.5],[['💧','WATER'],['❄️','COLD'],['☠️','POISON']],560,['#3E8EDE','#59A8D6','#E5322D']);
 return h};
R.water=(t)=>{const tDry=aw('water','dry')-0.1, tC=aw('water','closed')-0.2; let h=rk(400,{night:1});
 // sink cut into the counter
 h+=`<path d="M40 416 H280 Q292 416 290 428 L282 492 Q280 506 266 506 H54 Q40 506 38 492 L30 428 Q28 416 40 416Z" fill="url(#basin)" stroke="#2E343C" stroke-width="3"/><path d="M44 422 H276 L270 440 H50Z" fill="#2E343C" opacity=".35"/><ellipse cx="160" cy="490" rx="13" ry="4.5" fill="#1C1F26" stroke="#9AA4B0" stroke-width="1.5"/>`;
 const wet=1-clamp((t-tDry)/0.9); h+=`<ellipse cx="160" cy="486" rx="${100*wet}" ry="${10*wet}" fill="#9FD8FF" opacity="${0.45*wet}"/>`;
 // gooseneck faucet with lever
 h+=`<ellipse cx="110" cy="410" rx="22" ry="7" fill="url(#chrome)" stroke="#3E4650" stroke-width="1.5"/><rect x="100" y="320" width="20" height="90" fill="url(#chrome)" stroke="#3E4650" stroke-width="1.2"/>`;
 h+=`<path d="M110 324 V270 Q110 236 145 236 Q180 236 180 270 V292" fill="none" stroke="#3E4650" stroke-width="18" stroke-linecap="round"/><path d="M110 324 V270 Q110 236 145 236 Q180 236 180 270 V292" fill="none" stroke="#C9D0D8" stroke-width="14" stroke-linecap="round"/><path d="M106 320 V270 Q106 232 145 232" fill="none" stroke="#fff" stroke-width="3" opacity=".8" stroke-linecap="round"/>`;
 h+=`<rect x="172" y="288" width="16" height="14" rx="3" fill="url(#chromeV)" stroke="#3E4650"/><path d="M120 346 L150 330" stroke="#3E4650" stroke-width="9" stroke-linecap="round"/><path d="M120 346 L150 330" stroke="#E4E9EF" stroke-width="6" stroke-linecap="round"/><circle cx="120" cy="346" r="7" fill="url(#chrome)" stroke="#3E4650"/>`;
 const dp=(t*1.4)%1; if(wet>0.1){h+=`<path d="M180 ${302+dp*178} q6 10 0 15 q-6 -5 0 -15Z" fill="#BFE6FF" stroke="#7FB9E0" stroke-width="1" opacity="${wet}"/>`; if(dp>0.9) h+=`<ellipse cx="180" cy="484" rx="${18*(dp-0.9)*10}" ry="${4*(dp-0.9)*10}" fill="none" stroke="#BFE6FF" opacity="${wet}"/>`;}
 // sponge bar on the counter
 const neonOn=t<tC; h+=`<g transform="translate(300 452)"><rect x="-36" y="-20" width="72" height="30" rx="6" fill="#E9C33A" stroke="#7A5A10" stroke-width="2"/><rect x="-36" y="-28" width="72" height="10" rx="4" fill="#2FA866"/>${[...Array(8)].map((_,k)=>`<circle cx="${-30+60*rnd(k+3)}" cy="${-8+14*rnd(k+4)}" r="2.4" fill="#B8901A"/>`).join('')}${wet>0.2?`<ellipse cx="0" cy="12" rx="40" ry="5" fill="#9FD8FF" opacity="${0.5*wet}"/>`:''}</g>`;
 const fl=t>tC&&t<tC+0.4?(Math.sin(t*60)>0?1:0.2):1;
 h+=`<g transform="translate(258 268)" opacity="${fl}"><rect x="-74" y="-24" width="148" height="44" rx="10" fill="#0B1020" stroke="${neonOn?'#FF4FD8':'#E5322D'}" stroke-width="3"/>${T(0,8,neonOn?'🍹 OPEN BAR':'⛔ BAR CLOSED',18,neonOn?'#FF8BEA':'#FF5A50')}</g>${neonOn?`<ellipse cx="258" cy="268" rx="100" ry="44" fill="#FF4FD8" opacity=".14"/>`:''}<path d="M276 292 L296 420" stroke="${neonOn?'#FF4FD8':'#E5322D'}" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>`;
 for(let k=0;k<3;k++){const sad=t>tC; h+=roach(278+k*22+(sad?(t-tC)*70:0),424+(k%2)*6,0.4,{t:t+k,mood:sad?'sad':'happy',rot:sad?10:-80,walk:sad?1:0});}
 {const sad=t>tC; h+=roach(150+(sad?(t-tC)*-90:0),540,1.7,{t,mood:sad?'sad':'happy',rot:sad?160:-60,walk:sad?1:0,look:-1});}
 const lb=(y,lab,days,col,speed)=>{const k=clamp((t-A.water.t0-0.6)*speed); return `${T(30,y-6,lab,14,'#fff',{a:'start',st:'#0B1020',sw:3})}<rect x="30" y="${y}" width="300" height="18" rx="9" fill="#0B1020" stroke="#fff" stroke-width="2"/><rect x="32" y="${y+2}" width="${296*(1-0.85*k)}" height="14" rx="7" fill="${col}"/>${T(330,y-6,days,14,col,{a:'end',st:'#0B1020',sw:3})}`;};
 const bk=pop(t,aw('water','roaches')-0.1,0.3)*clamp(1-(t-tDry)/0.3);
 if(bk>0) h+=`<g opacity="${bk}">${lb(160,'🍔 NO FOOD','≈ 30 DAYS','#2FA866',0.08)}${lb(205,'💧 NO WATER','≈ 7 DAYS','#E5322D',pop(t,aw('water','week')-0.2)>0?0.6:0.05)}</g>`;
 if(t>tDry){const u=clamp((t-tDry)/0.9); h+=`<g transform="translate(${lerp(-60,420,u)} 470) rotate(-8)"><rect x="-55" y="-28" width="110" height="56" rx="10" fill="#fff" stroke="#C9D2DC" stroke-width="2"/><path d="M-55 -8 H55 M-55 10 H55" stroke="#3E8EDE" stroke-width="3"/></g>`;}
 return h};
R.cold=(t)=>{let h=rk(430)+`<rect width="360" height="640" fill="#8FC4F0" opacity=".42"/>`; const a=A.cold;
 for(let i=0;i<40;i++){const p=(t*0.25+rnd(i))%1; h+=`<circle cx="${(360*rnd(i+7)+Math.sin(t+i)*20)}" cy="${p*640}" r="${1.5+3*rnd(i+8)}" fill="#fff" opacity=".85"/>`;}
 h+=`<rect x="0" y="0" width="360" height="640" fill="none" stroke="#fff" stroke-width="40" opacity=".55" filter="url(#blurBg)"/>`;
 h+=`<path d="M0 432 Q60 424 120 434 T240 430 T360 434 V446 H0Z" fill="#fff" opacity=".85"/>`;
 const k=clamp((t-a.t0-0.2)/2.0), tmp=Math.round(lerp(72,14,eo(k)));
 h+=`<g transform="translate(66 300)"><rect x="-18" y="-140" width="36" height="250" rx="18" fill="#fff" stroke="#0B1020" stroke-width="3"/><circle cy="120" r="28" fill="#E5322D" stroke="#0B1020" stroke-width="3"/><rect x="-8" y="${110-220*(1-0.8*eo(k))}" width="16" height="${220*(1-0.8*eo(k))}" fill="#E5322D"/>${[0,1,2,3,4].map(i=>`<path d="M18 ${-110+i*50} h10" stroke="#0B1020" stroke-width="2"/>`).join('')}</g>`;
 h+=`<g transform="translate(66 175)">${tag(0,0,tmp+'°F','#0B1020','#fff',0,18)}</g>`;
 h+=roach(215,420,2.1,{t:t*(1-0.9*k),mood:'sleepy',ice:eo(k),rot:-20,antUp:-1});
 h+=rtag(t,aw('cold','hours'),220,540,'❄️ DEAD IN HOURS','#0B1020','#9FD8FF',-3,18);
 return h};
R.poison=(t)=>{const tB=aw('poison','survivors')-0.2, tP=aw('poison','purdue')-0.2, tT=aw('poison','youre')-0.2; let h='';
 if(t<tP){h+=rk(420);
  if(t<tB){h+=spray(180,330,1.4,0)+`<g transform="translate(180 320)"><circle r="120" fill="none" stroke="#E5322D" stroke-width="16"/><path d="M-85 85 L85 -85" stroke="#E5322D" stroke-width="16"/></g>`+rtag(t,aw('poison','spray'),180,520,'❌ SPRAY = NO','#E5322D','#fff',-3,20);}
  else {const u=t-tB; const pos=[[90,410],[270,400],[180,500],[60,560],[300,560]];
   pos.forEach((p,i)=>{const dies=i%2==0&&i<4; h+=roach(p[0],p[1],1.0,{t:t+i,dead:dies?clamp(u/0.5):0,mood:dies?'scared':'angry',rot:dies?180*clamp(u/0.5):-30+i*15});});
   h+=mist(360,380,clamp(1-u/0.8),t,-1);
   const bb=pop(t,aw('poison','babies')-0.1); for(let i=0;i<6;i++) if(bb>0) h+=`<g opacity="${bb}">${roach(110+i*30,585-8*(i%2),0.26,{t:t+i*0.3,walk:1,mood:'angry'})}</g>`;
   h+=rtag(t,aw('poison','babies'),180,300,'💪 SURVIVORS → TOUGHER BABIES','#FFD84A','#0B1020',-3,13);}
 } else if(t<tT){h+=rlab(t); const k=eo(clamp((t-tP-0.3)/1.6)); const x6=pop(t,aw('poison','six')-0.1,0.3);
  let inner=`${T(30,60,'RESISTANCE',14,'#59607A',{a:'start',w:800})}<path d="M30 250 H290 M30 70 V250" stroke="#9AA6B4" stroke-width="2"/><rect x="60" y="${250-30}" width="70" height="30" rx="6" fill="#9FD8FF"/>${T(95,272,'BEFORE',12,'#0B1020')}${T(95,212,'×1',20,'#3E8EDE')}<rect x="180" y="${250-170*k}" width="70" height="${170*k}" rx="6" fill="#E5322D"/>${T(215,272,'1 GENERATION',11,'#0B1020')}<g opacity="${x6}">${TX(215,250-170*k-12,'×4–6',30,'#E5322D',{sw:0})}</g>`;
  inner+=T(155,292,'Purdue University, Scientific Reports, 2019',10,'#59607A',{w:600}); h+=panel(25,150,310,310,'📈 ROACHES GET TOUGHER',inner);}
 else {h+=rk(430); const lift=Math.abs(Math.sin((t-tT)*6));
  h+=roach(180,470,2.4,{t,mood:'angry',band:1,muscle:1,rot:-90,look:0});
  h+=`<g transform="translate(180 ${290-lift*40})"><rect x="-100" y="-5" width="200" height="10" rx="5" fill="#59607A"/>${[-1,1].map(sd=>`<circle cx="${sd*96}" r="22" fill="#D99A4E" stroke="#8A5A1C" stroke-width="3"/><circle cx="${sd*80}" r="16" fill="#C98A3E" stroke="#8A5A1C" stroke-width="3"/>`).join('')}</g>`;
  h+=rtag(t,tT+0.2,180,560,"YOU'RE TRAINING THEM 💪",'#E5322D','#fff',-4,20);}
 return h};
R.gel=(t)=>{const tE=aw('gel','he')-0.2, tB=aw('gel','babies')-0.2, tH=aw('gel','trojan')-0.4; let h='';
 if(t<tE){h+=rk(430); h+=`<g transform="translate(180 330) rotate(-30)" filter="url(#drop)"><rect x="-130" y="-30" width="220" height="60" rx="14" fill="#F4F7FA" stroke="#59607A" stroke-width="3"/><rect x="-120" y="-20" width="140" height="40" rx="8" fill="#2FA866"/>${T(-50,7,'ROACH GEL',18,'#fff')}<path d="M90 -14 L150 -4 L150 4 L90 14Z" fill="#C9D2DC" stroke="#59607A" stroke-width="2"/><rect x="-170" y="-22" width="40" height="44" rx="6" fill="#59607A"/></g><ellipse cx="290" cy="420" rx="12" ry="7" fill="#C9862A"/>`;
  const lb=pop(t,aw('gel','fipronil')-0.2,0.3); if(lb>0) h+=`<g opacity="${lb}" transform="translate(180 210) scale(${0.6+0.4*eob(lb)})"><rect x="-140" y="-46" width="280" height="92" rx="14" fill="#fff" stroke="#0B1020" stroke-width="3"/>${T(0,-20,'ACTIVE INGREDIENT:',13,'#59607A')}${T(0,6,'FIPRONIL 0.05%',22,'#E5322D')}${T(0,32,'or INDOXACARB 0.6%',18,'#0B1020')}<circle cx="120" cy="40" r="26" fill="none" stroke="#0B1020" stroke-width="5"/><path d="M138 58 l22 22" stroke="#0B1020" stroke-width="8" stroke-linecap="round"/></g>`;}
 else if(t<tB){h+=rk(430); const u=t-tE; const walk=clamp((u-1.1)/1.4);
  h+=`<rect x="300" y="400" width="60" height="70" fill="#3A2A1C"/><rect x="296" y="396" width="64" height="10" fill="#8A6A4A"/>${T(330,440,'🏠',22,'#fff')}`;
  if(u<1.0) h+=`<ellipse cx="200" cy="452" rx="${12*(1-u)}" ry="${7*(1-u)}" fill="#C9862A"/>`;
  h+=roach(lerp(130,330,eio(walk)),480,2.0,{t,walk:walk>0&&walk<1?1:0,mood:'happy',look:1});
  h+=rtag(t,aw('gel','feels'),150,330,'😋 FEELS FINE','#2FA866','#fff',-4,17);
  const ph=pop(t,aw('gel','goes'),0.3); if(ph>0) h+=`<g opacity="${ph}" transform="translate(220 230) rotate(-4) scale(${0.6+0.4*eob(ph)})"><rect x="-90" y="-28" width="180" height="56" rx="12" fill="#fff" stroke="#0B1020" stroke-width="3"/>${T(0,-4,'Got snacks, bros 🎁',14,'#0B1020',{w:800})}${T(0,16,'coming home',11,'#59607A',{w:800})}</g>`;}
 else if(t<tH){h+=rlab(t); const st=[tB,aw('gel','then')-0.1,aw('gel','eats',1)-0.1];
  const nodes=[['🪳','EATS GEL'],['🐣','BABIES'],['👨‍👩‍👧','FAMILY']];
  nodes.forEach((n,i)=>{const k=pop(t,st[i],0.3); const y=210+i*110; if(k>0){h+=`<g opacity="${k}" transform="translate(180 ${y}) scale(${0.6+0.4*eob(k)})"><rect x="-130" y="-38" width="260" height="76" rx="16" fill="#fff" stroke="#E5322D" stroke-width="4"/><circle cx="-90" r="26" fill="#E5322D"/>${T(-90,8,String(i+1),24,'#fff')}${T(10,-4,n[1],20,'#0B1020')}${T(10,22,'☠️ POISONED',14,'#E5322D')}</g>`; if(i>0) h+=`<path d="M180 ${y-70} V${y-42}" stroke="#E5322D" stroke-width="6" opacity="${k}"/><path d="M170 ${y-50} L180 ${y-38} L190 ${y-50}" stroke="#E5322D" stroke-width="6" fill="none" opacity="${k}"/>`;}});}
 else {h+=rk(430); const u=t-tH; const hx=lerp(-60,190,eo(clamp(u/0.8)));
  h+=`<g transform="translate(${hx} 380) scale(1.1)" filter="url(#drop)"><path d="M-70 0 H60 V30 H-70Z" fill="url(#woodH)" stroke="#4A2A10" stroke-width="3"/><path d="M40 0 L50 -60 Q54 -84 76 -84 L96 -76 L96 -60 L70 -56 L66 0Z" fill="url(#woodH)" stroke="#4A2A10" stroke-width="3"/><circle cx="82" cy="-72" r="4" fill="#2A1206"/><path d="M-60 0 Q-80 -10 -86 10" stroke="#4A2A10" stroke-width="8" fill="none"/>${[-50,-20,20,48].map(x=>`<rect x="${x-5}" y="30" width="10" height="30" fill="#7A4A20" stroke="#4A2A10" stroke-width="2"/>`).join('')}${[-48,-18,22,50].map(x=>`<circle cx="${x}" cy="64" r="12" fill="#5A3A1A" stroke="#2A1206" stroke-width="3" transform="rotate(${u*300} ${x} 64)"/><path d="M${x-10} 64 H${x+10} M${x} 54 V74" stroke="#2A1206" stroke-width="2" transform="rotate(${u*300} ${x} 64)"/>`).join('')}<path d="M90 -80 Q120 -130 160 -120 M86 -82 Q100 -140 130 -150" stroke="#4A2208" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  h+=rtag(t,aw('gel','trojan'),180,560,'🐴 TROJAN HORSE WITH ANTENNAE','#E5322D','#fff',-3,15);}
 return h};
R.end=(t)=>{let h=rk(430)+roach(180,540,2.0,{t,mood:'sad',walk:1,rot:-10,fx:-1}); const ts=[aw('end','dry'),aw('end','cold'),aw('end','gel')];
 const ov=pop(t,aw('end','more')+0.1,0.3); h+=`<g opacity="${1-ov}">${card3(t,ts,[['✅','DRY SINK'],['✅','COLD'],['✅','GEL BAIT']],300,['#3E8EDE','#59A8D6','#2FA866'])}</g>`;
 h+=`<rect width="360" height="640" fill="#0B1020" opacity="${0.72*pop(t,aw('end','more')+0.1,0.3)}"/>`; return h};
// ---------- overlays ----------
function rBar(t,act){const bar=$('#lsbar'); bar.style.opacity=(act==='end'&&t>aw('end','more'))?0:1;
 const tl=0.8, tsb=1.5; const L=$('#mlike'), S2=$('#msub'), cur=$('#mcur');
 const pulse=k=>1+0.22*Math.sin(Math.PI*clamp(k));
 const beat=t>2?pulse((t%6)/0.35):1, beat2=t>2?pulse(((t+0.4)%6)/0.35):1;
 L.style.transform=`scale(${(t<tl+0.3?pulse((t-tl)/0.3):1)*beat})`; S2.style.transform=`scale(${(t<tsb+0.3?pulse((t-tsb)/0.3):1)*beat2})`;
 const liked=t>=tl; L.style.background=liked?'#3E8EDE':'#fff'; L.style.color=liked?'#fff':'#0B1020';
 $('#bell').style.transform=`rotate(${Math.sin(t*18)*18*Math.max(0,1-((t%6)/0.8))}deg)`;
 const rl=L.getBoundingClientRect(), rs=S2.getBoundingClientRect();
 const a=[300,150], b=[rl.left+rl.width/2-6,rl.top+rl.height/2-4], c=[rs.left+rs.width/2-6,rs.top+rs.height/2-4]; let x,y;
 if(t<tl){const k=eio(clamp(t/tl));x=lerp(a[0],b[0],k);y=lerp(a[1],b[1],k);} else if(t<tsb){const k=eio(clamp((t-tl-0.15)/(tsb-tl-0.15)));x=lerp(b[0],c[0],k);y=lerp(b[1],c[1],k);} else {const k=eio(clamp((t-tsb-0.3)/0.5));x=lerp(c[0],380,k);y=lerp(c[1],140,k);}
 cur.style.opacity=t<tsb+0.8?1:0; cur.style.left=x+'px'; cur.style.top=y+'px';}
window.setup=function(d){_rSetup(d);};
window.draw=function(t){
 const si=Math.max(0,D.scenes.findIndex(s=>t>=s.t0&&t<s.t1)), s=D.scenes[si]||D.scenes[D.scenes.length-1], act=s.act, a=A[act], ta=t-a.t0;
 $('#L').innerHTML=(R[act]||R.hook)(t);
 const kick=Math.exp(-ta*4)*((Object.keys(A).indexOf(act))%2?1:-1)*6; const zk=1+0.025*clamp(ta/4)+0.04*Math.exp(-ta*7);
 $('#v').style.transform=`perspective(900px) rotateY(${kick+Math.sin(t*0.5)*2}deg) rotateX(${Math.sin(t*0.35)*1.5}deg) scale(${zk})`;
 const h=$('#head'), hd=RH[act]||''; if(h.dataset.a!=act){h.dataset.a=act; h.innerHTML=hd.replace(/\*\*([^*]+)\*\*/g,'<b class="r">$1</b>').replace(/\*([^*]+)\*/g,'<b>$1</b>');}
 const hk=clamp(ta/0.25); h.style.opacity=hd?clamp(hk*3):0; h.style.transform=`scale(${(0.6+0.4*eob(hk))*(1+0.02*Math.sin(t*4))}) rotate(${-2+2*hk+Math.sin(t*2)*1}deg)`;
 const ws=s.words; let ci=0; const ch=[]; for(let i=0;i<ws.length;i+=3) ch.push(ws.slice(i,i+3));
 for(let i=0;i<ch.length;i++) if(t>=ch[i][0].t-0.08) ci=i;
 const last=ws[ws.length-1]; const tsE=act==='end'?aw('end','more')+0.5:1e9; const subOn=!(last&&t>last.t+0.8)&&!(t>tsE-0.4);
 const sub=$('#sub'); sub.style.opacity=subOn?1:0;
 sub.innerHTML=(ch[ci]||[]).map(w=>{const p=clamp((t-w.t)/0.12);return `<span class="${w.e?'e':''}" style="opacity:${0.35+0.65*p};transform:scale(${t>=w.t?1+0.12*(1-p):1})">${w.w}${w.p||''}</span>`}).join(' ');
 const endOn=t>tsE-0.4; const ek=endOn?clamp((t-tsE+0.4)/0.3):0; $('#end').style.opacity=ek; $('#end').style.transform=`scale(${0.8+0.2*eob(ek)})`; $('#disc').style.opacity=ek;
 if(endOn){const tl=tsE+0.5, tsb=tsE+1.4; const cu=$('#cursor'); cu.style.opacity=ek;
  const rl=$('#like').getBoundingClientRect(), rs=$('#subs').getBoundingClientRect(); const pL=[rl.left+rl.width*0.6,rl.top+rl.height*0.5], pS=[rs.left+rs.width*0.6,rs.top+rs.height*0.5];
  const tgt=t<tsb-0.35?pL:pS, from=t<tsb-0.35?[300,600]:pL; const mk=eio(clamp((t-(t<tsb-0.35?tl-0.5:tsb-0.5))/0.45)); cu.style.left=lerp(from[0],tgt[0],mk)+'px'; cu.style.top=lerp(from[1],tgt[1],mk)+'px';
  const pl=clamp((t-tl)/0.25), ps=clamp((t-tsb)/0.25);
  $('#like').style.transform=`scale(${t>=tl?1+0.18*Math.sin(Math.PI*pl):1})`; $('#like').style.background=t>=tl?'#3E8EDE':'#fff'; $('#like').style.color=t>=tl?'#fff':'#0B1020';
  $('#subs').style.transform=`scale(${(t>=tsb?1+0.18*Math.sin(Math.PI*ps):1)*(1.08+0.05*Math.sin(t*10))})`; $('#subs').textContent=t>=tsb?'SUBSCRIBED ✓':'SUBSCRIBE 🔔'; $('#subs').style.background=t>=tsb?'#59607A':'#E5322D';
 } else $('#cursor').style.opacity=0;
 $('#flash').style.opacity=act==='hook'?0.7*(1-clamp(ta/0.15)):0.3*(1-clamp(ta/0.12));
 rBar(t,act);
};
