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
    c.drawImage(image,0,0)
    // Conceal the second track until the pullback.
    c.fillStyle=bg;c.globalAlpha=1-wide;c.fillRect(0,630,1920,450);c.globalAlpha=1
    label('X . 0 0 2     /     尚 未 抵 达',960,95,26,'#c2a982')
    label('想 象',960,210,38)
    label(Math.floor(p*100)+'%',960,340,112,'#edbf74')
    c.globalAlpha=ramp(t,11.5,11.83)
    label('行 动     0%',960,816,60)
    c.globalAlpha=1
    const line=t<4.3?'有多少次，你还没开始，':t<8.64?'就已经想象过成功的样子？':t<11.83?'可此刻，':t<13.4?'你走了多远？':'我们在想象里走了很远，却在现实里，尚未抵达。'
    label(line,960,963,48)
  }
}
