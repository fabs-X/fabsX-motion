import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from '../studio.mjs'
import {message,finish,shade} from './shared.mjs'
import {ribbon} from '../ribbon.mjs'
import {landscape} from '../train.mjs'

function figure(x,y,k,king,alpha=1){
 group(x,y,k,alpha,()=>{
  const metal=grad(-97,0,101,0,king?['#ffd888','#77502e','#c5873e','#fff2ad','#f8ce73','#bc7f3d','#67401e','#fbdc93']:['#c2b19b','#534939','#a89e91','#fff4df','#dbc9b6','#605648','#cbb599'])
  const M=(x,y,w,h)=>rect(x,y,w,h,metal,h/2)
  const ink=king?'#502e12':'#4a4034'
  c.beginPath();c.moveTo(-88,-45);c.bezierCurveTo(-35,-105,-31,-133,-34,-224);c.lineTo(34,-224)
  c.bezierCurveTo(31,-133,35,-105,88,-45);c.fillStyle=metal;c.fill()
  c.beginPath();c.ellipse(0,1,114,14,0,0,tau);c.fillStyle='#070606aa';c.fill()
  M(-111,-32,222,32);M(-98,-54,196,24);M(-93,-61,186,11)
  line(-96,-32,96,-32,ink,4)
  M(-69,-227,138,23);M(-55,-204,110,15);M(-48,-193,96,14)
  if(king){
   M(-55,-267,110,42)
   poly([-49,-257,-103,-365,-40,-326,0,-402,40,-326,103,-365,49,-257],metal)
   M(-68,-276,136,17)
   for(let j of [-1,0,1])arc(j*103,j===0?-396:-365,10,metal)
   glowDot(0,-311,9,'#f9d898')
  }else{
    const g=c.createRadialGradient(-24,-299,4,0,-274,64)
    ;['#fffcf2','#d7ccba','#988976','#483f36','#d3bd9d'].forEach((z,j)=>g.addColorStop(j/4,z))
    arc(0,-276,61,g)
  }
 })
}
function portrait(t){
 const open=e(t,115.75,118.65)
 const zoom=e(t,114,124)
 const leave=e(t,124.7,126.5)
 group(960,493,.91+.15*zoom,on(t,114,126.7,.8),()=>{
   line(-562,287,562,287,grad(-562,0,562,0,['#b27e4000','#ddbf91','#b27e4000']),1.4)
   group(108,0,1,open*(1-leave),()=>{
    function arch(rad,fill){
     c.beginPath();c.arc(0,-115,rad,pi,tau);c.lineTo(rad,222);c.lineTo(-rad,222);c.closePath();c.fillStyle=fill;c.fill()
    }
    arch(222,brass(-225,-310,213,140));arch(212,'#241c15');arch(202,gold);arch(199,grad(0,-305,0,222,['#6b4822','#362413','#171311','#352212']))
    for(let j=0;j<41;j++){
     const a=j*pi/40
     arc(207*cos(a),-115-207*sin(a),2,gold)
    }
    light(0,-110,224,'#e0a352',.23)
    figure(0,171,1.06*open,true,open)
    const pos=540-100*(t-116)
    c.save()
    c.beginPath();c.arc(0,-115,196,pi,tau);c.lineTo(196,217);c.lineTo(-196,217);c.closePath();c.clip()
    poly([pos-220,-340,pos-60,-340,pos+240,221,pos+80,221],'#ffe3a817')
    c.restore()
   })
   figure(-255*open,283,.83-.18*open,false,1-leave)
 })
}
export function middle(t){
 bg(t,.55)
 if(t<100)message(t,94,99.7,'有个新机会，想不想聊聊？')
 if(t>=99&&t<114){
   const u=t-99
   const speed=75+.53*u+.054*u*u
   const scale=.79+.13*e(t,99,109)+.73*e(t,112,114)
   group(960,411,scale*.91,on(t,99.05,114,.75),()=>ribbon(speed))
   shade()
   fade(on(t,100,113.5,.52),()=>{
    rect(0,660,W,270,grad(0,660,0,795,["#0e0b0900","#0e0b09f7"]));const cur=floor((u-1)*.45+.045*(u-1)**2)%5
    const words=['期待','兴奋','落差','焦虑','新目标']
    for(let i=0;i<5;i++){
     const x=570+195*i
     if(i<4)line(x+72,809,x+121,809,'#856038',1)
     txt(words[i],x,807,cur===i?39:30,cur===i?white:grey)
     if(cur===i)glowDot(x,855,4)
    }
   })
 }else if(t>=114&&t<126.7)portrait(t)
 if(t>=125.4){
   fade(on(t,125.4,138.5,.89),()=>{
    landscape(144+10*r(t,126,138))
    shade()
   })
 }
 finish(t)
}
if(process.argv[1].endsWith('return.mjs'))await render(middle)
