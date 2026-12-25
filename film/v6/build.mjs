import {execFileSync} from 'node:child_process'
import {mkdirSync,writeFileSync,existsSync} from 'node:fs'
import {chapters,captions} from './words.mjs'
const run=(cmd,args)=>execFileSync(cmd,args,{stdio:'inherit'})
const ff=(...args)=>run('ffmpeg',['-hide_banner','-loglevel','error','-y',...args])
const scenes=[['start',0,30],['tracks',30,42],['balance',42,66],['time',66,94],['return',94,138],['water',138,160],['tracks',160,180]]
const num=t=>String(t).padStart(3,'0')
mkdirSync('out/orbit',{recursive:true})
if(!existsSync('out/orbit/030.mp4')||!existsSync('out/orbit/160.mp4'))run(process.execPath,['plates.mjs'])
for(const [name,a,b] of scenes){
 const target='out/orbit/'+num(a)+'.mp4'
 if(!existsSync(target))run(process.execPath,[name+'.mjs',String(a),String(b),target])
 const details=JSON.parse(execFileSync('ffprobe',['-v','error','-of','json','-show_streams',target])).streams[0]
 if(details.codec_name!=='h264'||details.r_frame_rate!=='60/1'||details.width!==1920||details.height!==1080||Number(details.nb_frames)!==(b-a)*60||details.time_base!=='1/15360')throw Error('Rebuild this segment: '+target)
}
if(!existsSync('out/score.wav'))run(process.env.PYTHON || 'python',['music.py'])
writeFileSync('out/cut.txt',scenes.map(([,t])=>'file orbit/'+num(t)+'.mp4').join('\n')+'\n')
const meta=chapters.map(([t,s],i)=>'[CHAPTER]\nTIMEBASE=1/1000\nSTART='+t*1000+'\nEND='+(chapters[i+1]?.[0]??180)*1000+'\ntitle='+s+'\n')
writeFileSync('out/chapters.txt',';FFMETADATA1\ntitle=尚未抵达\nartist=x的绝对值\n'+meta.join(''))
const ts=t=>new Date(t*1000).toISOString().slice(11,23).replace('.',',')
writeFileSync('out/fabsX_尚未抵达.srt',captions.map(([a,b,s],i)=>(i+1)+'\n'+ts(a)+' --> '+ts(b)+'\n'+s+'\n').join('\n'))
ff('-f','concat','-safe','0','-i','out/cut.txt','-i','out/score.wav','-i','out/chapters.txt','-map','0:v:0','-map','1:a:0','-map_metadata','2','-map_chapters','2','-c:v','copy','-af','volume=3.2dB,alimiter=limit=0.84:attack=4:release=70:level=false:latency=1','-c:a','aac','-b:a','256k','-movflags','+faststart','out/fabsX_尚未抵达.mp4')
