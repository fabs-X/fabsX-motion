export const fps=60, frames=900
export const beats=[0.35,2,4.3,5.4,6.4,7.54,8.64,11.83,13.4]
export const clampFrame=n=>Math.max(0,Math.min(frames-1,Math.round(n)))
export const ramp=(t,start,end)=>Math.max(0,Math.min(1,(t-start)/(end-start)))
// Identical PCM for Web Audio playback and FFmpeg export.
export function score(rate=48000){
  const data=new Float32Array(rate*frames/fps)
  function note(start,hz,amp,decay,chirp=0){
    const offset=Math.round(start*rate)
    for(let i=0;i<rate*decay*8 && i+offset<data.length;i++){
      const t=i/rate
      data[i+offset]+=amp*Math.min(1,t*500)*Math.exp(-t/decay)*
        Math.sin(2*Math.PI*(hz*t+chirp*(1-Math.exp(-45*t))))
    }
  }
  ;[110,164.81,220,261.63,329.63,392,146.83,110,220].forEach((hz,i)=>{
    const t=beats[i]
    note(t,hz,.13,1.1); note(t,hz*1.502,.055,.92)
    note(t,52,.27,.21,2); note(t,1570,.08,.036)
  })
  for(let i=0;i<32;i++)note(7.54-3.24*(1-i/32)**1.45,820+i*28,.06,.018)
  for(let i=0;i<data.length;i++)data[i]=Math.tanh(data[i])*Math.min(1,(data.length-i)/rate*2)
  return data
}
