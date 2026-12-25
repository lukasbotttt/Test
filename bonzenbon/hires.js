// Profilbild in 4096x4096 aus dem SVG rendern: node hires.js
const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:1024},deviceScaleFactor:4});
await p.setContent(`<style>body{margin:0}svg{display:block;width:1024px;height:1024px}</style>${fs.readFileSync(__dirname+'/profilbild.svg','utf8')}`);
await p.screenshot({path:__dirname+'/profilbild_4096.png'});await b.close();})();
