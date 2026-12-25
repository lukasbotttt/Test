// Rendert alle Marken-Assets: node build.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const K='#111210', G='#12D96B', C='#FFF8E7', Y='#FFC91F';
const font = (n,f)=>`@font-face{font-family:${n};src:url(data:font/ttf;base64,${fs.readFileSync(path.join(__dirname,'fonts',f)).toString('base64')})}`;
const FONTS = font('Anton','Anton.ttf')+font('JB','JBMono700.ttf');
// gezackte Unterkante des Bons
let zig=''; const n=5,x0=325,x1=755,w=(x1-x0)/n;
for(let i=0;i<n;i++) zig+=`L${x1-w*(i+.5)} 846 L${x1-w*(i+1)} 918 `;
const bars=[10,5,16,6,10,18,5,8,14,5,18,8,6,14]; let bx=395, code='';
bars.forEach(b=>{code+=`<rect x="${bx}" y="752" width="${b}" height="62" fill="${K}"/>`;bx+=b+10.8;});
const mascot=`<g transform="translate(540 540) rotate(-6) scale(1.17) translate(-545 -560)" stroke-linejoin="round" stroke-linecap="round">
 <path d="M${x0} 350 L${x1} 350 L${x1} 918 ${zig}Z" transform="translate(20 22)" fill="${K}" stroke="${K}" stroke-width="24"/>
 <path d="M${x0} 350 L${x1} 350 L${x1} 918 ${zig}Z" fill="${C}" stroke="${K}" stroke-width="24"/>
 <path d="M374 196 Q540 164 706 196 L692 372 L388 372Z" fill="${K}" stroke="${K}" stroke-width="24"/>
 <path d="M383 288 Q540 312 697 288 L692 360 L388 360Z" fill="${Y}"/>
 <path d="M418 216 Q413 238 416 262" fill="none" stroke="${C}" stroke-width="16" opacity=".9"/>
 <path d="M258 344 Q540 376 822 344 Q826 392 780 400 Q540 440 300 400 Q254 392 258 350Z" fill="${K}" stroke="${K}" stroke-width="14"/>
 <path d="M352 470 L728 470 L720 540 Q706 594 640 594 Q572 594 560 516 L520 516 Q508 594 440 594 Q374 594 360 540Z" fill="${K}" stroke="${K}" stroke-width="12"/>
 <path d="M398 496 L432 496 L404 552Z M452 496 L468 496 L430 570 L416 562Z M598 496 L632 496 L604 552Z M652 496 L668 496 L630 570 L616 562Z" fill="${C}"/>
 <path d="M432 650 Q560 690 668 630 Q660 734 556 734 Q464 734 432 650Z" fill="${K}" stroke="${K}" stroke-width="16"/>
 <path d="M452 662 Q560 694 652 648 L648 674 Q556 712 462 682Z" fill="${C}"/>
 <path d="M578 678 L614 667 L616 690 L580 701Z" fill="${Y}"/>
 ${code}</g>`;
const svg=(inner,bg)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="100%" height="100%">${bg||''}${inner}</svg>`;
let rays=''; for(let i=0;i<16;i++){const a=i*Math.PI/8,b=a+Math.PI/16,p=t=>`${540+900*Math.cos(t)} ${540+900*Math.sin(t)}`;rays+=`<path d="M540 540L${p(a)}L${p(b)}Z" fill="#2FEA83"/>`;}
const pfp=svg(mascot,`<rect width="1080" height="1080" fill="${G}"/>${rays}`);
fs.writeFileSync('profilbild.svg',pfp);
const row=(a,b)=>`<div class=r><span>${a}</span><span>${b}</span></div>`;
const banner=`<div style="position:relative;width:2560px;height:1440px;background:${G};overflow:hidden">
 <svg style="position:absolute;inset:0" viewBox="0 0 1080 1080" preserveAspectRatio="xMidYMid slice" width="2560" height="1440">${rays}</svg>
 <div style="position:absolute;left:480px;top:500px;width:440px;height:440px">${svg(mascot)}</div>
 <div style="position:absolute;left:935px;top:548px;font:236px/1 Anton;color:${K}">BONZENBON</div>
 <div style="position:absolute;left:940px;top:818px;font:44px/1 JB;background:${K};color:${C};padding:18px 26px">Wer verdient an deinem Geld?</div></div>`;
(async()=>{const b=await chromium.launch();
 const shot=async(html,w,h,out,t)=>{const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(`<style>${FONTS}*{box-sizing:border-box}body{margin:0}</style>${html}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out,omitBackground:!!t});await p.close();};
 await shot(`<div style="width:1080px;height:1080px">${pfp}</div>`,1080,1080,'profilbild.png');
 await shot(`<div style="width:1080px;height:1080px">${svg(mascot)}</div>`,1080,1080,'maskottchen_transparent.png',true);
 await shot(banner,2560,1440,'youtube_banner.png');
 const c=s=>`<div style="width:${s}px;height:${s}px;border-radius:50%;overflow:hidden">${pfp}</div>`;
 await shot(`<div style="display:flex;gap:40px;align-items:center;padding:40px;background:#fff;height:500px">${c(400)}${c(110)}${c(48)}<div style="background:#000;padding:30px;display:flex;gap:30px;align-items:center">${c(110)}${c(48)}${c(32)}</div></div>`,1100,500,process.argv[2]||'/tmp/check.png');
 await b.close();})();
