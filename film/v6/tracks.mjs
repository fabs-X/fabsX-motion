import {orbit} from '../../components/orbit.mjs'
import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from '../studio.mjs'
import {finish,message} from './shared.mjs'
import {loadImage} from '@napi-rs/canvas'
let prev=-1,img
async function load(n){
 if(n!==prev){img=await loadImage('out/plates/'+n+'.png');prev=n}
 return img
}
export async function tracks(t){
 bg(t,.48)
 if(t>=160&&t<165){
   message(t,160,165,'这个方向不错，可以继续推进','stop')
 }else if(t<174.38){
   const end=t>160
   const n=Math.round(t*60)
   const shot=await load(end?max(10140,min(10289,n)):min(2219,n))
   const enter=end?165:30
   const k=on(t,enter,end?174.38:42,.56)
   const f=end?r(t,169,170.5):r(t,32,36)
   const a=.5-.5*cos(f*pi)
   const top=end?80:20+60*a
   const bottom=end?20+a:20
   group(960,end?497:526,end?1.02+.06*e(t,165,172):1,k,()=>{
    if(end){
     c.drawImage(shot,0,550,1920,515,-960,-105,1920,515)
     txt('现 实 进 度',0,-238,39,gold)
     txt(Math.floor(bottom)+'%',0,194,123,white,roman)
     if(t>=170.5){
      const dt=t-170.5
      fade(exp(-1.5*dt),()=>arc(-343,-2,34+dt*115,'#fce0a2',2.5))
     }
     return
    }
    c.drawImage(shot,-960,-540)
    for(let i=0;i<2;i++){
     const y=i?308:-293
     const val=i?bottom:top,color=i?white:gold
     txt(i?'现实进度':'情绪进度',-45,y,42,color,serif,'right')
     txt(Math.floor(val)+'%',12,y-3,86,color,roman,'left')
    }

   })
   if(!end)fade(on(t,30.5,41.75),()=>txt('示意刻度',1743,806,21,grey,sans,'right'))
   exposure(t,end?[]:[36])
 }
 if(t>=174.3){
   const k=on(t,174.3,180,.77),a=e(t,174.5,176.35)
   fade(e(t,174.3,180),()=>rect(0,0,1920,1080,'#050507'))
   fade(k,()=>{
    txt('尚 未 抵 达',960,430,115,white)
    line(960-350*a,566,960+350*a,566,'#856a48',1.4)
    glowDot(960,566,5)
    fade(e(t,175.6,176.7),()=>{
     txt('内心安静，行动坚定。',960,683,55,gold)
     orbit(c,t-175.6,960,859,108)
     txt('x 的 绝 对 值',960,954,30,white)
    })
   })
 }
 finish(t)
}
if(process.argv[1].endsWith('tracks.mjs'))await render(tracks)
