#!/usr/bin/env node
/** Product trailer compositor. Artwork is rendered by Blender, not recreated here. */
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {spawn,spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const cache=resolve(root,'.cache/launch'),gallery=resolve(root,'gallery');
const args=process.argv.slice(2);const musicArg=args.indexOf('--music');
const music=musicArg>=0?resolve(args[musicArg+1]):resolve(root,'examples/night-train/song.wav');
const stills=args.includes('--stills');const outArg=args.indexOf('--output');
const output=outArg>=0?resolve(args[outArg+1]):resolve(gallery,'launch-demo.mp4');
const W=1920,H=1080,FPS=60,canvas=createCanvas(W,H),ctx=canvas.getContext('2d');
const C={ink:'#102A32',paper:'#FFF0D2',orange:'#EE744D',teal:'#77C0BE',muted:'#ACC4C0'};
const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
function text(s,x,y,size=44,col=C.paper,weight=600,family='Arial'){
 ctx.font=`${weight} ${size}px ${family}`;ctx.textBaseline='alphabetic';ctx.textAlign='left';ctx.fillStyle=col;ctx.fillText(s,x,y);
}
function rounded(x,y,w,h,r,col){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=col;ctx.fill()}
function line(x1,y1,x2,y2,col=C.teal,w=3){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function circle(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function bottomShade(color='dark'){
 let g=ctx.createLinearGradient(0,700,0,1080);
 if(color==='dark'){g.addColorStop(0,'#102A3200');g.addColorStop(.48,'#102A3280');g.addColorStop(1,'#102A32EE')}
 else{g.addColorStop(0,'#EFDFC100');g.addColorStop(.60,'#EFDFC1E8');g.addColorStop(1,'#EFDFC1')}
 ctx.fillStyle=g;ctx.fillRect(0,700,W,380);
}
const imageCache=new Map();
async function plate(name,t){
 const i=Math.max(name==='retimed'?360:0,Math.min(719,Math.floor(t*60+1e-6)));
 const path=resolve(cache,name,String(i).padStart(5,'0')+'.png');
 if(imageCache.has(path))return imageCache.get(path);
 if(!existsSync(path))throw Error('Render native frames first: '+path);
 const im=await loadImage(path);imageCache.set(path,im);
 if(imageCache.size>12)imageCache.delete(imageCache.keys().next().value);
 return im;
}
function timeline(x,y,w,t,key,col){
 line(x,y,x+w,y,'#55747A',3);const k=x+(key-6)/6*w;circle(k,y,8,col);
 const cursor=x+Math.max(0,Math.min(1,(t-6)/6))*w;line(cursor,y-12,cursor,y+12,C.paper,3);
 text(key.toFixed(2)+'s',k-30,y+42,25,col,500,'Menlo');
}
async function frame(t){
 ctx.fillStyle=C.ink;ctx.fillRect(0,0,W,H);
 if(t<12){
  const im=await plate('station',t);ctx.drawImage(im,0,0,W,H);bottomShade();
  if(t<3.1){
   text('Your song.',105,866,78);text('A video you can edit.',105,963,78);
   text('MUSIC TO MV',109,1018,25,C.teal,700);
  }else{
   text('Direct a small story.',105,942,70);
   text('THE RED COAT  /  NARRATIVE EXAMPLE',109,1006,26,C.teal);
  }
 }else if(t<18){
  const im=await plate('clocks',(t-12)*2);ctx.drawImage(im,0,0,W,H);bottomShade('paper');
  text('Give a phrase a visible action.',105,936,67,C.ink);
  text('PHASE DIFFERENCE  /  LYRIC-VISUAL EXAMPLE',109,1005,26,'#3D6668');
 }else if(t<24){
  const u=t-18,source=6+u,changed=u>=1.5;
  text('Move a keyframe. Render again.',88,115,70);
  text('motion.json',92,250,34,C.teal,600,'Menlo');
  const code=[['"id": "Right-Rotor",',C.paper],['"keys": [',C.muted],[`  {"t": ${changed?'8.04':'6.84'},`,changed?C.orange:C.teal],['   "rotation": -104}',C.paper],[']',C.muted]];
  code.forEach(([s,col],k)=>text(s,92,350+k*66,30,col,500,'Menlo'));
  line(92,726,560,726,'#3B5A60',2);
  text('6.84s',92,804,48,C.muted,600,'Menlo');text('→',285,804,48,C.teal);text('8.04s',360,804,48,changed?C.orange:C.muted,600,'Menlo');
  text('One key. 1.20 seconds later.',92,864,27,C.muted,500);
  const before=await plate('clocks',source),after=await plate(changed?'retimed':'clocks',source);
  for(const [i,im] of [before,after].entries()){
   const x=704+i*570;rounded(x,300,534,534,16,C.paper);
   ctx.save();ctx.beginPath();ctx.roundRect(x,300,534,534,16);ctx.clip();ctx.drawImage(im,840,120,720,720,x,300,534,534);ctx.restore();
   text(i?'AFTER':'BEFORE',x+4,255,28,i?C.orange:C.teal,700);
   timeline(x+22,888,490,source,i&&changed?8.04:6.84,i?C.orange:C.teal);
  }
  text('Edit in seconds. Keep the native Blender scene.',92,1016,40,C.paper,500);
 }else{
  const q=smooth((t-24)/.55);ctx.save();ctx.globalAlpha=q;
  text('MUSIC TO MV',110,108,29,C.teal,700);
  text('Make the next',110,300,104);text('one yours.',110,420,104);
  text('MP4 + motion.json + scene.blend',114,523,35,C.muted,500);
  text('Built for revisions.',114,600,42,C.teal);
  const im=await plate('clocks',(t-24)*2);ctx.save();ctx.beginPath();ctx.roundRect(1070,205,740,416,24);ctx.clip();ctx.drawImage(im,1070,205,740,416);ctx.restore();
  line(110,723,1810,723,'#3B5A60',2);
  text('github.com/FDU-liwenjie/music-to-mv',114,828,48);
  text('Try the examples. Star it if useful.',114,934,39,C.orange,500);
  ctx.restore();
 }
 // A restrained timing rail lives outside the example artwork's meaningful action.
 ctx.fillStyle=C.orange;ctx.fillRect(0,H-5,W*Math.min(1,t/30),5);
 return canvas;
}
async function covers(){
 const station=await plate('station',4.3),clocks=await plate('clocks',8.5);
 ctx.fillStyle=C.ink;ctx.fillRect(0,0,W,H);
 text('MUSIC TO MV',100,125,32,C.teal,700);
 text('Make a music video.',100,290,86);text('Keep the edit.',100,412,86,C.orange);
 text('A Codex skill. Native Blender scenes.',105,525,37,C.muted,500);
 rounded(1070,110,750,422,20,C.paper);ctx.save();ctx.beginPath();ctx.roundRect(1070,110,750,422,20);ctx.clip();ctx.drawImage(station,1070,110,750,422);ctx.restore();
 rounded(1300,575,520,292,20,C.paper);ctx.save();ctx.beginPath();ctx.roundRect(1300,575,520,292,20);ctx.clip();ctx.drawImage(clocks,1300,575,520,292);ctx.restore();
 circle(160,748,60,C.orange);ctx.fillStyle=C.ink;ctx.beginPath();ctx.moveTo(148,721);ctx.lineTo(148,775);ctx.lineTo(187,748);ctx.fill();
 text('Watch the 30-second demo',252,753,42);text('Real examples. One real keyframe edit.',106,938,35,C.muted,500);
 writeFileSync(resolve(gallery,'launch-poster.jpg'),canvas.toBuffer('image/jpeg',90));
 const cover=createCanvas(1280,640),c=cover.getContext('2d');c.fillStyle=C.ink;c.fillRect(0,0,1280,640);
 c.drawImage(canvas,0,0,1920,1080,0,-35,1280,720);writeFileSync(resolve(gallery,'social-preview.jpg'),cover.toBuffer('image/jpeg',90));
}
function makeFoley(path){
 const sr=48000,n=sr*30,buf=Buffer.alloc(44+n*4);buf.write('RIFF',0);buf.writeUInt32LE(36+n*4,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);buf.writeUInt32LE(sr,24);buf.writeUInt32LE(sr*4,28);buf.writeUInt16LE(4,32);buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(n*4,40);
 for(const [at,freq,peak] of [[12,470,.065],[18,620,.07],[19.5,940,.13],[24,710,.075]]){
  for(let i=0;i<sr*.18;i++){const t=i/sr;const y=Math.sin(2*Math.PI*freq*t)*Math.exp(-t*36)*Math.min(t/.003,1)*peak;const k=Math.floor(at*sr)+i;if(k>=n)break;const value=Math.round(y*32767);buf.writeInt16LE(value,44+k*4);buf.writeInt16LE(value,46+k*4)}
 }writeFileSync(path,buf);
}
async function main(){
 mkdirSync(gallery,{recursive:true});mkdirSync(cache,{recursive:true});
 if(args.includes('--covers')){await covers();return}
 if(stills){for(const t of [0,2.8,4.5,7.4,10.5,13.5,17.4,18.5,20.2,22.2,24.8,28.5]){await frame(t);writeFileSync(resolve(cache,`shot-${t}.jpg`),canvas.toBuffer('image/jpeg',90))}await covers();return}
 if(!existsSync(music))throw Error('Audio track not found. Generate the practice instrumental or pass --music.');
 const fx=resolve(cache,'foley.wav');makeFoley(fx);
 const filter='[1:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-18:TP=-2:LRA=8,afade=t=in:d=0.35,afade=t=out:st=28.8:d=1.2[bg];[bg][2:a]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.89:level=false:latency=true[a]';
 const ff=spawn('ffmpeg',['-hide_banner','-loglevel','warning','-y','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',String(FPS),'-i','pipe:0','-stream_loop','-1','-i',music,'-i',fx,'-filter_complex',filter,'-map','0:v:0','-map','[a]','-t','30','-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',output],{stdio:['pipe','inherit','inherit']});
 const done=once(ff,'close');ff.stdin.on('error',()=>{});
 for(let i=0;i<1800;i++){
  await frame(i/FPS);const rgba=ctx.getImageData(0,0,W,H).data;
  if(!ff.stdin.write(Buffer.from(rgba.buffer,rgba.byteOffset,rgba.byteLength)))await once(ff.stdin,'drain');
  if(i%300===0)console.log(`Trailer: ${i/60}/30 seconds`);
 }ff.stdin.end();const [code]=await done;if(code!==0)throw Error('FFmpeg encoding failed');
 await covers();console.log(output);
}
await main();
