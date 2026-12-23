// Variant B: two Tonys split screen. Loads after fasting.js
const _fSetup=window.setup;
window.setup=function(d){_fSetup(d); const v=$('#v defs'); if(v&&!v.dataset.s){v.dataset.s=1; v.insertAdjacentHTML('beforeend',`
<radialGradient id="pzC" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#FFE48A"/><stop offset=".6" stop-color="#F7C04A"/><stop offset="1" stop-color="#D98A2A"/></radialGradient>
<radialGradient id="pep" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E8574A"/><stop offset=".7" stop-color="#B0261E"/><stop offset="1" stop-color="#7A1410"/></radialGradient>
<linearGradient id="crust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9B068"/><stop offset=".5" stop-color="#C47A34"/><stop offset="1" stop-color="#8E4E1E"/></linearGradient>
<radialGradient id="dough" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#F2C27A"/><stop offset=".7" stop-color="#C8823C"/><stop offset="1" stop-color="#8E5220"/></radialGradient>
<radialGradient id="glazeP" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#FFC2DA"/><stop offset=".7" stop-color="#F06C9E"/><stop offset="1" stop-color="#C23E72"/></radialGradient>
<radialGradient id="chick" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#F2B25A"/><stop offset=".6" stop-color="#C46E24"/><stop offset="1" stop-color="#7A3A10"/></radialGradient>
<linearGradient id="skyE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2E6E"/><stop offset="1" stop-color="#F08A5A"/></linearGradient>
<linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050A24"/><stop offset="1" stop-color="#1B2A5A"/></linearGradient>
<linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7EC8FF"/><stop offset="1" stop-color="#FFE2B0"/></linearGradient>
<linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FA8F0"/><stop offset="1" stop-color="#BFE4FF"/></linearGradient>
<radialGradient id="cineV" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient><linearGradient id="boxG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8D2AE"/><stop offset="1" stop-color="#B89868"/></linearGradient>`);}};
// ---------- realistic food ----------
function pizzaSlice(x,y,s,rot=0,bite=0,pull=0){let h=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#drop)">`;
 h+=`<path d="M0 70 L-46 -40 Q0 -58 46 -40Z" fill="url(#pzC)" stroke="#C47A34" stroke-width="2"/>`;
 h+=`<path d="M-50 -38 Q0 -62 50 -38 Q52 -52 40 -56 Q0 -72 -40 -56 Q-52 -52 -50 -38Z" fill="url(#crust)"/>`;
 [[-14,-24,10],[14,-28,9],[-2,4,9],[16,-2,7],[-18,-2,7],[2,30,7]].forEach((p,i)=>{h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="url(#pep)"/><circle cx="${p[0]-2}" cy="${p[1]-2}" r="${p[2]*0.35}" fill="#fff" opacity=".35"/>`;});
 for(let i=0;i<6;i++) h+=`<path d="M${-30+12*i} ${-40+6*(i%2)} q2 10 0 ${16+8*rnd(i)}" stroke="#FFF2B0" stroke-width="3" opacity=".7" fill="none"/>`;
 if(pull>0) h+=`<path d="M-6 66 Q-10 ${66+60*pull} 0 ${70+90*pull} M6 66 Q12 ${66+50*pull} 4 ${70+80*pull}" stroke="#FFE48A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if(bite>0) h+=`<circle cx="0" cy="74" r="${26*bite}" fill="#0B1020" opacity="0"/>`;
 return h+'</g>'}
function pizzaWhole(x,y,s){let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-130 -20 H130 L120 30 H-120Z" fill="url(#boxG)" stroke="#8E6A3A" stroke-width="2"/><ellipse cx="0" cy="-20" rx="118" ry="34" fill="url(#crust)"/><ellipse cx="0" cy="-22" rx="104" ry="28" fill="url(#pzC)"/>`;
 for(let i=0;i<14;i++){const a=i*2.4, r=20+70*rnd(i+3); h+=`<ellipse cx="${Math.cos(a)*r}" cy="${-22+Math.sin(a)*r*0.27}" rx="10" ry="4" fill="url(#pep)"/>`;}
 for(let i=0;i<6;i++) h+=`<path d="M0 -22 L${Math.cos(i*1.047)*104} ${-22+Math.sin(i*1.047)*28}" stroke="#C47A34" stroke-width="1.4" opacity=".6"/>`;
 return h+'</g>'}
function pizzaBox(x,y,s,open=0){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><path d="M-110 0 H110 L100 30 H-100Z" fill="url(#boxG)" stroke="#8E6A3A" stroke-width="2"/><g transform="translate(0 0) scale(1 ${1-1.9*open})"><path d="M-110 0 L-96 -24 H96 L110 0Z" fill="#F2E2C4" stroke="#8E6A3A" stroke-width="2"/></g>${open<0.3?T(0,-6,'PIZZA',12,'#B0261E'):''}</g>`}
function donut(x,y,s,rot=0){let h=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#drop)"><ellipse rx="44" ry="40" fill="url(#dough)"/><path d="M-40 -6 Q-42 -36 0 -38 Q42 -36 40 -6 Q36 10 24 4 Q14 18 0 8 Q-14 18 -26 6 Q-36 12 -40 -6Z" fill="url(#glazeP)"/>`;
 const C=['#fff','#FFD84A','#3E8EDE','#2FA866','#E5322D']; for(let i=0;i<18;i++){const a=rnd(i+40)*6.28, r=22+12*rnd(i+41); h+=`<rect x="${Math.cos(a)*r}" y="${Math.sin(a)*r*0.8-12}" width="7" height="2.4" rx="1.2" fill="${C[i%5]}" transform="rotate(${rnd(i+42)*180} ${Math.cos(a)*r} ${Math.sin(a)*r*0.8-12})"/>`;}
 return h+`<ellipse rx="13" ry="10" cy="-6" fill="#0B1020" opacity=".0"/><ellipse rx="13" ry="10" cy="-6" fill="#5A3010"/><ellipse cx="-14" cy="-24" rx="10" ry="4" fill="#fff" opacity=".45"/></g>`}
function drumstick(x,y,s,rot=0){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#drop)"><rect x="-6" y="20" width="12" height="40" rx="5" fill="#F4EBDD"/><circle cx="-7" cy="62" r="8" fill="#F4EBDD"/><circle cx="7" cy="62" r="8" fill="#F4EBDD"/><path d="M-34 -10 Q-38 -50 0 -52 Q38 -50 34 -10 Q30 24 0 30 Q-30 24 -34 -10Z" fill="url(#chick)"/>${[...Array(14)].map((_,i)=>`<circle cx="${-26+52*rnd(i+5)}" cy="${-40+60*rnd(i+6)}" r="${2+2*rnd(i)}" fill="#E8A24A" opacity=".8"/>`).join('')}</g>`}
function chips(x,y,s,rot=0){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#drop)"><path d="M-40 -60 L40 -60 L46 60 L-46 60Z" fill="#E5322D" stroke="#7A0B0E" stroke-width="2"/><path d="M-40 -60 L40 -60 L36 -48 L-36 -48Z" fill="#B0261E"/><ellipse cy="0" rx="30" ry="22" fill="#FFD84A"/>${T(0,6,'CHIPS',14,'#B0261E')}<path d="M-30 -66 q10 -14 22 -2 q8 -16 22 0" fill="#F7C04A" stroke="#C48A2A"/></g>`}
function pancakes(x,y,s){let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)"><ellipse cy="40" rx="80" ry="16" fill="#E9EEF3"/>`; for(let i=0;i<5;i++) h+=`<ellipse cy="${30-i*12}" rx="60" ry="14" fill="url(#dough)" stroke="#8E5220" stroke-width="1.5"/>`;
 return h+`<path d="M-40 -26 Q0 -40 40 -26 Q30 -6 20 10 Q14 -10 0 -6 Q-12 4 -20 -10 Q-30 -4 -40 -26Z" fill="#B8641C" opacity=".85"/><rect x="-14" y="-38" width="28" height="12" rx="3" fill="#FFF2B0"/></g>`}
function bacon(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)">${[0,1].map(i=>`<path d="M-50 ${i*20} Q-30 ${i*20-12} -10 ${i*20} Q10 ${i*20+12} 30 ${i*20} Q44 ${i*20-8} 54 ${i*20}" stroke="#8E2A1A" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-50 ${i*20} Q-30 ${i*20-12} -10 ${i*20} Q10 ${i*20+12} 30 ${i*20} Q44 ${i*20-8} 54 ${i*20}" stroke="#F2C2A0" stroke-width="4" fill="none" stroke-dasharray="14 10"/>`).join('')}</g>`}
const FOOD={pizza:(x,y,s,r,p)=>pizzaSlice(x,y,s,r,0,p),donut:(x,y,s,r)=>donut(x,y,s,r),chicken:(x,y,s,r)=>drumstick(x,y,s,r),chips:(x,y,s,r)=>chips(x,y,s*0.8,r),latte:(x,y,s)=>latte(x,y+10,s*0.6),pancake:(x,y,s)=>pancakes(x,y+10,s*0.7)};
// ---------- half kitchen ----------
function halfK(x0,tod){const sky={evening:'skyE',night:'skyN',morning:'skyM',day:'skyD'}[tod]||'skyD';
 let h=`<g transform="translate(${x0} 0)"><rect width="320" height="360" fill="#3B5560"/><g filter="url(#blurBg)">`;
 for(let r=0;r<8;r++) for(let c=0;c<6;c++) h+=`<rect x="${c*60-(r%2)*30-6}" y="${r*34+4}" width="58" height="32" rx="3" fill="#557884" stroke="#2C444C" stroke-width="2"/>`;
 h+=`<rect x="172" y="44" width="124" height="130" rx="6" fill="url(#${sky})"/>${tod==='night'?`<circle cx="262" cy="80" r="12" fill="#FFF6D8"/>`:tod==='evening'?`<circle cx="230" cy="150" r="20" fill="#FFB86B"/>`:`<circle cx="262" cy="78" r="16" fill="#FFF2B0"/>`}<path d="M234 44 V174 M172 110 H296" stroke="#E9EEF0" stroke-width="6"/><rect x="166" y="40" width="136" height="138" rx="8" fill="none" stroke="#E9EEF0" stroke-width="6"/>`;
 h+=`<g transform="translate(30 70)"><rect width="70" height="80" rx="6" fill="#E9EEF3"/><rect x="6" y="6" width="58" height="30" rx="3" fill="#C9D2DC"/></g></g>`;
 h+=`<rect y="262" width="320" height="98" fill="url(#wood)"/><rect y="259" width="320" height="6" fill="#D9B48A"/>`;
 if(tod==='night') h+=`<rect width="320" height="360" fill="#0A1240" opacity=".45"/><ellipse cx="160" cy="180" rx="150" ry="120" fill="#FFD9A0" opacity=".08"/>`;
 if(tod==='evening') h+=`<rect width="320" height="360" fill="#FF8A3A" opacity=".08"/>`;
 return h+'</g>'}
// eating cycle 0..1 (lift), bite flag
function eatK(t,ph=0){const c=((t+ph)%3.2)/3.2; return c<0.3?eio(c/0.3):c<0.45?1:c<0.7?1-eio((c-0.45)/0.25):0}
function eater2(cx,cy,s,t,food,o={}){const k=o.k!=null?o.k:eatK(t,o.ph||0); const chew=k<0.05?(0.25+0.25*Math.abs(Math.sin(t*9))):0; const mo=k>0.9?0.75:chew;
 let h=tony(cx,cy,s,t,Object.assign({mood:o.mood||'happy',arm:'eat',k,mo},o.extra||{}));
 const hx=cx+s*lerp(80,26,k), hy=cy+s*lerp(200,36,k); if(food&&FOOD[food]) h+=FOOD[food](hx+6*s,hy-26*s,0.62*s/0.6,lerp(-20,-60,k),k>0.9?0.5:0);
 return h}

// ---------- cinematic home rooms (half width 320) ----------
function beam(x0,tod,t,wx=234,wy=110){if(tod==='night') return ''; const col=tod==='evening'?'#FFB070':'#FFF2C8'; let h=`<path d="M${wx-60} ${wy-60} L${wx+60} ${wy-60} L${wx-40} 360 L${wx-230} 360Z" fill="${col}" opacity="${tod==='evening'?0.16:0.12}"/>`;
 for(let i=0;i<10;i++){const p=(t*0.05+rnd(i+x0))%1; h+=`<circle cx="${wx-120+120*rnd(i+3)-p*40}" cy="${80+260*((rnd(i+7)+p*0.3)%1)}" r="${0.8+1.2*rnd(i)}" fill="#fff" opacity="${0.5*Math.sin(Math.PI*p)}"/>`;} return h}
function winDraw(x,y,w,hh,tod){const sky={evening:'skyE',night:'skyN',morning:'skyM',day:'skyD'}[tod]||'skyD';
 return `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="4" fill="url(#${sky})"/>${tod==='night'?`<circle cx="${x+w*0.7}" cy="${y+30}" r="11" fill="#FFF6D8"/>`:tod==='evening'?`<circle cx="${x+w*0.45}" cy="${y+hh-24}" r="18" fill="#FFB86B"/>`:`<circle cx="${x+w*0.7}" cy="${y+30}" r="14" fill="#FFF2B0"/>`}<path d="M${x+w/2} ${y} V${y+hh} M${x} ${y+hh/2} H${x+w}" stroke="#F4F1EA" stroke-width="5"/><rect x="${x-4}" y="${y-4}" width="${w+8}" height="${hh+8}" rx="6" fill="none" stroke="#F4F1EA" stroke-width="6"/>`}
function livingBG(x0,tod,t){let h=`<g transform="translate(${x0} 0)"><rect width="320" height="360" fill="${tod==='night'?'#3A3550':'#C9B08E'}"/><g filter="url(#blurBg)">`;
 h+=`<rect y="200" width="320" height="160" fill="${tod==='night'?'#2E2A40':'#B89C78'}"/><path d="M0 200 H320" stroke="#E9DCC6" stroke-width="5"/>`;
 h+=winDraw(196,40,100,120,tod)+`<path d="M182 30 Q190 110 178 200 L196 200 Q204 110 196 30Z M300 30 Q308 110 296 200 L314 200 Q306 110 314 30Z" fill="#8E3A3A"/>`;
 h+=`<rect x="40" y="52" width="80" height="58" rx="3" fill="#F4F1EA"/><rect x="46" y="58" width="68" height="46" fill="#6E9AB0"/><path d="M46 104 L70 76 L88 92 L100 82 L114 104Z" fill="#3E6A52"/>`;
 h+=`<g transform="translate(150 60)"><path d="M0 0 V120" stroke="#2A2A2A" stroke-width="3"/><path d="M-18 0 H18 L12 -22 H-12Z" fill="#F2E2C4"/>${tod!=='day'&&tod!=='morning'?`<ellipse cx="0" cy="0" rx="60" ry="40" fill="url(#glowY)" opacity=".55"/>`:''}</g></g>`;
 h+=beam(0,tod,t)+'</g>'; return h}
function sofaBack(x0,col='#3E5C7A'){return `<g transform="translate(${x0} 0)"><path d="M26 300 V176 Q26 156 50 154 H270 Q294 156 294 176 V300Z" fill="${col}" stroke="#1E2E3E" stroke-width="3"/><path d="M160 158 V300" stroke="#1E2E3E" stroke-width="2" opacity=".5"/>${[70,115,205,250].map(x=>`<circle cx="${x}" cy="200" r="3" fill="#1E2E3E" opacity=".6"/>`).join('')}<path d="M40 166 Q160 150 280 166" stroke="#fff" stroke-width="3" opacity=".15" fill="none"/></g>`}
function sofaFront(x0,col='#3E5C7A'){return `<g transform="translate(${x0} 0)"><rect x="40" y="282" width="240" height="90" rx="16" fill="${col}" stroke="#1E2E3E" stroke-width="3"/><path d="M50 290 Q160 280 270 290" stroke="#fff" stroke-width="3" opacity=".18" fill="none"/><rect x="2" y="226" width="62" height="140" rx="22" fill="${col}" stroke="#1E2E3E" stroke-width="3"/><rect x="256" y="226" width="62" height="140" rx="22" fill="${col}" stroke="#1E2E3E" stroke-width="3"/><ellipse cx="33" cy="236" rx="26" ry="8" fill="#fff" opacity=".12"/><ellipse cx="287" cy="236" rx="26" ry="8" fill="#fff" opacity=".12"/></g>`}
function blanket(x0){let h=`<g transform="translate(${x0} 0)"><path d="M60 240 Q160 214 262 240 L276 360 H46Z" fill="#B84A3A" stroke="#5A1A12" stroke-width="3"/>`; for(let i=0;i<6;i++) h+=`<path d="M${66+i*36} 236 L${58+i*38} 360" stroke="#F2D27A" stroke-width="4" opacity=".7"/>`; for(let j=0;j<4;j++) h+=`<path d="M56 ${260+j*28} Q160 ${246+j*28} 268 ${260+j*28}" stroke="#F2D27A" stroke-width="3" opacity=".6" fill="none"/>`; return h+'</g>'}
function tvGlow(x0,t){return `<rect x="${x0}" width="320" height="360" fill="#5A8CFF" opacity="${0.1+0.05*Math.sin(t*7)+0.03*Math.sin(t*23)}"/>`}
function bedBG(x0,tod,t){let h=`<g transform="translate(${x0} 0)"><rect width="320" height="360" fill="#2A3358"/><g filter="url(#blurBg)">${winDraw(200,40,96,110,tod)}<g transform="translate(40 150)"><rect x="-20" y="0" width="60" height="70" fill="#5A4030"/><path d="M-6 0 V-30" stroke="#333" stroke-width="3"/><path d="M-20 -30 H8 L2 -50 H-14Z" fill="#F2E2C4"/><ellipse cx="-6" cy="-30" rx="50" ry="36" fill="url(#glowY)" opacity=".6"/></g></g>`;
 h+=`<path d="M36 250 V130 Q36 100 70 100 H250 Q284 100 284 130 V250Z" fill="#6E4A30" stroke="#3A2414" stroke-width="3"/><path d="M52 240 V136 Q52 116 76 116 H244 Q268 116 268 136 V240" fill="none" stroke="#8E6440" stroke-width="4"/><ellipse cx="160" cy="150" rx="92" ry="30" fill="#E9EEF5"/><ellipse cx="150" cy="140" rx="60" ry="14" fill="#fff" opacity=".6"/>`;
 if(tod==='night') h+=`<rect width="320" height="360" fill="#0A1240" opacity=".35"/>`; return h+'</g>'}
function duvet(x0){return `<g transform="translate(${x0} 0)"><path d="M10 262 Q160 236 310 262 V360 H10Z" fill="#DCE6F2" stroke="#8EA2BC" stroke-width="3"/><path d="M10 262 Q160 236 310 262 L310 282 Q160 258 10 282Z" fill="#fff"/>${[0,1,2].map(i=>`<path d="M${30+i*90} 300 q30 -10 60 0" stroke="#A8B8CE" stroke-width="3" fill="none"/>`).join('')}</g>`}
function bathBG(x0,tod,t){let h=`<g transform="translate(${x0} 0)"><rect width="320" height="360" fill="#EEF2F5"/><g filter="url(#blurBg)">`;
 for(let r=0;r<12;r++) for(let c=0;c<8;c++) h+=`<rect x="${c*44-(r%2)*22}" y="${r*24}" width="42" height="22" rx="2" fill="#F8FAFC" stroke="#CAD4DE" stroke-width="1.5"/>`;
 h+=`<rect x="80" y="40" width="160" height="150" rx="10" fill="#B8D4E6" stroke="#9AA6B4" stroke-width="5"/><rect x="92" y="52" width="40" height="126" fill="#fff" opacity=".35"/><rect x="250" y="120" width="60" height="8" rx="4" fill="#9AA6B4"/><rect x="256" y="128" width="46" height="80" rx="4" fill="#7FB8A8"/><g transform="translate(30 200)"><rect x="-14" y="0" width="28" height="30" rx="4" fill="#E9EEF3"/><path d="M0 0 q-20 -30 -6 -50 M0 0 q16 -26 10 -46 M0 0 q2 -30 0 -54" stroke="#3E7A2E" stroke-width="6" fill="none"/></g></g>`;
 h+=`<rect y="262" width="320" height="98" fill="#F4F7FA"/><rect y="258" width="320" height="8" fill="#C9D2DC"/>`+beam(0,tod,t,240,80); return h+'</g>'}
const ROOM={kitchen:{bg:(x,c,t)=>halfK(x,c.tod),fr:()=>''},
 sofa:{bg:(x,c,t)=>livingBG(x,c.tod,t)+sofaBack(x),fr:(x,c,t,side)=>sofaFront(x)+(c.tv?tvGlow(x,t):'')+(c.blanket&&side==='R'?blanket(x):'')},
 bed:{bg:(x,c,t)=>bedBG(x,c.tod,t),fr:(x)=>duvet(x)},
 bath:{bg:(x,c,t)=>bathBG(x,c.tod,t),fr:()=>''}};
// ---------- split scene ----------
const SPL={ // per act: tod, left food, left chip, right chip, right mood list, right props
 hook:{loc:'kitchen',tod:'evening',food:'pizza'},
 store:{loc:'kitchen',tod:'evening',food:'pizza',L:'💉 INSULIN ↑ STORING',R:'💉 INSULIN ↑ STORING'},
 ware:{loc:'bed',tod:'night',food:'donut',L:'🍩 MIDNIGHT SNACK',R:'🔑 LIVER OPENS STORE'},
 coffee:{loc:'kitchen',tod:'morning',food:'latte',L:'🥛 LATTE ≈ 300 kcal',R:'☕ BLACK ≈ 2 kcal'},
 waves:{loc:'sofa',tod:'morning',food:'donut',L:'🍩 DONUT BREAK',R:'🌊 HUNGER WAVE'},
 switch:{loc:'kitchen',tod:'day',food:'chicken',L:'🍬 BURNING SUGAR',R:'🔥 BURNING FAT'},
 hangry:{loc:'sofa',tv:1,tod:'day',food:'chips',L:'😊 CALM',R:'😡 HANGRY'},
 brain:{loc:'sofa',tv:1,tod:'evening',food:'pizza',L:'🧠 THINKING ✅',R:'🧠 THINKING ≈ SAME ✅'},
 scale:{loc:'bath',tod:'morning',food:'pancake',L:'⚖️ SAME WEIGHT',R:'⚖️ −2 lb (MOSTLY WATER)'},
 auto:{loc:'sofa',tod:'day',food:'donut',L:'🧹 CLEANUP: NORMAL',R:'🧹 CLEANUP ↑? (MICE ✅)'},
 cold:{loc:'sofa',blanket:1,tod:'day',food:'chicken',L:'🔥 WARM',R:'🥶 COLD HANDS'},
 horm:{loc:'kitchen',tod:'evening',food:'pizza',L:'💪 GROWTH HORMONE: NORMAL',R:'💪 GROWTH HORMONE ↑'},
};
function chip(x,y,txt,col,k){if(k<=0) return ''; return `<g transform="translate(${x} ${y}) scale(${0.6+0.4*eob(k)})" opacity="${clamp(k*2)}">${tag(0,0,txt,col,'#fff',0,11)}</g>`}
function splitView(t,act,RL,Rdef,ro={}){const c=SPL[act]||SPL.hook, ta=t-A[act].t0;
 let h=`<defs><clipPath id="cL"><rect width="319" height="360"/></clipPath><clipPath id="cR"><rect x="321" width="319" height="360"/></clipPath></defs>`;
 const R=ROOM[c.loc||'kitchen'], dur=Math.max(4,A[act].t1-A[act].t0), z=1.0+0.07*clamp(ta/dur), pan=Math.sin(ta*0.25)*4;
 const cam=(cx,inner)=>`<g transform="translate(${cx+pan} 180) scale(${z}) translate(${-cx} -180)">${inner}</g>`;
 h+=`<g clip-path="url(#cL)">${cam(160,R.bg(0,c,t)+(ro.leftExtra||'')+eater2(160,160,0.6,t,c.food,{ph:0.4})+R.fr(0,c,t,'L'))}</g>`;
 h+=`<g clip-path="url(#cR)">${cam(480,R.bg(320,c,t)+(ro.rightBack||'')+(ro.rfood?eater2(480,160,0.6,t,ro.rfood,{ph:1.3}):tonyE(480,160,0.6,t,act,RL,Rdef,ro.rt||{}))+(ro.rightExtra||'')+R.fr(320,c,t,'R'))}</g>`;
 h+=`<rect width="640" height="360" fill="url(#cineV)"/>`;
 h+=`<rect x="317" y="0" width="6" height="360" fill="#fff"/><g transform="translate(320 150)" filter="url(#drop)"><circle r="20" fill="#E5322D" stroke="#fff" stroke-width="3"/>${T(0,6,'VS',15,'#fff')}</g>`;
 h+=`<g transform="translate(200 88)">${tag(0,0,'😋 EATING TONY','#2FA866','#fff',0,11)}</g><g transform="translate(520 88)">${tag(0,0,'⏱ FASTING TONY','#E5322D','#fff',0,11)}</g>`;
 if(c.L) h+=chip(160,252,c.L,'#0B1020',pop(t,A[act].t0+1.0,0.4))+chip(480,252,c.R,'#0B1020',pop(t,A[act].t0+1.3,0.4));
 return h}
// timing: split first, infographic after
function splitThen(act,frac,RL,Rdef,ro){const old=S2[act]; S2[act]=(t,ta)=>{const a=A[act], ts=a.t0+(a.t1-a.t0)*frac;
 if(t<ts) return splitView(t,act,RL,Rdef,ro);
 const k=clamp((t-ts)/0.35); let h=old(t,ta); if(k<1) h+=`<rect width="640" height="360" fill="#fff" opacity="${0.8*(1-k)}"/>`; return h}}
// ---------- hook (fully split, then overlay) ----------
S2.hook=(t,ta)=>{const z=1+0.2*Math.exp(-t*2.5); const st=aw('hook','other')-0.1, push=pop(t,st,0.6);
 const ro={rightBack:pizzaBox(420+60*eo(push),286,0.7,1-push)+glass(560,244,0.6,0.8),
  rightExtra:(()=>{const tk=pop(t,aw('hook','start')-0.1,0.3), rem=36*3600-Math.max(0,(t-aw('hook','start'))*3600*2); const hh=Math.floor(rem/3600),mm=Math.floor(rem%3600/60),ss=Math.floor(rem%60); return push>0?timer(560,120,0.5,`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`,tk>0?'#7CFF6B':'#FF4B45'):''})(),
  leftExtra:pizzaWhole(110,288,0.6),
  rt:{arm:'push',k:push}, rfood:t<st?'pizza':null};
 let h=`<g transform="translate(320 180) scale(${z}) translate(-320 -180)">`+splitView(t,'hook',[['other','sad',['tear'],'😭'],['twenty','shock',[],'😱'],['made','angry',['vein'],'🤬']],'happy',ro)+`</g>`;
 h+=ptag(t,aw('hook','same')-0.1,320,206,'👯 SAME BODY · SAME PIZZA','#FFD84A','#0B1020',-2,15);
 h+=ptag(t,aw('hook','twenty')-0.1,470,212,'👀 28,000,000 VIEWS','#0B1020','#FFD84A',3,14)+stamp(470,250,'MADE UP?! ❌','#E5322D',pop(t,aw('hook','made')-0.1,0.4),-6,16);
 const rs=pop(t,aw('hook','real')-0.1,0.4); if(rs>0) h+=`<rect width="640" height="360" fill="#0B1020" opacity="${0.55*rs}"/>`+stamp(320,140,'✅ REAL SCIENCE','#2FA866',rs,-4,26);
 if(rs>0) [['twelve','🔌 HOUR 12: THE SWITCH'],['twentytwo','🍬 HOUR 22: NEW SUGAR'],['lie','⚖️ THE SCALE LIES']].forEach((c,i)=>{h+=ptag(t,aw('hook',c[0])-0.1,320,198+i*30,c[1],'#fff','#0B1020',i%2?2:-2,13)});
 return h};
// lab acts: split intro then infographic
splitThen('store',0.35,[['last','happy',[],'🍕'],['insulin','proud',[],'💉']],'happy');
splitThen('ware',0.3,[['four','tired',[],'😴'],['glucagon','shock',[],'🔑']],'tired',{rightBack:glass(560,244,0.6,0.7)});
splitThen('switch',0.3,[['twelve','shock',[],'⚡'],['low','sad',['sweat'],'😰']],'hungry',{rightBack:glass(560,244,0.6,0.5)});
splitThen('brain',0.3,[['think','disgust',[],'🤔'],['seventy','shock',[],'🤯']],'hungry',{rightBack:glass(560,244,0.6,0.5)});
splitThen('auto',0.3,[['autophagy','shock',[],'😮'],['cells','proud',[],'🧹']],'tired',{rightBack:glass(560,244,0.6,0.4)});
// Tony acts: split for most of the act, infographic for the key number
splitThen('coffee',0.62,[['coffee','excited',[],'☕'],['good','happy',[],'🙌'],['sugar','drool',['drool'],'🤤'],['over','shock',[],'😱']],'hungry',{rightBack:mug(560,240,0.7),rt:{arm:'hold'}});
splitThen('waves',0.4,[['growls','shock',['sweat'],'😳'],['weird','disgust',[],'🤔']],'hungry',{rt:{arm:'belly'},rightExtra:`<g opacity="${1}">${TX(480,300,'GRRRR〰',18,'#FFD84A')}</g>`});
splitThen('hangry',0.4,[['cranky','angry',['vein'],'💢'],['hangry','angry',['vein'],'😤']],'angry',{rt:{red:1,steam:1}});
splitThen('scale',0.35,[['tony','happy',[],'⚖️'],['down','excited',[],'🎉']],'happy');
splitThen('cold',0.3,[['cold','pain',[],'🥶'],['reasons','sad',[],'🤔']],'pain',{rt:{top:'hoodie',arm:'hug',shiver:1}});
splitThen('horm',0.25,[['surprise','shock',[],'😮'],['growth','proud',[],'💪']],'tired',{rightBack:glass(560,244,0.6,0.4)});
// end: both Tonys together
S2.end=(t,ta)=>{let h=halfK(0,'day')+halfK(320,'day')+`<rect width="640" height="360" fill="#000" opacity=".0"/>`;
 h+=tonyE(230,150,0.62,t,'end',[['like','excited',[],'👍']],'happy',{arm:'wave'})+tony(410,150,0.62,t,{mood:'proud'})+plate(410,290,0.7);
 h+=`<rect width="640" height="360" fill="#0B1020" opacity="${0.35+0.45*pop(t,aw('end','hit')-0.3)}"/>`; return h};
