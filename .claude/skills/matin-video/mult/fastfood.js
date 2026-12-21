const $=q=>document.querySelector(q);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,k)=>a+(b-a)*k;
const eo=k=>1-Math.pow(1-k,3), eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2, eob=k=>{const c=1.7;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
let D, A={};
const T=(x,y,txt,sz,fill,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-family="MS" font-weight="${o.w||900}" font-style="${o.w?'normal':'italic'}" font-size="${sz}" fill="${fill}" ${o.st?`stroke="${o.st}" stroke-width="${o.sw||4}" paint-order="stroke"`:''} ${o.op!=null?`opacity="${o.op}"`:''}>${txt}</text>`;
const TX=(x,y,txt,sz,fill,o={})=>T(x,y,txt,sz,fill,Object.assign({st:'#0B1020',sw:4},o));
function tag(x,y,txt,bg,fg='#fff',rot=-3,sz=13){const w=txt.length*sz*0.62+22;return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w/2}" y="${-sz-3}" width="${w}" height="${sz*2+6}" rx="${sz+3}" fill="${bg}" stroke="#0B1020" stroke-width="2.4"/>${T(0,sz*0.38,txt,sz,fg)}</g>`}
// act word time (searches words of whole act)
function aw(a,w,n=0){const L=A[a].words.filter(o=>o.w.toLowerCase().replace(/[^a-z0-9%]/g,'').startsWith(w)); return L[n]?L[n].t:(L.length?L[L.length-1].t:A[a].t0+0.5)}
const pop=(t,t0,d=0.3)=>clamp((t-t0)/d);
const CHAP={order:['THE ORDER','ON THE TRAY'],brain:['MINUTE 0–10','THE BRAIN'],fries:['MINUTE 5','THE FRIES'],sugar:['MINUTE 15–45','THE SUGAR WAVE'],teeth:['MINUTE 30','YOUR TEETH'],salt:['HOUR 1','THE SALT'],fat:['HOURS 2–4','THE FAT FLOOD'],crash:['HOURS 3–5','THE CRASH'],gut:['HOURS 4–8','YOUR GUT'],sleep:['NIGHT','HOURS 6–12'],morning:['HOUR 24','THE MORNING'],habit:['THE HABIT','15 YEARS LATER'],burn:['BURN IT OFF?','THE MATH'],rules:['3 RULES','WHAT TO DO'],end:['','']};
const CLOCK={hook:'HOUR 0',order:'HOUR 0',brain:'MIN 0–10',fries:'MIN 5',sugar:'MIN 15–45',teeth:'MIN 30',salt:'HOUR 1',fat:'HOURS 2–4',crash:'HOURS 3–5',gut:'HOURS 4–8',sleep:'NIGHT',morning:'HOUR 24',habit:'YEARS',burn:'BONUS',rules:'RULES',end:'END'};
const HEAD={hook:'24 HOURS AFTER *FAST FOOD* 🍔',order:'WHAT\'S *ON THE TRAY?*',brain:'YOUR BRAIN ON *FAST FOOD* 🧠',fries:'THE FRIES: *ACRYLAMIDE* 🍟',sugar:'THE *SUGAR WAVE* 🥤',teeth:'YOUR TEETH: *ACID ATTACK* 🦷',salt:'THE SALT HITS *YOUR VESSELS* 🧂',fat:'HOUR 3: *CLOUDY BLOOD* 🩸',crash:'THE *CRASH* 😴',gut:'YOUR GUT: *STARVING* 🦠',sleep:'NIGHT: *HEARTBURN* & SLEEP 🌙',morning:'HOUR 24: *THE SCALE* ⚖️',habit:'THE REAL PROBLEM: *HABIT*',burn:'CAN YOU *BURN IT OFF?* 🚶',rules:'*3 RULES* ✅',end:''};
function setup(data){D=data;
 for(const s of D.scenes){s.els=[]; }
 D.scenes.forEach((s,i)=>{const a=s.act; if(!A[a]) A[a]={t0:s.t0,t1:s.t1,words:[],first:i}; A[a].t1=s.t1; A[a].words.push(...s.words); A[a].last=i;});
 for(const a in A){const s=D.scenes[A[a].first]; s.els.push({t:A[a].t0+0.1,kind:'pop'});}
 const e=A.end; if(e){const s=D.scenes[e.first]; s.els.push({t:aw('end','like'),kind:'pop'}); s.els.push({t:aw('end','subscribe'),kind:'pop'});}
}
// ---------------- props ----------------
function burger(x,y,s=1,bite=0){let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)">`;
 h+=`<ellipse cx="0" cy="50" rx="100" ry="12" fill="#000" opacity=".3"/>`;
 h+=`<path d="M-86 30 Q-88 50 -60 52 H60 Q88 50 86 30Z" fill="url(#bunBot)"/>`;
 h+=`<path d="M-92 20 Q-96 34 -84 36 H84 Q96 34 92 20 Q60 12 0 14 Q-60 12 -92 20Z" fill="url(#patty)"/>`;
 for(let i=0;i<22;i++) h+=`<circle cx="${-84+168*rnd(i+3)}" cy="${18+16*rnd(i+4)}" r="${1+1.5*rnd(i+5)}" fill="#8A5030" opacity=".7"/>`;
 h+=`<path d="M-90 12 L-70 28 L-50 14 L-20 32 L10 14 L40 30 L70 13 L92 26 L90 8 H-90Z" fill="url(#cheese)"/>`;
 h+=`<path d="M-92 4 Q-96 18 -84 20 H84 Q96 18 92 4 Q60 -4 0 -2 Q-60 -4 -92 4Z" fill="url(#patty)"/>`;
 for(let i=0;i<22;i++) h+=`<circle cx="${-84+168*rnd(i+33)}" cy="${2+16*rnd(i+34)}" r="${1+1.5*rnd(i+35)}" fill="#8A5030" opacity=".7"/>`;
 h+=`<path d="M-88 -4 L-66 12 L-40 -2 L-10 16 L20 -2 L50 14 L76 -3 L90 8 L88 -10 H-88Z" fill="url(#cheese)"/>`;
 h+=`<path d="M-94 -8 Q-80 4 -66 -6 Q-52 6 -38 -6 Q-24 6 -10 -6 Q4 6 18 -6 Q32 6 46 -6 Q60 6 74 -6 Q86 4 96 -8 Q60 -20 0 -20 Q-60 -20 -94 -8Z" fill="url(#lettuce)"/>`;
 h+=`<rect x="-80" y="-24" width="70" height="10" rx="5" fill="#E5322D"/><rect x="6" y="-24" width="70" height="10" rx="5" fill="#D42A22"/>`;
 h+=`<path d="M-90 -20 Q-92 -92 0 -96 Q92 -92 90 -20 Q50 -12 0 -12 Q-50 -12 -90 -20Z" fill="url(#bunTop)"/><path d="M-90 -20 Q-92 -92 0 -96 Q92 -92 90 -20Z" fill="url(#bunHi)"/>`;
 for(let i=0;i<26;i++){const a=rnd(i+60)*3.0+0.07, r=0.25+0.7*rnd(i+61); const sx=Math.cos(a)*80*r, sy=-26-Math.sin(a)*64*r-10; h+=`<ellipse cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" rx="3.4" ry="1.7" fill="#FFF6DC" transform="rotate(${(rnd(i+62)*60-30).toFixed(0)} ${sx.toFixed(1)} ${sy.toFixed(1)})"/>`;}
 if(bite>0) h+=`<circle cx="92" cy="-40" r="${34*bite}" fill="#0B1020"/>`;
 return h+'</g>'}
function fries(x,y,s=1,dark=0,nocart=0){let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)">`;
 for(let i=0;i<16;i++){const fx=-40+80*rnd(i+5), r=(rnd(i+6)-.5)*24, hh=70+40*rnd(i+7); h+=`<g transform="translate(${fx} -40) rotate(${r})"><rect x="-5" y="${-hh}" width="10" height="${hh}" rx="2" fill="url(#${dark>0.5?'fryDark':'fry'})"/><rect x="-5" y="${-hh}" width="10" height="5" rx="2" fill="${dark>0.5?'#4A2408':'#C9862A'}" opacity=".8"/></g>`;}
 if(!nocart) h+=`<path d="M-52 -50 L52 -50 L42 60 L-42 60Z" fill="url(#carton)"/><path d="M-52 -50 Q0 -30 52 -50" fill="none" stroke="#7A0B0E" stroke-width="3"/><path d="M-40 -36 L-34 50" stroke="#fff" stroke-width="5" opacity=".25"/>`;
 return h+'</g>'}
function cup(x,y,s=1){let h=`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#drop)">`;
 h+=`<path d="M-46 -90 L46 -90 L36 90 L-36 90Z" fill="url(#cup)"/><path d="M-42 -20 Q0 -40 42 -10 L38 30 Q0 10 -39 40Z" fill="#E5322D" opacity=".9"/><path d="M-40 10 Q0 -6 41 18" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>`;
 h+=`<rect x="-52" y="-104" width="104" height="16" rx="7" fill="url(#lid)" stroke="#AEB8C4"/><path d="M-40 -104 Q0 -122 40 -104" fill="url(#lid)" stroke="#AEB8C4"/>`;
 h+=`<path d="M8 -118 L22 -176" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M8 -118 L22 -176" stroke="#E5322D" stroke-width="9" stroke-dasharray="7 7" stroke-linecap="round"/>`;
 for(let i=0;i<16;i++){const dx=-38+72*rnd(i+9), dy=-80+160*rnd(i+10); h+=`<ellipse cx="${dx}" cy="${dy}" rx="${1.4+1.6*rnd(i+11)}" ry="${2+2*rnd(i+12)}" fill="#fff" opacity=".75"/>`;}
 h+=`<path d="M-34 -84 L-26 84" stroke="#fff" stroke-width="6" opacity=".55"/>`;
 return h+'</g>'}
function tray(x,y,w=420){return `<g transform="translate(${x} ${y})"><path d="M${-w/2} 30 L${-w/2+30} -40 H${w/2-30} L${w/2} 30Z" fill="url(#tray)"/><path d="M${-w/2+40} 18 L${-w/2+60} -32 H${w/2-60} L${w/2-40} 18Z" fill="#F4EBDD" opacity=".92"/><path d="M${-w/2} 30 H${w/2}" stroke="#5A1A0E" stroke-width="6"/></g>`}
function kitchenBG(cy=270){let h=`<rect width="640" height="360" fill="#2F4A52"/><g filter="url(#blurBg)" opacity=".9">`;
 for(let r=0;r<10;r++) for(let c=0;c<10;c++) h+=`<rect x="${c*80-(r%2)*40-10}" y="${r*40-6}" width="78" height="38" rx="4" fill="#4C6E78" stroke="#263C43" stroke-width="2.5"/>`;
 h+=`<rect x="470" y="20" width="160" height="150" rx="6" fill="#FFE7B0" opacity=".8"/><path d="M550 20 V170 M470 95 H630" stroke="#E9EEF0" stroke-width="6"/>`;
 for(let i=0;i<6;i++) h+=`<circle cx="${640*rnd(i+3)}" cy="${40+200*rnd(i+4)}" r="${14+20*rnd(i)}" fill="url(#bokeh)" opacity=".4"/>`;
 h+=`</g><rect x="0" y="${cy}" width="640" height="${360-cy}" fill="url(#wood)"/><rect x="0" y="${cy-3}" width="640" height="6" fill="#D9B48A"/>`;
 for(let i=0;i<5;i++) h+=`<path d="M0 ${cy+18+i*18} Q320 ${cy+10+i*18} 640 ${cy+20+i*18}" fill="none" stroke="#5E3A20" stroke-width="1" opacity=".25"/>`;
 return h}
function labBG(t){let h=`<rect width="640" height="360" fill="url(#lab)"/>`;
 for(let i=-10;i<22;i++) h+=`<path d="M${i*40} 360 L${i*40+260} 0" stroke="#2A4A8A" stroke-width="1" opacity=".25"/><path d="M${i*40} 0 L${i*40+260} 360" stroke="#2A4A8A" stroke-width="1" opacity=".25"/>`;
 for(let i=0;i<14;i++){const p=(t*0.05+rnd(i))%1; h+=`<circle cx="${640*rnd(i+20)}" cy="${360-p*360}" r="${1+2*rnd(i+21)}" fill="#7FD0FF" opacity="${0.3*(1-p)}"/>`;}
 return h}
// realistic-ish x-ray body; focus = organ name
function body(x,y,s,t,focus,o={}){const F=n=>focus===n?1:(focus?0.35:0.85); let h=`<g transform="translate(${x} ${y}) scale(${s})">`;
 h+=`<ellipse cx="0" cy="0" rx="150" ry="170" fill="url(#glowB)" opacity=".25"/>`;
 const sil='M0 -168 C22 -168 32 -150 32 -132 C32 -112 22 -100 14 -96 L14 -86 C40 -82 62 -74 70 -56 C80 -30 84 10 88 50 C90 70 86 92 80 100 L70 98 C70 80 66 50 58 20 L54 70 C56 100 54 130 50 160 L-50 160 C-54 130 -56 100 -54 70 L-58 20 C-66 50 -70 80 -70 98 L-80 100 C-86 92 -90 70 -88 50 C-84 10 -80 -30 -70 -56 C-62 -74 -40 -82 -14 -86 L-14 -96 C-22 -100 -32 -112 -32 -132 C-32 -150 -22 -168 0 -168Z';
 h+=`<path d="${sil}" fill="url(#skin)" stroke="#7FD0FF" stroke-width="2" opacity=".95"/>`;
 // skeleton hints
 h+=`<g stroke="#CFEAFF" stroke-width="1.4" fill="none" opacity=".35"><path d="M0 -86 V110"/>${[...Array(7)].map((_,i)=>`<path d="M0 ${-66+i*9} Q-30 ${-70+i*9} -40 ${-56+i*9} M0 ${-66+i*9} Q30 ${-70+i*9} 40 ${-56+i*9}"/>`).join('')}<path d="M-44 104 Q0 130 44 104"/></g>`;
 // vessels
 h+=`<g opacity="${F('vessels')}"><path d="M4 -86 V100 M4 -40 Q40 -50 64 -40 L80 60 M4 -40 Q-40 -50 -64 -40 L-80 60 M4 100 L30 160 M4 100 L-26 160" stroke="#E5322D" stroke-width="${focus==='vessels'?4:2.4}" fill="none" stroke-linecap="round"/></g>`;
 // brain
 h+=`<g opacity="${F('brain')}"><path d="M-22 -140 Q-24 -160 0 -160 Q24 -160 22 -140 Q24 -124 10 -122 Q0 -118 -10 -122 Q-24 -124 -22 -140Z" fill="url(#brainG)"/><path d="M-14 -150 q6 4 0 8 q6 4 0 8 M6 -154 q-6 5 0 9 q-6 5 2 10 M0 -160 V-122" stroke="#A84E64" stroke-width="1.4" fill="none"/></g>`;
 // heart
 h+=`<g opacity="${F('heart')}"><path d="M6 -60 C6 -70 22 -72 22 -58 C22 -48 10 -40 6 -34 C2 -40 -10 -48 -10 -58 C-10 -72 6 -70 6 -60Z" fill="url(#heartG)" transform="scale(${1+0.06*Math.max(0,Math.sin(t*7))})"/></g>`;
 // liver
 h+=`<g opacity="${F('liver')}"><path d="M-44 -22 Q-46 -36 -20 -36 Q10 -36 22 -30 Q24 -18 4 -10 Q-24 -2 -40 -8Z" fill="url(#liverG)"/>${o.liverFat?[...Array(Math.round(o.liverFat*10))].map((_,i)=>`<circle cx="${-36+50*rnd(i+5)}" cy="${-28+18*rnd(i+6)}" r="${2+2*rnd(i+7)}" fill="#FFE9A8" opacity=".9"/>`).join(''):''}</g>`;
 // stomach
 h+=`<g opacity="${F('stomach')}"><path d="M10 -32 Q34 -36 38 -16 Q42 6 24 14 Q8 20 0 10 Q12 4 16 -8 Q14 -20 6 -22Z" fill="url(#stomG)" transform="translate(0 0) scale(${o.full?1.15:1})"/>${o.acid?`<path d="M14 -30 Q12 -60 6 -84" stroke="#FFB020" stroke-width="${3+2*Math.sin(t*6)}" fill="none" opacity="${o.acid}"/><circle cx="7" cy="-80" r="8" fill="url(#glowY)" opacity="${o.acid}"/>`:''}</g>`;
 // pancreas
 h+=`<g opacity="${F('pancreas')}"><path d="M-14 12 Q4 6 26 14 Q20 20 -12 20Z" fill="#F2C27A"/></g>`;
 // kidneys
 h+=`<g opacity="${F('kidneys')}"><ellipse cx="-24" cy="20" rx="7" ry="11" fill="url(#kidG)"/><ellipse cx="28" cy="22" rx="7" ry="11" fill="url(#kidG)"/></g>`;
 // intestines
 h+=`<g opacity="${F('gut')}"><path d="M-34 30 Q-40 74 -10 82 Q34 90 36 60 Q38 30 0 32 Q-24 34 -20 56 Q-16 72 8 66 Q24 60 16 46" fill="none" stroke="url(#gutG)" stroke-width="12" stroke-linecap="round"/><path d="M-34 30 Q-40 74 -10 82 Q34 90 36 60 Q38 30 0 32 Q-24 34 -20 56 Q-16 72 8 66 Q24 60 16 46" fill="none" stroke="#A55A50" stroke-width="1.2" opacity=".6"/></g>`;
 // scan line
 const sy=-170+((t*0.6)%1)*340; h+=`<path d="M-100 ${sy} H100" stroke="#7CFF6B" stroke-width="2" opacity=".6"/>`;
 if(focus){const P={brain:[0,-140],heart:[6,-55],liver:[-16,-22],stomach:[22,-10],gut:[0,56],kidneys:[2,21],vessels:[4,0],pancreas:[6,15]}[focus]; if(P) h+=`<circle cx="${P[0]}" cy="${P[1]}" r="${30+3*Math.sin(t*5)}" fill="none" stroke="#FFD84A" stroke-width="2.5" stroke-dasharray="6 5"/>`;}
 return h+'</g>'}
// big chart panel
function panel(x,y,w,h,title,inner,o={}){return `<g transform="translate(${x} ${y}) rotate(${o.rot||0})" filter="url(#drop)"><rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="${o.bg||'#FFFFFF'}" stroke="#0B1020" stroke-width="3"/><rect x="0" y="0" width="${w}" height="30" rx="14" fill="${o.hc||'#0B1020'}"/><rect x="0" y="16" width="${w}" height="14" fill="${o.hc||'#0B1020'}"/>${T(w/2,21,title,14,'#fff')}${inner}</g>`}
function hbar(x,y,w,v,label,val,col,o={}){const vv=clamp(v,0,o.max||1.0); return `${T(x,y-4,label,12,'#0B1020',{a:'start'})}${T(x+w,y-4,val,13,col,{a:'end'})}<rect x="${x}" y="${y}" width="${w}" height="14" rx="7" fill="#E6EBF2"/><rect x="${x}" y="${y}" width="${w*Math.min(1,vv)}" height="14" rx="7" fill="${col}"/>${v>1?`<rect x="${x+w-6}" y="${y-3}" width="12" height="20" rx="3" fill="#E5322D" opacity=".9"/>`:''}`}
function curve(x,y,w,h,f,k,col,o={}){let p=''; const n=60; for(let i=0;i<=Math.round(n*k);i++){const u=i/n; p+=(i?' L':'M')+(x+u*w).toFixed(1)+' '+(y+h-f(u)*h).toFixed(1);} let a=`<path d="M${x} ${y+h} H${x+w} M${x} ${y} V${y+h}" stroke="#9AA6B4" stroke-width="2"/>`; if(o.grid) for(let i=1;i<4;i++) a+=`<path d="M${x} ${y+h*i/4} H${x+w}" stroke="#E6EBF2"/>`; return a+`<path d="${p}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`}
function person(x,y,s,col='#7FD0FF',fall=0){return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${90*fall} 0 20)"><circle cy="-18" r="8" fill="${col}"/><path d="M-9 22 V-4 Q0 -12 9 -4 V22Z" fill="${col}"/></g>`}
function cubes(x,y,n,k){let h='';for(let i=0;i<Math.round(n*k);i++){const c=i%6, r=Math.floor(i/6); h+=`<g transform="translate(${x+c*20+(r%2)*6} ${y-r*17})"><rect x="0" y="0" width="17" height="15" rx="2" fill="#FFFFFF" stroke="#C9D2DC"/><path d="M0 0 L4 -4 H21 L17 0Z" fill="#F4F7FA" stroke="#C9D2DC"/></g>`;} return h}
function vesselX(cx,cy,r,wid,t,flow){let h=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#vessel)" stroke="#5A0E16" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${r*wid}" fill="url(#blood)"/>`;
 for(let i=0;i<9;i++){const a=i/9*6.283+t*flow; const rr=r*wid*0.6*rnd(i+3); h+=`<ellipse cx="${cx+Math.cos(a)*rr}" cy="${cy+Math.sin(a)*rr}" rx="6" ry="4" fill="#E5322D" stroke="#7A0E16"/>`;} return h}
function salt(x,y,n,t){let h='';for(let i=0;i<n;i++){const xx=x+60*(rnd(i)-.5), yy=y+40*(rnd(i+1)-.5)+Math.sin(t*2+i)*3; h+=`<rect x="${xx}" y="${yy}" width="7" height="7" fill="#FFFFFF" stroke="#C9D2DC" transform="rotate(${rnd(i+2)*90} ${xx} ${yy})"/>`;} return h}
function bact(x,y,c,t,i,s=1){return `<g transform="translate(${x} ${y}) rotate(${Math.sin(t*3+i)*20}) scale(${s})"><ellipse rx="12" ry="6" fill="${c}" stroke="#0B1020" stroke-width="1.4"/><path d="M12 0 q6 -4 12 0" stroke="${c}" stroke-width="1.6" fill="none"/><circle cx="-4" cy="-1" r="1.6" fill="#fff"/></g>`}
// ---------------- scenes ----------------
const S={};
// ---- realistic eater (front view) ----
function eater(t,o){const lift=o.lift||0, mo=o.mo||0, chew=o.chew||0, lid=o.lid||0, brow=o.brow||0, sm=o.smile||0, lk=o.look||0;
 const wig=o.wig||0, sw=Math.sin(t*2.2)*4+Math.sin(t*9)*5*wig, nod=Math.sin(t*1.6)*1.5+Math.abs(Math.sin(t*7))*2.5*(o.chew||0), hy=118+nod, tilt=Math.sin(t*1.9)*4+Math.sin(t*9)*5*wig;
 const eye=(x,dir)=>{const top=-8+15*lid; return `<g transform="translate(${x} -6)"><path d="M-17 0 Q0 -12 17 0 Q0 10 -17 0Z" fill="#FBF7F2" stroke="#6B4A3A" stroke-width="1.2"/>
  <clipPath id="fe${dir}"><path d="M-17 0 Q0 -12 17 0 Q0 10 -17 0Z"/></clipPath><g clip-path="url(#fe${dir})"><circle cx="${lk*4}" cy="1" r="7.5" fill="url(#iris)"/><circle cx="${lk*4}" cy="1" r="3.4" fill="#120A06"/><circle cx="${lk*4+2.4}" cy="-1.6" r="1.6" fill="#fff"/>
  <path d="M-20 -14 H20 V${top} Q0 ${top-6+4*lid} -20 ${top}Z" fill="url(#lidG)"/></g>
  <path d="M-17 ${Math.min(0,top-1)} Q0 ${top-7+5*lid} 17 ${Math.min(0,top-1)}" fill="none" stroke="#2A1810" stroke-width="2.2" stroke-linecap="round"/></g>`;};
 let mouth;
 if(mo>0.05){const ry=5+17*mo; mouth=`<ellipse cx="0" cy="${70+ry*0.3}" rx="${22+5*mo}" ry="${ry}" fill="#3A1210" stroke="#7A3A34" stroke-width="2.4"/><rect x="${-16-3*mo}" y="${70+ry*0.3-ry+1}" width="${32+6*mo}" height="${5+2*mo}" rx="2" fill="#FFF8EE"/><ellipse cx="0" cy="${70+ry*1.05}" rx="${12+3*mo}" ry="${4+4*mo}" fill="#C8545A"/>`;}
 else {const cy=Math.abs(Math.sin(t*7))*7*chew; mouth=`<g transform="translate(0 ${cy})"><path d="M-24 66 Q-10 60 0 63 Q10 60 24 66 Q12 ${74-2*sm} 0 ${75} Q-12 ${74-2*sm} -24 66Z" fill="url(#lipG)" stroke="#7A3A34" stroke-width="1.2"/><path d="M-26 ${66-4*sm} Q0 ${70+8*sm} 26 ${66-4*sm}" fill="none" stroke="#5A2420" stroke-width="1.8" stroke-linecap="round"/></g>`;}
 const ck=chew*(0.4+0.6*Math.abs(Math.sin(t*7)));
 let back=`<g transform="translate(${sw*0.5} ${Math.abs(Math.sin(t*4.5))*1.5*wig}) rotate(${sw*0.25} 320 300)">
 <path d="M175 370 Q178 228 256 208 L294 192 L346 192 L384 208 Q462 228 465 370Z" fill="url(#shirtG)" stroke="#0B1020" stroke-width="2"/>
 <path d="M256 210 Q236 226 232 260" fill="none" stroke="#7A5206" stroke-width="2" opacity=".5"/><path d="M384 210 Q404 226 408 260" fill="none" stroke="#7A5206" stroke-width="2" opacity=".5"/>
 <path d="M302 150 L300 198 Q320 210 340 198 L338 150Z" fill="url(#neckG)"/><path d="M298 196 Q320 214 342 196" fill="none" stroke="#7A5206" stroke-width="4"/>
 <path d="M240 232 L232 290" stroke="#9A6248" stroke-width="30" stroke-linecap="round"/><path d="M240 232 L232 290" stroke="#E2A882" stroke-width="26" stroke-linecap="round"/><path d="M250 214 L242 248" stroke="url(#shirtG)" stroke-width="40" stroke-linecap="round"/>
 <path d="M400 232 L408 290" stroke="#9A6248" stroke-width="30" stroke-linecap="round"/><path d="M400 232 L408 290" stroke="#E2A882" stroke-width="26" stroke-linecap="round"/><path d="M390 214 L398 248" stroke="url(#shirtG)" stroke-width="40" stroke-linecap="round"/>
 <g transform="translate(320 ${hy}) rotate(${tilt} 0 100) scale(0.55)">
 <ellipse cx="-74" cy="-6" rx="11" ry="20" fill="url(#skinG)" stroke="#9A6248" stroke-width="1.2"/><ellipse cx="74" cy="-6" rx="11" ry="20" fill="url(#skinG)" stroke="#9A6248" stroke-width="1.2"/>
 <path d="M-72 -30 Q-74 60 -40 92 Q-18 112 0 112 Q18 112 40 92 Q74 60 72 -30 Q70 -100 0 -104 Q-70 -100 -72 -30Z" fill="url(#skinG)" stroke="#9A6248" stroke-width="1.4"/>
 <ellipse cx="-52" cy="50" rx="${12+6*ck}" ry="${10+5*ck}" fill="#E5AC86" opacity="${ck}"/><ellipse cx="52" cy="50" rx="${12+6*ck}" ry="${10+5*ck}" fill="#E5AC86" opacity="${ck}"/>
 <ellipse cx="-40" cy="34" rx="18" ry="11" fill="#E8907A" opacity="${0.28+0.25*sm}"/><ellipse cx="40" cy="34" rx="18" ry="11" fill="#E8907A" opacity="${0.28+0.25*sm}"/>
 <path d="M-76 -26 Q-84 -96 -20 -112 Q40 -124 74 -80 Q86 -56 76 -24 Q70 -56 52 -64 Q10 -70 -40 -62 Q-66 -58 -76 -26Z" fill="url(#hairG)" stroke="#1A100A" stroke-width="1.4"/>
 <path d="M-50 -88 Q-10 -104 40 -92" fill="none" stroke="#6B4A30" stroke-width="2" opacity=".6"/>
 <path d="M-46 ${-30-9*brow} Q-30 ${-40-12*brow} -12 ${-32-8*brow}" fill="none" stroke="#3A2416" stroke-width="5" stroke-linecap="round"/><path d="M12 ${-32-8*brow} Q30 ${-40-12*brow} 46 ${-30-9*brow}" fill="none" stroke="#3A2416" stroke-width="5" stroke-linecap="round"/>
 ${eye(-28,-1)}${eye(28,1)}
 <path d="M-4 -12 Q-6 18 -14 34 Q-8 42 0 40 Q8 42 14 34" fill="none" stroke="#A86F52" stroke-width="2" stroke-linecap="round"/><path d="M4 -8 Q8 16 12 30" fill="none" stroke="#fff" stroke-width="2.4" opacity=".35"/>
 <ellipse cx="-7" cy="38" rx="4" ry="2.4" fill="#6B3A2A" opacity=".6"/><ellipse cx="7" cy="38" rx="4" ry="2.4" fill="#6B3A2A" opacity=".6"/>
 ${mouth}
 <path d="M-36 ${88+4*mo+6*ck} Q0 ${102+8*mo+8*ck} 36 ${88+4*mo+6*ck}" fill="none" stroke="#B47A5C" stroke-width="1" opacity=".5"/>
 </g></g>`;
 // front: burger in hands + forearms
 const bx=320+sw*0.6, by=lerp(262,176,lift)+Math.sin(t*3.1)*2.5, rot=-6*lift+Math.sin(t*2.4)*2, sc=0.55;
 const B=[[[34,-92,32],[64,-80,26],[8,-98,20],[84,-56,16]],[[-26,-94,32],[-56,-82,26],[-80,-60,18],[-4,-100,18]]];
 let mk=''; for(let k=0;k<Math.min(2,o.bites||0);k++) for(const c of B[k]) mk+=`<circle cx="${bx+c[0]*sc}" cy="${by+c[1]*sc}" r="${c[2]*sc}" fill="#000"/>`;
 const hl=[bx-50,by+4], hr=[bx+50,by+4];
 let front=`<path d="M236 290 L${hl[0]-4} ${hl[1]+8}" stroke="#9A6248" stroke-width="28" stroke-linecap="round"/><path d="M236 290 L${hl[0]-4} ${hl[1]+8}" stroke="#E2A882" stroke-width="24" stroke-linecap="round"/>
 <path d="M404 290 L${hr[0]+4} ${hr[1]+8}" stroke="#9A6248" stroke-width="28" stroke-linecap="round"/><path d="M404 290 L${hr[0]+4} ${hr[1]+8}" stroke="#E2A882" stroke-width="24" stroke-linecap="round"/>
 <mask id="bm" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="360"><rect width="640" height="360" fill="#fff"/>${mk}</mask>
 <g transform="rotate(${rot} ${bx} ${by})"><g mask="url(#bm)">${burger(bx,by,sc)}</g>`;
 const hand=(x,y,d)=>`<g transform="translate(${x} ${y}) scale(${d} 1)"><ellipse cx="0" cy="0" rx="15" ry="20" fill="url(#skinG)" stroke="#9A6248" stroke-width="1.4"/>${[-10,-3,4,11].map(yy=>`<path d="M2 ${yy} Q12 ${yy-1} 13 ${yy+3}" fill="none" stroke="#9A6248" stroke-width="1.2"/>`).join('')}<path d="M-6 -14 Q4 -24 12 -16" fill="none" stroke="#9A6248" stroke-width="1.3"/></g>`;
 front+=hand(hl[0],hl[1],1)+hand(hr[0],hr[1],-1)+'</g>';
 return {back,front,mouth:[320,hy+0.55*72]}}
S.hook=(t,ta)=>{
 const tStop=0, tWatch=aw('hook','watch'), tBite1=aw('hook','tastes'), tBite2=aw('hook','heaven'), tIn=aw('hook','inside');
 // man state
 let lift, mo=0, chew=0, lid=0, brow=0, sm=0, look=0, bites=0;
 const bite=(t0)=>{const u=(t-t0)/0.55; return u<0||u>1?0:Math.sin(Math.PI*u)};
 if(t<tWatch){lift=lerp(0.35,0.55,eo(clamp(t/0.25))); mo=eo(clamp(t/0.25)); brow=clamp((t-0.15)/0.2); look=0;}
 else {lift=lerp(0.55,0.3,eio(clamp((t-tWatch)/0.4))); brow=clamp(1-(t-tWatch)/0.3);
  look = t<aw('hook','one',1)?-0.4:(t<aw('hook','one',2)?-1:1);
  for(const b of [tBite1-0.25,tBite2-0.25]){const k=bite(b); lift=Math.max(lift,lerp(0.3,1,k)); mo=Math.max(mo,k>0.1&&k<0.8&&t<b+0.3?k:0);}
  bites=(t>tBite1+0.05?1:0)+(t>tBite2+0.05?1:0);
  chew=clamp((t-tWatch-0.3)/0.3);
  if(t>tBite1+0.1){chew=clamp((t-tBite1-0.1)/0.2)*clamp(1-(t-tIn)/0.6); lid=0.85*clamp((t-tBite1-0.1)/0.25)*clamp(1-(t-tIn-0.2)/0.4); sm=lid; look=0;}
 }
 if(mo<0.05&&chew>0.2){const j=Math.max(0,Math.sin(t*7)); if(j>0.55) mo=0.08+0.22*(j-0.55)/0.45*chew;}
 const wig=clamp((t-tBite2-0.2)/0.3)*clamp(1-(t-tIn)/0.4);
 const M=eater(t,{lift,mo,chew,lid,brow,smile:sm,look,bites,wig});
 let h=`<rect width="640" height="360" fill="#2F4A52"/>`+kitchenBG(270);
 h+=M.back+`<rect x="0" y="270" width="640" height="90" fill="url(#wood)"/><rect x="0" y="267" width="640" height="6" fill="#D9B48A"/>`;
 h+=tray(320,318,560)+fries(110,300,0.6)+cup(538,282,0.6)+M.front;
 // crumbs after bites
 for(const b of [tBite1,tBite2]){const u=(t-b)/0.6; if(u>0&&u<1) for(let i=0;i<7;i++){const a=rnd(i+b)*Math.PI; h+=`<circle cx="${M.mouth[0]+Math.cos(a)*50*u*(rnd(i)+.4)}" cy="${M.mouth[1]+10-Math.sin(a)*30*u+60*u*u}" r="${2+2*rnd(i+3)}" fill="#D99A4E" opacity="${1-u}"/>`;}}
 // STOP stamp
 const ks=pop(t,0.05,0.25)*clamp(1-(t-tWatch+0.1)/0.25); if(ks>0) h+=`<g opacity="${ks}" transform="translate(500 120) rotate(-12) scale(${0.6+0.4*eob(clamp(ks))})"><rect x="-92" y="-36" width="184" height="72" rx="14" fill="#E5322D" stroke="#fff" stroke-width="5"/>${T(0,17,'STOP ✋',46,'#fff')}</g>`;
 // item tags
 const it=[[aw('hook','burger'),205,150,'🍔 1 BURGER','#FFD84A','#0B1020'],[aw('hook','fries'),110,182,'🍟 FRIES','#FFD84A','#0B1020'],[aw('hook','soda'),540,140,'🥤 LARGE SODA','#FFD84A','#0B1020']];
 for(const [w,x,y,tx,bg,fg] of it){const k=pop(t,w-0.05,0.3)*clamp(1-(t-tBite1+0.2)/0.3); if(k>0) h+=`<g opacity="${k}" transform="translate(${x} ${y}) scale(${0.6+0.4*eob(clamp(k))})">${tag(0,0,tx,bg,fg,-4,15)}</g>`;}
 const kh=pop(t,tBite2-0.1,0.3)*clamp(1-(t-tIn+0.1)/0.3); if(kh>0){h+=`<g opacity="${kh}" transform="translate(500 150) scale(${0.6+0.4*eob(clamp(kh))})">${tag(0,0,'😋 10 MIN OF HEAVEN','#2FA866','#fff',-5,16)}</g>`; for(let i=0;i<6;i++){const a=i/6*6.28+t*2; h+=T(320+Math.cos(a)*120,130+Math.sin(a)*70,'⭐',18,'#FFD84A',{op:kh*(0.6+0.4*Math.sin(t*8+i))});}}
 // x-ray scan
 const sx=lerp(-20,700,eio(clamp((t-tIn)/1.4)));
 if(t>tIn){const foc=t>aw('hook','sleep')-0.05?null:t>aw('hook','vessels')-0.1?'vessels':t>aw('hook','blood')-0.1?'heart':t>aw('hook','brain')-0.1?'brain':null;
  h+=`<clipPath id="xc"><rect x="0" y="0" width="${Math.max(0,sx)}" height="360"/></clipPath><g clip-path="url(#xc)"><rect width="640" height="360" fill="url(#lab)"/><rect width="640" height="360" fill="#0B1020" opacity=".55"/>${body(320,288,1.27,t,foc)}</g>`;
  if(sx<660) h+=`<rect x="${sx-4}" y="0" width="8" height="360" fill="#7CFF6B" opacity=".85"/><rect x="${sx-40}" y="0" width="36" height="360" fill="#7CFF6B" opacity=".15"/>`;
  const L=[[aw('hook','chain'),130,150,'🔗 24-HOUR CHAIN REACTION','#FFD84A','#0B1020',aw('hook','brain')-0.05],[aw('hook','brain'),150,110,'🧠 BRAIN','#B36BFF','#fff',aw('hook','three')+0.6],[aw('hook','blood'),150,160,'🔴 BLOOD','#E5322D','#fff',aw('hook','three')+0.6],[aw('hook','vessels'),150,210,'❤️ VESSELS','#E5322D','#fff',aw('hook','three')+0.6],[aw('hook','sleep'),490,110,'🌙 SLEEP','#3A6BD6','#fff',aw('hook','three')+0.6]];
  for(const [w,x,y,tx,bg,fg,e] of L){const k=pop(t,w-0.05,0.3)*clamp(1-(t-e)/0.3); if(k>0) h+=`<g opacity="${k}" transform="translate(${x} ${y}) scale(${0.6+0.4*eob(clamp(k))})">${tag(0,0,tx,bg,fg,-3,14)}</g>`;}
  const q=pop(t,aw('hook','three')-0.1,0.3); if(q>0) h+=`<g opacity="${q}" transform="translate(490 210) scale(${0.6+0.4*eob(q)}) rotate(${Math.sin(t*20)*2*clamp(1-(t-aw('hook','three'))/0.6)})">${tag(0,0,'⚠️ HOUR 3 = WEIRDEST','#E5322D','#fff',-4,18)}</g>`;
  const s2=aw('hook','xray'); if(t>s2){const x2=lerp(-20,700,eio(clamp((t-s2)/1.0))); if(x2<660) h+=`<rect x="${x2-4}" y="0" width="8" height="360" fill="#7CFF6B" opacity=".85"/><rect x="${x2-40}" y="0" width="36" height="360" fill="#7CFF6B" opacity=".15"/>`;}
 }
 return h};
S.order=(t,ta)=>{let h=kitchenBG(255)+tray(170,300,320)+burger(170,236,0.72)+fries(62,268,0.62)+cup(282,244,0.6);
 const c=pop(t,aw('order','thousand')-0.3), na=pop(t,aw('order','sodium')), su=pop(t,aw('order','sugar')), ah=pop(t,aw('order','american'));
 let inner=hbar(20,58,250,0.5*eo(c),'CALORIES','1,000+ / 2,000','#FFB020')+hbar(20,104,250,0.65*eo(na),'SODIUM','~1,500 / 2,300 mg','#3E8EDE')+hbar(20,150,250,2.0*eo(su),'SUGAR (1 large soda)','70g+ / 36g','#E5322D',{max:1});
 inner+=`<g opacity="${ah}">${T(145,190,'AHA LIMIT: 36 g MEN · 25 g WOMEN',11,'#59607A',{w:800})}</g>`;
 h+=panel(342,58,290,205,'📋 ON YOUR TRAY',inner);
 const o3=pop(t,aw('order','one',1)-0.2), pt=pop(t,aw('order','portions'));
 if(o3>0&&pt<=0) h+=`<g opacity="${o3}"><rect width="640" height="360" fill="#0B1020" opacity=".7"/>${[0,1,2,3,4,5].map(i=>person(170+i*60,190,2.2,i%3===0?'#FFD84A':'#59607A')).join('')}${TX(320,280,'1 IN 3 U.S. ADULTS — EVERY DAY',24,'#fff')}${tag(320,312,'CDC NCHS, 2018','#fff','#0B1020',0,11)}</g>`;
 if(pt>0){const k=eo(pt); h+=`<g opacity="${pt}"><rect width="640" height="360" fill="#0B1020" opacity=".75"/>${panel(90,70,460,200,'🍽️ PORTION SIZE',`<ellipse cx="110" cy="130" rx="60" ry="14" fill="#E9EEF3" stroke="#AEB8C4"/>${burger(110,110,0.3)}${T(110,170,'1950s',16,'#59607A')}<ellipse cx="330" cy="140" rx="${110*k+20}" ry="${22*k+6}" fill="#E9EEF3" stroke="#AEB8C4"/>${burger(330,110,0.3+0.45*k)}${TX(330,185,'TODAY: 4× BIGGER',20,'#E5322D')}`)}${tag(320,292,'SOURCE: CDC','#fff','#0B1020',0,11)}</g>`;}
 return h};
S.brain=(t,ta)=>{let h=labBG(t)+body(150,190,0.95,t,'brain');
 const dp=pop(t,aw('brain','dopamine')-0.2,0.4);
 h+=`<g transform="translate(400 160)"><ellipse rx="${120+4*Math.sin(t*3)}" ry="90" fill="url(#glowY)" opacity="${0.4*dp}"/><g transform="scale(2.6)"><path d="M-40 0 Q-44 -36 0 -38 Q44 -36 40 0 Q44 28 18 32 Q0 38 -18 32 Q-44 28 -40 0Z" fill="url(#brainG)" stroke="#A84E64" stroke-width="1.2"/>${[...Array(9)].map((_,i)=>`<path d="M${-34+i*8} ${-26+6*rnd(i)} q6 8 0 16 q-6 8 2 16" stroke="#A84E64" stroke-width="1.1" fill="none"/>`).join('')}<path d="M0 -38 V34" stroke="#A84E64" stroke-width="1.4"/></g>`;
 for(let i=0;i<12;i++){const p=(t*0.8+rnd(i))%1; const a=rnd(i+4)*6.283; h+=`<circle cx="${Math.cos(a)*p*130}" cy="${Math.sin(a)*p*90}" r="${3+3*(1-p)}" fill="#FFD84A" opacity="${dp*(1-p)}"/>`;}
 h+=`</g><g opacity="${dp}">${tag(400,272,'⚡ DOPAMINE = REWARD','#FFD84A','#0B1020',-2,14)}</g>`;
 const tr=[['FAT','#FFB020'],['SALT','#fff'],['SUGAR','#FF7AB6']]; tr.forEach(([n,c],i)=>{const k=pop(t,A.brain.t0+0.3+i*0.25); h+=`<g opacity="${k*(1-pop(t,aw('brain','hyper')-0.3))}">${tag(400+(i-1)*110,70,n,c,'#0B1020',0,14)}</g>`;});
 const hp=pop(t,aw('brain','hyper')-0.2,0.4); if(hp>0){const k=eo(pop(t,aw('brain','sixty')-0.3,0.8)); h+=`<g opacity="${hp}"><rect x="250" y="50" width="390" height="240" fill="#0B1020" opacity=".55"/>${panel(270,54,350,230,'🍟 HYPER-PALATABLE FOODS',`<g transform="translate(110 130)"><circle r="70" fill="#E6EBF2"/><circle r="45" fill="none" stroke="#E5322D" stroke-width="50" stroke-dasharray="${282.7*0.62*k} 400" transform="rotate(-90)"/><circle r="45" fill="#fff"/>${TX(0,10,Math.round(62*k)+'%',30,'#E5322D',{sw:0})}</g>${T(260,110,'OF FOODS',15,'#0B1020')}${T(260,132,'IN THE U.S.',15,'#0B1020')}${T(260,154,'FOOD SUPPLY',15,'#0B1020')}${T(260,200,'Fazzino et al., 2019',11,'#59607A',{w:600})}`)}</g>`;}
 return h};
S.fries=(t,ta)=>{let h=kitchenBG(240);
 h+=`<g transform="translate(200 210)"><rect x="-150" y="-40" width="300" height="120" rx="12" fill="url(#steel)" stroke="#2E343C" stroke-width="3"/><rect x="-136" y="-30" width="272" height="60" rx="6" fill="url(#oil)"/>`;
 for(let i=0;i<30;i++){const p=(t*1.5+rnd(i))%1; h+=`<circle cx="${-130+260*rnd(i+3)}" cy="${-26+50*rnd(i+4)-p*10}" r="${2+3*rnd(i+5)}" fill="none" stroke="#FFF2C0" stroke-width="1.2" opacity="${1-p}"/>`;}
 const dk=clamp((t-aw('fries','darker')+0.6)/1.2)*(1-pop(t,aw('fries','oil')-0.2));
 h+=`<g transform="translate(0 -40)"><path d="M-110 -10 H110 L96 40 H-96Z" fill="none" stroke="#B9C1CE" stroke-width="3"/>${[...Array(12)].map((_,i)=>`<path d="M${-90+180*i/11} 30 L${-90+180*i/11} -10" stroke="#B9C1CE" stroke-width="1.5"/>`).join('')}${fries(0,70,0.95,dk,1)}</g><rect x="140" y="-80" width="16" height="120" rx="6" fill="#1C1C22"/></g>`;
 const ac=pop(t,aw('fries','acrylamide')-0.2,0.4); h+=`<g opacity="${ac}">${[0,1,2,3].map(i=>{const p=(t*0.6+i/4)%1;return `<g transform="translate(${120+80*i} ${150-p*80})" opacity="${1-p}"><circle r="7" fill="#E5322D"/><circle cx="12" cy="-4" r="5" fill="#3E8EDE"/><circle cx="-11" cy="-5" r="5" fill="#59607A"/><path d="M0 0 L12 -4 M0 0 L-11 -5" stroke="#fff" stroke-width="2"/></g>`}).join('')}${tag(200,94,'🧪 ACRYLAMIDE','#E5322D','#fff',-3,15)}</g>`;
 const ia=pop(t,aw('fries','probably')-0.3); const gy=pop(t,aw('fries','golden')-0.3);
 let inner=`<g opacity="${ia}">${T(130,62,'IARC: GROUP 2A',17,'#E5322D')}${T(130,82,'"probably carcinogenic"',12,'#59607A',{w:600})}</g><g opacity="${gy}"><rect x="20" y="100" width="100" height="70" rx="10" fill="#FFD36B" stroke="#0B1020" stroke-width="2"/>${T(70,145,'GOLDEN ✓',14,'#0B1020')}<rect x="140" y="100" width="100" height="70" rx="10" fill="#6E3A10" stroke="#0B1020" stroke-width="2"/>${T(190,145,'DARK ✗',14,'#fff')}${T(130,196,'FDA TIP: GOLDEN YELLOW',12,'#2FA866')}</g>`;
 h+=panel(372,58,260,214,'🍟 ACRYLAMIDE',inner);
 const fat=pop(t,aw('fries','fifteen')-0.2); h+=`<g opacity="${fat}" transform="translate(500 292)">${tag(0,0,'💧 ~15 g FAT / MEDIUM','#FFB020','#0B1020',-2,14)}</g>`;
 return h};
S.sugar=(t,ta)=>{let h=labBG(t);
 const lv=pop(t,aw('sugar','liver')-0.3,0.4), ft=pop(t,aw('sugar','fat')-0.2,0.6);
 h+=body(110,190,0.92,t,lv>0?'liver':(pop(t,aw('sugar','pancreas')-0.2)>0?'pancreas':'stomach'),{liverFat:ft});
 h+=cup(255,250,0.55)+cubes(205,300,17,pop(t,A.sugar.t0+0.3,1.2))+`<g>${tag(255,320,'≈17 SUGAR CUBES','#fff','#0B1020',0,11)}</g>`;
 const g=u=>u<0.35?0.15+0.8*Math.sin(u/0.35*1.57):0.95-0.55*(u-0.35)/0.65; const k=clamp((t-A.sugar.t0-0.3)/(A.sugar.t1-A.sugar.t0-3));
 let inner=curve(30,50,250,120,g,k,'#E5322D',{grid:1})+T(155,190,'TIME →',11,'#59607A')+T(14,110,'GLUCOSE',11,'#59607A',{a:'start'});
 const ins=pop(t,aw('sugar','insulin')-0.2); inner+=`<g opacity="${ins}">${[0,1,2].map(i=>`<g transform="translate(${130+i*40} ${80+Math.sin(t*3+i)*6})"><circle r="9" fill="#FFD84A" stroke="#0B1020" stroke-width="1.5"/><rect x="7" y="-2.5" width="16" height="5" fill="#FFD84A" stroke="#0B1020" stroke-width="1.5"/></g>`).join('')}${tag(220,66,'🔑 INSULIN','#FFD84A','#0B1020',0,11)}</g>`;
 h+=panel(340,58,292,214,'📈 BLOOD SUGAR',inner);
 if(ft>0) h+=`<g opacity="${ft}">${tag(110,300,'🫀 LIVER → FAT','#FFB020','#0B1020',-2,13)}</g>`;
 return h};
S.teeth=(t,ta)=>{let h=labBG(t);
 h+=`<g transform="translate(170 180) scale(1.25)"><path d="M-60 -60 Q-70 -90 -40 -96 Q-20 -100 0 -86 Q20 -100 40 -96 Q70 -90 60 -60 Q58 -20 46 0 Q40 40 30 80 Q22 96 14 70 Q8 40 0 30 Q-8 40 -14 70 Q-22 96 -30 80 Q-40 40 -46 0 Q-58 -20 -60 -60Z" fill="url(#tooth)" stroke="#9AA090" stroke-width="2"/><path d="M-40 -80 Q-46 -50 -38 -20" stroke="#fff" stroke-width="6" opacity=".7" fill="none" stroke-linecap="round"/>`;
 const ac=pop(t,aw('teeth','acid')-0.2,0.4);
 for(let i=0;i<7;i++){const x=-50+100*rnd(i+3), y=-96+8*Math.sin(t*3+i); h+=bact(x,y-10,'#9B59D0',t,i,0.9);}
 for(let i=0;i<10;i++){const p=(t*0.9+rnd(i+20))%1; h+=`<path d="M${-50+100*rnd(i+21)} ${-90+p*40} q3 5 0 8 q-3 -3 0 -8Z" fill="#9BFF6B" opacity="${ac*(1-p)}"/>`;}
 const soft=pop(t,aw('teeth','enamel')-0.2,0.6); h+=`<path d="M-56 -70 Q-60 -88 -38 -92 Q-10 -96 10 -88" stroke="#C9B87A" stroke-width="6" fill="none" opacity="${soft*0.8}" stroke-dasharray="4 4"/></g>`;
 const tm=pop(t,aw('teeth','twenty')-0.3); const sec=Math.max(0,1200-Math.round((t-aw('teeth','twenty'))*240));
 h+=`<g opacity="${tm}" transform="translate(170 300)">${tag(0,0,`⏱ ACID ATTACK ${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`,'#E5322D','#fff',0,14)}</g>`;
 const ph=pop(t,aw('teeth','lemon')-0.4,0.4); const items=[['🍋 LEMON',2.0,'#FFD84A'],['🥤 COLA',2.5,'#7A2A18'],['☕ COFFEE',5.0,'#6E4628'],['💧 WATER',7.0,'#3E8EDE']];
 let inner=`<defs><linearGradient id="phG" x1="0" x2="1"><stop offset="0" stop-color="#E5322D"/><stop offset=".5" stop-color="#FFD84A"/><stop offset="1" stop-color="#2FA866"/></linearGradient></defs><rect x="20" y="60" width="250" height="18" rx="9" fill="url(#phG)"/>`;
 for(let i=0;i<=7;i++) inner+=T(20+250*i/7,96,i,11,'#59607A');
 items.forEach(([n,v,c],i)=>{const kk=clamp(ph*4-i); const x=20+250*v/7; inner+=`<g opacity="${kk}"><path d="M${x} 78 V${116+i*22}" stroke="${c}" stroke-width="2"/><circle cx="${x}" cy="69" r="6" fill="#fff" stroke="${c}" stroke-width="3"/>${T(Math.min(x+6,200),120+i*22,n,12,'#0B1020',{a:'start'})}</g>`;});
 inner+=T(145,40+170,'pH SCALE (lower = more acidic)',10,'#59607A',{w:600});
 h+=panel(352,58,280,220,'🧪 HOW ACIDIC?',inner);
 return h};
S.salt=(t,ta)=>{let h=labBG(t);
 const th=pop(t,aw('salt','thirsty')-0.2), v=pop(t,aw('salt','relax')-0.4,0.8);
 h+=body(100,190,0.85,t,v>0?'vessels':'stomach');
 h+=`<g opacity="${1-v}">${salt(270,110,24,t)}<g transform="translate(270 190)" opacity="${th}"><path d="M-26 -50 L26 -50 L20 40 L-20 40Z" fill="url(#glassG)" stroke="#C9F1FF" stroke-width="2"/><path d="M-24 -20 L24 -20 L20 40 L-20 40Z" fill="#7FB9D6" opacity=".6"/>${tag(0,64,'💧 THIRSTY','#3E8EDE','#fff',0,12)}</g></g>`;
 if(v>0){const wid=lerp(0.78,0.62,eio(clamp((t-aw('salt','relax'))/1.2))); h+=`<g opacity="${v}">${vesselX(290,175,80,wid,t,1)}${tag(290,280,'🩸 BLOOD VESSEL','#E5322D','#fff',-2,13)}</g>`;}
 const ch=pop(t,aw('salt','thirty')-0.3);
 let inner=`${T(70,190,'BEFORE',13,'#59607A')}${T(200,190,'30 MIN',13,'#E5322D')}<rect x="40" y="${170-110}" width="60" height="110" rx="6" fill="#2FA866"/><rect x="170" y="${170-110*lerp(1,0.6,eo(ch))}" width="60" height="${110*lerp(1,0.6,eo(ch))}" rx="6" fill="#E5322D"/>${T(135,48,'HOW WELL VESSELS WIDEN',11,'#59607A',{w:800})}`;
 h+=`<g opacity="${clamp(ch*3)}">${panel(400,58,232,214,'🧂 ONE SALTY MEAL',inner)}</g>`;
 if(ch>0) h+=`<g opacity="${ch}">${tag(516,292,'Dickinson et al., 2011','#fff','#0B1020',0,10)}</g>`;
 return h};
S.fat=(t,ta)=>{let h=labBG(t);
 const cl=pop(t,aw('fat','cloudy')-0.3,0.6), vs=pop(t,aw('fat','classic')-0.2), st=pop(t,aw('fat','stomach')-0.2);
 const tube=(x,lab,c,cloud)=>`<g transform="translate(${x} 200)"><rect x="-24" y="-110" width="48" height="190" rx="22" fill="url(#glassG)" stroke="#C9F1FF" stroke-width="2.5"/><rect x="-20" y="-40" width="40" height="114" rx="18" fill="#B8323A"/><rect x="-20" y="-70" width="40" height="34" rx="6" fill="${c}" opacity="${0.4+0.6*cloud}"/><rect x="-28" y="-118" width="56" height="14" rx="4" fill="#59607A"/>${tag(0,104,lab,cloud>0.5?'#FFB020':'#2FA866','#0B1020',0,12)}</g>`;
 if(vs<=0||st>0){}
 if(st<=0){h+=tube(90,'BEFORE','#F4E8C8',0)+tube(190,'HOUR 3','#F6E7B8',cl); if(cl>0) h+=`<g opacity="${cl}">${tag(190,60,'☁️ CLOUDY!','#fff','#0B1020',-4,13)}</g>`;}
 else h+=body(140,190,0.92,t,'stomach',{full:1});
 const pk=u=>Math.exp(-Math.pow((u-0.4)/0.22,2)); const k=clamp((t-A.fat.t0-0.4)/4);
 let inner=curve(30,50,260,120,u=>0.15+0.8*pk(u),k,'#FFB020',{grid:1})+T(30,188,'0h',11,'#59607A')+T(134,188,'3–4h',12,'#E5322D')+T(290,188,'8h',11,'#59607A')+T(160,46,'BLOOD FATS (TRIGLYCERIDES)',10,'#59607A',{w:800});
 if(vs>0) inner+=`<g opacity="${vs}"><rect x="30" y="50" width="${260*0.5}" height="120" fill="#E5322D" opacity=".12"/>${T(95,70,'VESSELS WORSE',11,'#E5322D')}${T(95,84,'UP TO 4 HOURS',11,'#E5322D')}</g>`;
 h+=panel(318,58,314,214,'🩸 AFTER A FATTY MEAL',inner);
 if(vs>0) h+=`<g opacity="${vs}">${tag(475,292,'Vogel et al., 1997','#fff','#0B1020',0,10)}</g>`;
 return h};
S.crash=(t,ta)=>{const nih=pop(t,aw('crash','strict')-0.3,0.5); let h=nih>0.99?labBG(t):kitchenBG(260);
 if(nih<1){h+=`<g opacity="${1-nih}"><rect x="40" y="200" width="300" height="70" rx="20" fill="#59607A"/><rect x="30" y="170" width="60" height="100" rx="20" fill="#4A5068"/><g transform="translate(200 190)">${person(0,0,3,'#F6CFB2')}</g>${T(250,140,'Z z z',30,'#fff',{op:0.6+0.4*Math.sin(t*3)})}</g>`;
  const g=u=>u<0.3?0.2+0.7*Math.sin(u/0.3*1.57):0.9-0.85*Math.min(1,(u-0.3)/0.5)+0.1*Math.max(0,u-0.8); const k=clamp((t-A.crash.t0)/2.5);
  h+=`<g opacity="${1-nih}">${panel(372,58,260,214,'📉 SUGAR CRASH',curve(24,50,210,120,g,k,'#E5322D',{grid:1})+T(130,190,'HUNGRY AGAIN 😩',13,'#E5322D'))}</g>`;}
 if(nih>0){const kc=Math.round(500*eo(pop(t,aw('crash','five')-0.2,1.0))); const wg=pop(t,aw('crash','gained')-0.2);
  let inner=`<g transform="translate(90 110)"><ellipse rx="70" ry="18" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/>${burger(-16,-12,0.22)}${fries(30,-4,0.22)}${T(0,50,'ULTRA-PROCESSED',13,'#E5322D')}</g><g transform="translate(270 110)"><ellipse rx="70" ry="18" fill="#E9EEF3" stroke="#AEB8C4" stroke-width="2"/><circle cx="-20" cy="-10" r="12" fill="#3E7A2E"/><circle cx="6" cy="-14" r="12" fill="#F08A24"/><ellipse cx="28" cy="-8" rx="16" ry="9" fill="#C8A06A"/>${T(0,50,'UNPROCESSED',13,'#2FA866')}</g>`;
  inner+=`${T(180,196,'+'+kc+' kcal / DAY',30,'#E5322D')}<g opacity="${wg}">${tag(180,214,'⚖️ WEIGHT UP IN 2 WEEKS','#FFB020','#0B1020',0,12)}</g>`;
  h+=`<g opacity="${nih}">${panel(140,52,360,240,'🔬 NIH EXPERIMENT',inner+T(180,234,'Hall et al., Cell Metabolism, 2019',10,'#59607A',{w:600}))}</g>`;}
 return h};
S.gut=(t,ta)=>{let h=labBG(t);
 h+=`<g transform="translate(170 185)"><path d="M-120 -60 Q-140 60 -60 80 Q60 100 110 40 Q140 -20 80 -70 Q20 -100 -40 -80" fill="none" stroke="url(#gutG)" stroke-width="58" stroke-linecap="round"/><path d="M-120 -60 Q-140 60 -60 80 Q60 100 110 40 Q140 -20 80 -70 Q20 -100 -40 -80" fill="none" stroke="#A55A50" stroke-width="2" opacity=".5"/>`;
 const cols=['#2FA866','#3E8EDE','#9B59D0','#FFB020']; const hungry=pop(t,aw('gut','without')-0.2,0.6);
 for(let i=0;i<22;i++){const u=(rnd(i)+t*0.03)%1; const a=u*6.283; const x=Math.cos(a)*110*(0.9+0.1*rnd(i+3)), y=Math.sin(a)*70; h+=bact(x,y,hungry>0.5?'#59607A':cols[i%4],t,i,0.7);}
 h+=`</g>`; const ff=pop(t,aw('gut','short')-0.2); if(ff>0) for(let i=0;i<10;i++){const p=(t*0.7+rnd(i+40))%1; h+=`<circle cx="${80+180*rnd(i+41)}" cy="${150+60*rnd(i+42)-p*30}" r="3" fill="#FFD84A" opacity="${ff*(1-p)*(1-hungry)}"/>`;}
 const fb=pop(t,aw('gut','six')-0.3,0.6), dv=pop(t,aw('gut','twenty')-0.3,0.6), nt=pop(t,aw('gut','ninety')-0.3,0.6);
 let inner=`${T(30,64,'FIBER IN THIS MEAL',13,'#0B1020',{a:'start'})}<rect x="30" y="74" width="240" height="26" rx="13" fill="#E6EBF2"/><rect x="30" y="74" width="${240*6/28*eo(fb)}" height="26" rx="13" fill="#E5322D"/>${T(150,93,`${Math.round(6*eo(fb))} g / 28 g`,15,'#0B1020')}`;
 inner+=`<g opacity="${dv}">${T(150,122,'DAILY VALUE: 28 g (FDA)',11,'#59607A',{w:800})}</g><g opacity="${nt}"><g transform="translate(80 172)"><circle r="34" fill="#E6EBF2"/><circle r="22" fill="none" stroke="#E5322D" stroke-width="24" stroke-dasharray="${138*0.9*eo(nt)} 200" transform="rotate(-90)"/></g>${TX(200,170,'90%+',26,'#E5322D',{sw:0})}${T(200,192,"DON'T GET ENOUGH",11,'#0B1020')}</g>`;
 h+=panel(352,58,280,214,'🥦 FIBER',inner);
 return h};
S.sleep=(t,ta)=>{let h=`<rect width="640" height="360" fill="url(#night)"/><g transform="translate(560 70)"><circle r="26" fill="#FFF6D8"/><circle cx="10" cy="-6" r="24" fill="#0A1030"/></g>`;
 for(let i=0;i<20;i++) h+=`<circle cx="${640*rnd(i+5)}" cy="${120*rnd(i+6)}" r="1.2" fill="#fff" opacity="${0.4+0.4*Math.sin(t*2+i)}"/>`;
 const hb=pop(t,aw('sleep','heartburn')-0.4,0.5), cf=pop(t,aw('sleep','caffeine')-0.2,0.5);
 h+=body(130,190,0.9,t,'stomach',{full:1,acid:hb});
 if(hb>0) h+=`<g opacity="${hb}">${tag(130,300,'🔥 HEARTBURN','#E5322D','#fff',-2,13)}</g>`;
 if(cf<=0){const st=u=>[0.2,0.6,0.9,0.5,0.8,0.4,0.7,0.3,0.6,0.2][Math.floor(u*9.99)]; const lt=pop(t,aw('sleep','lighter')-0.3,0.8);
  let inner=''; for(let i=0;i<10;i++){const d=[0.2,0.7,0.9,0.5,0.85,0.4,0.75,0.3,0.6,0.2][i]*lerp(1,0.45,eo(lt)); inner+=`<rect x="${26+i*25}" y="60" width="22" height="${110*d}" rx="4" fill="${d>0.5?'#3E8EDE':'#9FD8FF'}"/>`;}
  inner+=T(145,190,'DEEP SLEEP ↓  WAKE-UPS ↑',13,'#E5322D');
  h+=panel(340,100,290,206,'😴 SLEEP DEPTH',inner)+`<g opacity="${lt}">${tag(486,320,'St-Onge et al., 2016','#fff','#0B1020',0,10)}</g>`;}
 else{const k=clamp((t-aw('sleep','five')+0.5)/1.5); let inner=curve(30,50,240,110,u=>1-0.5*Math.min(1,u/0.5)-0.25*Math.max(0,u-0.5)/0.5,k,'#6E4628',{grid:1})+T(150,186,'HALF GONE IN ~5 HOURS',12,'#6E4628')+`<g transform="translate(240 70)">${cup(0,0,0.18)}</g>`;
  h+=`<g opacity="${cf}">${panel(340,100,290,206,'☕ CAFFEINE ~80 mg',inner)}</g>`;}
 return h};
S.morning=(t,ta)=>{let h=`<rect width="640" height="360" fill="url(#dawn)"/><circle cx="560" cy="110" r="40" fill="#FFE9A8"/><rect x="0" y="270" width="640" height="90" fill="#C9D2DC"/>`;
 const kd=pop(t,aw('morning','kidneys')-0.2,0.5), dn=pop(t,aw('morning','handled')-0.3,0.6);
 const w=lerp(0,1.0,eo(pop(t,aw('morning','scale')-0.2,0.8)));
 h+=`<g transform="translate(180 250)" filter="url(#drop)"><rect x="-90" y="-20" width="180" height="40" rx="12" fill="url(#steel)" stroke="#2E343C" stroke-width="2"/><rect x="-46" y="-12" width="92" height="22" rx="4" fill="#101418"/><text x="0" y="5" text-anchor="middle" font-family="DejaVu Sans Mono,monospace" font-weight="700" font-size="16" fill="${dn>0?'#7CFF6B':'#FFB020'}">${(170+w*1.4).toFixed(1)} lb</text></g>`;
 h+=`<g opacity="${pop(t,aw('morning','water')-0.2)}">${tag(180,200,'💧 MOSTLY WATER','#3E8EDE','#fff',-3,14)}</g>`;
 if(kd>0) h+=`<g opacity="${kd}"><rect x="320" y="40" width="320" height="270" fill="#0B1020" opacity=".8"/>${body(470,175,0.8,t,'kidneys')}${tag(470,300,'🫘 KIDNEYS: NIGHT SHIFT','#FFD84A','#0B1020',0,12)}</g>`;
 if(dn>0) h+=`<g opacity="${dn}"><rect x="300" y="60" width="320" height="200" rx="14" fill="#fff" stroke="#0B1020" stroke-width="3"/>${['BLOOD FATS','VESSELS','BLOOD SUGAR'].map((n,i)=>`${T(330,105+i*50,n,15,'#0B1020',{a:'start'})}${tag(560,100+i*50,'✓ NORMAL','#2FA866','#fff',0,12)}`).join('')}</g>`;
 return h};
S.habit=(t,ta)=>{let h=labBG(t);
 const yr=Math.min(15,Math.round(15*eo(clamp((t-A.habit.t0-0.4)/3)))); const tw=pop(t,aw('habit','ten')-0.3,0.6), ir=pop(t,aw('habit','insulin')-0.2,0.6);
 h+=`<g transform="translate(150 70)">${tag(0,0,'📅 YEAR '+yr,'#fff','#0B1020',0,16)}</g>`;
 h+=body(90,200,0.62,t,null)+`<g transform="translate(230 200) scale(${1+0.22*eo(tw)} 1) translate(-230 -200)">${body(230,200,0.62,t,ir>0?'pancreas':null)}</g>`+`<g transform="translate(90 304)">${tag(0,0,'< 1× / WEEK','#2FA866','#fff',0,11)}</g><g transform="translate(230 304)">${tag(0,0,'> 2× / WEEK','#E5322D','#fff',0,11)}</g>`;
 let inner=`${T(30,70,'EXTRA WEIGHT',13,'#0B1020',{a:'start'})}<rect x="30" y="80" width="${230*eo(tw)}" height="26" rx="13" fill="#FFB020"/>${T(145,99,tw>0.5?'+10 LBS (~4.5 kg)':'',15,'#0B1020')}`;
 inner+=`${T(30,140,'INSULIN RESISTANCE',13,'#0B1020',{a:'start'})}<rect x="30" y="150" width="${115}" height="22" rx="11" fill="#9FD8FF"/><rect x="30" y="180" width="${230*eo(ir)}" height="22" rx="11" fill="#E5322D"/>${T(145,196,ir>0.5?'2× INCREASE':'',14,'#fff')}`;
 h+=panel(330,58,302,224,'📊 15 YEARS · CARDIA STUDY',inner)+tag(481,300,'Pereira et al., The Lancet, 2005','#fff','#0B1020',0,10);
 return h};
S.burn=(t,ta)=>{let h=kitchenBG(270);
 const ph=t*6; h+=`<g transform="translate(0 ${Math.abs(Math.sin(ph))*-5})">${body(160,200,0.7,t,'heart')}</g>`;
 const k=clamp((t-aw('burn','four')+1.2)/1.6); const mins=Math.round(230*eo(k));
 h+=`<g transform="translate(160 90)">${tag(0,0,`⏱ ${Math.floor(mins/60)}:${String(mins%60).padStart(2,'0')} WALKING`,'#0B1020','#FFD84A',0,15)}</g>`;
 const c0=pop(t,aw('burn','one')-0.3,0.6);
 let inner=`${TX(145,90,Math.round(130*eo(c0))+' kcal',34,'#2FA866',{sw:0})}${T(145,112,'PER 30 MIN BRISK WALK',11,'#59607A',{w:800})}<g opacity="${k}"><path d="M30 130 H260" stroke="#E6EBF2" stroke-width="2"/>${TX(145,166,'≈ 4 HOURS',30,'#E5322D',{sw:0})}${T(145,188,'TO BURN ~1,000 kcal',11,'#59607A',{w:800})}</g>`;
 h+=panel(340,58,290,214,'🔥 BURN IT OFF?',inner)+tag(485,292,'Harvard Health Publishing','#fff','#0B1020',0,10);
 return h};
S.rules=(t,ta)=>{let h=kitchenBG(270);
 const r=[pop(t,aw('rules','one')-0.2),pop(t,aw('rules','two')-0.2),pop(t,aw('rules','three')-0.2)];
 const card=(x,i,title,ill)=>`<g opacity="${r[i]}" transform="translate(${x} ${180+20*(1-eo(r[i]))})" filter="url(#drop)"><rect x="-92" y="-110" width="184" height="210" rx="16" fill="#fff" stroke="#0B1020" stroke-width="3"/><rect x="-92" y="-110" width="184" height="34" rx="16" fill="#2FA866"/><rect x="-92" y="-92" width="184" height="16" fill="#2FA866"/>${T(0,-86,'RULE '+(i+1),15,'#fff')}${ill}${T(0,86,title,13,'#0B1020')}</g>`;
 const water=`<g transform="translate(-36 10)">${cup(0,0,0.32)}</g><path d="M-6 0 H10 m-6 -6 l6 6 l-6 6" stroke="#0B1020" stroke-width="3" fill="none"/><g transform="translate(44 10)"><path d="M-18 -40 L18 -40 L14 36 L-14 36Z" fill="url(#glassG)" stroke="#7FB9D6" stroke-width="2"/><path d="M-16 -20 L16 -20 L14 36 L-14 36Z" fill="#9FD8FF" opacity=".7"/></g>`;
 const small=`<g transform="translate(-40 30)">${fries(0,0,0.38)}</g><g transform="translate(36 22)"><ellipse rx="38" ry="12" fill="#E9EEF3" stroke="#AEB8C4"/>${[0,1,2,3].map(i=>`<circle cx="${-20+13*i}" cy="${-6-4*rnd(i)}" r="9" fill="${['#3E7A2E','#7FB24A','#E5322D','#F08A24'][i]}"/>`).join('')}</g>`;
 const walk=`<g transform="translate(0 0)">${curve(-70,-60,140,90,u=>0.2+0.7*Math.exp(-Math.pow((u-0.35)/0.18,2)),1,'#E5322D')}${curve(-70,-60,140,90,u=>0.2+0.35*Math.exp(-Math.pow((u-0.35)/0.22,2)),r[2],'#2FA866')}</g>${T(0,56,'🚶 10–15 MIN',14,'#2FA866')}`;
 h+=card(120,0,'SODA → WATER',water)+card(320,1,'SMALL FRIES / SALAD',small)+card(520,2,'WALK AFTER EATING',walk);
 h+=`<g opacity="${r[2]}">${tag(520,304,'Buffey et al., 2022','#fff','#0B1020',0,10)}</g>`;
 return h};
S.end=(t,ta)=>{let h=kitchenBG(250)+tray(320,290,440)+burger(320,232,1.0)+fries(166,260,0.9)+cup(470,236,0.86)+`<rect width="640" height="360" fill="#0B1020" opacity="${0.35+0.45*pop(t,aw('end','hit')-0.3)}"/>`;
 const sf=pop(t,aw('end','send')-0.2)*(1-pop(t,aw('end','hit')-0.3)); h+=`<g opacity="${sf}">${tag(320,90,'📲 SEND TO THE "JUST ONE BURGER" FRIEND','#FFD84A','#0B1020',-2,15)}</g>`;
 return h};
// ---------------- main ----------------
function drawBar(t,act){
 const bar=$('#lsbar'); bar.style.opacity=(act==='end'&&t>aw('end','hit')-0.5)?0:1;
 const tl=0.55, tsb=1.25; const L=$('#mlike'), S2=$('#msub'), cur=$('#mcur');
 const pulse=k=>1+0.22*Math.sin(Math.PI*clamp(k));
 const beat=t>2?pulse((t%7)/0.35):1, beat2=t>2?pulse(((t+0.4)%7)/0.35):1;
 L.style.transform=`scale(${(t<tl+0.3?pulse((t-tl)/0.3):1)*beat})`; S2.style.transform=`scale(${(t<tsb+0.3?pulse((t-tsb)/0.3):1)*beat2})`;
 const liked=t>=tl; L.style.background=liked?'#3E8EDE':'#fff'; L.style.color=liked?'#fff':'#0B1020';
 $('#bell').style.transform=`rotate(${Math.sin(t*18)*18*Math.max(0,1-((t%7)/0.8))}deg)`;
 let x=null,y=null; if(t<2.2){const a=[560,120], b=[548,18], c=[600,18]; if(t<tl){const k=eio(clamp(t/tl));x=lerp(a[0],b[0],k);y=lerp(a[1],b[1],k);} else if(t<tsb){const k=eio(clamp((t-tl-0.15)/(tsb-tl-0.15)));x=lerp(b[0],c[0],k);y=lerp(b[1],c[1],k);} else {const k=eio(clamp((t-tsb-0.3)/0.5));x=lerp(c[0],640,k);y=lerp(c[1],120,k);} cur.style.opacity=t<tsb+0.6?1:clamp(1-(t-tsb-0.6)/0.2);} else cur.style.opacity=0;
 if(x!==null){cur.style.left=x+'px'; cur.style.top=y+'px';}
}
function draw(t){
 const si=Math.max(0,D.scenes.findIndex(s=>t>=s.t0&&t<s.t1)), s=D.scenes[si]||D.scenes[D.scenes.length-1], act=s.act, a=A[act], ta=t-a.t0;
 $('#L').innerHTML=(S[act]||S.hook)(t,ta);
 const kick=Math.exp(-ta*3.5)*((Object.keys(A).indexOf(act))%2?1:-1)*5; const zk=1+0.02*clamp(ta/6)+0.03*Math.exp(-ta*7);
 $('#v').style.transform=`perspective(900px) rotateY(${kick+Math.sin(t*0.4)*2}deg) rotateX(${Math.sin(t*0.3)*1.2}deg) scale(${zk})`;
 const h=$('#head'), hd=D.cover&&D.coverTitle?D.coverTitle:HEAD[act]||''; if(h.dataset.a!=act+(D.cover?'c':'')){h.dataset.a=act+(D.cover?'c':''); h.innerHTML=hd.replace(/\*\*([^*]+)\*\*/g,'<b class="r">$1</b>').replace(/\*([^*]+)\*/g,'<b>$1</b>');}
 const hk=clamp(ta/0.3); h.style.opacity=hd?clamp(hk*3)*(act==='end'?0:1):0; h.style.transform=`scale(${(0.6+0.4*eob(hk))*(1+0.02*Math.sin(t*4))}) rotate(${-2+2*hk+Math.sin(t*2)*1}deg)`;
 if(D.cover){h.style.opacity=1;h.style.transform='none';}
 $('#clock').textContent='⏱ '+(CLOCK[act]||''); $('#clock').style.opacity=act==='end'||D.cover?0:1;
 // subtitles (3-word chunks)
 const ws=s.words; let ci=0; const ch=[]; for(let i=0;i<ws.length;i+=4) ch.push(ws.slice(i,i+4));
 for(let i=0;i<ch.length;i++) if(t>=ch[i][0].t-0.08) ci=i;
 const last=ws[ws.length-1]; const subOn=!(last&&t>last.t+0.9);
 const cur=ch[ci]||[]; const sub=$('#sub'); sub.style.opacity=subOn&&!D.cover?1:0;
 sub.innerHTML=cur.map(w=>{const p=clamp((t-w.t)/0.12);return `<span class="${w.e?'e':''}" style="opacity:${0.35+0.65*p};transform:scale(${t>=w.t?1+0.12*(1-p):1})">${w.w}${w.p||''}</span>`}).join(' ');
 // chapter card in the gap before next act
 const nx=D.scenes[si+1]; let cardK=0; if(nx&&nx.act!==act&&CHAP[nx.act]&&CHAP[nx.act][0]&&last){const g0=last.t+0.5, g1=s.t1; if(t>g0){cardK=Math.min(clamp((t-g0)/0.25),clamp((g1-t)/0.25)); $('#ck').textContent='CHAPTER '+(Object.keys(A).indexOf(nx.act)); $('#cn').textContent=CHAP[nx.act][0]; $('#cs').textContent=CHAP[nx.act][1];}}
 const cd=$('#card'); cd.style.opacity=D.cover?0:cardK; cd.style.transform=`scale(${1+0.06*(1-cardK)})`;
 // end
 const endOn=act==='end'&&t>aw('end','hit')-0.4; const ek=endOn?clamp((t-aw('end','hit')+0.4)/0.35):0; $('#end').style.opacity=ek; $('#disc').style.opacity=ek;
 if(endOn){const tl=aw('end','like'), tsb=aw('end','subscribe'); const cu=$('#cursor'); cu.style.opacity=ek;
  const tgt=t<tsb-0.35?[230,170]:[400,170], from=t<tsb-0.35?[330,300]:[230,170]; const mk=eio(clamp((t-(t<tsb-0.35?tl-0.6:tsb-0.6))/0.5)); cu.style.left=lerp(from[0],tgt[0],mk)+'px'; cu.style.top=lerp(from[1],tgt[1],mk)+'px';
  const pl=clamp((t-tl)/0.25), ps=clamp((t-tsb)/0.25);
  $('#like').style.transform=`scale(${t>=tl?1+0.18*Math.sin(Math.PI*pl):1})`; $('#like').style.background=t>=tl?'#3E8EDE':'#fff'; $('#like').style.color=t>=tl?'#fff':'#0B1020';
  $('#subs').style.transform=`scale(${(t>=tsb?1+0.18*Math.sin(Math.PI*ps):1)*(1.08+0.05*Math.sin(t*10))})`; $('#subs').textContent=t>=tsb?'SUBSCRIBED ✓':'SUBSCRIBE 🔔'; $('#subs').style.background=t>=tsb?'#59607A':'#E5322D';
 } else $('#cursor').style.opacity=0;
 $('#flash').style.opacity=act==='hook'?0.7*(1-clamp(ta/0.15)):0.25*(1-clamp(ta/0.12));
 drawBar(t,act);
 if(D.cover){$('#lsbar').style.opacity=0;$('#mcur').style.opacity=0;}
}
window.setup=setup; window.draw=draw;
