import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from '../studio.mjs'
import {finish} from './shared.mjs'
const metal=(x,y,w,h)=>grad(x,y,w,h,['#694729','#ffebae','#ac7746','#6d421c','#271c12','#b5864c'])
const stand=cache(650,729,()=>{
 const ink=brass(0,0,600,720)
 rect(310,136,30,519,metal(306,166,341,166))
 for(let i=0;i<17;i++)arc(325,602,i*4+3,i===16?ink:'#cfaa722c',i===16?4:1)
 for(let j=0;j<2;j++){
   let d=j?1:-1
   poly([325+12*d,182,325+148*d,652,325+127*d,652,325+8*d,212],ink)
   line(325+27*d,316,325+125*d,650,'#ddae6a',2)
 }
 rect(97,654,456,34,metal(0,654,0,688),10)
 rect(126,643,398,12,ink,4)
 for(let i=0;i<2;i++)rect(130+i*320,685,70,13,ink,5)
 arc(325,181,151,'#0c0a09')
 arc(325,181,150,ink,6)
 arc(325,181,141,'#976535',2)
 ticks(325,181,131,112,0,8,ink)
 for(let i=-8;i<=8;i++){
   const a=-pi/2+.109*i
   line(325+126*cos(a),181+126*sin(a),325+103*cos(a),181+103*sin(a),i===0?white:gold,i===0?4:1)
 }
})
const jewelry=cache(192,105,()=>{
 rect(7,23,177,69,grad(5,20,180,92,['#74532e','#f8d28c','#a7783e','#60421e','#b58141']),13)
 rect(9,24,173,5,'#f9e9bb',3);rect(9,81,173,7,'#966735',3)
 rect(55,4,82,20,brass(55,0,137,21),5);rect(37,17,118,10,'#c79856',4)
 for(let i=0;i<17;i++)line(24+i*9,34,24+i*9,44+i%2*5,'#503019',1.5)
})
function pan(t,d,drop,angle){
 const xx=d*534*cos(angle),yy=d*534*sin(angle)
 group(xx,yy,1,1,()=>{
   const a=-.036*d*sin(t*2.63)-.044*drop*sin(t*4)
   group(0,0,1,1,()=>{
     const h=265
     for(let j of [-1,1]){
       line(0,0,190*j,h,'#a4723b',4);line(1,0,190*j+1,h,white,1)
       line(0,0,93*j,h,'#b3804d',1.5)
     }
     arc(0,0,20,'#1d170e');arc(0,0,17,brass(-18,-20,18,20),4);arc(0,0,5,white)
     const fill=brass(-192,244,191,289)
     poly([-191,h,191,h,161,h+28,91,h+48,-91,h+48,-161,h+28],fill)
     rect(-206,h-5,412,11,metal(0,h-7,0,h+6),5)
     c.drawImage(jewelry,-96,h-96)
     if(d===1){
       for(let j=0;j<2;j++){
         const dt=t-50.5-j*4.65
         const pos=e(dt,0,1.05)
         const y0=h-96-(j+1)*72-(1-pos)*67
         group(0,y0,1,e(dt,0,.55),()=>c.drawImage(jewelry,-96,0))
       }
     }
   },a)
   fade(1-e(t,60.39,61.1),()=>txt(d>0?'期 待':'事 实',0,-81,49,d>0?gold:white))
 })
}
export function balance(t){
 bg(t)
 const f=on(t,42,65.85,.62)
 const loss=e(t,51.4,52.42)*.11+e(t,56.1,57.1)*.125
 const rebound=(u)=>u>0?.048*exp(-u*2.9)*sin(u*10):0
 const angle=loss+rebound(t-51.55)+rebound(t-56.25)+.023*sin((t-42)*2.2)*(1-e(t,48,52))
 const out=e(t,60.4,63.4)
 group(960,358+117*out,.91+.09*e(t,42,48)+.47*out,f*(1-out),()=>{
    c.drawImage(stand,-325,-181)
    group(0,0,1,1,()=>{
      const g=metal(-507,-13,-507,26)
      poly([-535,-8,-117,-24,117,-24,535,-8,535,8,117,24,-117,24,-535,8],g)
      line(-522,-3,522,-3,'#442711',2)
      line(-522,1,522,1,'#bb8d53',1)
      poly([-6,0,0,-136,6,0],white)
      arc(0,0,49,brass(-50,-50,50,50))
      arc(0,0,39,'#251711');arc(0,0,30,brass(-30,-30,30,30));arc(0,0,18,'#291b13')
      line(-11,0,11,0,gold,4)
    },angle)
    for(const d of [-1,1])pan(t,d,loss*4,angle)
 })
 const k=on(t,61.45,65.9,.44)
 fade(k,()=>{
   const lineStart='我希望',lineEnd='我确定'
   txt(lineStart,613,454,86,gold)
   txt(lineEnd,1307,454,86,white)
   const a=e(t,62.3,63.5)
   line(858,424,1062,424,grey,3);line(858,486,1062,486,grey,3)
   line(897,545,897+a*126,545-a*180,'#fff4cc',7)
   fade(a,()=>txt('愿 望   与   事 实',960,653,31,grey))
 })
 fade(e(t,60.39,61.25)*(1-e(t,62,63.5)),()=>rect(0,828,1920,252,grad(0,828,0,911,['#100d0b00','#100d0b'])))
 finish(t)
 exposure(t,[51.55,56.25])
}
if(process.argv[1].endsWith('balance.mjs'))await render(balance)
