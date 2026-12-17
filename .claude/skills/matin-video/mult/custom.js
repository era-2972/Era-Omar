// custom.js — жоспардағы "els" тізімінен карточка құрастыру (кез келген тақырыпқа).
// Әр элемент: {"k": түрі, "x":..,"y":.., "at": сөз немесе сан (сахна басынан сек), "rot":.., "anim": pop|row|slide|fade|btn|tap|q}
// Түрлері: room, meter, count, pill, stk, ic, stamp, clock, stages, bars, thermo, list
(function(){
const INK='#1d1d2b';
const I=(b,s=34,vb=40)=>`<svg width="${s}" height="${s}" viewBox="0 0 ${vb} ${vb}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
const ICX={
 co2:s=>I(`<circle cx="20" cy="20" r="8" fill="#3a3a48"/><circle cx="7" cy="20" r="5.5" fill="#E5322D"/><circle cx="33" cy="20" r="5.5" fill="#E5322D"/><path d="M12.5 18 H12 M27.5 18 H28" fill="none"/>`,s),
 brain:s=>I(`<path d="M20 8 C14 4 6 8 8 15 C3 18 4 26 9 27 C10 33 17 34 20 30 C23 34 30 33 31 27 C36 26 37 18 32 15 C34 8 26 4 20 8Z" fill="#F7A8B8"/><path d="M20 9 V30 M13 15 Q16 18 13 21 M27 15 Q24 18 27 21" fill="none" stroke-width="2.2"/>`,s),
 moon:s=>I(`<path d="M26 5 A14 14 0 1 0 35 26 A11 11 0 1 1 26 5Z" fill="#F7C948"/>`,s),
 zzz:s=>I(`<path d="M6 10 H16 L6 22 H16 M20 6 H28 L20 16 H28 M30 20 H36 L30 28 H36" fill="none" stroke="#3E8EDE" stroke-width="3.2"/>`,s),
 virus:s=>I(`<circle cx="20" cy="20" r="10" fill="#7BC96F"/><path d="M20 4 V10 M20 30 V36 M4 20 H10 M30 20 H36 M8.7 8.7 L13 13 M27 27 L31.3 31.3 M8.7 31.3 L13 27 M27 13 L31.3 8.7" fill="none"/><circle cx="17" cy="18" r="2" fill="${INK}" stroke="none"/><circle cx="24" cy="23" r="2.4" fill="${INK}" stroke="none"/>`,s),
 plant:s=>I(`<path d="M11 26 H29 L26 37 H14Z" fill="#E07B4F"/><path d="M20 26 V14 M20 18 C12 18 9 11 10 7 C16 7 20 11 20 18 M20 15 C27 15 31 9 30 5 C24 5 20 9 20 15" fill="#4CAF6A"/>`,s),
 purifier:s=>I(`<rect x="10" y="4" width="20" height="32" rx="5" fill="#fff"/><path d="M14 11 H26 M14 15 H26 M14 19 H26" fill="none" stroke-width="2"/><circle cx="20" cy="28" r="3" fill="#5CE1E6"/>`,s),
 fan:s=>I(`<circle cx="20" cy="18" r="14" fill="#fff"/><path d="M20 18 C20 10 26 8 27 12 C28 16 22 17 20 18 C26 22 24 28 20 27 C16 26 18 20 20 18 C13 20 10 15 13 12 C16 10 19 14 20 18Z" fill="#9FD3F7"/><path d="M14 36 H26 M20 32 V36" fill="none"/>`,s),
 blanket:s=>I(`<path d="M5 12 Q20 6 35 12 V32 Q20 26 5 32Z" fill="#D8453F"/><path d="M12 10 V30 M20 8.5 V28 M28 10 V30 M5 19 Q20 13 35 19 M5 26 Q20 20 35 26" fill="none" stroke="#fff" stroke-width="1.6" opacity=".8"/>`,s),
 lock:s=>I(`<rect x="9" y="17" width="22" height="18" rx="4" fill="#F7C948"/><path d="M14 17 V12 A6 6 0 0 1 26 12 V17" fill="none"/><circle cx="20" cy="25" r="2.4" fill="${INK}" stroke="none"/>`,s),
 monitor:s=>I(`<rect x="4" y="8" width="32" height="24" rx="5" fill="#fff"/><rect x="8" y="12" width="24" height="12" rx="2" fill="#1d2a4a"/><path d="M11 18 H15 M18 18 H29" stroke="#4ADE80" stroke-width="3"/><circle cx="12" cy="28" r="1.8" fill="#E5322D" stroke="none"/>`,s),
 alarm:s=>I(`<circle cx="20" cy="22" r="12" fill="#fff"/><path d="M20 15 V22 L25 25" fill="none"/><path d="M6 9 L11 5 M34 9 L29 5" fill="none" stroke-width="3.2"/><path d="M12 33 L10 36 M28 33 L30 36" fill="none"/>`,s),
 head:s=>I(`<circle cx="20" cy="22" r="13" fill="#F6C9A0"/><path d="M14 22 Q15 20 17 22 M23 22 Q24 20 26 22 M16 29 Q20 26 24 29" fill="none" stroke-width="2.2"/><path d="M8 8 L11 13 M32 8 L29 13 M20 3 V8" stroke="#E5322D" stroke-width="3" fill="none"/>`,s),
 dog:s=>I(`<ellipse cx="20" cy="22" rx="11" ry="10" fill="#C98B4F"/><path d="M9 14 Q4 20 8 27 L12 20Z M31 14 Q36 20 32 27 L28 20Z" fill="#8A5A2B"/><circle cx="16" cy="20" r="1.8" fill="${INK}" stroke="none"/><circle cx="24" cy="20" r="1.8" fill="${INK}" stroke="none"/><ellipse cx="20" cy="26" rx="3" ry="2.2" fill="${INK}"/>`,s),
 heart:s=>I(`<path d="M20 34 C8 25 4 18 8 12 C12 7 18 9 20 14 C22 9 28 7 32 12 C36 18 32 25 20 34Z" fill="#E5322D"/>`,s),
 bolt:s=>I(`<path d="M23 3 L9 23 H19 L16 37 L31 15 H21Z" fill="#F7C948"/>`,s),
 save:s=>I(`<path d="M10 4 H30 V36 L20 28 L10 36Z" fill="#4ADE80"/>`,s),
 cal:s=>I(`<rect x="5" y="8" width="30" height="27" rx="4" fill="#fff"/><path d="M5 15 H35" fill="none"/><rect x="5" y="8" width="30" height="7" fill="#E5322D"/><path d="M12 4 V11 M28 4 V11" fill="none"/><text x="20" y="31" font-family="MS" font-weight="900" font-size="14" text-anchor="middle" fill="${INK}" stroke="none">7</text>`,s),
 window:s=>I(`<rect x="6" y="4" width="28" height="32" rx="2" fill="#1d2a4a"/><path d="M20 4 V36 M6 20 H34" fill="none"/><circle cx="13" cy="11" r="1.2" fill="#fff" stroke="none"/><circle cx="27" cy="27" r="1.2" fill="#fff" stroke="none"/>`,s),
 wind:s=>I(`<path d="M4 14 H24 A5 5 0 1 0 19 9 M4 22 H32 A5 5 0 1 1 27 27 M4 30 H18" fill="none" stroke="#3E8EDE" stroke-width="3.2"/>`,s),
 coffee:s=>I(`<path d="M8 14 H28 V30 A6 6 0 0 1 22 36 H14 A6 6 0 0 1 8 30Z" fill="#fff"/><path d="M28 18 H31 A4 4 0 0 1 31 26 H28" fill="none"/><path d="M14 4 Q12 7 14 10 M20 4 Q18 7 20 10" fill="none" stroke-width="2"/><rect x="11" y="17" width="14" height="5" fill="#8A5A2B" stroke="none"/>`,s),
 phone:s=>I(`<rect x="11" y="3" width="18" height="34" rx="4" fill="#fff"/><rect x="14" y="8" width="12" height="22" rx="1" fill="#3E8EDE"/>`,s),
 brief:s=>I(`<rect x="5" y="13" width="30" height="21" rx="3" fill="#8A5A2B"/><path d="M15 13 V9 H25 V13 M5 21 H35" fill="none"/>`,s),
 lungs:s=>I(`<path d="M20 5 V18 M20 16 L14 21 M20 16 L26 21" fill="none"/><path d="M15 12 C8 12 5 22 6 32 C6 35 13 35 16 32 L17 18Z M25 12 C32 12 35 22 34 32 C34 35 27 35 24 32 L23 18Z" fill="#F7A8B8"/>`,s),
 thermo:s=>I(`<path d="M16 6 A4 4 0 0 1 24 6 V24 A8 8 0 1 1 16 24Z" fill="#fff"/><circle cx="20" cy="30" r="5" fill="#3E8EDE" stroke="none"/><rect x="18.5" y="14" width="3" height="14" fill="#3E8EDE" stroke="none"/>`,s),
 flask:s=>I(`<path d="M15 4 H25 M17 4 V15 L7 33 A2.5 2.5 0 0 0 9 36 H31 A2.5 2.5 0 0 0 33 33 L23 15 V4" fill="#fff"/><path d="M11 27 H29 L32 34 H8Z" fill="#9FD3F7" stroke="none"/>`,s),
 eye:s=>I(`<path d="M3 20 Q20 5 37 20 Q20 35 3 20Z" fill="#fff"/><circle cx="20" cy="20" r="6" fill="#3E8EDE"/><path d="M6 34 L34 6" stroke="#E5322D" stroke-width="3.5"/>`,s),
 nose:s=>I(`<path d="M18 5 C18 15 10 22 12 28 C14 33 26 33 28 28 C29 25 25 23 22 25" fill="#F6C9A0"/><path d="M6 34 L34 6" stroke="#E5322D" stroke-width="3.5"/>`,s),
 bed:s=>I(`<path d="M4 30 V12 M4 22 H36 V30 M36 22 V18 H14 V22" fill="none"/><rect x="6" y="15" width="8" height="7" rx="2" fill="#fff"/><path d="M14 18 H36 V24 H14Z" fill="#D8453F"/>`,s),
 noise:s=>I(`<path d="M5 15 H11 L19 8 V32 L11 25 H5Z" fill="#fff"/><path d="M25 13 Q29 20 25 27 M29 9 Q36 20 29 31" fill="none" stroke="#E5322D"/>`,s),
 pollen:s=>I(`<circle cx="14" cy="14" r="5" fill="#F7C948"/><circle cx="27" cy="20" r="4" fill="#F7C948"/><circle cx="16" cy="29" r="4.5" fill="#F7C948"/><path d="M14 9 V8 M9 14 H8 M27 16 V15 M31 20 H32" fill="none"/>`,s),
 kid:s=>I(`<circle cx="20" cy="13" r="8" fill="#F6C9A0"/><path d="M8 37 C8 26 32 26 32 37Z" fill="#3E8EDE"/><circle cx="17" cy="13" r="1.4" fill="${INK}" stroke="none"/><circle cx="23" cy="13" r="1.4" fill="${INK}" stroke="none"/>`,s),
 dollar:s=>I(`<circle cx="20" cy="20" r="15" fill="#4ADE80"/><text x="20" y="27" font-family="MS" font-weight="900" font-size="20" text-anchor="middle" fill="${INK}" stroke="none">$</text>`,s),
 sun:s=>I(`<circle cx="20" cy="20" r="8" fill="#F7C948"/><path d="M20 4 V8 M20 32 V36 M4 20 H8 M32 20 H36 M8.7 8.7 L11.5 11.5 M28.5 28.5 L31.3 31.3 M8.7 31.3 L11.5 28.5 M28.5 11.5 L31.3 8.7" fill="none"/>`,s),
 snow:s=>I(`<path d="M20 4 V36 M6 12 L34 28 M6 28 L34 12 M16 6 L20 10 L24 6 M16 34 L20 30 L24 34" fill="none" stroke="#3E8EDE" stroke-width="3"/>`,s),
 couple:s=>I(`<circle cx="13" cy="14" r="6" fill="#F6C9A0"/><circle cx="27" cy="14" r="6" fill="#E8B48A"/><path d="M3 36 C3 24 23 24 23 36Z" fill="#6A4BD6"/><path d="M17 36 C17 24 37 24 37 36Z" fill="#E5322D"/>`,s),
 check:s=>I(`<circle cx="20" cy="20" r="16" fill="#2FA866"/><path d="M12 20.5 L18 26 L28 14" fill="none" stroke="#fff" stroke-width="4"/>`,s),
 cross:s=>I(`<circle cx="20" cy="20" r="16" fill="#E5322D"/><path d="M13 13 L27 27 M27 13 L13 27" fill="none" stroke="#fff" stroke-width="4"/>`,s),
 arrowup:s=>I(`<path d="M20 4 L34 20 H25 V36 H15 V20 H6Z" fill="#E5322D"/>`,s),
 arrowdn:s=>I(`<path d="M20 36 L34 20 H25 V4 H15 V20 H6Z" fill="#2FA866"/>`,s),
 skull:s=>I(`<path d="M20 4 C9 4 5 12 6 20 C7 25 10 26 12 27 V33 H28 V27 C30 26 33 25 34 20 C35 12 31 4 20 4Z" fill="#fff"/><circle cx="14.5" cy="18" r="4" fill="${INK}"/><circle cx="25.5" cy="18" r="4" fill="${INK}"/><path d="M20 22 L18 26 H22Z M16 33 V29 M20 33 V29 M24 33 V29" fill="${INK}" stroke-width="2"/>`,s),
};
window.ICX=ICX;

// ---------- isometric 3D bedroom
function roomSVG(o,id){
 const win=o.win||'closed', door=o.door||'closed';
 return `<svg id="${id}" width="${240*(o.s||1)}" height="${172*(o.s||1)}" viewBox="0 0 240 172" style="overflow:visible" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">
 <defs>
  <linearGradient id="${id}wl" x1="0" x2="1"><stop offset="0" stop-color="#F3D7B4"/><stop offset="1" stop-color="#FBE6CC"/></linearGradient>
  <linearGradient id="${id}wr" x1="0" x2="1"><stop offset="0" stop-color="#E6BE92"/><stop offset="1" stop-color="#D9AC7E"/></linearGradient>
  <linearGradient id="${id}fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B0794C"/><stop offset="1" stop-color="#8E5C36"/></linearGradient>
  <radialGradient id="${id}lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7A3" stop-opacity=".85"/><stop offset="1" stop-color="#FFE7A3" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}hz" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF5A3C" stop-opacity=".75"/><stop offset=".6" stop-color="#FF7A3C" stop-opacity=".35"/><stop offset="1" stop-color="#FF7A3C" stop-opacity="0"/></radialGradient>
  <clipPath id="${id}cl"><path d="M8 44 L120 12 L232 44 L232 124 L120 166 L8 124Z"/></clipPath>
 </defs>
 <path d="M14 136 L120 176 L232 132" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="10"/>
 <path d="M8 44 L120 12 L120 92 L8 124Z" fill="url(#${id}wl)"/>
 <path d="M120 12 L232 44 L232 124 L120 92Z" fill="url(#${id}wr)"/>
 <path d="M8 124 L120 92 L232 124 L120 166Z" fill="url(#${id}fl)"/>
 <path d="M30 118 L120 92 M52 112 L142 138 M64 128 L176 96 M98 146 L200 116" fill="none" stroke="#7A4E2C" stroke-width="1" opacity=".5"/>
 <!-- window on left wall -->
 <g id="${id}win">
  <path d="M30 52 L80 38 L80 82 L30 96Z" fill="#1d2a4a"/>
  <circle cx="44" cy="62" r="1.3" fill="#fff" stroke="none"/><circle cx="66" cy="50" r="1.1" fill="#fff" stroke="none"/><circle cx="58" cy="72" r="1" fill="#fff" stroke="none"/>
  <path d="M68 46 A6 6 0 1 0 74 55 A4.6 4.6 0 1 1 68 46Z" fill="#F7C948" stroke="none"/>
  ${win==='closed'?`<path d="M55 45 L55 89 M30 74 L80 60" fill="none" stroke-width="3"/>`:
   win==='crack'?`<path d="M55 45 L55 89 M30 74 L80 60" fill="none" stroke-width="3"/><path d="M55 45 L80 38 L80 82 L55 89Z" fill="#9FD3F7" fill-opacity=".35"/><path d="M80 38 L86 41 L86 85 L80 82Z" fill="#fff"/>`:
   `<path d="M80 38 L104 50 L104 94 L80 82Z" fill="#9FD3F7" fill-opacity=".55"/><path d="M92 44 L92 88" fill="none"/>`}
  <path d="M30 52 L80 38 L80 82 L30 96Z" fill="none" stroke-width="3.2"/>
  <path d="M27 99 L83 83 L86 86 L30 102Z" fill="#fff"/>
 </g>
 <!-- radiator -->
 <g id="${id}rad"><path d="M36 104 L74 93 L74 110 L36 121Z" fill="#fff"/><path d="M42 102 V119 M48 100 V117 M54 98.5 V115.5 M60 97 V114 M66 95 V112" fill="none" stroke-width="1.4"/></g>
 <!-- door on right wall -->
 ${door==='closed'?`<path d="M178 52 L206 60 L206 114 L178 106Z" fill="#B5784A"/><circle cx="200" cy="88" r="2" fill="#F7C948"/>`:
   `<path d="M178 52 L206 60 L206 114 L178 106Z" fill="#2a2440"/><path d="M178 52 L160 62 L160 116 L178 106Z" fill="#B5784A"/>`}
 <!-- picture + shelf -->
 <path d="M140 34 L164 41 L164 60 L140 53Z" fill="#9FD3F7"/><path d="M144 50 L150 44 L156 52 L160 48 L162 56Z" fill="#4CAF6A" stroke-width="1.4"/>
 <ellipse cx="150" cy="96" rx="44" ry="30" fill="url(#${id}lamp)" stroke="none"/>
 <!-- nightstand + lamp -->
 <g><path d="M150 100 L166 104 L166 120 L150 116Z" fill="#E6BE92"/><path d="M166 104 L178 100 L178 116 L166 120Z" fill="#C79A6C"/><path d="M150 100 L162 96 L178 100 L166 104Z" fill="#F3D7B4"/>
  <path d="M162 99 V88" fill="none"/><path d="M155 88 L169 88 L166 80 L158 80Z" fill="#F7C948"/>
  ${o.monitor?`<g id="${id}mon"><path d="M145 101 L153 103 L153 110 L145 108Z" fill="#1d2a4a" stroke-width="1.6"/></g>`:''}
 </g>
 <!-- bed -->
 <g id="${id}bed">
  <path d="M60 110 L118 94 L170 110 L112 126Z" fill="#fff"/>
  <path d="M60 110 L112 126 L112 138 L60 122Z" fill="#E9E2D6"/><path d="M112 126 L170 110 L170 122 L112 138Z" fill="#D6CCBC"/>
  <path d="M118 94 L170 110 L170 92 L118 76Z" fill="#7A5A9E"/>
  <path d="M122 92 L150 100 L150 106 L122 98Z" fill="#fff" stroke-width="1.8"/>
  <g id="${id}guy" ${o.guy===false?'style="display:none"':''}>
   <circle cx="134" cy="93" r="6.5" fill="#F6C9A0"/><path d="M128 91 Q133 84 140 89" fill="#5A3A22" stroke-width="1.6"/>
   <path id="${id}eyes" d="M131 94 Q132.5 95.5 134 94" fill="none" stroke-width="1.4"/>
  </g>
  <path id="${id}blk" d="M64 109 L116 96 C126 98 136 99 146 104 L166 110 L112 125Z" fill="${o.blanket==='warm'?'#C0392B':'#D8453F'}"/>
  <path d="M80 104.5 L128 118 M96 100 L144 114 M88 120 L140 105 M74 115 L124 101" fill="none" stroke="#fff" stroke-width="1.3" opacity=".75"/>
  ${o.blanket==='warm'?'<path d="M64 109 L116 96 L146 104 L166 110" fill="none" stroke="#F7C948" stroke-width="2.4"/>':''}
 </g>
 ${o.plants?Array.from({length:o.plants},(_, i)=>`<g transform="translate(${18+ (i%9)*22 + (i>8?11:0)} ${128+Math.floor(i/9)*12}) scale(.55)">${'<path d="M-8 0 H8 L6 10 H-6Z" fill="#E07B4F"/><path d="M0 0 V-10 C-7 -10 -9 -16 -8 -19 C-2 -19 0 -15 0 -10 C6 -12 9 -17 8 -20 C2 -20 0 -15 0 -10" fill="#4CAF6A"/>'}</g>`).join(''):''}
 ${o.purifier?`<g transform="translate(206 118)"><path d="M-10 -26 L0 -23 L0 3 L-10 0Z" fill="#fff"/><path d="M0 -23 L8 -26 L8 0 L0 3Z" fill="#E9E2D6"/><path d="M-10 -26 L-2 -29 L8 -26 L0 -23Z" fill="#fff"/><circle cx="-5" cy="-8" r="1.8" fill="#5CE1E6" stroke="none"/></g>`:''}
 ${o.fan?`<g id="${id}fan" transform="translate(96 72)"><circle r="12" fill="#fff"/><g id="${id}fb"><path d="M0 0 C0 -8 6 -9 6 -5 C6 -2 2 -1 0 0 C6 3 4 9 1 8 C-2 7 -1 2 0 0 C-7 1 -9 -4 -6 -6 C-4 -7 -1 -3 0 0Z" fill="#9FD3F7" stroke-width="1.4"/></g></g>`:''}
 <!-- air layers -->
 <g clip-path="url(#${id}cl)" id="${id}haze" style="mix-blend-mode:multiply">
  <ellipse id="${id}h1" cx="80" cy="80" rx="70" ry="42" fill="url(#${id}hz)" stroke="none"/>
  <ellipse id="${id}h2" cx="160" cy="70" rx="80" ry="46" fill="url(#${id}hz)" stroke="none"/>
  <ellipse id="${id}h3" cx="120" cy="115" rx="90" ry="40" fill="url(#${id}hz)" stroke="none"/>
 </g>
 <g id="${id}co2" font-family="MS" font-weight="900" font-size="8.5" fill="#B3261E" stroke="none"></g>
 <g id="${id}fresh" fill="none" stroke="#3E8EDE" stroke-width="3" stroke-linecap="round" opacity="0"><path id="${id}f1" d="M70 62 Q86 58 100 66 Q114 74 128 68"/><path id="${id}f2" d="M66 76 Q84 72 98 80 Q112 88 130 82"/></g>
 <g id="${id}zz" font-family="MS" font-weight="900" fill="#3E8EDE" stroke="none"></g>
 <path d="M8 44 L120 12 L232 44 L232 124 L120 166 L8 124Z" fill="none" stroke-width="3.2"/>
 <path d="M120 12 V92" fill="none" stroke-width="1.6" opacity=".6"/>
</svg>`;
}

function fmt(n){return Math.round(n).toLocaleString('en-US')}
function ppmColor(v){return v<800?'#2FA866':v<1200?'#E0A21B':'#E5322D'}

window.CUSTOM=function(spec, si){
 const parts=[], els=[], ups=[];
 spec.forEach((o,i)=>{
  const id=`c${si}_${i}`, k=o.k, pos=`left:${o.x||0}px;top:${o.y||0}px`;
  const at=o.at!==undefined?o.at:0.05+i*0.15, rot=o.rot||0;
  let html='', anim=o.anim||'pop';
  if(k==='room'){
   html=`<div class="el" id="${id}" style="${pos}">${roomSVG(o,id+'r')}</div>`;
   const hz=o.haze||[0,0], dur=o.dur||5;
   ups.push((t,s,el)=>{
    const p=clamp((t-s.t0)/dur), h=hz[0]+(hz[1]-hz[0])*eo(p);
    const g=el.querySelector('#'+id+'rhaze'); g.style.opacity=h;
    ['h1','h2','h3'].forEach((n,j)=>{const e=el.querySelector('#'+id+'r'+n);
      e.setAttribute('transform',`translate(${Math.sin(t*0.6+j*2)*8} ${Math.cos(t*0.5+j)*4}) scale(${1+0.05*Math.sin(t+j)})`);});
    // CO2 chips floating
    const c=el.querySelector('#'+id+'rco2'); const n=Math.round(h*7);
    let ch=''; for(let q=0;q<n;q++){const ph=(t*0.12+q*0.37)%1; const x=40+((q*53)%160), y=120-ph*80;
      ch+=`<text x="${x}" y="${y}" opacity="${Math.sin(ph*Math.PI)*0.9}">CO₂</text>`;} c.innerHTML=ch;
    // fresh air
    const fr=el.querySelector('#'+id+'rfresh'); const on=o.win==='open'||o.win==='crack'||o.fan;
    fr.style.opacity=on?(o.win==='crack'?0.55:0.9)*clamp((t-s.t0)/0.8):0;
    fr.querySelectorAll('path').forEach(pp=>{pp.style.strokeDasharray='10 8';pp.style.strokeDashoffset=-t*40;});
    // zz
    const zz=el.querySelector('#'+id+'rzz'); if(o.guy!==false && !o.wake){let z='';for(let q=0;q<3;q++){const ph=(t*0.5+q/3)%1;
      z+=`<text x="${140+ph*18}" y="${84-ph*30}" font-size="${6+ph*6}" opacity="${Math.sin(ph*Math.PI)}">z</text>`;} zz.innerHTML=z;} else zz.innerHTML='';
    const eyes=el.querySelector('#'+id+'reyes'); if(eyes) eyes.setAttribute('d',o.wake?'M131 93 a1.5 1.5 0 1 0 3 0 a1.5 1.5 0 1 0 -3 0':'M131 94 Q132.5 95.5 134 94');
    // tossing
    const g2=el.querySelector('#'+id+'rguy'), bk=el.querySelector('#'+id+'rblk');
    if(o.toss){const w=Math.sin(t*5)*Math.max(0,Math.sin(t*1.3)); g2.setAttribute('transform',`rotate(${w*14} 134 96)`); bk.setAttribute('transform',`translate(${w*2} ${-Math.abs(w)*2})`);}
    else g2.setAttribute('transform',`translate(0 ${Math.sin(t*1.6)*0.6})`);
    const fb=el.querySelector('#'+id+'rfb'); if(fb) fb.setAttribute('transform',`rotate(${t*720})`);
    const mon=el.querySelector('#'+id+'rmon'); if(mon) mon.style.fill=h>0.5?'#E5322D':'#2FA866';
   });
  }
  else if(k==='meter'){
   html=`<div class="el win" id="${id}" style="${pos};width:${o.w||150}px">
    <div class="bar">${o.title||'CO₂ monitor'}</div>
    <div style="padding:6px 10px 8px;display:flex;align-items:baseline;gap:5px"><b id="${id}v" style="font:900 italic 30px MS">0</b><span style="font:800 11px MS">ppm</span></div>
    <div style="margin:0 10px 9px;height:9px;border:2px solid ${INK};border-radius:5px;overflow:hidden;background:#eee"><i id="${id}b" style="display:block;height:100%;width:0"></i></div></div>`;
   ups.push((t,s,el)=>{const t0=typeof o.at==='number'?s.t0+o.at:s.__t[i]; const p=clamp((t-t0)/(o.dur||2.5));
    const v=o.from+(o.to-o.from)*eo(p); const c=ppmColor(v);
    el.querySelector('#'+id+'v').textContent=fmt(v); el.querySelector('#'+id+'v').style.color=c;
    const b=el.querySelector('#'+id+'b'); b.style.width=clamp(v/(o.max||2500))*100+'%'; b.style.background=c;});
  }
  else if(k==='count'){
   html=`<div class="el" id="${id}" style="${pos};text-align:center;width:${o.w||200}px">
    <div id="${id}v" style="font:900 italic ${o.size||52}px/1 MS;color:${o.color||'#E5322D'};-webkit-text-stroke:2px ${INK};text-shadow:4px 4px 0 ${INK}">0</div>
    ${o.label?`<div class="stk" style="display:inline-block;margin-top:8px;font-size:13px">${o.label}</div>`:''}</div>`;
   ups.push((t,s,el)=>{const t0=typeof o.at==='number'?s.t0+o.at:s.__t[i]; const p=clamp((t-t0)/(o.dur||2));
    el.querySelector('#'+id+'v').textContent=(o.pre||'')+fmt(o.from+(o.to-o.from)*eo(p))+(o.suf||'');});
  }
  else if(k==='pill'){
   html=`<div class="el pill" id="${id}" style="${pos};background:${o.bg||'#F7C948'};color:${o.fg||INK};font-size:${o.size||14}px;${o.ic?'display:flex;gap:6px;align-items:center;font-style:normal':''}">${o.ic?ICX[o.ic](o.isz||20):''}${o.txt}</div>`;
  }
  else if(k==='stk'){
   html=`<div class="el stk" id="${id}" style="${pos};background:${o.bg||'#fff'};font-size:${o.size||13}px;display:flex;gap:7px;align-items:center;${o.col?'flex-direction:column;':''}">${o.ic?ICX[o.ic](o.isz||26):''}${o.txt||''}</div>`;
  }
  else if(k==='ic'){
   html=`<div class="el" id="${id}" style="${pos};${o.frame===false?'':`background:${o.bg||'#fff'};border:3.5px solid ${INK};border-radius:16px;box-shadow:4px 4px 0 ${INK};padding:6px`}">${ICX[o.ic](o.size||44)}</div>`;
   if(o.float) ups.push((t,s,el)=>{});
  }
  else if(k==='stamp'){
   html=`<div class="el" id="${id}" style="${pos}">${ICX[o.v==='ok'?'check':'cross'](o.size||54)}</div>`;
   anim='stamp';
  }
  else if(k==='clock'){
   html=`<div class="el stk" id="${id}" style="${pos};display:flex;gap:8px;align-items:center;font-size:${o.size||15}px">
    <svg width="34" height="34" viewBox="0 0 40 40" stroke="${INK}" stroke-width="3" stroke-linecap="round"><circle cx="20" cy="20" r="16" fill="#fff"/><path id="${id}h" d="M20 20 L20 11" fill="none"/><path id="${id}m" d="M20 20 L20 7" fill="none" stroke-width="2.2"/></svg>
    <span>${o.time}</span></div>`;
   ups.push((t,s,el)=>{const h=(o.h||0)%12, m=o.m||0;
    el.querySelector('#'+id+'h').setAttribute('transform',`rotate(${h*30+m*0.5} 20 20)`);
    el.querySelector('#'+id+'m').setAttribute('transform',`rotate(${m*6} 20 20)`);});
  }
  else if(k==='stages'){
   const bad=o.mode==='bad';
   const pts=bad?'0,14 18,14 30,30 42,14 60,16 74,30 86,14 104,14 118,32 130,14 150,14 164,30 176,14 196,14 210,30 224,14':
                 '0,14 16,14 28,30 40,48 70,48 84,30 96,14 110,14 124,30 136,48 170,48 184,30 198,14 224,14';
   html=`<div class="el win" id="${id}" style="${pos};width:${o.w||300}px">
    <div class="bar">${o.title||'○○○ sleep tracker'}</div>
    <div style="position:relative;padding:6px 8px 8px 62px;height:76px">
     <div style="position:absolute;left:8px;top:10px;font:800 10px MS;color:#3E8EDE">AWAKE</div>
     <div style="position:absolute;left:8px;top:28px;font:800 10px MS;color:#6A4BD6">LIGHT</div>
     <div style="position:absolute;left:8px;top:46px;font:800 10px MS;color:#1d2a4a">DEEP</div>
     <svg width="226" height="62" viewBox="0 0 226 62" style="overflow:visible"><path d="M0 14 H224 M0 32 H224 M0 50 H224" stroke="#ddd" stroke-width="1"/>
      <polyline id="${id}p" points="${pts}" transform="translate(0 2)" fill="none" stroke="${bad?'#E5322D':'#2FA866'}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>
    </div></div>`;
   ups.push((t,s,el)=>{const t0=typeof o.at==='number'?s.t0+o.at:s.__t[i];
    el.querySelector('#'+id+'p').style.strokeDashoffset=100-100*eo(clamp((t-t0)/(o.dur||2.5)));});
  }
  else if(k==='bars'){
   const mx=o.max||Math.max(...o.items.map(x=>x[1]));
   html=`<div class="el win" id="${id}" style="${pos};width:${o.w||220}px"><div class="bar">${o.title||''}</div>
    <div style="display:flex;align-items:flex-end;gap:14px;height:${(o.h||100)+58}px;padding:6px 14px 6px">
    ${o.items.map((it,j)=>`<div style="flex:1;text-align:center"><div style="font:900 italic 14px MS" id="${id}t${j}">${it[3]||fmt(it[1])}</div>
      <div id="${id}b${j}" style="height:0;background:${it[2]};border:2.5px solid ${INK};border-radius:6px 6px 0 0;margin-top:2px"></div>
      <div style="font:800 10px MS;margin-top:3px;white-space:nowrap">${it[0]}</div></div>`).join('')}</div></div>`;
   ups.push((t,s,el)=>{o.items.forEach((it,j)=>{const t0=(typeof o.at==='number'?s.t0+o.at:s.__t[i])+j*(o.step||0.6);
     const p=eob(clamp((t-t0)/0.6)); el.querySelector('#'+id+'b'+j).style.height=Math.max(0,(o.h||100)*it[1]/mx*p)+'px';
     el.querySelector('#'+id+'t'+j).style.opacity=clamp((t-t0)/0.3);});});
  }
  else if(k==='list'){
   html=`<div class="el win" id="${id}" style="${pos};width:${o.w||300}px"><div class="bar">${o.title||''}</div>
    <div style="padding:7px 9px;display:flex;flex-direction:column;gap:5px">
    ${o.rows.map((r,j)=>`<div class="row" id="${id}r${j}" style="position:relative;opacity:0">${o.icons?ICX[r[2]||'check'](20):`<span class="num">${j+1}</span>`}${r[0]}</div>`).join('')}</div></div>`;
   ups.push((t,s,el)=>{o.rows.forEach((r,j)=>{const t0=typeof r[1]==='number'?s.t0+r[1]:wtime(s,r[1]);
     const p=clamp((t-t0)/0.35); const e=el.querySelector('#'+id+'r'+j); e.style.opacity=eo(p); e.style.transform=`translateX(${(1-eo(p))*-24}px)`;});});
  }
  else if(k==='thermo'){
   html=`<div class="el stk" id="${id}" style="${pos};display:flex;gap:6px;align-items:center;font:900 italic ${o.size||26}px MS;color:#3E8EDE">${ICX.thermo(40)}${o.txt}</div>`;
  }
  parts.push(html);
  els.push([`#${id}`, at, rot, anim]);
 });
 return [parts.join(''), els, ups];
};
})();

// ---------- 2D ведущий-адам (character: "guy") — мысықпен бірдей id-лер, drawCat сол күйі жұмыс істейді
window.GUY_SVG=`
 <g id="catall">
 <g id="armL" style="display:none">
  <path d="M62 660 L74 578" fill="none" stroke-width="24"/><path d="M62 660 L74 578" fill="none" stroke-width="16" stroke="#2F5DA8"/>
  <g id="pawL" transform="translate(74 552)"><rect x="-18" y="-16" width="36" height="34" rx="13" fill="#F2C29B"/>
   <path d="M-11 -14 L-13 -34 M-1 -16 L-1 -38 M9 -14 L11 -33" fill="none" stroke-width="10"/><path d="M-11 -14 L-13 -34 M-1 -16 L-1 -38 M9 -14 L11 -33" fill="none" stroke-width="4.5" stroke="#F2C29B"/>
   <path d="M18 2 L28 -8" fill="none" stroke-width="10"/><path d="M18 2 L28 -8" fill="none" stroke-width="4.5" stroke="#F2C29B"/></g>
 </g>
 <path d="M70 660 C76 604 122 584 190 584 C258 584 304 604 310 660Z" fill="#2F5DA8"/>
 <path d="M150 586 C160 612 220 612 230 586 C214 596 166 596 150 586Z" fill="#244A88"/>
 <path d="M174 600 L170 640 M206 600 L210 640" fill="none" stroke="#fff" stroke-width="4"/>
 <circle cx="170" cy="642" r="4" fill="#fff" stroke-width="2.5"/><circle cx="210" cy="642" r="4" fill="#fff" stroke-width="2.5"/>
 <path d="M172 548 L172 592 Q190 602 208 592 L208 548Z" fill="#E3AE86"/>
 <g id="head">
  <g id="earL"></g><g id="earR"></g>
  <ellipse cx="117" cy="494" rx="13" ry="18" fill="#F2C29B"/><ellipse cx="263" cy="494" rx="13" ry="18" fill="#F2C29B"/>
  <path d="M117 486 Q111 494 117 502 M263 486 Q269 494 263 502" fill="none" stroke-width="3"/>
  <path d="M118 470 C116 528 146 572 190 572 C234 572 264 528 262 470 C262 420 232 396 190 396 C148 396 118 420 118 470Z" fill="#F2C29B"/>
  <path d="M112 478 C100 412 146 372 196 374 C246 376 282 410 268 480 C262 456 252 440 236 432 C214 452 172 452 150 436 C134 446 120 458 112 478Z" fill="#4A2E1C"/>
  <path d="M146 400 C150 362 206 344 250 368 C262 376 268 390 264 404 C250 388 228 382 206 388 C188 380 164 384 146 400Z" fill="#4A2E1C"/>
  <path d="M170 384 C190 368 222 366 244 378 M160 396 C178 386 196 384 210 390" fill="none" stroke="#6B4429" stroke-width="3"/>
  <path d="M150 436 C170 420 196 410 236 432" fill="none" stroke="#6B4429" stroke-width="3"/>
  <path d="M146 454 Q160 446 174 452 M206 452 Q220 446 234 454" fill="none" stroke="#4A2E1C" stroke-width="6"/>
  <g id="eyes">
   <g id="eyeL"><ellipse cx="160" cy="480" rx="12" ry="14" fill="#fff"/><g class="pup"><circle cx="161" cy="482" r="7" fill="#4A2E1C" stroke="none"/><circle cx="161" cy="482" r="3.6" fill="#1d1d2b" stroke="none"/><circle cx="164" cy="478" r="2.4" fill="#fff" stroke="none"/></g></g>
   <g id="eyeR"><ellipse cx="220" cy="480" rx="12" ry="14" fill="#fff"/><g class="pup"><circle cx="221" cy="482" r="7" fill="#4A2E1C" stroke="none"/><circle cx="221" cy="482" r="3.6" fill="#1d1d2b" stroke="none"/><circle cx="224" cy="478" r="2.4" fill="#fff" stroke="none"/></g></g>
  </g>
  <path id="lidL" d="M148 480 Q160 486 172 480" fill="none" stroke-width="4" style="display:none"/>
  <path id="lidR" d="M208 480 Q220 486 232 480" fill="none" stroke-width="4" style="display:none"/>
  <ellipse cx="142" cy="512" rx="10" ry="6" fill="#F0907E" stroke="none" opacity=".45"/><ellipse cx="238" cy="512" rx="10" ry="6" fill="#F0907E" stroke="none" opacity=".45"/>
  <path d="M190 488 Q184 504 192 508" fill="none" stroke="#C98A63" stroke-width="3.5"/>
  <path id="mouth" d="M172 520 Q190 548 208 520Z" fill="#8E2430" stroke-width="4"/>
  <path id="tongue" d="" fill="#E86A78" stroke="none"/>
 </g>
 <g id="armR">
  <path id="armRline" d="M300 660 L294 595" fill="none" stroke-width="24"/><path id="armRfill" d="M300 660 L294 595" fill="none" stroke-width="16" stroke="#2F5DA8"/>
  <g id="pawR" transform="translate(292 572)">
   <g id="pThumb"><rect x="-18" y="-14" width="36" height="32" rx="12" fill="#F2C29B"/><rect x="-6" y="-42" width="13" height="30" rx="6.5" fill="#F2C29B"/><path d="M-18 -2 H14 M-18 7 H14" fill="none" stroke-width="2"/></g>
   <g id="pOpen"><rect x="-18" y="-16" width="36" height="34" rx="13" fill="#F2C29B"/>
    <path d="M-12 -14 L-14 -36 M-2 -16 L-2 -40 M8 -14 L10 -36" fill="none" stroke-width="10"/><path d="M-12 -14 L-14 -36 M-2 -16 L-2 -40 M8 -14 L10 -36" fill="none" stroke-width="4.5" stroke="#F2C29B"/>
    <path d="M-18 2 L-28 -8" fill="none" stroke-width="10"/><path d="M-18 2 L-28 -8" fill="none" stroke-width="4.5" stroke="#F2C29B"/></g>
   <g id="pPoint"><rect x="-17" y="-12" width="34" height="30" rx="12" fill="#F2C29B"/><rect x="-12" y="-46" width="12" height="38" rx="6" fill="#F2C29B"/><path d="M-17 0 H12 M-17 8 H12" fill="none" stroke-width="2"/></g>
  </g>
 </g>
 </g>`;
