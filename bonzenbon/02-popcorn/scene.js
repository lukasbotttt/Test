/* Bonzenbon #02 „Kino-Popcorn“ – komplette Animation. window.seek(frame) stellt jedes Bild deterministisch ein. */
const K='#111210',G='#12D96B',C='#FFF8E7',Y='#FFC91F',R='#FF5A3C',B='#4DA3FF',P='#FF8FC7',V='#9B8CFF',O='#FF9F2E',L='#B9F23C',T='#35D6D0';
const root=document.getElementById('root'),q=s=>document.querySelector(s);
const st=`stroke="${K}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(w,h,inner,id='',style='')=>`<svg id="${id}" class="a" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="${style}">${inner}</svg>`;
const rays=(c,o)=>{let s='';for(let i=0;i<18;i++){const a=i*Math.PI/9,b=a+Math.PI/18,p=t=>`${500+800*Math.cos(t)} ${500+800*Math.sin(t)}`;s+=`<path d="M500 500L${p(a)}L${p(b)}Z" fill="${o}"/>`}return `<svg class="rays" viewBox="0 0 1000 1000" style="background:${c}">${s}</svg>`};
const wave=(x0,x1,y,n,h)=>{const w=(x1-x0)/n;let d='';for(let i=0;i<n;i++)d+=`Q${x0+w*(i+.5)} ${y-h} ${x0+w*(i+1)} ${y} `;return d};
/* ---------- Zeichnungen ---------- */
const man=(x,skin,cap,flip)=>`<g class="man" transform="translate(${x} 0)"><path d="M20 420Q20 262 130 262Q240 262 240 420Z" fill="${C}" ${st}/><path d="M72 420V320H188V420Z" fill="${R}" ${st}/><circle cx="130" cy="170" r="84" fill="${skin}" ${st}/><path d="M44 146Q50 58 130 58Q210 58 216 146Z" fill="${cap}" ${st}/><rect x="36" y="134" width="188" height="28" rx="12" fill="${K}"/><circle cx="102" cy="184" r="9" fill="${K}"/><circle cx="160" cy="184" r="9" fill="${K}"/>${flip?`<path d="M98 214Q130 242 164 214" fill="none" ${st}/>`:`<path d="M84 218Q108 196 131 212Q154 196 178 218Q154 232 131 220Q108 232 84 218Z" fill="${K}"/>`}</g>`;
const kern=(x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M-44 6Q-62 -34 -24 -42Q-4 -72 26 -46Q64 -40 50 0Q62 38 22 44Q-8 64 -28 38Q-62 40 -44 6Z" fill="#FFF3C4" ${st}/><path d="M-14 -14Q4 2 -6 22M16 -16Q8 -2 22 8" fill="none" stroke="#E8B63A" stroke-width="10" stroke-linecap="round"/></g>`;
const bucket=`${[[130,150,1,10],[230,112,1.1,60],[340,104,1.1,140],[450,140,1,200],[180,70,1,30],[290,38,1.1,90],[400,66,1,250]].map(a=>kern(...a)).join('')}
<path d="M70 190H510L450 600Q290 630 130 600Z" fill="${C}" ${st}/>${[0,1,2,3].map(i=>{const X=(k,b)=>b?130+k*320/7:70+k*440/7;return `<path d="M${X(2*i)} 190H${X(2*i+1)}L${X(2*i+1,1)} ${[609,620,620,609][i]}L${X(2*i,1)} ${[600,618,621,614][i]}Z" fill="${R}"/>`}).join('')}<path d="M70 190H510L450 600Q290 630 130 600Z" fill="none" ${st}/>
<path d="M54 196 ${wave(54,526,196,6,-34)}L526 168H54Z" fill="${C}" ${st}/>${[[110,176,1,0],[205,166,1,80],[300,160,1.1,20],[395,166,1,120],[475,178,.95,45]].map(a=>kern(...a)).join('')}
<rect x="150" y="330" width="280" height="110" rx="16" fill="${K}" ${st}/><text x="290" y="412" font-family="Anton" font-size="74" text-anchor="middle" fill="${Y}">POPCORN</text>`;
const ticket=`<g transform="rotate(-6 300 220)"><path d="M20 90H580V170A50 50 0 0 0 580 270V350H20V270A50 50 0 0 0 20 170Z" fill="${C}" ${st}/><path d="M420 104V340" stroke="${K}" stroke-width="8" stroke-dasharray="16 14"/><text x="235" y="200" font-family="Anton" font-size="92" text-anchor="middle" fill="${R}">KINO</text><text x="235" y="300" font-family="Anton" font-size="84" text-anchor="middle" fill="${K}">10,00 €</text><path d="M492 160l17 38 41 4-31 27 9 41-36-21-36 21 9-41-31-27 41-4Z" fill="${Y}" ${st}/></g>`;
const reel=`<path d="M300 372Q470 420 590 350" fill="none" stroke="${K}" stroke-width="58"/><path d="M300 372Q470 420 590 350" fill="none" stroke="${C}" stroke-width="22" stroke-dasharray="20 16"/><g class="spin"><circle cx="270" cy="210" r="186" fill="#C9CFD6" ${st}/>${[0,1,2,3,4].map(i=>{const a=i*Math.PI*.4;return `<circle cx="${270+108*Math.cos(a)}" cy="${210+108*Math.sin(a)}" r="44" fill="${K}"/>`}).join('')}<circle cx="270" cy="210" r="26" fill="${Y}" ${st}/></g>`;
const state=`<path d="M60 170L300 40L540 170Z" fill="${C}" ${st}/><circle cx="300" cy="124" r="26" fill="${Y}" ${st}/><rect x="85" y="170" width="430" height="56" fill="${K}" ${st}/><text x="300" y="215" font-family="Anton" font-size="42" fill="${Y}" text-anchor="middle" letter-spacing="4">STAAT</text><rect x="100" y="226" width="400" height="150" fill="#DDE9F7" ${st}/>${[120,205,345,430].map(x=>`<rect x="${x}" y="226" width="50" height="150" fill="${C}" ${st}/>`).join('')}<rect x="262" y="280" width="76" height="96" fill="${K}"/><rect x="60" y="376" width="480" height="40" fill="${C}" ${st}/>`;
const hall=`<rect x="40" y="20" width="520" height="250" rx="10" fill="${C}" ${st}/><path d="M250 90L370 145L250 200Z" fill="${R}" ${st}/>${[0,1,2,3].map(i=>`<path d="M${30+i*140} 420V340Q${30+i*140} 300 ${70+i*140} 300H${110+i*140}Q${150+i*140} 300 ${150+i*140} 340V420Z" fill="#C93A4E" ${st}/>`).join('')}`;
const crew=man(30,'#E3A677',R,1)+man(310,'#8F5A36',Y,1)+`<rect x="0" y="392" width="600" height="46" rx="12" fill="#C9CFD6" ${st}/>`;
const mega=`<g class="shout"><path d="M150 170L420 50V370L150 260Z" fill="${Y}" ${st}/><rect x="70" y="160" width="90" height="110" rx="20" fill="${C}" ${st}/><path d="M180 268L210 400H270L246 290Z" fill="${K}" ${st}/><ellipse cx="420" cy="210" rx="38" ry="160" fill="${C}" ${st}/></g><g class="heat" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"><path d="M490 120L560 80"/><path d="M500 210H586"/><path d="M490 300L560 340"/></g>`;
const kiosk=`<rect x="70" y="150" width="660" height="330" fill="${C}" ${st}/><rect x="120" y="240" width="380" height="150" fill="#9BE3FF" ${st}/>${[180,260,340,430].map((x,i)=>kern(x,356,.85,i*70)).join('')}<rect x="560" y="250" width="120" height="230" fill="${V}" ${st}/><path d="M50 120H750L780 216H20Z" fill="${R}" ${st}/>${[0,1,2,3].map(i=>`<path d="M${120+i*175} 120h88l${-6+i*6} 96h-92Z" fill="${C}"/>`).join('')}<path d="M50 120H750L780 216H20Z" fill="none" ${st}/><rect x="190" y="16" width="420" height="108" rx="14" fill="${K}" ${st}/><text x="400" y="100" font-family="Anton" font-size="82" fill="${Y}" text-anchor="middle">POPCORN</text>`;
const tele=`<rect x="20" y="20" width="960" height="560" rx="30" fill="${K}" ${st}/><rect x="60" y="60" width="880" height="480" rx="8" fill="${B}"/><circle cx="760" cy="180" r="70" fill="${Y}" ${st}/><path d="M60 540V430L230 260L380 420L520 300L760 540Z" fill="${V}" ${st}/><path d="M60 540V470Q400 400 940 480V540Z" fill="${G}" ${st}/><path d="M430 200L590 290L430 380Z" fill="${C}" ${st}/><path d="M330 580L270 650M670 580L730 650" ${st}/>`;
const ITEMS=[['Verleih','4,50'],['Staat','1,00'],['Kinosaal','2,20'],['Personal','1,70'],['Sonstiges','1,50']];
const bars=(()=>{let s='',x=395;[10,5,16,6,10,18,5,8,14,5,18,8,6,14].forEach(b=>{s+=`<rect x="${x}" y="0" width="${b}" height="62" fill="${K}"/>`;x+=b+10.8});return s})();
const zig=(()=>{let s='';const w=86;for(let i=0;i<5;i++)s+=`L${755-w*(i+.5)} -50L${755-w*(i+1)} 0 `;return s})();
const mascot=`<g id="mb"><path id="shadow" fill="${K}" stroke="${K}" stroke-width="24" stroke-linejoin="round"/><path id="body" fill="${C}" ${st.replace('13','24')}/></g>
<g id="lines">${ITEMS.map((l,i)=>`<g class="ln" id="ln${i}"><text x="358" y="${808+i*56}" font-family="JB" font-size="37" fill="${K}">${l[0]}</text><text x="724" y="${808+i*56}" font-family="JB" font-size="37" fill="${K}" text-anchor="end">${l[1]}</text></g>`).join('')}
<g id="sum"><path d="M358 1060H724" stroke="${K}" stroke-width="6" stroke-dasharray="14 10"/><rect x="345" y="1076" width="392" height="72" fill="${R}"/><text x="358" y="1129" font-family="Anton" font-size="50" fill="${C}">TICKET</text><text x="724" y="1129" font-family="Anton" font-size="50" fill="${C}" text-anchor="end">−0,90 €</text><g id="plus"><rect x="345" y="1156" width="392" height="72" fill="${G}"/><text x="358" y="1209" font-family="Anton" font-size="50" fill="${K}">POPCORN</text><text x="724" y="1209" font-family="Anton" font-size="50" fill="${K}" text-anchor="end">+6,70 €</text></g><g transform="translate(0 1246)">${bars}</g></g></g>
<g id="head"><path d="M374 196Q540 164 706 196L692 372L388 372Z" fill="${K}" stroke="${K}" stroke-width="24" stroke-linejoin="round"/><path d="M383 288Q540 312 697 288L692 360L388 360Z" fill="${Y}"/><path d="M418 216Q413 238 416 262" fill="none" stroke="${C}" stroke-width="16" stroke-linecap="round"/><path d="M258 344Q540 376 822 344Q826 392 780 400Q540 440 300 400Q254 392 258 344Z" fill="${K}" stroke="${K}" stroke-width="14" stroke-linejoin="round"/></g>
<g id="glasses"><path d="M352 470L728 470L720 540Q706 594 640 594Q572 594 560 516L520 516Q508 594 440 594Q374 594 360 540Z" fill="${K}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/><path d="M398 496L432 496L404 552ZM452 496L468 496L430 570L416 562ZM598 496L632 496L604 552ZM652 496L668 496L630 570L616 562Z" fill="${C}"/></g>
<g id="mouth"><path d="M432 650Q560 690 668 630Q660 734 556 734Q464 734 432 650Z" fill="${K}" stroke="${K}" stroke-width="16" stroke-linejoin="round"/><path id="tongue" d="M500 712Q560 684 612 706Q590 730 556 730Q520 730 500 712Z" fill="${R}"/><path d="M452 662Q560 694 652 648L648 674Q556 712 462 682Z" fill="${C}"/><path d="M578 678L614 667L616 690L580 701Z" fill="${Y}"/></g>`;
/* ---------- Szenen ---------- */
const COL={hook:[R,'#FF7356'],ticket:[G,'#2FEA83'],verleih:[B,'#6BB4FF'],staat:[L,'#CBFA62'],miete:[P,'#FFA6D3'],personal:[Y,'#FFD753'],rest:[V,'#B0A4FF'],minus:[K,'#20221E'],pop:[Y,'#FFD753'],tv:[T,'#5CE5E0'],bon:[G,'#2FEA83']};
const COST=['verleih','staat','miete','personal','rest'];
const cost=(art,amt)=>svg(600,440,art,'','left:200px;top:515px').replace('class="a"','class="a art"')+(amt?`<div class="a tag" style="right:70px;top:835px">−${amt} €</div>`:'');
const fly=(n,c)=>Array.from({length:n},(_,i)=>svg(10,10,kern(0,0,.8+(i%3)*.18,0),'','left:540px;top:0').replace('class="a"',`class="a ${c}" data-i="${i}"`)).join('');
const row=(id,a,b,col,y)=>`<div class="a" id="${id}" style="left:110px;width:860px;top:${y}px;height:112px;background:${col};border:11px solid ${K};border-radius:20px;display:flex;justify-content:space-between;align-items:center;padding:0 34px 8px;font-size:66px"><span>${a}</span><span>${b}</span></div>`;
const H={
hook:`<div class="a c out" id="ti" style="z-index:3;top:190px;font-size:150px">WARUM IST<br>KINO-POPCORN<br><span style="color:${Y}">SO TEUER?</span></div>${fly(14,'rain')}${svg(580,630,bucket,'bk','left:250px;top:745px')}<div class="a tag" id="pr" style="left:640px;top:735px;font-size:128px">7,50 €</div><div class="a tag" id="abz" style="left:215px;top:1010px;font-size:190px;color:${R};background:${C};border:14px solid ${K}">ABZOCKE?</div>`,
ticket:cost(ticket),verleih:cost(reel,'4,50'),staat:cost(state,'1,00'),miete:cost(hall,'2,20'),personal:cost(crew,'1,70'),rest:cost(mega,'1,50'),
minus:`<div class="a" id="e1" style="left:90px;top:560px;width:800px;height:130px;background:${G};border-radius:18px;font-size:62px;padding:20px 30px;white-space:nowrap">Dein Ticket: 10,00 €</div><div class="a" id="e2" style="left:90px;top:720px;width:872px;height:130px;background:${R};border-radius:18px;font-size:62px;padding:20px 30px;white-space:nowrap">Kosten: 10,90 €</div><div class="a" id="e3" style="left:887px;top:530px;height:350px;border-left:8px dashed ${C}"></div><div class="a c" id="m90" style="top:960px;font-size:340px;color:${R};line-height:1">−0,90 €</div><div class="a c" id="hdf" style="top:1370px"><span class="pill" style="background:${Y};color:${K};font-size:36px">Quelle: Kinoverband HDF, 2021</span></div>`,
pop:`${fly(26,'burst')}${svg(580,630,bucket,'bp','left:250px;top:560px')}<div id="rows">${row('r0','Popcorn','7,50 €',C,1040)}${row('r1','Zutaten*','−0,30 €',C,1164)}${row('r2','Steuer','−0,49 €',C,1288)}${row('r3','bleiben rund','6,70 €',G,1412)}</div><div class="a c" id="est" style="top:1545px"><span class="pill" style="font-size:28px">*grob geschätzt · vor Personal, Miete usw.</span></div><div class="a tag" id="nix" style="left:180px;top:800px;font-size:92px;color:${C};background:${R};border:12px solid ${K}">Filmverleih: 0 Cent</div>`,
tv:svg(800,490,kiosk,'ki','left:140px;top:1120px')+svg(1000,660,tele,'te','left:40px;top:475px'),
bon:''};
const ORDER=Object.keys(H);
root.innerHTML=ORDER.map((s,i)=>`<div class="sc" id="s-${s}" style="z-index:${i+1}">${rays(...COL[s])}${H[s]}</div>`).join('')
+`<div class="a" id="cnt" style="z-index:30;left:0;width:1080px;top:135px;text-align:center"><div style="display:inline-block;background:${K};color:${C};border-radius:28px;padding:10px 46px 16px"><span style="font:700 34px JB;color:${G};vertical-align:36px;margin-right:26px">ÜBRIG</span><span id="cv" style="font-size:136px;line-height:1.15;display:inline-block;min-width:400px"></span></div><div style="margin-top:12px"><span class="pill" style="font-size:24px;padding:6px 16px">Beispiel 10-€-Ticket · Anteile: Kinoverband HDF, 2021</span></div></div>`
+svg(1080,1920,`<g id="mm">${mascot}</g>`,'ms','z-index:25;left:0;top:0')
+`<div class="a c out" id="cap" style="z-index:40;font-size:96px;-webkit-text-stroke-width:24px"></div>
<div class="a c" id="end" style="z-index:41;top:135px"><span class="pill" style="font-size:46px;padding:16px 34px">@bonzenbon</span></div>`
+svg(1080,2200,`<path d="M-20 100 ${Array.from({length:10},(_,i)=>`L${54+i*110} 0L${109+i*110} 100`).join('')} V2100 ${Array.from({length:10},(_,i)=>`L${1034-i*110} 2200L${979-i*110} 2100`).join('')} L-20 2100Z" fill="${C}" ${st.replace('13','20')}/>`,'wipe','z-index:50;left:0;top:0');
/* ---------- Zeitachse ---------- */
q('#s-hook').style.visibility='visible';let D,tl;const S={};const E={},fmt=v=>(v<-.004?'−':'')+Math.abs(v).toFixed(2).replace('.',',')+' €';
const cnt={v:10},m={x:540,y:2600,s:.8,r:-4,len:0},capEl=q('#cap');let ln;
function build(d){D=d;D.lines.forEach(l=>{S[l.scene]??=l.start;E[l.scene]=l.start+l.dur});
 ln=(s,n=0)=>D.lines.filter(l=>l.scene===s)[n];
 tl=gsap.timeline({paused:true});
 const pin=(s,t,r=0,r0=-20)=>tl.fromTo(s,{scale:0,rotation:r0},{scale:1,rotation:r,duration:.35,ease:'back.out(2)'},t);
 const slam=(s,t,r=0)=>tl.fromTo(s,{scale:3.5,opacity:0,rotation:0},{scale:1,opacity:1,rotation:r,duration:.2,ease:'power3.in'},t-.18);
 const shake=(s,t)=>tl.fromTo(s,{x:0,y:0},{keyframes:[{x:-22,y:14},{x:18,y:-12},{x:-10,y:6},{x:0,y:0}],duration:.25,immediateRender:false},t);
 const paper=['minus','pop','bon'];
 ORDER.forEach((s,i)=>{const t=i?S[s]-.22:0,id='#s-'+s;tl.set(id,{visibility:'visible'},t);
  if(i&&!paper.includes(s))tl.fromTo(id,{clipPath:'circle(0px at 540px 760px)'},{clipPath:'circle(1500px at 540px 760px)',duration:.36,ease:'power2.in'},t);
  if(paper.includes(s))tl.fromTo('#wipe',{y:1950},{y:-2250,duration:.62,ease:'none',immediateRender:s==='minus'},t-.31);
  if(i)tl.set('#s-'+ORDER[i-1],{visibility:'hidden'},t+.4)});
 // Hook
 tl.fromTo('#bk',{scale:1.25,rotation:-9,transformOrigin:'50% 100%'},{scale:1.08,rotation:-3,duration:.5,ease:'back.out(2)'},0);
 tl.fromTo('#ti',{scale:1.12},{scale:1,duration:.35,ease:'power3.out'},0);
 pin('#pr',1.15,9);tl.to('#pr',{scale:1.18,duration:.12,yoyo:true,repeat:1},1.75);
 const h1=ln('hook',1);tl.to('#bk',{rotation:4,duration:.3,ease:'back.out(3)'},h1.start);
 slam('#abz',h1.start+h1.dur*.66,-8);shake('#s-hook',h1.start+h1.dur*.66);
 // Ticket und Kosten
 tl.fromTo('#cnt',{y:-420},{y:0,duration:.4,ease:'back.out(1.5)'},S.ticket-.05);
 tl.to(m,{y:1140,duration:.6,ease:'back.out(1.3)'},S.ticket);
 tl.fromTo('#s-ticket .art',{scale:.3,rotation:-30},{scale:1,rotation:0,duration:.5,ease:'back.out(1.8)'},S.ticket+.1);
 tl.to('#s-ticket .art',{scale:1.12,duration:.14,yoyo:true,repeat:1},E.ticket-.75);
 let rest=10;ITEMS.forEach((it,i)=>{const s=COST[i],e=E[s]-.35;rest=+(rest-(+it[1].replace(',','.'))).toFixed(2);
  tl.fromTo(`#s-${s} .art`,{scale:.3,rotation:-14},{scale:1,rotation:0,duration:.45,ease:'back.out(1.8)'},S[s]-.1);
  tl.fromTo(`#s-${s} .tag`,{scale:0,rotation:30},{scale:1,rotation:-7,duration:.3,ease:'back.out(2.5)'},e-.25);
  tl.to(cnt,{v:rest,duration:.35,ease:'power1.out'},e);tl.fromTo('#cv',{scale:1.25,color:R},{scale:1,color:rest<0?R:C,duration:.4,immediateRender:false},e);
  tl.to(m,{len:i+1,duration:.35,ease:'steps(5)'},e+.05);tl.set('#ln'+i,{opacity:1},e+.15)});
 shake('#cnt',E.rest-.05);
 // Minus
 const a=ln('minus'),b=ln('minus',1);tl.set(m,{y:2600},S.minus-.22);tl.set('#cnt',{visibility:'hidden'},S.minus-.22);
 tl.fromTo('#e1',{scaleX:0,transformOrigin:'0 50%'},{scaleX:1,duration:.4,ease:'power3.out'},a.start+.5);
 tl.fromTo('#e2',{scaleX:0,transformOrigin:'0 50%'},{scaleX:1,duration:.8,ease:'power2.out'},a.start+1.2);
 tl.fromTo('#e3',{opacity:0},{opacity:1,duration:.15},a.start+1.95);
 slam('#m90',b.start+b.dur*.62);shake('#s-minus',b.start+b.dur*.62);tl.fromTo('#hdf',{opacity:0},{opacity:1,duration:.2},b.start+b.dur*.62+.3);
 // Popcorn
 const p0=ln('pop'),p1=ln('pop',1),p2=ln('pop',2);
 tl.fromTo('#bp',{scale:.3},{scale:1.25,duration:.5,ease:'back.out(1.8)'},p0.start-.12);
 tl.to('#bp',{scale:.8,y:-145,duration:.35,ease:'power2.inOut'},p1.start-.15);
 [['#r0',p1.start+.1],['#r1',p1.start+p1.dur*.38],['#r2',p1.start+p1.dur*.78],['#r3',p2.start+.45]].forEach(([s,t])=>tl.fromTo(s,{x:-1100},{x:0,duration:.35,ease:'back.out(1.2)'},t-.1));
 tl.fromTo('#est',{opacity:0},{opacity:1,duration:.2},p1.start+p1.dur*.45);
 tl.to('#r3',{scale:1.06,duration:.14,yoyo:true,repeat:3},p2.start+.95);
 slam('#nix',p2.start+p2.dur*.85,-6);
 // Fernseher
 const v=ln('tv');tl.fromTo('#ki',{y:900},{y:0,duration:.45,ease:'back.out(1.3)'},v.start);
 tl.to('#ki',{scale:1.07,duration:.13,yoyo:true,repeat:1},v.start+v.dur*.38);
 tl.fromTo('#te',{y:-1300},{y:0,duration:.3,ease:'power3.in'},v.start+v.dur*.55-.28);shake('#s-tv',v.start+v.dur*.55);
 tl.to('#ki',{scaleY:.9,transformOrigin:'50% 100%',duration:.1,yoyo:true,repeat:1},v.start+v.dur*.55);
 // Bon
 tl.set(m,{s:1.12,y:1500,r:-3,len:0},S.bon-.22);tl.to(m,{y:560,len:9,duration:1.05,ease:'steps(16)'},S.bon-.05);
 tl.set('#sum',{opacity:1},S.bon-.22);
 const z=ln('bon',1);tl.fromTo('#end',{scale:0},{scale:1,duration:.35,ease:'back.out(2)'},z.start+z.dur+.05);
 q('#sum').style.opacity=0;ITEMS.forEach((_,i)=>q('#ln'+i).style.opacity=0)}
const CAPY={hook:1480,minus:330,pop:260,tv:290,bon:210};
const WGT=w=>w.replace(/[^\wäöüß]/gi,'').replace(/\d/g,'xxxxx').length+2;
function seek(f){const t=f/30;tl.time(t);
 document.querySelectorAll('.rays').forEach(r=>r.style.transform=`rotate(${t*7}deg)`);
 q('#cv').textContent=fmt(cnt.v);
 const l=[...D.lines].reverse().find(l=>t>=l.start-.04),nx=D.lines[l?l.i+1:0];let txt='',p=0;
 if(l&&t<Math.min(l.start+l.dur+.3,nx?nx.start-.04:1e9)){const w=l.cap.map(WGT),sum=w.reduce((a,b)=>a+b),u=Math.min(.999,(t-l.start)/l.dur)*sum;let a=0;for(let i=0;i<w.length;i++){if(u<a+w[i]||i===w.length-1){txt=l.cap[i];p=t-(l.start+a/sum*l.dur);break}a+=w[i]}}
 capEl.innerHTML=txt.replace(/(\d[\d,]*( €| Cent| Euro)?)/g,`<span style="color:${Y}">$1</span>`);
 capEl.style.top=(l?CAPY[l.scene]??396:396)+'px';capEl.style.transform=`scale(${1+.16*Math.max(0,1-p/.12)})`;
 if(l&&l.i===D.lines.length-1&&t>l.start+l.dur){capEl.innerHTML='Schreib’s in die<br>Kommentare!';capEl.style.top='235px';capEl.style.transform='';}
 // Maskottchen
 const e=(D.env[f]||0)*.6+(D.env[f-1]||0)*.4,bob=Math.sin(t*Math.PI*108/60)*4;
 q('#mm').setAttribute('transform',`translate(${m.x} ${m.y+bob}) rotate(${m.r+Math.sin(t*2.1)*1.6}) scale(${m.s}) translate(-540 ${-196})`);
 const bon=t>=S.bon-.22;q('#ms').style.transform=`translateY(${bon?0:-m.len*36}px)`;
 const bot=bon?1345:2600,bd=`M325 350L755 350L755 ${bot} ${zig.replace(/L(\S+) (-?\d+)/g,(_,x,y)=>`L${x} ${bot+ +y}`)}Z`;
 q('#body').setAttribute('d',bd);q('#shadow').setAttribute('d',bd);q('#shadow').setAttribute('transform','translate(20 22)');
 q('#mouth').setAttribute('transform',`translate(0 ${650-650*(.5+.75*e)}) scale(1 ${.5+.75*e})`);
 q('#head').setAttribute('transform',`translate(0 ${-e*16})`);
 q('#glasses').setAttribute('transform',`translate(0 ${t%4<.18?6:0})`);
 // Popcorn fliegt
 document.querySelectorAll('.rain').forEach(g=>{const i=+g.dataset.i,x=((i*347)%1080)-540,y=((i*613+t*(330+i%4*90))%2200)-140;g.style.transform=`translate(${x}px,${y}px) rotate(${t*90+i*50}deg)`});
 const t0=ln('pop').start;document.querySelectorAll('.burst').forEach(g=>{const i=+g.dataset.i,u=t-t0-.1-i*.055;g.style.opacity=u>0?1:0;const vx=((i*37)%13-6)*95,vy=900+(i*53)%7*110;g.style.transform=`translate(${vx*u}px,${720-vy*u+1100*u*u}px) rotate(${u*260+i*40}deg)`});
 document.querySelectorAll('.spin').forEach(g=>g.setAttribute('transform',`rotate(${t*120} 270 210)`));
 document.querySelectorAll('.shout').forEach(g=>g.setAttribute('transform',`rotate(${Math.sin(t*14)*3} 250 220)`));
 document.querySelectorAll('.heat').forEach(g=>g.setAttribute('opacity',.55+.45*Math.sin(t*9)));}
window.build=build;window.seek=seek;
