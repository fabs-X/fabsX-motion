import {instrument} from '../../components/rail'
import {fps,ramp} from '../../engine/clock.mjs'
export function scene(c:CanvasRenderingContext2D){
  const draw=instrument()
  const bg=c.createRadialGradient(825,480,40,900,500,1050)
  bg.addColorStop(0,'#392719');bg.addColorStop(1,'#09090a')
  function label(s:string,x:number,y:number,size:number,color='#f6ead6'){
    c.fillStyle=color;c.font=size+'px Georgia,"Noto Serif CJK SC",SimSun,serif'
    c.textAlign='center';c.fillText(s,x,y)
  }
  return (frame:number)=>{
    const t=frame/fps,{image,p,wide}=draw(t)
    c.fillStyle=bg;c.fillRect(0,0,1920,1080)
    c.shadowColor="#070403";c.shadowBlur=32;c.shadowOffsetY=16
    c.drawImage(image,0,0)
    c.shadowBlur=0;c.shadowOffsetY=0
    label('X . 0 0 2     /     尚 未 抵 达',960,95,26,'#c2a982')
    label('想 象',960,190,35)
    label(Math.floor(p*100)+'%',960,317,100,'#edbf74')
    c.globalAlpha=ramp(t,11.5,11.83)
    label('行 动     0%',960,830,60)
    // Fade before the second rail crosses the subtitle baseline (V4.2).
    c.globalAlpha=frame>=540 && frame<=670
      ? 1-ramp(frame,540,573)+ramp(frame,630,670)*(1-4*wide*(1-wide))
      : 1-4*wide*(1-wide)
    const line=t<4.3?'有多少次，你还没开始，':t<8.64?'就已经想象过成功的样子？':t<11.83?'可此刻，':t<13.4?'你走了多远？':'我们在想象里走了很远，却在现实里，尚未抵达。'
    label(line,960,963,48)
    c.globalAlpha=1
  }
}
