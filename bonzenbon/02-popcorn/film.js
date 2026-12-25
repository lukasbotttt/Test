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
