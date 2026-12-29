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
