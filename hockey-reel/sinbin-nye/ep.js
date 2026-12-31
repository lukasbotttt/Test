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
