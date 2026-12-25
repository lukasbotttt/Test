// node render.js            -> ganzes Video (4 Browser parallel)
// node render.js 0,30,90 X  -> Einzelbilder nach X/
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn,execFileSync}=require('child_process');
const D=JSON.parse(fs.readFileSync(__dirname+'/audio/env.json'));
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e);process.exitCode=1});await p.goto('file://'+__dirname+'/index.html');await p.evaluate(async d=>{await Promise.all(['100px Anton','30px JB'].map(f=>document.fonts.load(f)));build(d);seek(0)},D);return p};
const shot=(p,f)=>p.evaluate(f=>seek(f),f).then(()=>p.screenshot({type:'jpeg',quality:93}));
if(process.argv[2]){const p=await open(),o=process.argv[3];fs.mkdirSync(o,{recursive:true});for(const f of process.argv[2].split(','))fs.writeFileSync(`${o}/${String(f).padStart(5,'0')}.jpg`,await shot(p,+f));await b.close();return}
const N=4,o=__dirname+'/out';fs.mkdirSync(o,{recursive:true});const per=Math.ceil(D.frames/N);
await Promise.all([...Array(N).keys()].map(async k=>{const p=await open();const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-threads','1','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',`${o}/p${k}.mp4`],{stdio:['pipe','inherit','inherit']});
 const done=new Promise((r,j)=>ff.on('close',c=>c?j(Error('ffmpeg '+c)):r()));
 for(let f=k*per;f<Math.min(D.frames,(k+1)*per);f++)if(!ff.stdin.write(await shot(p,f)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await done}));
await b.close();fs.writeFileSync(o+'/l.txt',[...Array(N).keys()].map(k=>`file p${k}.mp4`).join('\n'));
execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-i',o+'/l.txt','-i',__dirname+'/audio/mix.wav','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',__dirname+'/bonzenbon_02_popcorn.mp4']);
})();
