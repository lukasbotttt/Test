/* The Sin Bin Silvester – Zeichentrick. window.seek(frame) stellt jedes Bild deterministisch ein. */
const K='#0D0F14',W='#fff',RD='#E8323C',BL='#2F7DF6',YE='#FFC928',ICE='#DDF1FB',GR='#C5CCD6';
const root=document.getElementById('root'),q=s=>document.querySelector(s),qa=s=>document.querySelectorAll(s);
const st=`stroke="${K}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"`;
const T=(x,y,s,t,f=K,an='middle',o='')=>`<text x="${x}" y="${y}" font-family="Anton" font-size="${s}" text-anchor="${an}" fill="${f}" ${o}>${t}</text>`;
/* ---------- Köpfe (Mitte 0,0) ---------- */
const eyes=(id,r=30,dx=46,y=-8)=>`<g class="eyes-${id}">${[-1,1].map(d=>`<circle cx="${d*dx}" cy="${y}" r="${r}" fill="${W}" ${st}/>`).join('')}<g class="pup-${id}">${[-1,1].map(d=>`<circle cx="${d*dx}" cy="${y}" r="11" fill="${K}"/>`).join('')}</g><g class="lid-${id}">${[-1,1].map(d=>`<path d="M${d*dx-r-2} ${y}A${r+2} ${r+2} 0 0 1 ${d*dx+r+2} ${y}Z" fill="var(--skin)" ${st}/>`).join('')}</g></g>`;
const mouth=(id,w,y,teeth)=>`<g class="mo-${id}" data-y="${y}"><path d="M${-w} ${y}Q0 ${y-16} ${w} ${y}Q${w*.8} ${y+74} 0 ${y+78}Q${-w*.8} ${y+74} ${-w} ${y}Z" fill="#5A0F18" ${st}/><path d="M${-w*.55} ${y+58}Q0 ${y+26} ${w*.55} ${y+58}Q0 ${y+84} ${-w*.55} ${y+58}Z" fill="#F0606B"/>${teeth}</g>`;
const HEAD={
tuna:(id='tuna')=>`<g style="--skin:#EDB48C"><path d="M-112 -30Q-120 130 0 142Q120 130 112 -30Z" fill="#EDB48C" ${st}/>
<path d="M-112 20Q-122 150 0 172Q122 150 112 20Q84 62 60 46Q0 26 -60 46Q-84 62 -112 20Z" fill="#7A4524" ${st}/>${mouth(id,44,66,`<rect x="-30" y="60" width="20" height="22" fill="${W}"/><rect x="14" y="60" width="20" height="22" fill="${W}"/>`)}
<path d="M-78 58Q-46 14 0 40Q46 14 78 58Q40 74 0 58Q-40 74 -78 58Z" fill="#7A4524" ${st}/>
<circle cx="-46" cy="-8" r="46" fill="#9B6FB0" opacity=".75"/>${eyes(id,28)}<path d="M-14 10Q-34 44 0 46Q34 44 16 12" fill="#E09C74" ${st}/>
<g class="br-${id}"><path d="M-88 -48L-18 -34M88 -48L18 -34" stroke="${K}" stroke-width="20" stroke-linecap="round"/></g>
<path d="M-130 -40Q-136 -168 0 -172Q136 -168 130 -40L104 -40Q100 -70 0 -72Q-100 -70 -104 -40Z" fill="${RD}" ${st}/><path d="M-130 -44L-124 40Q-108 56 -96 36L-102 -44ZM130 -44L124 40Q108 56 96 36L102 -44Z" fill="${RD}" ${st}/><path d="M-50 -150v44M0 -156v48M50 -150v44" ${st}/><path d="M70 -120l26 14-18 12z" fill="${W}" ${st}/></g>`,
flow:(id='flow')=>`<g style="--skin:#F6C9A4"><path d="M-104 -50Q-176 10 -140 80Q-180 130 -130 190Q-84 210 -80 150L80 150Q84 210 130 190Q180 130 140 80Q176 10 104 -50Z" fill="#FFD75E" ${st}/><path d="M-126 60q16 40-4 90M126 60q-16 40 4 90" fill="none" stroke="#D9A728" stroke-width="10" stroke-linecap="round"/>
<path d="M-96 -40Q-100 90 -40 128Q0 146 40 128Q100 90 96 -40Z" fill="#F6C9A4" ${st}/>${mouth(id,36,72,`<path d="M-26 66H26V84H-26Z" fill="${W}"/>`)}
${eyes(id,27,42)}<path d="M-4 14Q-22 42 6 44" fill="none" ${st}/><g class="br-${id}"><path d="M-74 -50Q-44 -66 -18 -48M74 -50Q44 -66 18 -48" fill="none" stroke="#C58F1C" stroke-width="15" stroke-linecap="round"/></g>
<path d="M-118 -46Q-122 -164 0 -168Q122 -164 118 -46L98 -46Q90 -74 0 -76Q-90 -74 -98 -46Z" fill="${BL}" ${st}/><path d="M-118 -50L-112 30Q-98 44 -86 26L-92 -50ZM118 -50L112 30Q98 44 86 26L92 -50Z" fill="${BL}" ${st}/><path d="M-46 -146v42M0 -152v46M46 -146v42" ${st}/></g>`,
gary:(id='gary')=>`<g style="--skin:#E9BFA0"><path d="M-96 -50Q-104 100 -30 134Q0 144 30 134Q104 100 96 -50Z" fill="#E9BFA0" ${st}/><circle cx="-102" cy="16" r="22" fill="#E9BFA0" ${st}/><circle cx="102" cy="16" r="22" fill="#E9BFA0" ${st}/>
${mouth(id,34,84,'')}<path d="M-62 82Q-40 44 0 62Q40 44 62 82Q30 92 0 80Q-30 92 -62 82Z" fill="#D8DCE2" ${st}/>${eyes(id,34,46,0)}
<path d="M-12 0H12M-80 -4L-104 -14M80 -4L104 -14" ${st}/><path d="M-10 18Q-30 52 4 54Q30 52 12 20" fill="#DDA886" ${st}/><g class="br-${id}"><path d="M-78 -46L-20 -46M78 -46L20 -46" stroke="#D8DCE2" stroke-width="18" stroke-linecap="round"/></g>
<path d="M-108 -56Q-104 -156 0 -158Q104 -156 108 -56Z" fill="#3C4656" ${st}/><path d="M-126 -56Q0 -100 126 -56Q0 -28 -126 -56Z" fill="#2A3240" ${st}/>${T(0,-96,44,'GARY',YE)}</g>`};
const body={
tuna:`<path d="M-190 420Q-206 190 -92 150Q0 190 92 150Q206 190 190 420Z" fill="${RD}" ${st}/><path d="M-190 330H190V372H-190Z" fill="${W}" ${st}/>${T(0,316,120,'4',W,'middle',`stroke="${K}" stroke-width="16" paint-order="stroke"`)}<path d="M-180 250Q-240 330 -176 408" fill="none" stroke="${K}" stroke-width="84" stroke-linecap="round"/><path d="M-180 250Q-240 330 -176 408" fill="none" stroke="${RD}" stroke-width="60" stroke-linecap="round"/><rect x="-214" y="376" width="96" height="84" rx="26" fill="#3A2A20" ${st}/>`,
flow:`<path d="M-160 420Q-172 190 -80 150Q0 186 80 150Q172 190 160 420Z" fill="${BL}" ${st}/><path d="M-160 330H160V372H-160Z" fill="${YE}" ${st}/>${T(0,316,120,'88',W,'middle',`stroke="${K}" stroke-width="16" paint-order="stroke"`)}<path d="M152 250Q212 330 150 408" fill="none" stroke="${K}" stroke-width="78" stroke-linecap="round"/><path d="M152 250Q212 330 150 408" fill="none" stroke="${BL}" stroke-width="54" stroke-linecap="round"/><rect x="100" y="376" width="92" height="84" rx="26" fill="${YE}" ${st}/>`,
gary:`<path d="M-170 420Q-176 180 -84 146L0 200L84 146Q176 180 170 420Z" fill="#7C8796" ${st}/><path d="M-84 146L0 200L84 146L50 300H-50Z" fill="${W}" ${st}/><path d="M-14 200H14L24 300H-24Z" fill="${K}"/>`};
const stick=(c,f=1)=>`<g transform="scale(${f} 1)"><path d="M0 -330L0 420" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M0 -330L0 420" stroke="#E7B46A" stroke-width="14"/><path d="M0 -330v90" stroke="${c}" stroke-width="16"/></g>`;
const mug=`<g id="mug"><path d="M56 -30Q104 -30 96 10Q88 44 50 36" fill="none" stroke="${K}" stroke-width="22"/><rect x="-52" y="-56" width="108" height="120" rx="14" fill="${W}" ${st}/>${T(2,24,40,'#1',RD)}<g class="steam" fill="none" stroke="${W}" stroke-width="9" stroke-linecap="round" opacity=".8"><path d="M-22 -78q-16-20 0-40t0-36"/><path d="M22 -78q-16-20 0-40t0-36"/></g></g>`;
HEAD.zig=(id='zig')=>`<g style="--skin:#F6C9A4"><path d="M-116 -60Q-130 60 -92 124Q-50 178 0 180Q50 178 92 124Q130 60 116 -60Q104 -176 0 -180Q-104 -176 -116 -60Z" fill="#F4F7FA" ${st}/><path d="M-110 -80Q-60 -120 -50 -172Q-20 -120 0 -178Q20 -120 50 -172Q60 -120 110 -80Q100 -174 0 -180Q-100 -174 -110 -80Z" fill="#7B3FE4" ${st}/>
<path d="M-94 -38Q0 -66 94 -38L88 34Q0 52 -88 34Z" fill="#1A1D26" ${st}/>${eyes(id,40,46,0).replace(/r="11"/g,'r="7"')}
<g class="mo-${id}" data-y="84"><path d="M-60 84Q0 72 60 84Q58 150 0 156Q-58 150 -60 84Z" fill="#1A1D26" ${st}/><path d="M-50 88L-38 108L-26 88L-13 108L0 88L13 108L26 88L38 108L50 88M-44 140L-32 122L-20 146L-8 124L4 148L16 124L28 144L40 122" fill="none" stroke="#F4F7FA" stroke-width="9" stroke-linejoin="round"/></g>
<g stroke="${GR}" stroke-width="8" stroke-linecap="round"><path d="M-92 -2H-88M92 -2H88M0 -50V44"/></g><path d="M62 -112l-16 24 20 10-14 26" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-78 66l-14 22M78 66l14 22" stroke="#7CF29A" stroke-width="14" stroke-linecap="round"/><g class="br-${id}"></g></g>`;
body.zig=`<path d="M-200 420Q-216 190 -96 160Q0 200 96 160Q216 190 200 420Z" fill="#7B3FE4" ${st}/><path d="M-200 330H200V372H-200Z" fill="#7CF29A" ${st}/>${T(0,318,116,'31','#fff','middle',`stroke="${K}" stroke-width="16" paint-order="stroke"`)}<path d="M160 270Q214 300 196 330" fill="none" stroke="${K}" stroke-width="80" stroke-linecap="round"/><path d="M160 270Q214 300 196 330" fill="none" stroke="#7B3FE4" stroke-width="56" stroke-linecap="round"/><rect x="146" y="270" width="110" height="110" rx="34" fill="#F4F7FA" ${st}/>`;
const STEVE=(id)=>`<path d="M0 -470V360" stroke="${K}" stroke-width="76" stroke-linecap="round"/><path d="M0 -470V360" stroke="${RD}" stroke-width="52" stroke-linecap="round"/><path d="M-12 -460V-200M-12 -30V340" stroke="#FF8B92" stroke-width="10" stroke-linecap="round"/><g transform="translate(0 -130) scale(.72)" style="--skin:${RD}">${eyes(id,36,44,0)}</g><g transform="translate(0 -84) scale(.62)"><g class="mo-${id}" data-y="20"><path d="M-34 20H34Q30 84 0 84Q-30 84 -34 20Z" fill="#3A0A10" ${st}/></g></g><g class="br-${id}"></g><path d="M-26 -300q26 16 52 0M-26 -340q26 16 52 0" stroke="${K}" stroke-width="7" fill="none" opacity=".45"/>`;
const hat=(c,d,y=-160)=>`<g transform="translate(0 ${y}) rotate(${d})"><path d="M-62 6L0 -150L62 6Q0 26 -62 6Z" fill="${c}" ${st}/><path d="M-42 -42L30 -78M-22 -92L46 -34" stroke="${W}" stroke-width="13"/><circle cy="-152" r="24" fill="${YE}" ${st}/></g>`;
const COLS=[YE,'#FF5FA8','#5FE08A','#6FAAFF','#FF6B73','#fff'];
const BUR=[[200,380,0],[860,330,1],[540,230,2],[90,560,3],[960,560,0],[330,250,4],[740,450,1],[180,300,2],[880,240,3],[560,420,4]];
const fw=(cl)=>BUR.map(([x,y,c],i)=>`<g transform="translate(${x} ${y})"><g class="${cl}" data-i="${i}" opacity="0">${Array.from({length:14},(_,k)=>`<g transform="rotate(${k*360/14})"><path d="M0 -70V-190" stroke="${COLS[c]}" stroke-width="13" stroke-linecap="round"/><circle cy="-222" r="10" fill="${COLS[(c+k%2)%6]}"/></g>`).join('')}</g></g>`).join('');
const bulbs=(y)=>{let o='';for(let k=-5;k<13;k++){const x=k*180-60;o+=`<path d="M${x} ${y}q90 70 180 0" fill="none" stroke="${K}" stroke-width="9"/>`;for(let j=1;j<4;j++){const u=j/4;o+=`<circle class="blb" data-k="${k*3+j}" cx="${x+180*u}" cy="${y+140*u*(1-u)+12}" r="17" fill="${COLS[((k*3+j)%5+5)%5]}" stroke="${K}" stroke-width="7"/>`}}return o};
const puck=`<g id="puck"><path id="rope" d="M0 -1400V-40" stroke="${K}" stroke-width="16"/><path d="M-150 -30V56Q0 116 150 56V-30Z" fill="#14161D" stroke="${W}" stroke-width="8"/><ellipse cy="-30" rx="150" ry="38" fill="#343A48" stroke="${W}" stroke-width="8"/>${T(0,73,64,'2027',YE)}</g>`;
let R=7;const rnd=()=>(R=(R*16807)%2147483647)/2147483647;
let crowd='';for(let y=-420;y<700;y+=118)for(let x=-640;x<1760;x+=112){const c=['#1D2C57','#24376B','#182549','#2B3F78','#3A2A55'][Math.floor(rnd()*5)];crowd+=`<g class="fan" data-p="${(rnd()*6).toFixed(2)}"><path d="M${x-54} ${y+130}Q${x-50} ${y+44} ${x} ${y+44}Q${x+50} ${y+44} ${x+54} ${y+130}Z" fill="${c}"/><circle cx="${x+rnd()*16-8}" cy="${y+12}" r="36" fill="${c}"/></g>`}
const world=`<g id="world"><rect x="-700" y="-700" width="2480" height="3400" fill="#0B1530"/>${crowd}
<rect x="-700" y="-700" width="2480" height="1800" fill="#8CC8F0" opacity=".10"/>
${fw("fw")}<g transform="translate(540 690)"><g id="gary"><g transform="scale(.84)">${body.gary}<g class="hd-gary">${HEAD.gary()}</g></g></g></g>
<g transform="translate(540 0)">${puck}</g><rect x="250" y="960" width="580" height="260" fill="#33405C" ${st}/><rect x="226" y="930" width="628" height="46" rx="12" fill="#5B6B8C" ${st}/><g transform="translate(700 868)">${mug}</g>
<path d="M-700 820H200M880 820H1780" stroke="${GR}" stroke-width="26"/><path d="M-700 820H200M880 820H1780" stroke="${W}" stroke-width="8"/>
<rect x="-700" y="1240" width="2480" height="70" fill="#B97A3E" ${st}/>
<g transform="translate(90 1000)"><g id="st-tuna"><g transform="rotate(-9)">${stick(RD)}</g></g></g><g transform="translate(1010 1000)"><g id="st-flow"><g transform="rotate(9)">${stick(BL)}</g></g></g>
<g transform="translate(275 965)"><g id="tuna"><g transform="scale(.98)">${body.tuna}<g class="hd-tuna">${HEAD.tuna()}${hat('#2F7DF6',-9)}</g></g></g></g>
<g transform="translate(805 965)"><g id="flow"><g transform="scale(.98)">${body.flow}<g class="hd-flow">${HEAD.flow()}${hat('#FF5FA8',10,-156)}</g></g></g></g>
<rect x="-700" y="1330" width="2480" height="1400" fill="#F4F7FA" ${st}/><rect x="-700" y="1318" width="2480" height="34" rx="8" fill="${RD}" ${st}/><rect x="-700" y="1680" width="2480" height="110" fill="${YE}" ${st}/><rect x="-700" y="1790" width="2480" height="900" fill="${ICE}"/><path d="M-160 1352V1680M1240 1352V1680" stroke="${GR}" stroke-width="8"/>${T(540,1655,110,'PENALTY BOX',K)}${bulbs(1372)}</g>`;
/* ---------- Einspieler ---------- */
const ice=(c1=ICE,c2='#C4E5F6')=>`<rect width="1080" height="1920" fill="${c1}"/><g stroke="${c2}" stroke-width="14" stroke-linecap="round" fill="none">${Array.from({length:14},(_,i)=>`<path d="M${(i*271)%1000} ${120+i*130}q120 -50 260 -10"/>`).join('')}</g><rect y="1440" width="1080" height="36" fill="${RD}"/>`;
const zamb=(drv)=>`<g><path d="M-300 40V-120H40V-210H230L300 -60V120H-300Z" fill="${W}" ${st}/><path d="M-300 -10H300V50H-300Z" fill="${BL}" ${st}/>${T(-110,34,0,'')}<g transform="translate(130 -270) scale(.62)">${drv}</g><path d="M40 -120H230" ${st}/><rect x="-280" y="-190" width="250" height="80" rx="12" fill="${GR}" ${st}/>${T(-140,-26,70,'ZAMBONI',BL)}<circle cx="-190" cy="126" r="62" fill="${K}"/><circle cx="-190" cy="126" r="26" fill="${GR}"/><circle cx="180" cy="126" r="62" fill="${K}"/><circle cx="180" cy="126" r="26" fill="${GR}"/><path d="M-300 100L-380 180H-300Z" fill="${GR}" ${st}/></g>`;
const skater=(who,b)=>`<g><g class="legs"><path class="lg1" d="M-50 380L-90 560" stroke="${K}" stroke-width="78" stroke-linecap="round"/><path class="lg2" d="M50 380L90 560" stroke="${K}" stroke-width="78" stroke-linecap="round"/></g><path d="M-160 600H-40M30 600H150" stroke="${GR}" stroke-width="22" stroke-linecap="round"/>${b}<g>${who}</g></g>`;
const small=(id)=>HEAD[id](id+'2');
const big=(x,y,s,t,c=YE)=>T(x,y,s,t,c,'middle',`stroke="${K}" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`);
const YRS=[2021,2022,2023,2024,2025,2026];
const CUT={
cart:`<svg class="f">${ice()}<g id="crt"><g transform="translate(560 800)"><g transform="translate(10 -190) scale(1.15)">${HEAD.flow('f4')}</g><path d="M-250 -60H290L220 230H-190Z" fill="#DDE3EC" fill-opacity=".72" ${st}/><g stroke="#7C8796" stroke-width="11">${[-150,-60,30,120,210].map(x=>`<path d="M${x} -60L${x*.8+4} 230"/>`).join('')}<path d="M-232 30H270M-212 130H246"/></g><path d="M-250 -60L-330 -150H-410" fill="none" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M-330 -150H-410" stroke="${BL}" stroke-width="20" stroke-linecap="round"/><path d="M-190 230L-160 310H230" fill="none" ${st}/><circle cx="-130" cy="350" r="44" fill="${K}"/><circle cx="-130" cy="350" r="16" fill="${GR}"/><g class="wob"><circle cx="190" cy="350" r="44" fill="${K}"/><circle cx="190" cy="350" r="16" fill="${RD}"/></g></g></g>${big(540,440,130,'#88 IN ACTION',W)}</svg>`,
neck:`<svg class="f"><rect width="1080" height="1920" fill="#0C2B2E"/><g stroke="#17484B" stroke-width="6">${Array.from({length:14},(_,i)=>`<path d="M0 ${i*150}H1080M${i*90} 0V1920"/>`).join('')}</g><g transform="translate(540 900) scale(1.55)">${body.tuna}${HEAD.tuna('t4')}</g><rect id="scn" x="60" y="0" width="960" height="16" fill="#5FE08A"/><g id="nf"><path d="M330 1100H-20M750 1100H1100" stroke="${RD}" stroke-width="16" stroke-dasharray="34 20"/><rect x="190" y="350" width="700" height="250" rx="20" fill="${K}" stroke="${RD}" stroke-width="12"/>${T(540,460,96,'ERROR 404',RD)}${T(540,565,88,'NECK NOT FOUND',W)}</g></svg>`,
gym:`<svg class="f"><rect width="1080" height="1920" fill="#FFB65C"/><rect y="1180" width="1080" height="740" fill="#8D93A3"/><path d="M0 1500H1080" stroke="${W}" stroke-width="16" stroke-dasharray="90 60"/><g class="shk"><rect x="200" y="560" width="680" height="640" fill="#C6533C" ${st}/><rect x="300" y="420" width="480" height="180" rx="16" fill="${K}"/>${T(540,570,150,'GYM',YE)}<g transform="translate(540 760) scale(1.5)" style="--skin:#C6533C">${eyes('gy',48,80,0)}<path d="M-120 -70L-50 -86M120 -70L50 -86" stroke="${K}" stroke-width="14" stroke-linecap="round"/></g><path d="M440 1200V1010Q540 900 640 1010V1200Z" fill="#3A0A10" ${st}/><path d="M200 900L90 1010M880 900L990 1010" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path class="sweat2" d="M800 640q34 44 0 62q-34 -18 0 -62ZM270 660q34 44 0 62q-34 -18 0 -62Z" fill="#5EB8F2" ${st}/></g><g id="ppr"><rect x="150" y="1020" width="780" height="270" rx="10" fill="#FFFBEA" ${st}/>${T(540,1130,92,'RESTRAINING ORDER',RD)}${T(540,1235,72,'STAY 500 FT AWAY, TUNA')}</g></svg>`,
list:`<svg class="f"><rect width="1080" height="1920" fill="#33405C"/><rect x="130" y="350" width="820" height="920" rx="20" fill="#FFFBEA" ${st}/><rect x="400" y="315" width="280" height="80" rx="16" fill="${GR}" ${st}/>${T(540,490,86,'GARY’S RESOLUTIONS')}${YRS.map((y,i)=>`<g class="yr">${T(270,610+i*118,70,y,'#7C8796')}${T(610,610+i*118,70,'NO MORE MUPPETS')}<path d="M392 ${586+i*118}H850" stroke="${RD}" stroke-width="13" stroke-linecap="round"/></g>`).join('')}</svg>`,
kiss:`<svg class="f"><rect width="1080" height="1920" fill="#0B1530"/>${fw('fw2')}<rect y="1180" width="1080" height="740" fill="${ICE}"/><rect y="1180" width="1080" height="20" fill="${RD}"/><g transform="translate(740 1010) scale(1.75)"><g class="hd-steve">${STEVE('steve')}</g></g><path d="M740 190H1300" stroke="${K}" stroke-width="133"/><path d="M700 190H1300" stroke="${RD}" stroke-width="91"/><g transform="translate(330 860) scale(1.45)">${body.zig}<g class="hd-zig">${HEAD.zig()}${hat('#7CF29A',-10,-168)}</g></g><path d="M345 1016Q500 1100 690 1010" fill="none" stroke="${K}" stroke-width="64" stroke-linecap="round"/><path d="M345 1016Q500 1100 690 1010" fill="none" stroke="#FF7F9E" stroke-width="42" stroke-linecap="round"/><path d="M380 1032Q510 1090 660 1022" fill="none" stroke="#D9557A" stroke-width="7"/><g fill="#BFE9FF" ${st}><path d="M690 960l34 24-10 42-46-8Z"/></g></svg>`};
/* ---------- Aufbau ---------- */
root.innerHTML=`<svg class="f">${world}</svg>`+Object.entries(CUT).map(([k,v])=>`<div class="cut" id="c-${k}">${v}</div>`).join('')
+`<svg class="f" id="conf" style="z-index:20">${Array.from({length:90},(_,i)=>`<rect class="cf" data-i="${i}" x="-13" y="-20" width="26" height="40" rx="5" fill="${COLS[i%6]}"/>`).join('')}</svg><div class="a" id="fl" style="z-index:25;inset:0;background:#fff;opacity:0"></div>
<div class="a c out" id="ti" style="z-index:30;top:140px;font-size:124px">LAST PENALTY<br><span style="color:${YE}">OF 2026.</span></div>
<div class="a" id="sb" style="z-index:30;left:190px;top:130px;width:700px;height:170px;background:${K};border:8px solid ${W};border-radius:26px;color:${W}"><div class="a" id="ck1" style="left:0;top:8px;width:684px;text-align:center;font-size:44px;line-height:1">2026 ENDS IN</div><div class="a" id="ck" style="left:0;top:64px;width:684px;text-align:center;font:76px/1 LED;color:${RD}">0:00</div></div>
<div class="a" id="bp" style="z-index:12;left:300px;top:885px;width:480px;height:130px;background:${K};color:${W};text-align:center;font-size:100px;line-height:130px;letter-spacing:8px">BEEP</div>
<div class="a c out" id="cap" style="z-index:40;top:1330px;font-size:112px"></div>
<div id="end" class="a" style="z-index:15;inset:0;background:${K};visibility:hidden;color:${W}"><div class="a c" id="e0" style="top:200px;font-size:150px;color:${YE}">WHO GETS THE<br>FIRST PENALTY<br>OF 2027?</div>
<svg class="f"><g transform="translate(200 960)"><g class="ep">${HEAD.tuna('t5')}${hat('#2F7DF6',-9)}</g></g><g transform="translate(540 960)"><g class="ep">${HEAD.gary('g5')}</g></g><g transform="translate(880 960)"><g class="ep">${HEAD.flow('f5')}${hat('#FF5FA8',10,-156)}</g></g></svg>
<div class="a c" style="top:1200px;font-size:92px;color:#FF8FC2">TAG THEM. 👇</div><div class="a c" style="top:1340px;font-size:64px">THE SIN BIN · NEW YEAR’S SPECIAL</div><div class="a c" style="top:1430px;font:46px JB;color:#9FB2D9">@bladesandpucks</div></div>`;
/* ---------- Zeitachse ---------- */
let D,tl,L;const cam={x:540,y:820,s:1},pk={y:330,r:0},POS={tuna:[300,965,1.5],flow:[780,965,1.5],gary:[540,650,1.7],all:[540,820,1]};
const VOICE=['zig','steve','tuna','flow','gary'],end=l=>l.start+l.dur;
function build(d){D=d;L=D.lines;tl=gsap.timeline({paused:true});const M=D.mid,cuts=[],to=(w,t,k=1.05)=>cuts.push([t,w,k]);
 to('all',0,1.05);
 tl.fromTo('#ti',{scale:1.2},{scale:1,duration:.3,ease:'back.out(2)'},0);tl.to('#ti',{y:-600,duration:.25,ease:'power2.in'},end(L[0])-.05);
 tl.fromTo('#sb',{y:-420},{y:0,duration:.4,ease:'back.out(1.5)'},L[1].start+.1);
 const cutT=l=>l.start+l.dur*l.cf;
 L.forEach((l,i)=>{if(i&&![11,12,13,14].includes(i))to(l.who,l.start-.08);if(l.cut){const a=cutT(l),b=end(l)+.3;tl.set('#c-'+l.cut,{visibility:'visible'},a);tl.fromTo('#c-'+l.cut,{scale:1.25},{scale:1,duration:.22,ease:'power3.out',immediateRender:false},a);tl.set('#c-'+l.cut,{visibility:'hidden'},b)}});
 const C=k=>cutT(L.find(l=>l.cut===k));
 tl.fromTo('#crt',{x:-900},{x:240,duration:1.9,ease:'none'},C('cart'));
 tl.fromTo('#scn',{y:560},{y:1260,duration:.4,ease:'none'},C('neck'));tl.set('#scn',{opacity:0},C('neck')+.42);tl.fromTo('#nf',{opacity:0},{opacity:1,duration:.05},C('neck')+.42);
 tl.fromTo('#ppr',{y:1000},{y:0,duration:.25,ease:'back.out(1.4)'},C('gym')+.45);
 tl.fromTo('.yr',{opacity:0},{opacity:1,duration:.02,stagger:.16},C('list')+.1);
 // Countdown: der Puck kommt
 tl.to(pk,{y:450,duration:M-.4,ease:'none'},0);to('tuna',L[11].start-.08);to('all',end(L[11])+.05,1.04);
 tl.to(pk,{y:572,duration:.12,ease:'power3.in'},M-.12);tl.set('#rope',{opacity:0},M);
 tl.to('#gary',{y:150,scaleY:.85,duration:.1},M);tl.to(pk,{y:722,duration:.1},M);
 tl.to('#gary',{y:470,duration:.5,ease:'power2.in'},M+.35);tl.to(pk,{y:1042,duration:.5,ease:'power2.in'},M+.35);tl.set('#gary',{scaleY:1},M+.9);
 tl.fromTo('#fl',{opacity:.95},{opacity:0,duration:.45,immediateRender:false},M);
 tl.to(cam,{keyframes:[{y:850,duration:.04},{y:795,duration:.05},{y:832,duration:.05},{y:820,duration:.05}]},M+.01);
 // Umarmung
 const h=L[12].start;tl.to('#tuna',{x:150,rotation:9,duration:.35,ease:'back.out(1.8)'},h+.2);tl.to('#flow',{x:-140,rotation:-9,duration:.35,ease:'back.out(1.8)'},h+.2);
 const ks=L[13].start-.12;tl.set('#c-kiss',{visibility:'visible'},ks);tl.fromTo('#c-kiss',{scale:1.15},{scale:1,duration:.25,ease:'power3.out',immediateRender:false},ks);
 tl.to('#c-kiss',{scale:1.3,x:-150,duration:.3,ease:'power2.inOut'},L[14].start-.15);tl.set('#c-kiss',{visibility:'hidden'},L[15].start-.1);
 tl.set(['#tuna','#flow'],{x:0,rotation:0},ks+.5);
 // Gary taucht auf, Puck als Hut
 const u=L[16].start-.65;to('all',u-.15,1.02);tl.to('#gary',{y:0,duration:.5,ease:'power1.out'},u);tl.to(pk,{y:530,r:-7,duration:.5,ease:'power1.out'},u);
 tl.to('#tuna',{x:-45,rotation:-6,duration:.25},u+.2);tl.to('#flow',{x:45,rotation:6,duration:.25},u+.2);tl.to(['#tuna','#flow'],{x:0,rotation:0,duration:.2},L[17].start-.1);
 const e=end(L[19])+.35;tl.set('#sb',{opacity:0},e);tl.set('#end',{visibility:'visible'},e);tl.fromTo('#e0',{scale:2.5,opacity:0},{scale:1,opacity:1,duration:.2,ease:'power3.in'},e);tl.fromTo('.ep',{scale:0},{scale:1,duration:.35,stagger:.12,ease:'back.out(2)'},e+.15);
 cuts.sort((a,b)=>a[0]-b[0]).forEach(([t,w,k],i)=>{const[x,y,s]=POS[w],n=Math.min(3,(cuts[i+1]?.[0]??D.dur)-t-.01);tl.set(cam,{x,y,s},t);tl.to(cam,{s:s*k,duration:Math.max(.01,n),ease:'none'},t+.001)})}
/* Uhr, Puck, Feuerwerk, Konfetti */
function party(t,M){const p=q('#puck'),sw=t<M?Math.sin(t*2.2)*(1.5+t*.08):pk.r;p.setAttribute('transform',`translate(0 ${pk.y}) rotate(${sw} 0 ${t<M?-500:0})`);
 const call=L[16].start,s=t<M?Math.ceil(M-t):Math.floor(Math.min(t,call+.02)-M+.0001);q('#ck').textContent=`0:${String(s).padStart(2,'0')}`;q('#ck1').textContent=t<M?'2026 ENDS IN':t<call?'2027 WITHOUT A PENALTY':'FIRST PENALTY OF 2027';
 q('#ck').style.color=t<M?(M-t<5.2&&(M-t)%1>.5?'#fff':'#FF4B55'):t<call?'#5FE08A':'#FF4B55';
 const T0=[.35,.8,1.2,1.75,2.2,2.6,.55,1.5,2.0,1.0];
 qa('.fw,.fw2').forEach(g=>{const i=+g.dataset.i;let x=t-M-T0[i];if(x>0)x=x%2.6;const on=x>0&&x<1.05,k=1-Math.pow(1-Math.min(1,Math.max(0,x)/.8),3);g.setAttribute('opacity',on?Math.min(1,(1.05-x)*2.2):0);g.setAttribute('transform',`scale(${.1+.95*k})`)});
 const ce=end(L[19])+.35,vis=(t>M&&t<call-.7)||t>ce,b=t>ce?ce-.8:M-.25;q('#conf').style.opacity=t>ce?.4:1;q('#conf').style.visibility=vis?'visible':'hidden';
 if(vis)qa('.cf').forEach(g=>{const i=+g.dataset.i,u=t-b,v=300+(i*53%240),x=(i*197)%1080+Math.sin(t*2+i)*40,y=-60-((i*131)%900)+u*v*1.5;g.setAttribute('transform',`translate(${x} ${((y+960)%2960)-960}) rotate(${t*(90+i*7%200)+i*40}) scale(1 ${Math.cos(t*5+i)})`)});
 qa('.blb').forEach(g=>g.setAttribute('opacity',(Math.floor(t*3)+ +g.dataset.k)%3?1:.35));
 qa('.wob').forEach(g=>g.setAttribute('transform',`translate(${Math.sin(t*38)*12} ${Math.cos(t*31)*6})`));qa('.shk').forEach(g=>g.setAttribute('transform',`translate(${Math.sin(t*46)*7} 0)`))}
const WGT=w=>w.replace(/[^\w]/gi,'').replace(/\d/g,'xxx').length+2,COLR={tuna:'#FF7A82',flow:'#7DB3FF',gary:YE,zig:'#7CF29A',steve:'#FF9A8A'},MY={tuna:66,flow:72,gary:84,zig:84,steve:20};
function seek(f){const t=f/30,M=D.mid;tl.time(t);party(t,M);
 const l=[...L].reverse().find(l=>t>=l.start-.04),nx=l&&L[l.i+1];let txt='',p=0;
 if(l&&t<Math.min(end(l)+.3,nx?nx.start-.04:1e9)){
  const w=l.cap.map(WGT),x=t-l.start;let seg=[];
  if(l.beep){const[b,bd]=l.beep,rest=l.dur-b-bd-.04,wr=w.slice(2),sr=wr.reduce((a,b)=>a+b);seg=[[0,b],[b,b+bd]];let a=b+bd+.04;wr.forEach(v=>{seg.push([a,a+=v/sr*rest])})}
  else{const s=w.reduce((a,b)=>a+b);let a=0;w.forEach(v=>{seg.push([a,a+=v/s*l.dur])})}
  let k=seg.findIndex(s=>x<s[1]);if(k<0)k=seg.length-1;txt=l.cap[k];p=x-seg[k][0]}
 const cap=q('#cap');cap.innerHTML=txt.replace(/([A-Z#@%&!’+]{3,}( [A-Z!’]{2,})*( \d+)?[!.?]*|\b\d+\b)/g,`<span style="color:${l?COLR[l.who]:W}">$1</span>`);cap.style.transform=`scale(${1+.15*Math.max(0,1-p/.12)})`;
 q('#bp').style.visibility=l&&l.beep&&t-l.start>l.beep[0]&&t-l.start<l.beep[0]+l.beep[1]?'visible':'hidden';
 q('#world').setAttribute('transform',`translate(${540-cam.x*cam.s} ${820-cam.y*cam.s}) scale(${cam.s})`);
 const e=(D.env[f]||0)*.6+(D.env[f-1]||0)*.4,talk=l&&t<end(l)+.1?l.who:'';
 const shock=(t>M&&t<M+.6)||(t>L[16].start-.55&&t<L[16].start+.3);
 VOICE.forEach((w,i)=>{const on=talk===w,v=on?e:0,y=MY[w];
  qa('.mo-'+w).forEach(g=>g.setAttribute('transform',`translate(0 ${y*(1-(.12+.95*v))}) scale(1 ${.12+.95*v})`));
  const amp=w==='gary'?3:w==='zig'||w==='steve'?1:9;qa('.hd-'+w).forEach(g=>g.setAttribute('transform',`translate(${on?Math.sin(t*11)*amp*.6:0} ${-v*amp*1.6+Math.sin(t*2.4+i)*3}) rotate(${on?Math.sin(t*7.3)*amp*.55*(.4+v):0})`));
  const ko=w==='gary'&&t>M&&t<L[16].start-.6,g=talk==='gary'||shock||(t>L[16].start-.6&&t<L[19].start-.1),up=t>M-2.2&&t<M,look=w==='zig'?[14,6]:w==='steve'?[0,0]:w==='gary'?(ko?[Math.cos(t*9)*14,Math.sin(t*9)*14]:up?[0,-14]:talk==='tuna'?[-12,10]:talk==='flow'?[12,10]:[0,4]):w==='tuna'?(g?[12,-12]:[14,0]):g?[-12,-12]:[-14,0];
  qa('.pup-'+w).forEach(g=>g.setAttribute('transform',`translate(${look})`));
  const wide=w==='zig'||(w==='gary'&&(ko||up)),bl=!wide&&(t+i*1.3)%3.1<.12,half=(w==='gary'||w==='steve')&&!wide;qa('.lid-'+w).forEach(g=>{g.style.transformOrigin='0px '+(w==='gary'||w==='zig'||w==='steve'?0:-8)+'px';g.style.transform=bl?'scaleY(1)':half?'translateY(-3px) scaleY(.98)':'scaleY(0)';g.style.opacity=bl||half?1:0});
  qa('.br-'+w).forEach(g=>g.setAttribute('transform',`translate(0 ${shock&&w!=='zig'?-26:on?-v*14:0})`))});
 qa('[class^="mo-"]').forEach(g=>{if(!/mo-(tuna|flow|gary|zig|steve)$/.test(g.getAttribute('class'))){const y=+g.dataset.y,o=/mo-(tb|m2)/.test(g.getAttribute('class'))?.55+.4*Math.sin(t*14):.3;g.setAttribute('transform',`translate(0 ${y*(1-o)}) scale(1 ${o})`)}});
 qa('[class^="lid-"]').forEach(g=>{const c=g.getAttribute('class');if(!/lid-(tuna|flow|gary|zig|steve)$/.test(c))g.style.opacity=/lid-(g3|g5)/.test(c)?1:0});
 qa('.fan').forEach(g=>g.setAttribute('transform',`translate(0 ${Math.sin(t*3+ +g.dataset.p)*7})`));
 qa('.steam').forEach(g=>g.setAttribute('transform',`translate(${Math.sin(t*3)*5} 0)`));
 qa('.lg1').forEach(g=>g.setAttribute('transform',`rotate(${Math.sin(t*9)*12} -50 380)`));qa('.lg2').forEach(g=>g.setAttribute('transform',`rotate(${-Math.sin(t*9)*12} 50 380)`));
 qa('.sweat2').forEach(g=>g.setAttribute('transform',`translate(0 ${(t*160)%60})`))}
window.build=build;window.seek=seek;
