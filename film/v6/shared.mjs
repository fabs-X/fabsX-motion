import {orbit} from '../../components/orbit.mjs'
import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from '../studio.mjs'
import {captions,chapters} from './words.mjs'
export function finish(t){
 const label=chapters.filter(([at])=>t>=at).at(-1)
 fade(on(t,0,174,.6),()=>{
  orbit(c,t,140,74,80)
  line(207,74,259,74,'#87633c')
  txt(label[1],281,74,26,grey,serif,'left')
  txt('尚 未 抵 达',1815,74,25,grey,serif,'right')
 })
 sub(t,captions,947)
}
export function shade(){
 rect(0,0,W,162,grad(0,0,0,162,['#0d0a09fc','#0d0a0900']))
 rect(0,730,W,350,grad(0,730,0,930,['#0c0a0900','#0c0a09fa']))
}
export function message(t,start,end,sentence,fly=false){
 const x=960,y=479
 const a=e(t,start,start+.48),s=.8+.2*a+.035*sin(pi*a)
 const depart=fly===true?e(t,start+4,start+6.25):0
 const o=1-e(t,end-.58,end)
 group(x-990*depart,y+18*(1-a)+79*depart,s,a*o,()=>{
  const w=1100,h=251
  fade(1-depart,()=>{
    light(0,0,590,'#f9bb73',.085)
    rect(-w/2,-h/2,w,h,brass(-500,-140,450,140),34)
    rect(-w/2+2,-h/2+2,w-4,h-4,grad(-512,-124,510,121,['#33271c','#1d1713','#2a2019']),32)
    arc(-459,-58,23,brass(-482,-81,-436,-35))
    arc(-459,-58,20,'#251b13')
    line(-468,-65,-450,-51,white,2);line(-450,-65,-468,-51,white,2)
    txt('新消息',-405,-57,29,grey,sans,'left')
    txt('刚刚',467,-57,27,grey,sans,'right')
    txt(sentence,-480,40,58,white,serif,'left')
  })
  if(fly){
    const ox=-480+sentence.length*58+12
    arc(ox,58,8,gold,3);fade(depart,()=>glowDot(ox,58,8+3*depart))
  }
 })
}
export function dotPath(t){
 const f=e(t,4,6.25)
 const x=960-990*f-480+13*58+12,y=537+79*f
 const travel=e(t,4.05,11.7)
 
 const path=u=>[x+u*1392,y-285*u*u-37*sin(3*pi*u)*sin(pi*u)]
 for(let j=0;j<9;j++){
  if(travel===0)continue
  let pts=[]
  for(let i=0;i<=72;i++){
   const u=travel*i/72,[X,Y]=path(u)
   pts.push(X,Y+j*10*(.5+.45*cos(3*u+t*.4))*sin(pi*u))
  }
  poly(pts,j===0?'#ffdea5':'#ca97563b',j?1.2:3)
 }
 for(let j=0;j<4;j++){
  const u=j/3,[X,Y]=path(u)
  const active=e(travel,u-.02,u+.016)*e(t,4.9,6.3)
  fade(active,()=>{
   line(X,Y+10,X,706,'#ac80535a',1.5)
   glowDot(X,Y,8)
   txt(['今天','一年后','两年后','三年后'][j],X,756,33,j===3?gold:grey)
   txt(['','项目落地','升职加薪','独当一面'][j],X,Y-73,47,white)
  })
 }
 if(t>=4.05){const [X,Y]=path(travel);glowDot(X,Y,11);light(X,Y,146,'#ffb553',.19)}
}
