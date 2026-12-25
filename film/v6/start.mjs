import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from '../studio.mjs'
import {message,dotPath,shade,finish} from './shared.mjs'
function tower(index){
 const w=144,h=670
 return cache(194,690,()=>{
  const side=34
  poly([0,27,w,5,w+side,24,w+side,h,0,h],'#2a221e')
  poly([0,27,w,5,w,h,0,h],grad(0,20,w,h,['#8b653c','#49351f','#1a1411','#0e0e10']))
  poly([w,5,w+side,24,w+side,h,w,h],grad(w,0,w+side,0,['#291b13','#15100f']))
  line(0,27,w,5,'#ffdb93',2);line(w,5,w,h,'#b78753',2);line(w,5,w+side,24,'#ae8852',2)
  for(let k=0;k<30;k++){
   for(let i=0;i<8;i++){
    let x=6+i*17,y=34-2.5*i+k*21
    const lvl=rand(index*133+i+k*317)
    const col=lvl<.51?'#181513':lvl<.75?'#7e5730':lvl<.9?'#d59956':'#ffdd9e'
    poly([x,y,x+11,y-1.5,x+11,y+11.5,x,y+13],col)
    if(lvl>.9)light(x+6,y+6,21,'#ffb650',.24)
   }
   for(let i=0;i<2;i++)rect(149+i*14,17+7*i+21*k,9,13,rand(i+k*2+index)>.8?'#dbad64':'#201916')
  }
 })
}
const towers=Array.from({length:9},(_,i)=>tower(i))
function skyline(t){
 const phase=e(t,13.7,19)
 const dx=-400*e(t,14,30)
 light(1390+dx*.55,487,564,'#d38639',phase*.37)
 for(let j=0;j<3;j++)for(let i=0;i<25;i++){
   const d=.6+.2*j,seed=i+23*j
   const x=i*180*d+dx*(j+1)*.34-115
   let y=865-(160+480*rand(seed+73))*e(t,13.9+.8*rand(seed)+.11*i+.15*j,18+.12*i+rand(seed+16)*2)
   y+=j*68+54*sin(i*.9+2*j)+e(t,21,30)*116
   if(x>1920||x<-200)continue
   c.drawImage(towers[seed%9],x,y,194*d,690*d)
   if(j===0)rect(x,y+20,160*d,590*d,'#39211f4a')
 }
}
export function start(t){
 bg(t)
 const q=e(t,13.8,16.5)
 if(t<16.5){
  fade(1-q,()=>{
    message(t,0,6.92,'这个方向不错，可以继续推进',true)
    dotPath(t)
  })
 }
 if(t>=13.7)fade(on(t,13.7,30,.67),()=>{
  skyline(t)
  
  for(let j=0;j<3;j++){
    const u=t-(17+j*2.5)
    if(u<0)continue
    const pix=1580-450*j
    let h=e(u,0,3.5)
    let y=857-(489-65*j)*h
    line(pix,857,pix,y,'#ffdb90',1.6)
    glowDot(pix,y,6)
    light(pix,y,116,'#fcb04a',.26)
  }
  for(let j=0;j<100;j++){
    let x=rand(j+632)*W,y=960-((t-14)*120*rand(j+13)+rand(j)*720)%930
    line(x,y,x+1,y+32*rand(772+j),'#ffd58366',1.1)
  }
  shade()
  fade(on(t,24,29.92,.45),()=>{
    rect(470,260,980,233,grad(470,280,1450,280,['#100d0800','#130d08fa','#130d08fa','#100d0800']))
    txt('“ 也 就 还 好 。 ”',960,381,74,white)
  })
 })
 finish(t)
 exposure(t,[8.55,11.7,21,22,23])
}
if(process.argv[1].endsWith('start.mjs'))await render(start)
