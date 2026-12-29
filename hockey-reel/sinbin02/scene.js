/* The Sin Bin #2 – Zeichentrick. window.seek(frame) stellt jedes Bild deterministisch ein. */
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
const curl=(x,y)=>`<circle cx="${x}" cy="${y}" r="42" fill="#C9A7D8" ${st}/><rect x="${x-34}" y="${y-15}" width="68" height="30" rx="12" fill="#FF7FB5" ${st}/>`;
HEAD.mom=(id='mom')=>`<g style="--skin:#F0C0A0">${curl(-104,-10)}${curl(104,-10)}${curl(-108,56)}${curl(108,56)}<path d="M-100 -50Q-108 96 -36 132Q0 146 36 132Q108 96 100 -50Z" fill="#F0C0A0" ${st}/><circle cx="-62" cy="62" r="20" fill="#F08C8C" opacity=".7"/><circle cx="62" cy="62" r="20" fill="#F08C8C" opacity=".7"/>
<g class="mo-${id}" data-y="78"><path d="M-46 78Q-22 52 0 66Q22 52 46 78Q38 142 0 146Q-38 142 -46 78Z" fill="#5A0F18" stroke="#E8327C" stroke-width="18" stroke-linejoin="round"/><path d="M-28 76H28V94H-28Z" fill="${W}"/></g>
${eyes(id,33,48,0)}<path d="M-84 -8L-126 -44L-70 -36M84 -8L126 -44L70 -36" fill="#19B6A6" ${st}/><path d="M-14 0H14" stroke="#19B6A6" stroke-width="14"/><circle cx="-48" cy="0" r="40" fill="none" stroke="#19B6A6" stroke-width="13"/><circle cx="48" cy="0" r="40" fill="none" stroke="#19B6A6" stroke-width="13"/>
<path d="M-8 20Q-24 44 4 46" fill="none" ${st}/><g class="br-${id}"><path d="M-86 -66L-22 -48M86 -66L22 -48" stroke="#8A5FA3" stroke-width="15" stroke-linecap="round"/></g>
<path d="M-104 -48Q-60 -96 0 -92Q60 -96 104 -48Q90 -128 0 -132Q-90 -128 -104 -48Z" fill="#C9A7D8" ${st}/>${curl(-74,-106)}${curl(74,-106)}${curl(0,-132)}</g>`;
body.mom=`<path d="M-180 420Q-190 190 -86 146Q0 186 86 146Q190 190 180 420Z" fill="${RD}" ${st}/>${T(0,316,130,'4','#fff')}`;
const finger=`<path d="M-64 170V20Q-64 -20 -30 -20V-150Q-30 -190 6 -190Q42 -190 42 -150V-20Q84 -20 84 30V170Z" fill="${YE}" ${st}/>${T(8,110,100,'#1',RD)}`;
let R=7;const rnd=()=>(R=(R*16807)%2147483647)/2147483647;
let crowd='';for(let y=-420;y<700;y+=118)for(let x=-640;x<1760;x+=112){const c=['#1D2C57','#24376B','#182549','#2B3F78','#3A2A55'][Math.floor(rnd()*5)];crowd+=`<g class="fan" data-p="${(rnd()*6).toFixed(2)}"><path d="M${x-54} ${y+130}Q${x-50} ${y+44} ${x} ${y+44}Q${x+50} ${y+44} ${x+54} ${y+130}Z" fill="${c}"/><circle cx="${x+rnd()*16-8}" cy="${y+12}" r="36" fill="${c}"/></g>`}
const world=`<g id="world"><rect x="-700" y="-700" width="2480" height="3400" fill="#0B1530"/>${crowd}
<g transform="translate(222 610)"><g id="mom"><g transform="scale(.8)">${body.mom}<g class="hd-mom">${HEAD.mom()}</g></g><g id="fing" transform="translate(150 60)"><g id="fing2">${finger}</g></g></g></g>
<rect x="-700" y="-700" width="2480" height="1800" fill="#8CC8F0" opacity=".10"/>
<g transform="translate(540 690)"><g id="gary"><g transform="scale(.84)">${body.gary}<g class="hd-gary">${HEAD.gary()}</g></g></g></g>
<rect x="250" y="960" width="580" height="260" fill="#33405C" ${st}/><rect x="226" y="930" width="628" height="46" rx="12" fill="#5B6B8C" ${st}/><g transform="translate(700 868)">${mug}</g>
<path d="M-700 820H200M880 820H1780" stroke="${GR}" stroke-width="26"/><path d="M-700 820H200M880 820H1780" stroke="${W}" stroke-width="8"/>
<rect x="-700" y="1240" width="2480" height="70" fill="#B97A3E" ${st}/>
<g id="pane"><path d="M20 340L-60 700M80 340L-10 760" stroke="#fff" stroke-width="16" opacity=".22" stroke-linecap="round"/><g id="kiss" opacity="0" transform="translate(222 660) rotate(-10)"><path d="M-46 0Q-24 -30 0 -10Q24 -30 46 0Q0 14 -46 0ZM-46 6Q0 20 46 6Q0 56 -46 6Z" fill="#E8327C"/></g></g><g transform="translate(90 1000)"><g id="st-tuna"><g transform="rotate(-9)">${stick(RD)}</g></g></g><g transform="translate(1010 1000)"><g id="st-flow"><g transform="rotate(9)">${stick(BL)}</g></g></g>
<g transform="translate(275 965)"><g id="tuna"><g transform="scale(.98)">${body.tuna}<g class="hd-tuna">${HEAD.tuna()}</g></g></g></g>
<g transform="translate(805 965)"><g id="flow"><g transform="scale(.98)">${body.flow}<g class="hd-flow">${HEAD.flow()}</g></g></g></g>
<rect x="-700" y="1330" width="2480" height="1400" fill="#F4F7FA" ${st}/><rect x="-700" y="1318" width="2480" height="34" rx="8" fill="${RD}" ${st}/><rect x="-700" y="1680" width="2480" height="110" fill="${YE}" ${st}/><rect x="-700" y="1790" width="2480" height="900" fill="${ICE}"/><path d="M-160 1352V1680M1240 1352V1680" stroke="${GR}" stroke-width="8"/>${T(540,1640,120,'PENALTY BOX',K)}</g>`;
/* ---------- Einspieler ---------- */
const ice=(c1=ICE,c2='#C4E5F6')=>`<rect width="1080" height="1920" fill="${c1}"/><g stroke="${c2}" stroke-width="14" stroke-linecap="round" fill="none">${Array.from({length:14},(_,i)=>`<path d="M${(i*271)%1000} ${120+i*130}q120 -50 260 -10"/>`).join('')}</g><rect y="1440" width="1080" height="36" fill="${RD}"/>`;
const zamb=(drv)=>`<g><path d="M-300 40V-120H40V-210H230L300 -60V120H-300Z" fill="${W}" ${st}/><path d="M-300 -10H300V50H-300Z" fill="${BL}" ${st}/>${T(-110,34,0,'')}<g transform="translate(130 -270) scale(.62)">${drv}</g><path d="M40 -120H230" ${st}/><rect x="-280" y="-190" width="250" height="80" rx="12" fill="${GR}" ${st}/>${T(-140,-26,70,'ZAMBONI',BL)}<circle cx="-190" cy="126" r="62" fill="${K}"/><circle cx="-190" cy="126" r="26" fill="${GR}"/><circle cx="180" cy="126" r="62" fill="${K}"/><circle cx="180" cy="126" r="26" fill="${GR}"/><path d="M-300 100L-380 180H-300Z" fill="${GR}" ${st}/></g>`;
const skater=(who,b)=>`<g><g class="legs"><path class="lg1" d="M-50 380L-90 560" stroke="${K}" stroke-width="78" stroke-linecap="round"/><path class="lg2" d="M50 380L90 560" stroke="${K}" stroke-width="78" stroke-linecap="round"/></g><path d="M-160 600H-40M30 600H150" stroke="${GR}" stroke-width="22" stroke-linecap="round"/>${b}<g>${who}</g></g>`;
const small=(id)=>HEAD[id](id+'2');
const big=(x,y,s,t,c=YE)=>T(x,y,s,t,c,'middle',`stroke="${K}" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`);
const CUT={
clock:`<svg class="f"><rect width="1080" height="1920" fill="#3B2A5C"/><g transform="translate(540 760)"><circle r="370" fill="${W}" ${st}/>${Array.from({length:12},(_,i)=>`<path d="M0 -340V-300" stroke="${K}" stroke-width="18" transform="rotate(${i*30})"/>`).join('')}<g id="h1"><path d="M0 0V-210" stroke="${K}" stroke-width="30"/><g transform="translate(0 -250) scale(.62)"><path d="M-70 60V-40Q-70 -80 -40 -80V-120Q-30 -150 -4 -124Q24 -156 40 -120Q74 -130 74 -80V60Z" fill="${YE}" ${st}/></g></g><g id="h2"><path d="M0 0V-160" stroke="${K}" stroke-width="30"/><g transform="translate(0 -200) scale(.62)"><path d="M-70 60V-40Q-70 -80 -40 -80V-120Q-30 -150 -4 -124Q24 -156 40 -120Q74 -130 74 -80V60Z" fill="${YE}" ${st}/></g></g><g transform="scale(.86)">${small('flow')}</g></g><rect x="130" y="1140" width="820" height="176" rx="22" fill="${K}"/>${T(170,1212,66,'BROKEN CLOCK: RIGHT TWICE A DAY',W,'start','textLength="740" lengthAdjust="spacingAndGlyphs"')}${T(170,1294,66,'FLOW: NEVER',RD,'start')}</svg>`,
van:`<svg class="f"><rect width="1080" height="1920" fill="#16224A"/><circle cx="850" cy="470" r="90" fill="#FFF3C4"/><circle cx="810" cy="450" r="80" fill="#16224A"/>${T(90,520,150,'5 AM',YE,'start')}<rect y="1180" width="1080" height="760" fill="#2B3350"/><path id="road" d="M-400 1290H1900" stroke="${YE}" stroke-width="20" stroke-dasharray="120 90"/><g transform="translate(530 930)"><g id="va"><path d="M-430 170V-40Q-420 -190 -300 -200H150Q230 -190 300 -40L430 0V170Z" fill="#B8323C" ${st}/><rect x="-370" y="-150" width="250" height="140" rx="16" fill="#9BE3FF" ${st}/><path d="M-60 -150H130Q180 -140 220 -10H-60Z" fill="#9BE3FF" ${st}/><g transform="translate(-245 -66) scale(.56)">${HEAD.tuna('t2')}</g><g transform="translate(66 -56) scale(.6)">${HEAD.mom('m2')}</g><path d="M-370 -10H-120V64H-370ZM-60 -10H220V64H-60Z" fill="#B8323C"/>${T(-40,150,58,'MY KID’S A 4TH LINER',W)}<g class="wh"><circle cx="-270" cy="180" r="74" fill="${K}"/><circle cx="-270" cy="180" r="30" fill="${GR}"/><circle cx="270" cy="180" r="74" fill="${K}"/><circle cx="270" cy="180" r="30" fill="${GR}"/></g></g></g></svg>`,
keys:`<svg class="f">${ice()}<g transform="translate(410 700) scale(.92)"><g id="kt"><path d="M150 330L760 640L420 760Z" fill="${YE}" opacity=".55"/>${skater(`<g transform="rotate(24)">${small('tuna')}</g>`,body.tuna)}<rect x="110" y="290" width="120" height="50" rx="12" fill="${K}" transform="rotate(26 150 320)"/></g></g><g transform="translate(110 1225)"><g class="kk"><circle r="34" fill="none" stroke="${YE}" stroke-width="16"/><path d="M34 0H130M96 0v30M124 0v26" stroke="${YE}" stroke-width="18" stroke-linecap="round"/></g></g>${big(540,500,110,'“NOT HERE EITHER…”',W)}</svg>`,
birth:`<svg class="f"><rect width="1080" height="1920" fill="#BFE6DC"/><rect y="1230" width="1080" height="700" fill="#8FC9BB"/><rect x="60" y="350" width="960" height="180" rx="20" fill="${K}"/>${T(540,476,104,'DAD: LEFT, 1ST PERIOD',RD)}<rect x="690" y="620" width="300" height="620" fill="#23314D" ${st}/><g id="door"><rect x="690" y="620" width="300" height="620" fill="#D9A15B" ${st}/><circle cx="940" cy="940" r="20" fill="${YE}" ${st}/>${T(840,760,86,'EXIT',W)}</g><g id="dad"><path d="M780 1230V1010Q780 930 850 930Q920 930 920 1010V1230Z" fill="${K}"/><circle cx="850" cy="870" r="64" fill="${K}"/><path d="M760 840H940M800 840V770H900V840Z" stroke="${K}" stroke-width="20" fill="${K}"/><rect x="910" y="1090" width="110" height="90" rx="10" fill="#7A4524" ${st}/></g><g transform="translate(330 1000)"><g id="crib"><g transform="translate(0 -90) scale(.95)">${HEAD.tuna('tb')}</g><path d="M-230 0H230V230H-230Z" fill="${W}" fill-opacity=".6" ${st}/><path d="M-150 0V230M-70 0V230M10 0V230M90 0V230M170 0V230" ${st}/><path d="M-250 0H250" stroke="${K}" stroke-width="34" stroke-linecap="round"/><g class="sweat2" fill="#5EB8F2" ${st}><path d="M-130 -130q34 44 0 62q-34 -18 0 -62Z"/><path d="M130 -130q34 44 0 62q-34 -18 0 -62Z"/></g></g></g></svg>`,
phone:`<svg class="f"><rect width="1080" height="1920" fill="#FF6E8E"/><g id="ph" ><rect x="230" y="340" width="620" height="960" rx="70" fill="${K}"/><rect x="262" y="376" width="556" height="888" rx="44" fill="${W}"/><rect x="292" y="406" width="496" height="430" rx="30" fill="#9FC4E8"/><g transform="translate(540 640) scale(1.12)">${HEAD.gary('gp2')}</g>${T(300,930,84,'GARY, 61',K,'start')}${T(300,1010,54,'Likes: this mug',"#5B6B8C",'start')}${T(300,1080,54,'Last kiss: 1987',"#5B6B8C",'start')}<rect x="292" y="1120" width="496" height="110" rx="30" fill="${RD}"/>${T(540,1202,76,'0 MATCHES',W)}</g></svg>`};
/* ---------- Aufbau ---------- */
const cell=(id,x,n,c)=>`<div class="a" style="left:${x}px;top:14px;width:290px;text-align:center;font-size:46px;line-height:1;color:${c}"><span id="n${id}">${n}</span><div id="${id}" style="font-size:66px;line-height:1.05;color:${W}">0</div></div>`;
root.innerHTML=`<svg class="f">${world}</svg>`+Object.entries(CUT).map(([k,v])=>`<div class="cut" id="c-${k}">${v}</div>`).join('')
+`<div class="a c out" id="ti" style="z-index:30;top:150px;font-size:120px">HIS MOM CAME<br><span style="color:${YE}">TO THE GAME.</span></div>
<div class="a" id="sb" style="z-index:30;left:90px;top:140px;width:900px;height:150px;background:${K};border:8px solid ${W};border-radius:26px;color:${W}">${cell('s1',0,'TUNA','#FF6B73')}${cell('s3',297,'GARY',YE)}${cell('s2',594,'FLOW','#6FAAFF')}<div class="a" style="left:320px;top:-46px;width:244px;height:50px;background:#E8327C;border-radius:14px;font-size:34px;line-height:46px;text-align:center">MOM’S BURNS</div></div>
<div class="a" id="bp" style="z-index:12;left:300px;top:890px;width:480px;height:130px;background:${K};color:${W};text-align:center;font-size:100px;line-height:130px;letter-spacing:8px">BEEP</div>
<div class="a" id="kv" style="z-index:31;left:190px;top:330px;width:700px;text-align:center;background:${YE};border:12px solid ${K};border-radius:22px;font-size:92px;line-height:1.4">REAL NAME: KEVIN</div>
<div class="a c out" id="cap" style="z-index:40;top:1330px;font-size:112px"></div>
<div id="end" class="a" style="z-index:50;inset:0;background:${K};visibility:hidden;color:${W}"><div class="a c" id="e0" style="top:200px;font-size:170px;color:${YE}">WHO GOT<br>BURNED WORST?</div>
<svg class="f"><g transform="translate(200 850)"><g class="ep">${HEAD.tuna('t3')}</g></g><g transform="translate(540 850)"><g class="ep">${HEAD.gary('g3')}</g></g><g transform="translate(880 850)"><g class="ep">${HEAD.flow('f3')}</g></g></svg>
<div class="a" style="left:50px;width:300px;top:1060px;text-align:center;font-size:88px;color:#FF6B73">KEVIN</div><div class="a" style="left:390px;width:300px;top:1060px;text-align:center;font-size:88px;color:${YE}">GARY</div><div class="a" style="left:730px;width:300px;top:1060px;text-align:center;font-size:88px;color:#6FAAFF">FLOW</div>
<div class="a c" style="top:1240px;font-size:72px">THE SIN BIN · EPISODE 2</div><div class="a c" style="top:1340px;font:46px JB;color:#9FB2D9">@bladesandpucks</div></div>`;
/* ---------- Zeitachse ---------- */
let D,tl,L;const cam={x:540,y:820,s:1},POS={tuna:[300,985,1.5],flow:[780,985,1.5],gary:[540,740,1.75],mom:[262,610,2.1],all:[540,820,1]};
const VOICE=['mom','tuna','flow','gary'],end=l=>l.start+l.dur;
function build(d){D=d;L=D.lines;tl=gsap.timeline({paused:true});const cuts=[],to=(w,t,k=1.05)=>cuts.push([t,w,k]);
 to('all',0,1.06);
 tl.fromTo('#ti',{scale:1.2},{scale:1,duration:.3,ease:'back.out(2)'},0);tl.to('#ti',{y:-600,duration:.25,ease:'power2.in'},end(L[0])-.05);
 tl.fromTo('#sb',{y:-420},{y:0,duration:.4,ease:'back.out(1.5)'},L[2].start+.1);
 const cutT=l=>l.start+l.dur*l.cf;
 L.forEach((l,i)=>{if(i&&i<17)to(l.who,l.start-.08);if(l.cut){const a=cutT(l),b=end(l)+(l.i===10||l.i===12?.4:.22);tl.set('#c-'+l.cut,{visibility:'visible'},a);tl.fromTo('#c-'+l.cut,{scale:1.25},{scale:1,duration:.22,ease:'power3.out',immediateRender:false},a);tl.set('#c-'+l.cut,{visibility:'hidden'},b)}});
 let n={};[[2,'s2'],[4,'s2'],[6,'s1'],[8,'s1'],[9,'s1'],[10,'s1'],[12,'s3'],[15,'s1']].forEach(([i,s])=>{n[s]=(n[s]||0)+1;const t=end(L[i])-.05;tl.set('#'+s,{textContent:n[s]},t);tl.fromTo('#'+s,{scale:2,color:'#FF7FB5'},{scale:1,color:W,duration:.4,immediateRender:false},t)});
 // Reaktionen in der Totalen
 to('all',end(L[4])+.05);to('all',end(L[6])+.05);to('all',end(L[10])+.4);to('all',end(L[12])+.42);
 // Kevin
 tl.set('#ns1',{textContent:'KEVIN'},L[7].start);tl.fromTo('#kv',{scale:0,rotation:-16},{scale:1,rotation:-4,duration:.3,ease:'back.out(2.4)'},L[7].start+.02);tl.to('#kv',{scale:0,duration:.18},L[8].start+.3);
 // Klopfen an die Scheibe
 [L[1].start+.55,L[2].start-.34,L[6].start-.34,L[11].start-.34].forEach(t=>{for(let j=0;j<3;j++)tl.fromTo('#mom',{y:0,scale:1},{y:-14,scale:1.05,duration:.055,yoyo:true,repeat:1,immediateRender:false},t+j*.12)});
 tl.to('#mom',{y:-30,scale:1.08,transformOrigin:'50% 60%',duration:.2,yoyo:true,repeat:1},end(L[15])-.1);tl.set('#kiss',{opacity:1},end(L[15])+.1);
 tl.to('#tuna',{y:70,rotation:-4,duration:.35},end(L[10])+.3);tl.to('#tuna',{y:0,rotation:0,duration:.4},L[14].start-.05);
 tl.to('#mug',{y:70,rotation:20,duration:.5},end(L[12])+.6);
 to('gary',L[17].start-.05,1.1);
 const e=end(L[17])+.25;tl.set('#end',{visibility:'visible'},e);tl.fromTo('#e0',{scale:2.5,opacity:0},{scale:1,opacity:1,duration:.2,ease:'power3.in'},e);tl.fromTo('.ep',{scale:0},{scale:1,duration:.35,stagger:.12,ease:'back.out(2)'},e+.15);
 cuts.sort((a,b)=>a[0]-b[0]).forEach(([t,w,k],i)=>{const[x,y,s]=POS[w],n=Math.min(2.6,(cuts[i+1]?.[0]??D.dur)-t-.01);tl.set(cam,{x,y,s},t);tl.to(cam,{s:s*k,duration:Math.max(.01,n),ease:'none'},t+.001)});
 // Einspieler innen
 const C=k=>cutT(L.find(l=>l.cut===k));
 tl.fromTo('#kt',{x:-90},{x:60,duration:1.8,ease:'none'},C('keys'));
 tl.fromTo('#dad',{x:-140},{x:150,duration:.7,ease:'none'},C('birth'));tl.set('#dad',{opacity:0},C('birth')+.72);
 tl.set('#door',{opacity:0},0);tl.set('#door',{opacity:1},C('birth')+.74);tl.fromTo('#crib',{y:0},{y:-24,duration:.07,yoyo:true,repeat:1},C('birth')+.75);
 tl.fromTo('#ph',{y:1100},{y:0,duration:.4,ease:'back.out(1.4)'},C('phone'))}
const WGT=w=>w.replace(/[^\w]/gi,'').replace(/\d/g,'xxx').length+2,COLR={tuna:'#FF7A82',flow:'#7DB3FF',gary:YE,mom:'#FF8FC2'},MY={tuna:66,flow:72,gary:84,mom:78};
function seek(f){const t=f/30;tl.time(t);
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
 const shock=(t>end(L[4])-.2&&t<L[5].start)||(t>end(L[6])-.2&&t<L[7].start+.5)||(t>end(L[10])&&t<L[11].start)||(t>end(L[12])&&t<L[13].start);
 VOICE.forEach((w,i)=>{const on=talk===w,v=on?e:0,y=MY[w];
  qa('.mo-'+w).forEach(g=>g.setAttribute('transform',`translate(0 ${y*(1-(.12+.95*v))}) scale(1 ${.12+.95*v})`));
  const amp=w==='gary'?3:w==='mom'?13:9;qa('.hd-'+w).forEach(g=>g.setAttribute('transform',`translate(${on?Math.sin(t*11)*amp*.6:0} ${-v*amp*1.6+Math.sin(t*2.4+i)*3}) rotate(${on?Math.sin(t*7.3)*amp*.55*(.4+v):0})`));
  const m=talk==='mom'||shock,look=w==='mom'?(l&&[2,4].includes(l.i)?[16,8]:l&&l.i===12?[16,0]:[4,14]):w==='tuna'?(m?[-4,-14]:[14,0]):w==='flow'?(m?[-14,-9]:[-14,0]):m?[-15,-2]:talk==='tuna'?[-12,10]:talk==='flow'?[12,10]:[0,2];
  qa('.pup-'+w).forEach(g=>g.setAttribute('transform',`translate(${look})`));
  const wide=w==='gary'&&t>end(L[12])-.1&&t<L[13].start+.9,bl=!wide&&(t+i*1.3)%3.1<.12,half=w==='gary'&&!wide;qa('.lid-'+w).forEach(g=>{g.style.transformOrigin='0px '+(w==='gary'||w==='mom'?0:-8)+'px';g.style.transform=bl?'scaleY(1)':half?'translateY(-3px) scaleY(.98)':'scaleY(0)';g.style.opacity=bl||half?1:0});
  qa('.br-'+w).forEach(g=>g.setAttribute('transform',`translate(0 ${shock&&w!=='mom'?-26:on?-v*14:0})`))});
 qa('[class^="mo-"]').forEach(g=>{if(!/mo-(tuna|flow|gary|mom)$/.test(g.getAttribute('class'))){const y=+g.dataset.y,o=/mo-(tb|m2)/.test(g.getAttribute('class'))?.55+.4*Math.sin(t*14):.3;g.setAttribute('transform',`translate(0 ${y*(1-o)}) scale(1 ${o})`)}});
 qa('[class^="lid-"]').forEach(g=>{const c=g.getAttribute('class');if(!/lid-(tuna|flow|gary|mom)$/.test(c))g.style.opacity=/lid-(g3|gp2)/.test(c)?1:0});
 q('#fing2').setAttribute('transform',`rotate(${Math.sin(t*(talk==='mom'?13:4))*(talk==='mom'?16:7)} 0 170)`);
 qa('.fan').forEach(g=>g.setAttribute('transform',`translate(0 ${Math.sin(t*3+ +g.dataset.p)*7})`));
 qa('.steam').forEach(g=>g.setAttribute('transform',`translate(${Math.sin(t*3)*5} 0)`));
 qa('.lg1').forEach(g=>g.setAttribute('transform',`rotate(${Math.sin(t*9)*12} -50 380)`));qa('.lg2').forEach(g=>g.setAttribute('transform',`rotate(${-Math.sin(t*9)*12} 50 380)`));
 q('#h1').setAttribute('transform',`rotate(${128+Math.sin(t*5)*10})`);q('#h2').setAttribute('transform',`rotate(${222-Math.sin(t*5+1)*10})`);
 q('#va').setAttribute('transform',`translate(0 ${Math.sin(t*22)*5}) rotate(${Math.sin(t*9)*1.2})`);q('#road').setAttribute('stroke-dashoffset',t*900);
 qa('.kk').forEach(g=>g.setAttribute('transform',`rotate(${Math.sin(t*12)*10}) scale(${1+.12*Math.sin(t*10)})`));
 qa('.sweat2').forEach(g=>g.setAttribute('transform',`translate(0 ${(t*160)%60})`))}
window.build=build;window.seek=seek;
