import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from './studio.mjs'

function dial(rad){
 return cache(2*rad+4,2*rad+4,()=>{
  c.translate(rad+2,rad+2)
  const brassFace=brass(-rad,-rad,rad,rad)
  arc(0,0,rad,'#090909')
  arc(0,0,rad-9,brassFace,16)
  arc(0,0,rad-23,'#996037',2)
  arc(0,0,rad-35,'#23170d')
  arc(0,0,rad-42,brassFace,2)
  for(let i=0;i<9;i++)arc(0,0,rad-52-i*5,'#795539',1.5)
  arc(0,0,rad-98,'#15100b')
  ticks(0,0,rad-105,144,.0,12,'#be9055')
  arc(0,0,rad-144,brassFace,9)
 })
}
const wheel=dial(423)
function opening(t){
 bg(t)
 const u=t-15
 const lift=e(t,15,15.7),cut=e(t,26,28)
 const k=.95-.17*e(t,15,21)+2.07*cut
 group(960,478,k,lift,()=>{
  c.drawImage(wheel,-425,-425)
  group(0,0,1,1,()=>ticks(0,0,395,120,0,10,'#fbd692'),u*.1)
  arc(0,0,264,'#0f0b08')
  arc(0,0,233,'#a87b45',1.8)
  arc(0,0,224,'#684523',1)
  const time=u/1.5
  if(time<3){
   const sweep=tau*(time-floor(time))-pi/2
   c.beginPath();c.moveTo(0,0);c.arc(0,0,262,-pi/2,sweep);c.closePath();c.fillStyle='#f2ac522c';c.fill()
   line(0,0,261*cos(sweep),261*sin(sweep),gold,2)
   line(-255,0,255,0,'#6a5538');line(0,-255,0,255,'#6a5538')
   txt(''+(3-floor(time)),0,6,253,white,roman)
   glowDot(261*cos(sweep),261*sin(sweep),5)
  }else{
   const o=e(t,19.5,20.6)
   light(0,0,263,'#db9e51',.2*o)
   fade(o*(1-cut),()=>{
     txt('导  演',0,-107,36,gold)
     txt('你',0,10,130,white)
     txt('D I R E C T O R',0,137,18,grey,mono)
   })
  }
  const aperture=265*e(t,25.9,27.28)
  if(aperture>0){
   for(let j=0;j<12;j++)group(0,0,1,1,()=>{
    const rr=265-aperture
    poly([rr,0,267,-90,336,30,267,150,rr*.866,rr*.5],grad(rr,0,267,70,['#0b0a0a','#302318','#0f0b0a']))
    line(rr,0,265,-90,'#ba8c53',1.1)
   },j*pi/6+cut)
  }
 })
 if(t>20&&t<26)for(const dir of [-1,1]){
   let f=on(t,20,26,1)
   group(960,506,1,f,()=>{
    for(let i=0;i<40;i++){
     let x=dir*(429+i*11),h=1+rand(i)*82*pow(sin(i/40*pi),.7)*(.3+.7*abs(sin(i*2.8+t*8)))
     line(x,-h,x,h,i%2?'#ffdc99':'#b38657',3)
    }
   })
 }
 fade(e(t,27,27.75),()=>rect(0,0,W,H,'#0b0a09'))
 fade(1-cut,()=>head('首 映',t))
 sub(t,[[15.12,18.94,'比如，你一直想拍一部电影。'],[19,22.6,'连片尾的署名，你都想好了。'],[22.6,25.99,'灯亮了。掌声比你想的还要久。']])
 exposure(t,[16.5,18,19.5])
}
export function strip(t,x,y,w,h,gap,frames){
 const pitch=w+gap
 rect(0,y-h/2-66,1920,h+132,'#110f0d')
 for(let d of [-1,1]){
  const base=y+d*(h/2+66)
  line(0,base,1920,base,'#aa7a4a',3)
  for(let i=-2;i<1920/(pitch/10)+2;i++)rect((x%(pitch/10))+i*pitch/10,base-12-d*33,35,24,'#795836',4)
 }
 for(let i=-4;i<=4;i++){
  const pos=x+pitch*i
  if(pos+w<0||pos>1920)continue
  rect(pos,y-h/2,w,h,'#3d3023',3);rect(pos+2,y-h/2+2,w-4,h-4,'#100f0e')
  frames(i,pos)
 }
}
function empty(t){
 bg(t)
 const a=e(t,27.75,28.35),z=e(t,35.4,36)
 group(960,502,1.25-.25*e(t,27.75,30),a*(1-z),()=>{
  c.translate(-960,-502)
  const x=576-1200*(1-e(t,27.75,30))
  strip(t,x,502,768,432,20,(i,left)=>{
    if(i!==0)return
    for(let dx of [34,734])for(let dy of [-182,182])hair(left+dx,502+dy,1.4,grey)
    fade(e(t,29.65,30.3),()=>{
      txt('素 材 库',left+384,383,32,gold)
      txt('0',left+384,500,158,white,roman)
      txt('00 : 00 : 00 : 00',left+384,643,31,grey,mono)
    })
  })
 })
 fade(a*(1-z),()=>head('相 册',t))
 sub(t,[[27.85,30.1,'再看一眼相册。'],[30.1,32.5,'素材，零条。'],[32.5,36,'首映礼都散场了，第一场戏还没开机。']])
}
export function cinema(t){if(t<27.75)opening(t);else empty(t)}
if(process.argv[1].endsWith('cinema.mjs'))await render(cinema)
