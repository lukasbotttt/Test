/* Bonzenbon #01 „Döner“ – komplette Animation. window.seek(frame) stellt jedes Bild deterministisch ein. */
const K='#111210',G='#12D96B',C='#FFF8E7',Y='#FFC91F',R='#FF5A3C',B='#4DA3FF',P='#FF8FC7',V='#9B8CFF',O='#FF9F2E',L='#B9F23C',T='#35D6D0';
const root=document.getElementById('root'),q=s=>document.querySelector(s);
const st=`stroke="${K}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"`;
const svg=(w,h,inner,id='',style='')=>`<svg id="${id}" class="a" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="${style}">${inner}</svg>`;
const rays=(c,o)=>{let s='';for(let i=0;i<18;i++){const a=i*Math.PI/9,b=a+Math.PI/18,p=t=>`${500+800*Math.cos(t)} ${500+800*Math.sin(t)}`;s+=`<path d="M500 500L${p(a)}L${p(b)}Z" fill="${o}"/>`}return `<svg class="rays" viewBox="0 0 1000 1000" style="background:${c}">${s}</svg>`};
const wave=(x0,x1,y,n,h)=>{const w=(x1-x0)/n;let d='';for(let i=0;i<n;i++)d+=`Q${x0+w*(i+.5)} ${y-h} ${x0+w*(i+1)} ${y} `;return d};
/* ---------- Zeichnungen ---------- */
const doner=`<path d="M50 240L84 128Q300 40 516 128L550 240Z" fill="#E2A047" ${st}/>
<g ${st}><rect x="120" y="96" width="170" height="52" rx="22" fill="#9A4B26" transform="rotate(-14 200 120)"/><rect x="270" y="84" width="190" height="52" rx="22" fill="#B45D2E" transform="rotate(8 360 110)"/><rect x="190" y="130" width="200" height="50" rx="22" fill="#A65329" transform="rotate(-5 290 150)"/><rect x="380" y="130" width="130" height="50" rx="22" fill="#9A4B26" transform="rotate(16 440 150)"/><rect x="85" y="150" width="130" height="48" rx="22" fill="#B45D2E" transform="rotate(-18 150 170)"/></g>
<circle cx="170" cy="205" r="46" fill="#FF4B34" ${st}/><circle cx="430" cy="205" r="46" fill="#FF4B34" ${st}/>
<path d="M200 235 ${wave(200,400,205,4,48)} L400 250Z" fill="#A24BC4" ${st}/>
<path d="M40 240 ${wave(40,560,228,9,46)} L560 270L40 270Z" fill="#5FD33B" ${st}/>
<path d="M42 240Q300 300 558 240Q530 390 350 515Q300 545 250 515Q70 390 42 240Z" fill="#F5BD5C" ${st}/>
<path d="M296 270Q300 326 320 326Q340 326 344 276Q370 274 386 270Q388 366 412 366Q436 366 440 256Q370 278 296 270Z" fill="${C}" ${st}/>
<g fill="#FFF2C9">${[[112,322],[92,280],[244,352],[366,350],[478,318],[506,278],[236,310],[352,308]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="6" transform="rotate(${i*37} ${x} ${y})"/>`).join('')}</g><path d="M112 366L160 392L206 370L252 398L300 374L348 398L394 370L440 392L488 366Q440 452 350 517Q300 547 250 517Q160 452 112 366Z" fill="#fff" ${st}/><path d="M176 424L206 402M250 484L300 430M330 500L394 424" stroke="${R}" stroke-width="16" stroke-linecap="round"/></g>`.replace(/<\/g>$/,'');
const tax=`<path d="M60 170L300 40L540 170Z" fill="${C}" ${st}/><circle cx="300" cy="124" r="26" fill="${Y}" ${st}/>
<rect x="85" y="170" width="430" height="56" fill="${K}" ${st}/><text x="300" y="215" font-family="Anton" font-size="42" fill="${Y}" text-anchor="middle" letter-spacing="4">FINANZAMT</text>
<rect x="100" y="226" width="400" height="150" fill="#DDE9F7" ${st}/>${[120,205,345,430].map(x=>`<rect x="${x}" y="226" width="50" height="150" fill="${C}" ${st}/>`).join('')}<rect x="262" y="280" width="76" height="96" fill="${K}"/><rect x="60" y="376" width="480" height="40" fill="${C}" ${st}/>`;
const spit=`<rect x="288" y="0" width="24" height="430" rx="10" fill="#B9C2CC" ${st}/>
<path id="meat" d="M130 50Q300 18 470 50Q486 80 462 108Q474 140 446 168Q456 200 426 228Q434 262 404 290Q408 326 376 348L224 348Q192 326 196 290Q166 262 174 228Q144 200 154 168Q126 140 138 108Q114 80 130 50Z" fill="#A65329" ${st}/>
<g fill="none" stroke="#7A3718" stroke-width="12" stroke-linecap="round"><path class="grain" d="M170 100Q240 116 290 104"/><path class="grain" d="M330 92Q390 104 430 92"/><path class="grain" d="M190 164Q260 180 320 164"/><path class="grain" d="M350 160Q390 166 414 158"/><path class="grain" d="M210 226Q270 240 330 226"/><path class="grain" d="M236 288Q290 302 350 288"/></g>
<rect x="190" y="372" width="220" height="40" rx="14" fill="#B9C2CC" ${st}/>
<g class="heat" fill="none" stroke="${Y}" stroke-width="16" stroke-linecap="round"><path d="M70 110q-28 30 0 60t0 60"/><path d="M30 130q-24 26 0 52t0 52"/><path d="M530 110q28 30 0 60t0 60"/><path d="M572 130q24 26 0 52t0 52"/></g>`;
const veg=`<g class="v0"><path d="M20 210Q26 96 140 92Q256 96 260 210Q140 250 20 210Z" fill="#F5BD5C" ${st}/><g fill="#FFF2C9"><ellipse cx="90" cy="150" rx="12" ry="7"/><ellipse cx="150" cy="130" rx="12" ry="7"/><ellipse cx="196" cy="168" rx="12" ry="7"/></g></g>
<g class="v1"><path d="M290 220 ${wave(290,560,190,5,70)} Q560 270 430 276Q300 270 290 220Z" fill="#5FD33B" ${st}/></g>
<g class="v2"><circle cx="150" cy="330" r="78" fill="#FF4B34" ${st}/><path d="M150 262l-28-26M150 262l28-26M150 262v-34" stroke="#2F9A2B" stroke-width="16" stroke-linecap="round"/><path d="M108 316q8-24 30-28" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g>
<g class="v3"><path d="M388 300L404 254L420 300Z" fill="${Y}" ${st}/><rect x="350" y="300" width="108" height="124" rx="20" fill="${C}" ${st}/><text x="404" y="378" font-family="Anton" font-size="36" text-anchor="middle" fill="${K}">SOSSE</text></g>`;
const man=(x,skin,cap,flip)=>`<g class="man" transform="translate(${x} 0)"><path d="M20 420Q20 262 130 262Q240 262 240 420Z" fill="${C}" ${st}/><path d="M72 420V320H188V420Z" fill="${R}" ${st}/><circle cx="130" cy="170" r="84" fill="${skin}" ${st}/><path d="M44 146Q50 58 130 58Q210 58 216 146Z" fill="${cap}" ${st}/><rect x="36" y="134" width="188" height="28" rx="12" fill="${K}"/><circle cx="102" cy="184" r="9" fill="${K}"/><circle cx="160" cy="184" r="9" fill="${K}"/>${flip?`<path d="M98 214Q130 242 164 214" fill="none" ${st}/>`:`<path d="M84 218Q108 196 131 212Q154 196 178 218Q154 232 131 220Q108 232 84 218Z" fill="${K}"/>`}</g>`;
const staff=`<text id="wq" x="300" y="370" font-family="Anton" font-size="380" text-anchor="middle" fill="${C}" stroke="${K}" stroke-width="26" paint-order="stroke">?</text>`+man(30,'#E3A677',R,0)+man(310,'#C98552',B,1)+`<rect x="0" y="392" width="600" height="46" rx="12" fill="#C9CFD6" ${st}/>`;
const shop=`<rect x="70" y="150" width="460" height="260" fill="${C}" ${st}/><rect x="110" y="236" width="210" height="120" fill="#9BE3FF" ${st}/><rect x="370" y="236" width="110" height="174" fill="${V}" ${st}/>
<path d="M50 120H550L574 206H26Z" fill="${R}" ${st}/>${[0,2,4].map(i=>`<path d="M${50+i*100+50} 120h50l${5+i*2} 86h-52Z" fill="${C}"/>`).join('')}<path d="M50 120H550L574 206H26Z" fill="none" ${st}/><rect x="170" y="34" width="260" height="86" rx="12" fill="${K}" ${st}/><text x="300" y="100" font-family="Anton" font-size="62" fill="${Y}" text-anchor="middle">DÖNER</text>
<path class="bolt" d="M530 20L470 130H520L496 222L590 96H536L566 20Z" fill="${Y}" ${st}/>`;
const bank=`<g class="term"><rect x="60" y="90" width="230" height="330" rx="30" fill="#3B3F45" ${st}/><rect x="92" y="124" width="166" height="96" rx="10" fill="${L}" ${st}/><text x="175" y="190" font-family="JB" font-size="40" text-anchor="middle" fill="${K}">OK</text>${[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${98+(i%3)*56}" y="${248+Math.floor(i/3)*50}" width="42" height="34" rx="8" fill="${C}"/>`).join('')}</g>
<g class="card"><rect x="270" y="170" width="310" height="196" rx="24" fill="${B}" ${st}/><rect x="270" y="210" width="310" height="38" fill="${K}"/><rect x="302" y="284" width="60" height="44" rx="8" fill="${Y}" ${st}/><text x="470" y="326" font-family="Anton" font-size="46" text-anchor="middle" fill="${C}">KREDIT</text></g>`;
const cup=`<path d="M60 110H300L272 470Q180 490 88 470Z" fill="${C}" ${st}/><path d="M68 210H292L280 366H80Z" fill="${B}" ${st}/><text x="180" y="314" font-family="Anton" font-size="70" fill="${C}" text-anchor="middle">AYRAN</text><path d="M46 112 ${wave(46,314,100,4,54)}Q316 140 180 140Q46 140 46 112Z" fill="#fff" ${st}/>`;
/* Maskottchen, Körper läuft endlos nach unten; Zeilen werden aufgedruckt */
const ITEMS=[['Steuer','0,49'],['Kalbfleisch','2,00'],['Beilagen','0,80'],['Personal','2,03'],['Laden','1,09'],['Kredit+Karte','0,29']];
const bars=(()=>{let s='',x=395;[10,5,16,6,10,18,5,8,14,5,18,8,6,14].forEach(b=>{s+=`<rect x="${x}" y="0" width="${b}" height="62" fill="${K}"/>`;x+=b+10.8});return s})();
const zig=(()=>{let s='';const w=86;for(let i=0;i<5;i++)s+=`L${755-w*(i+.5)} -50L${755-w*(i+1)} 0 `;return s})();
const mascot=`<g id="mb"><path id="shadow" fill="${K}" stroke="${K}" stroke-width="24" stroke-linejoin="round"/><path id="body" fill="${C}" ${st.replace('13','24')}/></g>
<g id="lines">${ITEMS.map((l,i)=>`<g class="ln" id="ln${i}"><text x="358" y="${808+i*56}" font-family="JB" font-size="37" fill="${K}">${l[0]}</text><text x="724" y="${808+i*56}" font-family="JB" font-size="37" fill="${K}" text-anchor="end">${l[1]}</text></g>`).join('')}
<g id="sum"><path d="M358 1116H724" stroke="${K}" stroke-width="6" stroke-dasharray="14 10"/><rect x="345" y="1134" width="392" height="72" fill="${G}"/><text x="358" y="1187" font-family="Anton" font-size="50" fill="${K}">GEWINN</text><text x="724" y="1187" font-family="Anton" font-size="50" fill="${K}" text-anchor="end">0,80 €</text><g transform="translate(0 1232)">${bars}</g></g></g>
<g id="head"><path d="M374 196Q540 164 706 196L692 372L388 372Z" fill="${K}" stroke="${K}" stroke-width="24" stroke-linejoin="round"/><path d="M383 288Q540 312 697 288L692 360L388 360Z" fill="${Y}"/><path d="M418 216Q413 238 416 262" fill="none" stroke="${C}" stroke-width="16" stroke-linecap="round"/><path d="M258 344Q540 376 822 344Q826 392 780 400Q540 440 300 400Q254 392 258 344Z" fill="${K}" stroke="${K}" stroke-width="14" stroke-linejoin="round"/></g>
<g id="glasses"><path d="M352 470L728 470L720 540Q706 594 640 594Q572 594 560 516L520 516Q508 594 440 594Q374 594 360 540Z" fill="${K}" stroke="${K}" stroke-width="12" stroke-linejoin="round"/><path d="M398 496L432 496L404 552ZM452 496L468 496L430 570L416 562ZM598 496L632 496L604 552ZM652 496L668 496L630 570L616 562Z" fill="${C}"/></g>
<g id="mouth"><path d="M432 650Q560 690 668 630Q660 734 556 734Q464 734 432 650Z" fill="${K}" stroke="${K}" stroke-width="16" stroke-linejoin="round"/><path id="tongue" d="M500 712Q560 684 612 706Q590 730 556 730Q520 730 500 712Z" fill="${R}"/><path d="M452 662Q560 694 652 648L648 674Q556 712 462 682Z" fill="${C}"/><path d="M578 678L614 667L616 690L580 701Z" fill="${Y}"/></g>`;
/* ---------- Szenen ---------- */
const COL={hook:[G,'#2FEA83'],tax:[B,'#6BB4FF'],meat:[R,'#FF7356'],veg:[L,'#CBFA62'],staff:[Y,'#FFD753'],rent:[P,'#FFA6D3'],bank:[V,'#B0A4FF'],profit:[K,'#20221E'],many:[O,'#FFB152'],knife:[R,'#FF7356'],ayran:[Y,'#FFD753'],ayran2:[T,'#5CE5E0'],bon:[G,'#2FEA83']};
const cost=(art,amt,x=0)=>svg(600,440,art,'',`left:${200+x}px;top:515px`).replace('class="a"','class="a art"')+`<div class="a tag" style="right:70px;top:835px">−${amt} €</div>`;
let minis='';for(let i=0;i<150;i++)minis+=`<svg class="a mini" viewBox="0 0 600 520" width="86" height="74" style="left:${72+(i%10)*95}px;top:${560+Math.floor(i/10)*66}px"><use href="#dn"/></svg>`;
const H={
hook:`<div class="a c out" id="ti" style="top:190px;font-size:150px">WER VERDIENT<br>AN DEINEM<br><span style="color:${Y}">DÖNER?</span></div>${svg(600,520,`<g id="dn">${doner}</g>`,'hd','left:240px;top:760px')}<div class="a tag" id="pr" style="left:640px;top:745px;font-size:128px">7,50 €</div>`,
tax:cost(tax,'0,49'),meat:cost(spit,'2,00'),veg:cost(veg,'0,80'),staff:cost(staff,'2,03'),rent:cost(shop,'1,09'),bank:cost(bank,'0,29'),
profit:`<div class="a c" id="p80" style="top:560px;font-size:370px;color:${Y};line-height:1">0,80 €</div><div class="a c" id="p0" style="top:1040px;font-size:76px;color:${C}">von 7,50 €</div><div class="a" id="barw" style="left:90px;top:1190px;width:900px;height:90px;border:10px solid ${C};border-radius:20px;overflow:hidden"><div id="bari" style="width:900px;height:100%;background:${Y}"></div></div><div class="a c" id="chef" style="top:1330px"><span class="pill" style="background:${Y};color:${K};font-size:40px">und das ist VOR seinem eigenen Lohn</span></div>`,
many:`${minis}`,
knife:`<div class="a c" style="top:570px"><span class="pill" style="font-size:36px">6 statt 7 Portionen pro Kilo</span></div>${svg(600,440,spit.replace('id="meat"',''),'ks','left:120px;top:700px')}<div id="slices"></div>${svg(120,520,`<path d="M20 20H92Q116 200 60 340L20 340Z" fill="#DCE4EC" ${st}/><rect x="10" y="340" width="70" height="160" rx="22" fill="${K}" ${st}/>`,'kn','left:640px;top:640px')}<div class="a tag" id="k33" style="left:300px;top:1230px;font-size:170px;color:${R}">−0,33 €</div><div class="a c" id="k47" style="top:1465px;font-size:70px;color:${K}">bleiben nur noch 0,47 €</div>`,
ayran:svg(600,440,man(170,'#E3A677',R,0),'am','left:55px;top:640px;transform-origin:0 0;transform:scale(1.6)')+`<div class="a" style="left:-20px;top:1290px;width:1120px;height:700px;background:#C9CFD6;border-top:16px solid ${K}"></div><div class="a" id="bub" style="left:560px;top:570px;background:${C};border:13px solid ${K};border-radius:50px;padding:6px 50px 20px;font-size:130px;letter-spacing:10px">...</div>`+svg(600,520,`<use href="#dn"/>`,'ad','left:260px;top:1190px'),
ayran2:`<div id="qq" class="a c out" style="top:440px;font-size:250px;line-height:1.05">GETRÄNK<br><span style="color:${Y}">DAZU?</span></div><div id="cmp" class="a" style="inset:0">${svg(360,480,cup,'cup','left:180px;top:560px')}${svg(600,520,`<use href="#dn"/>`,'cd','left:560px;top:690px;width:400px;height:347px')}
<div class="a" id="b1" style="left:210px;bottom:400px;width:300px;height:420px;background:${B};border:13px solid ${K};transform-origin:50% 100%"></div><div class="a" id="b2" style="left:600px;bottom:400px;width:300px;height:249px;background:${O};border:13px solid ${K};transform-origin:50% 100%"></div>
<div class="a out" id="n1" style="left:210px;width:300px;text-align:center;top:1370px;font-size:120px;color:${Y}">1,35 €</div><div class="a out" id="n2" style="left:600px;width:300px;text-align:center;top:1370px;font-size:120px">0,80 €</div>
<div class="a pill" id="f1" style="left:96px;top:1540px;font-size:25px;text-align:center;line-height:1.35">Getränk 2,50 €:<br>nach Steuer + Einkauf</div><div class="a pill" id="f2" style="left:560px;top:1540px;font-size:25px;text-align:center;line-height:1.35">Döner 7,50 €:<br>nach allen Kosten</div></div>`,
bon:`<div class="a c" id="src" style="top:1500px;z-index:3"></div>`};
const ORDER=Object.keys(H);
root.innerHTML=ORDER.map((s,i)=>`<div class="sc" id="s-${s}" style="z-index:${i+1}">${rays(...COL[s])}${H[s]}</div>`).join('')
+`<div class="a" id="cnt" style="z-index:30;left:0;width:1080px;top:135px;text-align:center"><div style="display:inline-block;background:${K};color:${C};border-radius:28px;padding:10px 46px 16px"><span style="font:700 34px JB;color:${G};vertical-align:36px;margin-right:26px">ÜBRIG</span><span id="cv" style="font-size:136px;line-height:1.15;display:inline-block;min-width:360px">7,50 €</span></div><div style="margin-top:12px"><span class="pill" style="font-size:24px;padding:6px 16px">Beispielrechnung Kalbsdöner · Quelle: Planpionier 11/2026</span></div></div>`
+svg(1080,1920,`<g id="mm">${mascot}</g>`,'ms','z-index:25;left:0;top:0')
+`<div class="a c out" id="cap" style="z-index:40;font-size:96px;-webkit-text-stroke-width:24px"></div>
<div class="a c" id="end" style="z-index:41;top:135px"><span class="pill" style="font-size:46px;padding:16px 34px">@bonzenbon</span></div>`
+svg(1080,2200,`<path d="M-20 100 ${Array.from({length:10},(_,i)=>`L${54+i*110} 0L${109+i*110} 100`).join('')} V2100 ${Array.from({length:10},(_,i)=>`L${1034-i*110} 2200L${979-i*110} 2100`).join('')} L-20 2100Z" fill="${C}" ${st.replace('13','20')}/>`,'wipe','z-index:50;left:0;top:0');
/* ---------- Zeitachse ---------- */
q('#s-hook').style.visibility='visible';let D,tl;const S={},E={};const fmt=v=>v.toFixed(2).replace('.',',')+' €';
const cnt={v:7.5},m={x:540,y:2300,s:.8,r:-4,len:0},capEl=q('#cap');
function build(d){D=d;D.lines.forEach(l=>{S[l.scene]??=l.start;E[l.scene]=l.start+l.dur});
 const ln=(s,n=0)=>D.lines.filter(l=>l.scene===s)[n];
 tl=gsap.timeline({paused:true});const pop=(s,t,o={})=>tl.fromTo(s,{scale:0,rotation:o.r0??-20},{scale:1,rotation:o.r??0,duration:.4,ease:'back.out(2)',immediateRender:true},t);
 const paper=['profit','ayran','bon'];
 ORDER.forEach((s,i)=>{const t=i?S[s]-.22:0,id='#s-'+s;tl.set(id,{visibility:'visible'},t);
  if(i&&!paper.includes(s))tl.fromTo(id,{clipPath:'circle(0px at 540px 760px)'},{clipPath:'circle(1500px at 540px 760px)',duration:.36,ease:'power2.in'},t);
  if(paper.includes(s))tl.fromTo('#wipe',{y:1950},{y:-2250,duration:.62,ease:'none'},t-.31);
  if(i)tl.set('#s-'+ORDER[i-1],{visibility:'hidden'},t+.4)});
 // Hook
 tl.fromTo('#hd',{scale:1.75,rotation:-10},{scale:1.2,rotation:-5,duration:.5,ease:'back.out(2)'},0);
 tl.fromTo('#ti',{scale:1.12},{scale:1,duration:.35,ease:'power3.out'},0);
 pop('#pr',.72,{r:9});tl.to('#pr',{scale:1.18,duration:.12,yoyo:true,repeat:1},1.25);
 tl.to('#hd',{x:0,rotation:6,duration:.3,ease:'back.out(3)'},ln('hook',1).start);
 // Kosten
 tl.fromTo('#cnt',{y:-420},{y:0,duration:.4,ease:'back.out(1.5)'},S.tax-.05);
 tl.to(m,{y:1140,duration:.6,ease:'back.out(1.3)'},S.tax);
 let rest=7.5;ITEMS.forEach((it,i)=>{const s=['tax','meat','veg','staff','rent','bank'][i],v=+it[1].replace(',','.'),e=E[s]-.35;rest=+(rest-v).toFixed(2);
  if(s!=='tax')tl.fromTo(`#s-${s} .art`,{scale:.3,rotation:-14},{scale:1,rotation:0,duration:.45,ease:'back.out(1.8)'},S[s]-.1);
  else tl.fromTo(`#s-tax .art`,{scale:.3,y:200},{scale:1,y:0,duration:.45,ease:'back.out(1.8)'},ln('tax').start+1.0);
  tl.fromTo(`#s-${s} .tag`,{scale:0,rotation:30},{scale:1,rotation:-7,duration:.3,ease:'back.out(2.5)'},e-.25);
  tl.to(cnt,{v:rest,duration:.35,ease:'power1.out'},e);tl.fromTo('#cv',{scale:1.25,color:R},{scale:1,color:C,duration:.4,immediateRender:false},e);
  tl.set('#ln'+i,{opacity:1},e+.15);tl.to(m,{len:i+1,duration:.35,ease:'steps(5)'},e+.05)});
 // die Überraschung: Personal
 const sf=ln('staff');tl.to('#wq',{opacity:0,duration:.1},sf.start+sf.dur*.5-.05);tl.fromTo('#s-staff .man',{opacity:0},{opacity:1,duration:.05,stagger:.14},sf.start+sf.dur*.5);tl.fromTo('#s-staff .man',{y:120},{y:0,duration:.4,stagger:.14,ease:'back.out(1.8)'},sf.start+sf.dur*.5);
 // Gewinn
 tl.to('#cnt',{y:-460,duration:.25,ease:'power2.in'},S.profit-.4);tl.set(m,{y:2600},S.profit-.22);
 tl.fromTo('#p80',{scale:4,opacity:0},{scale:1,opacity:1,duration:.22,ease:'power3.in'},S.profit+.45);
 tl.fromTo('#s-profit',{x:0},{keyframes:[{x:-22,y:14},{x:18,y:-12},{x:-10,y:6},{x:0,y:0}],duration:.25,immediateRender:false},S.profit+.67);
 tl.fromTo('#p0',{opacity:0},{opacity:1,duration:.2},S.profit+.9);
 tl.fromTo('#barw',{opacity:0},{opacity:1,duration:.15},S.profit+.95);tl.fromTo('#bari',{width:880},{width:94,duration:.8,ease:'power3.inOut'},S.profit+1.05);
 tl.fromTo('#chef',{scale:0},{scale:1,duration:.35,ease:'back.out(2)'},ln('profit',1).start+.35);
 // 150 Gerichte
 tl.fromTo('.mini',{scale:0},{scale:1,duration:.25,ease:'back.out(2)',stagger:.0085},S.many+.35);
 // Messer
 const kn=ln('knife');for(let i=0;i<3;i++)tl.fromTo('#kn',{y:-120,rotation:4},{y:190,rotation:-3,duration:.34,ease:'power2.inOut',immediateRender:!i},S.knife+.25+i*.7);
 [0,1,2].forEach(i=>{const w=[26,46,84][i];q('#slices').insertAdjacentHTML('beforeend',svg(w+20,260,`<rect x="10" y="10" width="${w}" height="230" rx="18" fill="#B45D2E" ${st}/>`,'sl'+i,`left:${700+[0,70,165][i]}px;top:880px`));
  tl.fromTo('#sl'+i,{x:-180,rotation:0,opacity:0},{x:0,rotation:7,opacity:1,duration:.3,ease:'back.out(1.6)'},S.knife+.5+i*.7)});
 const kb=kn.start+kn.dur-.85;tl.fromTo('#k33',{scale:3,opacity:0,rotation:0},{scale:1,opacity:1,rotation:-6,duration:.2,ease:'power3.in'},kb-.15);tl.fromTo('#k47',{opacity:0},{opacity:1,duration:.2},kb+.3);
 // Theke
 tl.fromTo('#bub',{scale:0,transformOrigin:'0% 100%'},{scale:1,duration:.35,ease:'back.out(2)'},S.ayran+1.5);
 tl.fromTo('#ad',{y:500},{y:0,duration:.5,ease:'back.out(1.4)'},S.ayran+.2);
 // Getränk dazu?
 const a0=ln('ayran2'),a1=ln('ayran2',1);
 tl.fromTo('#qq',{scale:.2,rotation:-12},{scale:1,rotation:-5,duration:.3,ease:'back.out(2.4)'},a0.start-.08);
 tl.to(m,{y:1190,s:1.15,len:0,duration:.01},S.ayran2-.2);tl.to(m,{y:1090,duration:.35,ease:'back.out(1.5)'},S.ayran2-.05);
 tl.to(m,{y:2600,duration:.3,ease:'power2.in'},a1.start-.12);tl.to('#qq',{scale:0,duration:.25,ease:'back.in(2)'},a1.start-.12);
 tl.fromTo('#cup',{y:1500,rotation:20},{y:0,rotation:0,duration:.45,ease:'back.out(1.5)'},a1.start+.1);
 const f=a1.start+a1.dur*.36,g=a1.start+a1.dur*.66;
 tl.to('#cup',{y:-0,duration:.1},f);tl.fromTo('#b1',{scaleY:0},{scaleY:1,duration:.5,ease:'power3.out'},f);tl.fromTo('#n1',{scale:0},{scale:1,duration:.3,ease:'back.out(2)'},f+.35);tl.fromTo('#f1',{opacity:0},{opacity:1,duration:.2},f+.45);
 tl.fromTo('#cd',{y:-1500,rotation:-30},{y:0,rotation:0,duration:.4,ease:'back.out(1.2)'},g);tl.fromTo('#b2',{scaleY:0},{scaleY:1,duration:.4,ease:'power3.out'},g);tl.fromTo('#n2',{scale:0},{scale:1,duration:.3,ease:'back.out(2)'},g+.25);tl.fromTo('#f2',{opacity:0},{opacity:1,duration:.2},g+.35);
 tl.to('#n1',{scale:1.25,duration:.15,yoyo:true,repeat:3},g+.8);
 // Bon
 tl.set(m,{s:1.12,y:1500,r:-3,len:0},S.bon-.22);tl.to(m,{y:560,len:9,duration:1.05,ease:'steps(16)'},S.bon-.05);
 tl.set('#sum',{opacity:1},S.bon-.1);
 tl.fromTo('#end',{scale:0},{scale:1,duration:.35,ease:'back.out(2)'},ln('bon',1).start+ln('bon',1).dur+.05);
 q('#sum').style.opacity=0;ITEMS.forEach((_,i)=>q('#ln'+i).style.opacity=0)}
const CAPY={hook:1390,profit:330,many:300,knife:300,ayran:300,ayran2:300,bon:210};
const WGT=w=>w.replace(/[^\wäöüß]/gi,'').replace(/\d/g,'xxxxx').length+2;
function seek(f){const t=f/30;tl.time(t);
 document.querySelectorAll('.rays').forEach(r=>r.style.transform=`rotate(${t*7}deg)`);
 q('#cv').textContent=fmt(cnt.v);
 // Untertitel
 const l=[...D.lines].reverse().find(l=>t>=l.start-.04),nx=D.lines[l?l.i+1:0];let txt='',p=0;
 if(l&&!(l.scene==='ayran2'&&l.i===D.lines.find(x=>x.scene==='ayran2').i)&&t<Math.min(l.start+l.dur+.3,nx?nx.start-.04:1e9)){const w=l.cap.map(WGT),sum=w.reduce((a,b)=>a+b),u=Math.min(.999,(t-l.start)/l.dur)*sum;let a=0;for(let i=0;i<w.length;i++){if(u<a+w[i]||i===w.length-1){txt=l.cap[i];p=t-(l.start+a/sum*l.dur);break}a+=w[i]}}
 capEl.innerHTML=txt.replace(/(\d[\d,]*( €| Cent| Euro)?)/g,`<span style="color:${Y}">$1</span>`);
 capEl.style.top=(l?CAPY[l.scene]??396:396)+'px';capEl.style.transform=`scale(${1+.16*Math.max(0,1-p/.12)})`;
 if(l&&l.scene==='bon'&&l.i===D.lines.length-1&&t>l.start+l.dur){capEl.innerHTML='Schreib’s in die<br>Kommentare!';capEl.style.top='235px';capEl.style.transform='';}
 // Maskottchen
 const e=(D.env[f]||0)*.6+(D.env[f-1]||0)*.4,bob=Math.sin(t*Math.PI*108/60)*4;
 q('#mm').setAttribute('transform',`translate(${m.x} ${m.y+bob}) rotate(${m.r+Math.sin(t*2.1)*1.6}) scale(${m.s}) translate(-540 ${-196})`);
 /* m.y = Oberkante Hut; Papier hebt sich je Zeile */
 const bon=t>=S.bon-.22,shift=bon?0:-m.len*36/m.s;q('#ms').style.transform=`translateY(${shift*m.s}px)`;
 const bot=bon?1330:2600,bd=`M325 350L755 350L755 ${bot} ${zig.replace(/L(\S+) (-?\d+)/g,(_,x,y)=>`L${x} ${bot+ +y}`)}Z`;
 q('#body').setAttribute('d',bd);q('#shadow').setAttribute('d',bd);q('#shadow').setAttribute('transform','translate(20 22)');
 q('#mouth').setAttribute('transform',`translate(0 ${650-650*(.5+.75*e)}) scale(1 ${.5+.75*e})`);
 q('#head').setAttribute('transform',`translate(0 ${-e*16})`);
 const gl=t%4<.18?6:0;q('#glasses').setAttribute('transform',`translate(0 ${gl})`);
 // Kleinkram in Bewegung
 document.querySelectorAll('.grain').forEach((g,i)=>g.setAttribute('transform',`translate(${Math.sin(t*4+i)*16} 0)`));
 document.querySelectorAll('.heat').forEach(g=>g.setAttribute('opacity',.55+.45*Math.sin(t*9)));
 document.querySelectorAll('.bolt').forEach(g=>g.setAttribute('transform',`translate(0 ${Math.sin(t*8)*8})`));
 document.querySelectorAll('.card').forEach(g=>g.setAttribute('transform',`translate(${Math.sin(t*5)*22} 0)`));
 [0,1,2,3].forEach(i=>document.querySelectorAll('.v'+i).forEach(g=>g.setAttribute('transform',`translate(0 ${Math.sin(t*5+i*1.4)*12})`)));
 const pul=1+.03*Math.sin(t*Math.PI*108/60);q('#s-ayran #am').style.transform=`scale(${1.6*pul})`;}
window.build=build;window.seek=seek;
