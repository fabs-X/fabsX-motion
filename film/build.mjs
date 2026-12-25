import {execFileSync} from 'node:child_process'
import {mkdirSync,writeFileSync,existsSync} from 'node:fs'
import {score} from '../engine/clock.mjs'
const run=(cmd,args)=>execFileSync(cmd,args,{stdio:'inherit'})
const ff=(...args)=>run('ffmpeg',['-hide_banner','-loglevel','error','-y',...args])
const scenes=[['cinema',15,36],['study',36,75],['ribbon',75,102],['plan',102,138],['train',138,180]]
const num=t=>String(t).padStart(3,'0')
mkdirSync('out',{recursive:true})
const opening=process.argv[2]
if(opening)ff('-i',opening,'-c:v','copy','-an','out/000.mp4')
if(!existsSync('out/000.mp4'))throw Error('Pass the 15 second opening MP4 as the first argument.')
for(const [name,a,b] of scenes){
  const target='out/'+num(a)+'.mp4'
  if(!existsSync(target))run(process.execPath,[name+'.mjs',String(a),String(b),target])
}
if(!existsSync('out/score.wav')){
 writeFileSync('out/opening.f32',score())
 run(process.env.PYTHON || 'python',['score.py'])
}
const times=[0,...scenes.map(x=>x[1]),180]
for(const [i,t] of times.slice(0,-1).entries()){
 const details=JSON.parse(execFileSync('ffprobe',['-v','error','-of','json','-show_streams','out/'+num(t)+'.mp4'])).streams[0]
 if(details.codec_name!=='h264'||details.r_frame_rate!=='60/1'||details.width!==1920||details.height!==1080||Number(details.nb_frames)!==(times[i+1]-t)*60||details.time_base!=='1/15360')throw Error('Unexpected frame count or encoding at '+t)
}
writeFileSync('out/cut.txt',times.slice(0,-1).map(t=>'file '+num(t)+'.mp4').join('\n')+'\n')
const chapters=['想象与行动','第一次首映','理想的一周','明天','心理对照与 WOOP','窗外']
writeFileSync('out/chapters.txt',';FFMETADATA1\ntitle=尚未抵达\nartist=x的绝对值\n'+chapters.map((s,i)=>'[CHAPTER]\nTIMEBASE=1/1000\nSTART='+times[i]*1000+'\nEND='+times[i+1]*1000+'\ntitle='+s+'\n').join(''))
ff('-f','concat','-safe','0','-i','out/cut.txt','-i','out/score.wav','-i','out/chapters.txt','-map','0:v:0','-map','1:a:0','-map_metadata','2','-map_chapters','2','-c:v','copy','-af','volume=3.6dB,alimiter=limit=0.84:attack=4:release=70:level=false:latency=1','-c:a','aac','-b:a','256k','-movflags','+faststart','out/fabsX_X002_V5.mp4')
