import {createCanvas} from '@napi-rs/canvas'
import {once} from 'node:events'
import {mkdirSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {orbit,period} from '../../components/orbit.mjs'

const side=512, fps=60
const canvas=createCanvas(side,side)
const ctx=canvas.getContext('2d')
mkdirSync('out',{recursive:true})
const ff=spawn('ffmpeg',[
  '-loglevel','error','-y','-f','rawvideo','-s',side+'x'+side,'-pix_fmt','rgba',
  '-r',String(fps),'-i','-', '-an','-c:v','prores_ks','-threads','2','-profile:v','4444',
  '-pix_fmt','yuva444p10le','-alpha_bits','16','-vendor','apl0',
  '-movflags','+faststart','out/fabsX_Orbit_Loop.mov'
],{stdio:['pipe','ignore','inherit']})
const done=once(ff,'close')
for(let i=0;i<period*fps;i++){
  ctx.clearRect(0,0,side,side)
  orbit(ctx,i/fps,side/2,side/2,420,{intro:false})
  // Supply straight alpha so the strokes can be composited on any background.
  const frame=ctx.getImageData(0,0,side,side)
  if(!ff.stdin.write(Buffer.from(frame.data.buffer)))await once(ff.stdin,'drain')
}
ff.stdin.end()
const [code]=await done
if(code)throw Error('ProRes encoder failed '+code)
