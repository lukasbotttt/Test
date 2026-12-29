/* The Sin Bin #1 – Zeichentrick. window.seek(frame) stellt jedes Bild deterministisch ein. */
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
let R=7;const rnd=()=>(R=(R*16807)%2147483647)/2147483647;
let crowd='';for(let y=-420;y<700;y+=118)for(let x=-640;x<1760;x+=112){const c=['#1D2C57','#24376B','#182549','#2B3F78','#3A2A55'][Math.floor(rnd()*5)];crowd+=`<g class="fan" data-p="${(rnd()*6).toFixed(2)}"><path d="M${x-54} ${y+130}Q${x-50} ${y+44} ${x} ${y+44}Q${x+50} ${y+44} ${x+54} ${y+130}Z" fill="${c}"/><circle cx="${x+rnd()*16-8}" cy="${y+12}" r="36" fill="${c}"/></g>`}
const world=`<g id="world"><rect x="-700" y="-700" width="2480" height="3400" fill="#0B1530"/>${crowd}
<rect x="-700" y="-700" width="2480" height="1800" fill="#8CC8F0" opacity=".10"/>
<g transform="translate(540 690)"><g id="gary"><g transform="scale(.84)">${body.gary}<g class="hd-gary">${HEAD.gary()}</g></g></g></g>
<rect x="250" y="960" width="580" height="260" fill="#33405C" ${st}/><rect x="226" y="930" width="628" height="46" rx="12" fill="#5B6B8C" ${st}/><g transform="translate(700 868)">${mug}</g>
<path d="M-700 820H200M880 820H1780" stroke="${GR}" stroke-width="26"/><path d="M-700 820H200M880 820H1780" stroke="${W}" stroke-width="8"/>
<rect x="-700" y="1240" width="2480" height="70" fill="#B97A3E" ${st}/>
<g transform="translate(90 1000)"><g id="st-tuna"><g transform="rotate(-9)">${stick(RD)}</g></g></g><g transform="translate(1010 1000)"><g id="st-flow"><g transform="rotate(9)">${stick(BL)}</g></g></g>
<g transform="translate(275 965)"><g id="tuna"><g transform="scale(.98)">${body.tuna}<g class="hd-tuna">${HEAD.tuna()}</g></g></g></g>
<g transform="translate(805 965)"><g id="flow"><g transform="scale(.98)">${body.flow}<g class="hd-flow">${HEAD.flow()}</g></g></g></g>
<rect x="-700" y="1330" width="2480" height="1400" fill="#F4F7FA" ${st}/><rect x="-700" y="1318" width="2480" height="34" rx="8" fill="${RD}" ${st}/><rect x="-700" y="1680" width="2480" height="110" fill="${YE}" ${st}/><rect x="-700" y="1790" width="2480" height="900" fill="${ICE}"/><path d="M-160 1352V1680M1240 1352V1680" stroke="${GR}" stroke-width="8"/>${T(540,1640,120,'PENALTY BOX',K)}</g>`;
/* ---------- Einspieler ---------- */
const ice=(c1=ICE,c2='#C4E5F6')=>`<rect width="1080" height="1920" fill="${c1}"/><g stroke="${c2}" stroke-width="14" stroke-linecap="round" fill="none">${Array.from({length:14},(_,i)=>`<path d="M${(i*271)%1000} ${120+i*130}q120 -50 260 -10"/>`).join('')}</g><rect y="1440" width="1080" height="36" fill="${RD}"/>`;
const zamb=(drv)=>`<g><path d="M-300 40V-120H40V-210H230L300 -60V120H-300Z" fill="${W}" ${st}/><path d="M-300 -10H300V50H-300Z" fill="${BL}" ${st}/>${T(-110,34,0,'')}<g transform="translate(130 -270) scale(.62)">${drv}</g><path d="M40 -120H230" ${st}/><rect x="-280" y="-190" width="250" height="80" rx="12" fill="${GR}" ${st}/>${T(-140,-26,70,'ZAMBONI',BL)}<circle cx="-190" cy="126" r="62" fill="${K}"/><circle cx="-190" cy="126" r="26" fill="${GR}"/><circle cx="180" cy="126" r="62" fill="${K}"/><circle cx="180" cy="126" r="26" fill="${GR}"/><path d="M-300 100L-380 180H-300Z" fill="${GR}" ${st}/></g>`;
const skater=(who,b)=>`<g><g class="legs"><path class="lg1" d="M-50 380L-90 560" stroke="${K}" stroke-width="78" stroke-linecap="round"/><path class="lg2" d="M50 380L90 560" stroke="${K}" stroke-width="78" stroke-linecap="round"/></g><path d="M-160 600H-40M30 600H150" stroke="${GR}" stroke-width="22" stroke-linecap="round"/>${b}<g>${who}</g></g>`;
const small=(id)=>HEAD[id](id+'2');
const CUT={
zam:`<svg class="f">${ice()}<g transform="translate(560 740) scale(.95)"><g id="zt">${skater(small('tuna'),body.tuna)}<g class="sweat" fill="#5EB8F2" ${st}><path d="M160 -120q34 44 0 62q-34 -18 0 -62Z"/><path d="M-170 -90q34 44 0 62q-34 -18 0 -62Z"/></g></g></g><g id="zz" transform="translate(-500 1180)">${zamb(HEAD.gary('g2'))}</g></svg>`,
top:`<svg class="f"><rect width="1080" height="1920" fill="${YE}"/><g id="tr">${Array.from({length:12},(_,i)=>`<path d="M0 0L-130 -1600H130Z" fill="#FFD95F" transform="rotate(${i*30})"/>`).join('')}</g><g transform="translate(540 800)"><g id="tz">${zamb('<circle r="0"/>')}<g transform="translate(-40 60)"><path d="M-60 -170L0 -40L60 -170" fill="none" stroke="${RD}" stroke-width="30"/><circle r="66" fill="${YE}" ${st}/>${T(0,34,92,'1')}</g></g></g><rect x="150" y="1010" width="780" height="300" rx="24" fill="${K}"/>${T(200,1125,96,'ZAMBONI',W,'start')}${T(880,1125,96,'12 GOALS',YE,'end')}${T(200,1262,96,'FLOW',W,'start')}${T(880,1262,96,'0 GOALS',RD,'end')}${T(540,470,130,'TOP SCORER',K)}</svg>`,
cart:`<svg class="f">${ice('#FFE3D6','#FFC9B3')}<path d="M-20 1330q90 -70 180 0t180 0t180 0" fill="none" stroke="#E59A7C" stroke-width="16"/><g transform="translate(560 900)"><g id="ct"><g transform="translate(20 -190) scale(.95)">${small('tuna')}</g><path d="M-330 -210H-250L-170 210H280" fill="none" ${st.replace('12','30')}/><path d="M-236 -110H330L270 130H-186Z" fill="${GR}" fill-opacity=".85" ${st}/><path d="M-150 -110L-120 130M-40 -110L-24 130M70 -110L74 130M180 -110L172 130M-214 -30H310M-200 50H290" ${st}/><circle cx="-130" cy="280" r="50" fill="${K}"/><circle cx="-130" cy="280" r="18" fill="${GR}"/><g id="bw" transform="translate(230 280)"><circle r="50" fill="${RD}" ${st}/><path d="M-50 0H50M0 -50V50" ${st}/></g></g></g>${T(850,1120,84,'SQUEAK',RD,'middle','class="sq" transform="rotate(-12 850 1120)"')}</svg>`,
bench:`<svg class="f"><rect width="1080" height="1920" fill="#28406E"/><rect y="1180" width="1080" height="760" fill="#1B2C50"/><path d="M80 860H330Q350 1000 440 1000Q520 1000 540 900Q560 1000 640 1000Q730 1000 750 860H1000V1020H80Z" fill="#C98A4A" ${st}/><path d="M80 1020H1000V1070H80Z" fill="#9A6431" ${st}/><rect x="150" y="1070" width="70" height="200" fill="${GR}" ${st}/><rect x="860" y="1070" width="70" height="200" fill="${GR}" ${st}/><g class="dust" fill="${GR}" opacity=".8"><circle cx="200" cy="820" r="20"/><circle cx="250" cy="800" r="30"/><circle cx="860" cy="815" r="26"/><circle cx="910" cy="795" r="18"/></g><g id="ar"><path d="M540 560V790M480 730L540 800L600 730" fill="none" stroke="${YE}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>${T(540,520,120,'FLOW’S ASS',YE,'middle',`stroke="${K}" stroke-width="22" paint-order="stroke"`)}</g><rect x="330" y="1092" width="420" height="96" rx="10" fill="${YE}" ${st}/>${T(540,1164,64,'SINCE OCTOBER')}</svg>`,
air:`<svg class="f"><rect width="1080" height="1920" fill="#F2D9A8"/><rect y="1240" width="1080" height="700" fill="#D9B878"/><rect x="60" y="330" width="960" height="420" rx="20" fill="${K}"/>${T(110,430,70,'DEPARTURES',YE,'start')}${T(110,550,78,'SLAP SHOT',W,'start')}${T(970,550,78,'DELAYED',RD,'end','class="bl"')}${T(110,660,60,'VIA DENVER → NET',W,'start')}<g transform="translate(540 1070)"><g id="pk"><rect x="150" y="-60" width="230" height="250" rx="22" fill="${RD}" ${st}/><path d="M220 -60v-50h90v50" fill="none" ${st}/><ellipse cx="-60" cy="140" rx="230" ry="70" fill="#22262E" ${st}/><rect x="-290" y="0" width="460" height="140" fill="#22262E"/><path d="M-290 0V140M170 0V140" ${st}/><ellipse cx="-60" cy="0" rx="230" ry="70" fill="#3A404B" ${st}/><g transform="translate(-60 80)" style="--skin:#22262E">${eyes('pk',34,56,0)}<path d="M-34 70Q0 46 34 70" fill="none" stroke="${W}" stroke-width="12" stroke-linecap="round"/></g></g></g>${T(300,900,110,'Z',K,'middle','class="zz1"')}${T(210,830,76,'Z',K,'middle','class="zz2"')}</svg>`,
glove:`<svg class="f"><rect width="1080" height="1920" fill="#7ED0A6"/><rect y="1230" width="1080" height="700" fill="#5BB388"/><g transform="translate(790 600)"><path d="M0 60V680" ${st.replace('12','26')}/><rect x="-190" y="-120" width="380" height="190" rx="16" fill="${W}" ${st}/>${T(0,8,92,'TRADE US')}</g>${[0,1].map(i=>`<g transform="translate(${250+i*300} 1000) scale(${i?-.9:.9} .9)"><g class="gl" data-i="${i}"><path class="gl1" d="M-40 90V210" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path class="gl2" d="M40 90V210" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M-100 100V-60Q-100 -110 -70 -110Q-44 -110 -42 -70V-150Q-40 -190 -10 -190Q22 -190 22 -150V-160Q24 -196 54 -194Q86 -190 84 -150V-120Q90 -140 114 -132Q134 -124 130 -90L110 100Z" fill="${YE}" ${st}/><path d="M-100 0Q-170 -30 -164 -80Q-150 -110 -122 -84L-100 -56" fill="${YE}" ${st}/><rect x="-112" y="70" width="234" height="60" rx="14" fill="${BL}" ${st}/><g transform="translate(6 -36) scale(.8)" style="--skin:${YE}">${eyes('gl'+i,30,42,0)}<path d="M-26 58Q0 36 26 58" fill="none" ${st}/></g></g></g>`).join('')}<g id="su" transform="translate(110 1130)"><rect x="-70" y="-50" width="140" height="120" rx="14" fill="${RD}" ${st}/><path d="M-26 -50v-34h52v34" fill="none" ${st}/></g></svg>`};
/* ---------- Aufbau ---------- */
root.innerHTML=`<svg class="f">${world}</svg>`+Object.entries(CUT).map(([k,v])=>`<div class="cut" id="c-${k}">${v}</div>`).join('')
+`<div class="a c out" id="ti" style="z-index:30;top:150px;font-size:116px">TWO RIVALS.<br><span style="color:${YE}">ONE PENALTY BOX.</span></div>
<div class="a" id="sb" style="z-index:30;left:90px;top:140px;width:900px;height:150px;background:${K};border:8px solid ${W};border-radius:26px;color:${W}">
<div class="a" style="left:0;top:14px;width:310px;text-align:center;font-size:44px;line-height:1;color:#FF6B73">TUNA<div id="s1" style="font-size:66px;line-height:1.05;color:${W}">0</div></div><div class="a" style="right:0;top:14px;width:310px;text-align:center;font-size:44px;line-height:1;color:#6FAAFF">FLOW<div id="s2" style="font-size:66px;line-height:1.05;color:${W}">0</div></div>
<div class="a" id="ck" style="left:310px;width:264px;top:36px;text-align:center;font:66px/1 LED;color:${YE}">2:00</div></div>
<div class="a" id="gp" style="z-index:31;left:250px;top:320px;width:580px;text-align:center;background:${YE};border:12px solid ${K};border-radius:22px;font-size:100px;line-height:1.35">GARY +100</div>
<div class="a" id="bp" style="z-index:12;left:300px;top:890px;width:480px;height:130px;background:${K};color:${W};text-align:center;font-size:100px;line-height:130px;letter-spacing:8px">BEEP</div>
<div class="a c out" id="cap" style="z-index:40;top:1330px;font-size:116px"></div>
<div id="end" class="a" style="z-index:50;inset:0;background:${K};visibility:hidden;color:${W}"><div class="a c" id="e0" style="top:250px;font-size:210px;color:${YE}">WHO WON?</div>
<svg class="f"><g transform="translate(200 800)"><g class="ep">${HEAD.tuna('t3')}</g></g><g transform="translate(540 800)"><g class="ep">${HEAD.gary('g3')}</g></g><g transform="translate(880 800)"><g class="ep">${HEAD.flow('f3')}</g></g></svg>
<div class="a" style="left:50px;width:300px;top:1010px;text-align:center;font-size:88px;color:#FF6B73">TUNA</div><div class="a" style="left:390px;width:300px;top:1010px;text-align:center;font-size:88px;color:${YE}">GARY</div><div class="a" style="left:730px;width:300px;top:1010px;text-align:center;font-size:88px;color:#6FAAFF">FLOW</div>
<div class="a c" style="top:1210px;font-size:72px">THE SIN BIN · EPISODE 1</div><div class="a c" style="top:1310px;font:46px JB;color:#9FB2D9">@bladesandpucks</div></div>`;
/* ---------- Zeitachse ---------- */
let D,tl,L;const cam={x:540,y:820,s:1},P={s1:0,s2:0},POS={tuna:[300,985,1.5],flow:[780,985,1.5],gary:[540,740,1.75],all:[540,820,1]};
function build(d){D=d;L=D.lines;tl=gsap.timeline({paused:true});const cuts=[],to=(w,t,k=1.05)=>cuts.push([t,w,k]);
 const end=l=>l.start+l.dur;
 to('all',0,1.06,1.2);to('gary',L[0].start+1.1);
 tl.fromTo('#ti',{scale:1.2},{scale:1,duration:.3,ease:'back.out(2)'},0);tl.to('#ti',{y:-600,duration:.25,ease:'power2.in'},end(L[0])-.1);
 tl.fromTo('#sb',{y:-400},{y:0,duration:.4,ease:'back.out(1.5)'},end(L[0])+.15);
 L.forEach((l,i)=>{if(i&&i<12)to(l.who,l.start-.08);
  if(l.cut){const a=l.start+l.dur*(l.i===5?.52:.5),b=end(l)+.24;tl.set('#c-'+l.cut,{visibility:'visible'},a);tl.fromTo('#c-'+l.cut,{scale:1.25},{scale:1,duration:.22,ease:'power3.out',immediateRender:false},a);tl.set('#c-'+l.cut,{visibility:'hidden'},b)}
  if(i>0&&i<8){const s=l.who==='tuna'?'s1':'s2';P[s]++;tl.set('#'+s,{textContent:P[s]},end(l));tl.fromTo('#'+s,{scale:1.9,color:YE},{scale:1,color:W,duration:.35,immediateRender:false},end(l))}});
 // Reaktion auf Gary: beide starren
 const h=L[9];tl.fromTo('#gp',{scale:0,rotation:-20},{scale:1,rotation:-5,duration:.3,ease:'back.out(2.4)'},end(h)-.1);tl.to('#gp',{scale:0,duration:.2},L[10].start+.5);
 to('all',end(h)+.12,1.04,1.2);tl.fromTo('#world',{},{},0);
 // Abgang
 const z=end(L[12]);to('all',L[12].start+L[12].dur*.45,1,.1);tl.to('#sb',{y:-400,duration:.25},L[13].start-.2);
 tl.to(['#tuna','#flow'],{y:-120,duration:.3,ease:'back.out(2)'},z+.4);
 tl.to('#tuna',{keyframes:[{x:70,rotation:18,duration:.2},{y:900,x:140,rotation:95,duration:.24,ease:'power2.in'}]},z+.72);
 tl.to('#flow',{keyframes:[{x:-60,rotation:-18,duration:.2},{y:900,x:-150,rotation:-95,duration:.24,ease:'power2.in'}]},z+1.02);
 tl.to('#st-tuna',{keyframes:[{y:-500,rotation:200,duration:.4,ease:'power2.out'},{y:1100,rotation:420,duration:.4,ease:'power2.in'}]},z+1.1);
 tl.to('#st-flow',{keyframes:[{y:-440,rotation:-220,duration:.4,ease:'power2.out'},{y:1100,rotation:-430,duration:.4,ease:'power2.in'}]},z+1.35);
 tl.to(cam,{keyframes:[{y:845,duration:.06},{y:805,duration:.06},{y:820,duration:.06}]},z+1.14);tl.to(cam,{keyframes:[{y:845,duration:.06},{y:805,duration:.06},{y:820,duration:.06}]},z+1.44);
 tl.to('#mug',{x:-150,y:-80,rotation:-24,duration:.3},z+1.5);tl.to('#mug',{x:0,y:0,rotation:0,duration:.25},L[13].start-.18);
 to('gary',L[13].start-.02,1.12,1.6);
 const e=end(L[13])+.25;tl.set('#end',{visibility:'visible'},e);tl.fromTo('#e0',{scale:2.5,opacity:0},{scale:1,opacity:1,duration:.2,ease:'power3.in'},e);tl.fromTo('.ep',{scale:0},{scale:1,duration:.35,stagger:.12,ease:'back.out(2)'},e+.15);
 // Kamera: jede Einstellung endet genau am nächsten Schnitt
 cuts.sort((a,b)=>a[0]-b[0]).forEach(([t,w,k],i)=>{const[x,y,s]=POS[w],n=Math.min(2.6,(cuts[i+1]?.[0]??D.dur)-t-.01);tl.set(cam,{x,y,s},t);tl.to(cam,{s:s*k,duration:n,ease:'none'},t+.001)});
 // Einspieler innen
 const C=k=>{const l=L.find(l=>l.cut===k);return l.start+l.dur*.5};
 tl.fromTo('#zz',{attr:{transform:'translate(-420 1180)'}},{attr:{transform:'translate(1250 1180)'},duration:1.5,ease:'none'},C('zam'));tl.fromTo('#zt',{x:-60},{x:-20,duration:1.5,ease:'none'},C('zam'));
 tl.fromTo('#ct',{x:-160},{x:60,duration:1.5,ease:'none'},C('cart'));tl.fromTo('#ar',{y:-260},{y:0,duration:.35,ease:'bounce.out'},C('bench')+.55);
 tl.fromTo('#su',{x:-60},{x:40,duration:1.6,ease:'none'},C('glove'));tl.fromTo('.gl',{x:-60},{x:40,duration:1.6,ease:'none'},C('glove'))}
const WGT=w=>w.replace(/[^\w]/gi,'').length+2,COLR={tuna:'#FF7A82',flow:'#7DB3FF',gary:YE};
function seek(f){const t=f/30;tl.time(t);
 const l=[...L].reverse().find(l=>t>=l.start-.04),nx=l&&L[l.i+1];let txt='',p=0;
 if(l&&t<Math.min(l.start+l.dur+.3,nx?nx.start-.04:1e9)){
  const w=l.cap.map((c,i)=>WGT(c)),x=t-l.start;let seg=[];
  if(l.beep){const[b,bd]=l.beep,rest=l.dur-b-bd-.04,wr=w.slice(2),sr=wr.reduce((a,b)=>a+b);seg=[[0,b],[b,b+bd]];let a=b+bd+.04;wr.forEach(v=>{seg.push([a,a+=v/sr*rest])})}
  else{const s=w.reduce((a,b)=>a+b);let a=0;w.forEach(v=>{seg.push([a,a+=v/s*l.dur])})}
  let k=seg.findIndex(s=>x<s[1]);if(k<0)k=seg.length-1;txt=l.cap[k];p=x-seg[k][0]}
 const cap=q('#cap');cap.innerHTML=txt.replace(/([A-Z#@%&!’+]{3,}( [A-Z!’]{2,})*[!.]?)/g,`<span style="color:${l?COLR[l.who]:W}">$1</span>`);cap.style.transform=`scale(${1+.15*Math.max(0,1-p/.12)})`;
 q('#bp').style.visibility=l&&l.beep&&t-l.start>l.beep[0]&&t-l.start<l.beep[0]+l.beep[1]?'visible':'hidden';
 q('#ck').textContent=(s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`)(Math.max(0,Math.round(120*(1-Math.max(0,t-L[1].start)/(L[12].start-L[1].start)))));
 q('#world').setAttribute('transform',`translate(${540-cam.x*cam.s} ${820-cam.y*cam.s}) scale(${cam.s})`);
 const e=(D.env[f]||0)*.6+(D.env[f-1]||0)*.4,talk=l&&t<l.start+l.dur+.1?l.who:'',shock=t>L[9].start+L[9].dur*.55&&t<L[12].start;
 ['tuna','flow','gary'].forEach((w,i)=>{const on=talk===w,v=on?e:0,y=w==='tuna'?66:w==='flow'?72:84;
  qa('.mo-'+w).forEach(g=>g.setAttribute('transform',`translate(0 ${y*(1-(.12+.95*v))}) scale(1 ${.12+.95*v})`));
  const amp=w==='gary'?3:9;qa('.hd-'+w).forEach(g=>g.setAttribute('transform',`translate(${on?Math.sin(t*11)*amp*.6:0} ${-v*amp*1.6+Math.sin(t*2.4+i)*3}) rotate(${on?Math.sin(t*7.3)*amp*.55*(.4+v):0})`));
  const look=w==='tuna'?(shock||talk==='gary'?[12,-10]:[14,0]):w==='flow'?(shock||talk==='gary'?[-12,-10]:[-14,0]):talk==='tuna'?[-12,10]:talk==='flow'?[12,10]:[0,2];
  qa('.pup-'+w).forEach(g=>g.setAttribute('transform',`translate(${look})`));
  const bl=(t+i*1.3)%3.1<.12;qa('.lid-'+w).forEach(g=>{g.style.transformOrigin=`0px ${w==='gary'?0:-8}px`;g.style.transform=bl?'scaleY(1)':w==='gary'?'translateY(-3px) scaleY(.98)':'scaleY(0)';g.style.opacity=bl||w==='gary'?1:0});
  qa('.br-'+w).forEach(g=>g.setAttribute('transform',`translate(0 ${shock&&w!=='gary'?-26:on?-v*14:0})`))});
 qa('[class^="mo-"]').forEach(g=>{if(!/mo-(tuna|flow|gary)$/.test(g.getAttribute('class'))){const y=+g.dataset.y;g.setAttribute('transform',`translate(0 ${y*.7}) scale(1 .3)`)}});
 qa('[class^="lid-"]').forEach(g=>{const c=g.getAttribute('class');if(!/lid-(tuna|flow|gary)$/.test(c)&&!/lid-(g2|g3|pk|gl)/.test(c))g.style.opacity=0});
 qa('.fan').forEach(g=>g.setAttribute('transform',`translate(0 ${Math.sin(t*3+ +g.dataset.p)*7})`));
 qa('.steam').forEach(g=>g.setAttribute('transform',`translate(${Math.sin(t*3)*5} 0)`));
 qa('.lg1').forEach(g=>g.setAttribute('transform',`rotate(${Math.sin(t*16)*16} -50 380)`));qa('.lg2').forEach(g=>g.setAttribute('transform',`rotate(${-Math.sin(t*16)*16} 50 380)`));
 qa('.gl1').forEach(g=>g.setAttribute('transform',`rotate(${Math.sin(t*15)*24} -40 90)`));qa('.gl2').forEach(g=>g.setAttribute('transform',`rotate(${-Math.sin(t*15)*24} 40 90)`));
 q('#tr').setAttribute('transform',`translate(540 800) rotate(${t*25})`);q('#tz').setAttribute('transform',`rotate(${Math.sin(t*9)*3})`);
 q('#bw').setAttribute('transform',`translate(230 280) rotate(${Math.sin(t*30)*28}) translate(${Math.sin(t*38)*10} 0)`);
 qa('.sq').forEach(g=>g.setAttribute('opacity',Math.sin(t*24)>-.2?1:0));qa('.bl').forEach(g=>g.setAttribute('opacity',Math.sin(t*14)>-.3?1:.15));
 q('#pk').setAttribute('transform',`translate(0 ${Math.sin(t*4)*8})`);qa('.zz1').forEach(g=>g.setAttribute('transform',`translate(${Math.sin(t*4)*14} ${-Math.abs(Math.sin(t*2))*24})`));
 qa('.sweat').forEach(g=>g.setAttribute('transform',`translate(0 ${(t*160)%60})`))}
window.build=build;window.seek=seek;
