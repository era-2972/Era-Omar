// Characters (front view, upper body). guy(cx, cy, s, t, o)
// o: {skin:'light'|'tan'|'dark', hair:'curly'|'bald'|'quiff', hairCol, beard:0|1|2(mustache), glasses, phones, top:'hoodie'|'flannel'|'denim', topCol, mood:'happy'|'hungry'|'shock'|'tired', lid, mo, brow, look}
const SKIN={light:['#F7D2B4','#E5AC86','#B9785A','#9A6248'],tan:['#E8B98E','#C98E62','#9A6440','#7A4A30'],dark:['#B07A52','#8A5634','#5E3620','#4A2A18']};
function guyDefs(){let h='';for(const k in SKIN){const c=SKIN[k];h+=`<radialGradient id="sk_${k}" cx=".42" cy=".35" r=".75"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`;}
 h+=`<linearGradient id="hood" x1="0" x2="1"><stop offset="0" stop-color="#8E1C1C"/><stop offset=".45" stop-color="#D8352E"/><stop offset="1" stop-color="#7E1616"/></linearGradient><linearGradient id="denim" x1="0" x2="1"><stop offset="0" stop-color="#2E4A78"/><stop offset=".45" stop-color="#4E72A8"/><stop offset="1" stop-color="#26406A"/></linearGradient><pattern id="plaid" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#2E6E3E"/><rect width="28" height="8" y="10" fill="#1E4A2A" opacity=".8"/><rect height="28" width="8" x="10" fill="#1E4A2A" opacity=".8"/><rect width="28" height="2" y="13" fill="#E9D27A" opacity=".7"/><rect height="28" width="2" x="13" fill="#E9D27A" opacity=".7"/></pattern>`;
 return `<defs>${h}</defs>`}
function guy(cx,cy,s,t,o={}){const sk=SKIN[o.skin||'light'], sg=`url(#sk_${o.skin||'light'})`, ln=sk[3];
 const MD={happy:{sm:1},excited:{grin:1,brow:0.8},shock:{mo:1,brow:1},hungry:{brow:-0.6,sm:-0.6},angry:{brow:-1.3,sm:-1,grit:1},sad:{sad:1,sm:-0.9},tired:{lid:0.55,sm:-0.3},proud:{sm:1,lid:0.32,brow:0.3},disgust:{brow:-0.5,lid:0.25,wry:1},drool:{mo:0.3,brow:0.6,look:1},pain:{sad:1,lid:0.45,grit:1}};
 const mood=o.mood||'happy', M=MD[mood]||{};
 const bk=o.noblink?9:((t+(cx%7)*0.37)%3.3)/0.16, bl=bk<1?Math.sin(Math.PI*bk):0;
 const lid=Math.max(o.lid!=null?o.lid:(M.lid||0),bl), mo=o.mo!=null?o.mo:(M.mo||0), brow=o.brow!=null?o.brow:(M.brow||0), lk=o.look!=null?o.look:(M.look||0), SM=M.sm||0;
 const nod=Math.sin(t*1.6)*1.5, tilt=Math.sin(t*1.9)*3;
 let h=`<g transform="translate(${cx} ${cy}) scale(${s})">`;
 // torso
 const top=o.top||'hoodie', fill=top==='hoodie'?'url(#hood)':top==='denim'?'url(#denim)':'url(#plaid)';
 if(top==='hoodie') h+=`<path d="M-70 92 Q-90 70 -60 60 Q0 40 60 60 Q90 70 70 92Z" fill="#7E1616"/>`;
 h+=`<path d="M-150 280 Q-148 118 -64 98 L-26 84 L26 84 L64 98 Q148 118 150 280Z" fill="${fill}" stroke="#0B1020" stroke-width="2"/>`;
 h+=`<path d="M-22 40 L-24 92 Q0 104 24 92 L22 40Z" fill="${sg}"/><path d="M-24 88 Q0 104 24 88" fill="none" stroke="${ln}" stroke-width="2" opacity=".5"/>`;
 if(top==='hoodie') h+=`<path d="M-40 92 Q0 120 40 92" fill="none" stroke="#5E0E0E" stroke-width="6"/><path d="M-14 104 V160 M14 104 V160" stroke="#F4F7FA" stroke-width="3"/><circle cx="-14" cy="162" r="4" fill="#F4F7FA"/><circle cx="14" cy="162" r="4" fill="#F4F7FA"/><path d="M-60 200 H60 L50 250 H-50Z" fill="#000" opacity=".12"/>`;
 if(top==='denim') h+=`<path d="M-26 84 L-6 140 L-40 110Z M26 84 L6 140 L40 110Z" fill="#3A5E92" stroke="#1E3458" stroke-width="2"/><path d="M-20 92 L0 130 L20 92" fill="#F4F7FA"/><path d="M-90 170 H-40 M40 170 H90" stroke="#E9A23A" stroke-width="2" stroke-dasharray="4 3"/><circle cx="-60" cy="190" r="3" fill="#C9B07A"/><circle cx="60" cy="190" r="3" fill="#C9B07A"/>`;
 if(top==='flannel') h+=`<path d="M-26 84 L-4 118 L-30 116Z M26 84 L4 118 L30 116Z" fill="#245A32" stroke="#0B1020" stroke-width="1.5"/><path d="M0 118 V280" stroke="#0B1020" stroke-width="1.5" opacity=".5"/>${[140,180,220].map(y=>`<circle cx="0" cy="${y}" r="3" fill="#E9D27A"/>`).join('')}`;
 if(o.phones) h+=`<path d="M-60 96 Q0 130 60 96" fill="none" stroke="#1C1F26" stroke-width="7"/><rect x="-76" y="84" width="22" height="30" rx="8" fill="#1C1F26"/><rect x="54" y="84" width="22" height="30" rx="8" fill="#1C1F26"/>`;
 // head group
 h+=`<g transform="translate(0 ${-20+nod}) rotate(${tilt} 0 80) scale(0.62)">`;
 if(o.hair==='curly') h+=[...Array(22)].map((_,i)=>{const a=Math.PI*(0.95+1.1*i/21), r=88+8*rnd(i); return `<circle cx="${Math.cos(a)*r*0.92}" cy="${-30+Math.sin(a)*r}" r="${22+6*rnd(i+3)}" fill="${o.hairCol||'#1E140E'}"/>`}).join('');
 h+=`<ellipse cx="-74" cy="-6" rx="11" ry="20" fill="${sg}" stroke="${ln}" stroke-width="1.2"/><ellipse cx="74" cy="-6" rx="11" ry="20" fill="${sg}" stroke="${ln}" stroke-width="1.2"/>`;
 h+=`<path d="M-72 -30 Q-74 60 -40 92 Q-18 112 0 112 Q18 112 40 92 Q74 60 72 -30 Q70 -100 0 -104 Q-70 -100 -72 -30Z" fill="${sg}" stroke="${ln}" stroke-width="1.4"/>`;
 if(o.real){h+=`<path d="M-72 -30 Q-74 60 -40 92 Q-60 50 -62 -10 Q-64 -70 -30 -98 Q-70 -86 -72 -30Z" fill="${sk[2]}" opacity=".35"/><path d="M72 -30 Q74 60 40 92 Q60 50 62 -10 Q64 -70 30 -98 Q70 -86 72 -30Z" fill="${sk[2]}" opacity=".3"/><ellipse cx="-14" cy="-78" rx="30" ry="14" fill="#fff" opacity=".28" transform="rotate(-18 -14 -78)"/><ellipse cx="-28" cy="8" rx="18" ry="6" fill="${sk[2]}" opacity=".22"/><ellipse cx="28" cy="8" rx="18" ry="6" fill="${sk[2]}" opacity=".22"/><path d="M-50 -20 Q-28 -30 -8 -18 L-8 -12 Q-28 -22 -50 -14Z M50 -20 Q28 -30 8 -18 L8 -12 Q28 -22 50 -14Z" fill="${sk[2]}" opacity=".3"/>`;}
 if(o.freckles) h+=[...Array(14)].map((_,i)=>`<circle cx="${(i%2?1:-1)*(26+20*rnd(i))}" cy="${22+14*rnd(i+5)}" r="1.8" fill="#A0603A" opacity=".55"/>`).join('');
 h+=`<ellipse cx="-40" cy="34" rx="18" ry="11" fill="#E8907A" opacity=".25"/><ellipse cx="40" cy="34" rx="18" ry="11" fill="#E8907A" opacity=".25"/>`;
 if(o.hair==='curly') h+=[...Array(9)].map((_,i)=>`<circle cx="${-62+124*i/8}" cy="${-78+10*Math.abs(i-4)/4+6*rnd(i+9)}" r="${18+5*rnd(i)}" fill="${o.hairCol||'#1E140E'}"/>`).join('');
 if(o.hair==='quiff') h+=`<path d="M-76 -26 Q-86 -96 -30 -112 Q-10 -170 60 -150 Q96 -136 80 -100 Q90 -60 76 -24 Q70 -60 50 -66 Q10 -72 -40 -62 Q-66 -58 -76 -26Z" fill="${o.hairCol||'#E0B040'}" stroke="#7A5A10" stroke-width="1.6"/><path d="M-30 -110 Q10 -150 60 -140 M-20 -96 Q20 -130 66 -118" stroke="#FFF0B0" stroke-width="3" fill="none" opacity=".6"/>`;
 if(o.hair==='bald') h+=`<path d="M-76 -10 Q-80 -40 -70 -50 L-66 -10Z M76 -10 Q80 -40 70 -50 L66 -10Z" fill="${o.hairCol||'#B45A22'}"/><ellipse cx="-20" cy="-80" rx="26" ry="12" fill="#fff" opacity=".35" transform="rotate(-20 -20 -80)"/>`;
 if(o.beard===1) h+=`<path d="M-72 -6 Q-76 64 -40 96 Q0 128 40 96 Q76 64 72 -6 Q66 36 40 44 Q20 50 0 50 Q-20 50 -40 44 Q-66 36 -72 -6Z" fill="${o.beardCol||o.hairCol||'#1E140E'}"/>`;
 if(o.beard===1&&o.real) h+=[...Array(46)].map((_,i)=>{const u=rnd(i+70), v=rnd(i+71); const x=-62+124*u, y=50+50*v-Math.abs(x)*0.25; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${(rnd(i+72)-.5)*6} 7 ${(rnd(i+73)-.5)*4} 12" stroke="${i%3?'#8A3A12':'#D97A3A'}" stroke-width="2" opacity=".7" fill="none"/>`}).join('');
 // eyes
 const eye=(x,d)=>{const top=-8+15*lid; return `<g transform="translate(${x} -6)"><path d="M-17 0 Q0 -12 17 0 Q0 10 -17 0Z" fill="#FBF7F2" stroke="#6B4A3A" stroke-width="1.2"/><clipPath id="ge${d}${cx|0}"><path d="M-17 0 Q0 -12 17 0 Q0 10 -17 0Z"/></clipPath><g clip-path="url(#ge${d}${cx|0})"><circle cx="${lk*4}" cy="1" r="${mood==='shock'?6:7.5}" fill="${o.eyeCol||'#5A3A1E'}"/><circle cx="${lk*4}" cy="1" r="3.4" fill="#120A06"/><circle cx="${lk*4+2.4}" cy="-1.6" r="1.6" fill="#fff"/><path d="M-20 -14 H20 V${top} Q0 ${top-6+4*lid} -20 ${top}Z" fill="${sk[1]}"/></g><path d="M-17 ${Math.min(0,top-1)} Q0 ${top-7+5*lid} 17 ${Math.min(0,top-1)}" fill="none" stroke="#2A1810" stroke-width="2.2" stroke-linecap="round"/></g>`;};
 const bc=o.browCol||o.hairCol||'#2A1A10';
 if(M.sad) h+=`<path d="M-46 -26 Q-32 -34 -12 -44" fill="none" stroke="${bc}" stroke-width="6" stroke-linecap="round"/><path d="M12 -44 Q32 -34 46 -26" fill="none" stroke="${bc}" stroke-width="6" stroke-linecap="round"/>`;
 else h+=`<path d="M-46 ${-30-9*brow} Q-30 ${-40-12*brow+(brow<0?8:0)} -12 ${-32-8*brow+(brow<0?10:0)}" fill="none" stroke="${bc}" stroke-width="6" stroke-linecap="round"/><path d="M12 ${-32-8*brow+(brow<0?10:0)} Q30 ${-40-12*brow+(brow<0?8:0)} 46 ${-30-9*brow}" fill="none" stroke="${bc}" stroke-width="6" stroke-linecap="round"/>`;
 h+=eye(-28,'l')+eye(28,'r');
 if(o.glasses) h+=`<g fill="none" stroke="#0B1020" stroke-width="5"><circle cx="-28" cy="-5" r="22"/><circle cx="28" cy="-5" r="22"/><path d="M-6 -6 Q0 -12 6 -6 M-50 -8 L-72 -14 M50 -8 L72 -14"/></g><path d="M-40 -16 L-30 -24 M16 -16 L26 -24" stroke="#fff" stroke-width="3" opacity=".6"/>`;
 if(o.real) h+=`<path d="M-6 -14 Q-10 16 -18 30 Q-20 40 -8 42 Q0 46 8 42 Q20 40 18 30 Q10 16 6 -14Z" fill="${sk[1]}" opacity=".55"/><path d="M2 -12 Q4 14 10 28" stroke="#fff" stroke-width="3" opacity=".35" fill="none" stroke-linecap="round"/><ellipse cx="-8" cy="38" rx="5" ry="3" fill="${sk[3]}"/><ellipse cx="8" cy="38" rx="5" ry="3" fill="${sk[3]}"/>`;
 h+=`<path d="M-4 -12 Q-6 18 -14 34 Q-8 42 0 40 Q8 42 14 34" fill="none" stroke="${ln}" stroke-width="2" stroke-linecap="round"/>`;
 if(o.beard===2||o.beard===1) h+=`<path d="M-30 52 Q-16 40 0 46 Q16 40 30 52 Q16 58 0 54 Q-16 58 -30 52Z" fill="${o.beardCol||o.hairCol||'#1E140E'}"/>`;
 // mouth
 if(mo>0.05){const ry=5+17*mo; h+=`<ellipse cx="0" cy="${70+ry*0.3}" rx="${20+5*mo}" ry="${ry}" fill="#3A1210" stroke="#7A3A34" stroke-width="2.4"/><rect x="-15" y="${70+ry*0.3-ry+1}" width="30" height="6" rx="2" fill="#FFF8EE"/>`;}
 else if(M.grin) h+=`<path d="M-28 60 Q0 64 28 60 Q24 96 0 98 Q-24 96 -28 60Z" fill="#3A1210" stroke="#7A3A34" stroke-width="2.4"/><path d="M-24 61 Q0 65 24 61 L22 70 Q0 73 -22 70Z" fill="#FFF8EE"/><ellipse cx="0" cy="88" rx="12" ry="6" fill="#D2575A"/>`;
 else if(M.grit) h+=`<rect x="-24" y="58" width="48" height="16" rx="5" fill="#FFF8EE" stroke="#7A3A34" stroke-width="2.6"/><path d="M-24 66 H24 M-12 58 V74 M0 58 V74 M12 58 V74" stroke="#B9A89A" stroke-width="1.4"/>`;
 else if(M.wry) h+=`<path d="M-22 70 Q-4 62 22 60" fill="none" stroke="#7A3A34" stroke-width="3.2" stroke-linecap="round"/>`;
 else {const sm=SM; h+=`<path d="M-24 ${66-4*sm} Q0 ${70+10*sm} 24 ${66-4*sm}" fill="none" stroke="#7A3A34" stroke-width="3.2" stroke-linecap="round"/>${sm>0.5?`<path d="M-16 68 Q0 78 16 68 Q0 74 -16 68Z" fill="#FFF8EE"/>`:''}`;}
 const FX=o.fx||[];
 if(FX.includes('blush')||mood==='excited'||mood==='proud') h+=`<ellipse cx="-42" cy="34" rx="16" ry="9" fill="#FF6F7A" opacity=".45"/><ellipse cx="42" cy="34" rx="16" ry="9" fill="#FF6F7A" opacity=".45"/>`;
 if(FX.includes('sweat')){const p=(t*0.9)%1; h+=`<path d="M64 ${-54+40*p} q10 14 0 22 q-10 -8 0 -22Z" fill="#9FD8FF" stroke="#3E8EDE" stroke-width="2" opacity="${1-p*0.6}"/>`;}
 if(FX.includes('tear')){const p=(t*0.7)%1; h+=`<path d="M-40 ${6+50*p} q8 12 0 18 q-8 -6 0 -18Z" fill="#9FD8FF" stroke="#3E8EDE" stroke-width="2"/><path d="M40 ${10+46*((p+0.4)%1)} q8 12 0 18 q-8 -6 0 -18Z" fill="#9FD8FF" stroke="#3E8EDE" stroke-width="2"/>`;}
 if(FX.includes('vein')){const k=1+0.15*Math.sin(t*12); h+=`<g transform="translate(-46 -76) scale(${k})"><path d="M-10 -2 Q-2 -2 -2 -10 M2 -10 Q2 -2 10 -2 M10 2 Q2 2 2 10 M-2 10 Q-2 2 -10 2" stroke="#E5322D" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;}
 if(FX.includes('drool')) h+=`<path d="M16 ${78} q4 ${14+6*Math.sin(t*3)} 0 ${22+6*Math.sin(t*3)}" stroke="#BFE6FF" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if(o.cap) h+=`<path d="M-76 -40 Q-70 -112 0 -112 Q70 -112 76 -40Z" fill="${o.cap}"/><path d="M-80 -40 Q0 -54 110 -34 Q110 -24 76 -26 Q0 -34 -80 -30Z" fill="${o.cap}" stroke="#0B1020" stroke-width="2"/>`;
 h+=`</g></g>`; return h}
