import {scene} from './projects/X002-not-yet-arrived/scene'
import {clampFrame,fps,frames,score} from './engine/clock.mjs'
const canvas=document.querySelector('canvas')!, draw=scene(canvas.getContext('2d')!)
const slider=document.querySelector('input')!, play=document.querySelector('button')!
let frame=0, source:AudioBufferSourceNode|undefined, origin=0, raf=0
let audio:AudioContext, buffer:AudioBuffer
function seek(n:number){
  frame=clampFrame(n);draw(frame);slider.value=String(frame)
  document.querySelector('output')!.value=String(frame).padStart(3,'0')+' / 899'
}
function stop(){
  cancelAnimationFrame(raf);source?.stop();source=undefined;play.textContent='播放'
}
function tick(){
  const n=Math.floor((audio.currentTime-origin)*fps)
  if(n!==frame)seek(n)
  if(n>=frames)stop();else raf=requestAnimationFrame(tick)
}
play.onclick=()=>{
  if(source)return stop()
  if(frame===frames-1)seek(0)
  if(!audio){
    audio=new AudioContext()
    const pcm=score(audio.sampleRate)
    buffer=audio.createBuffer(1,pcm.length,audio.sampleRate)
    buffer.getChannelData(0).set(pcm)
  }
  void audio.resume()
  source=audio.createBufferSource();source.buffer=buffer;source.connect(audio.destination)
  origin=audio.currentTime-frame/fps;source.start(0,frame/fps)
  play.textContent='暂停';tick()
}
slider.oninput=()=>{stop();seek(+slider.value)}
document.querySelector('#prev')!.addEventListener('click',()=>{stop();seek(frame-1)})
document.querySelector('#next')!.addEventListener('click',()=>{stop();seek(frame+1)})
seek(0)
Object.assign(window,{capture:(n:number)=>{seek(n);return canvas.toDataURL('image/jpeg',.96).split(',')[1]}})
