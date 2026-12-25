import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from './studio.mjs'

// Perspective projection of a moving strip with a half twist. One cut opens it into a leader.
export function ribbon(t){
 const enter=e(t,75,78.4),cut=e(t,96,100.2)
 const spin=.29*(t-75)+.39*sin(.4*t)
 const pitch=.58+.28*sin(.4*t+.2)
 const roll=.31*sin(t*.37)
 const R=453
 const S=1.58-.6*enter+.09*sin(.65*t)+.10*e(t,87,92)
 const ca=cos(spin),sa=sin(spin),cb=cos(pitch),sb=sin(pitch),cr=cos(roll),sr=sin(roll)
 function project(u,v){
   const a=(u-.5)*tau, b=a*.5+.31*t
   const radius=R+115*v*cos(b)
   const x=radius*cos(a),y=radius*sin(a),z=115*v*sin(b)
   const w=x*ca-y*sa,d=x*sa+y*ca,h=d*sb-z*cb,k=d*cb+z*sb
   const scale=S*1640/(1640-k)
   let X=scale*(w*cr-h*sr),Y=scale*(h*cr+w*sr)
   const wave=sin(u*pi*2-t*.63)
   X=mix(X,1790*(u-.5),cut)
   Y=mix(Y,121*v+53*wave,cut)
   return [X,Y,k*(1-cut)]
 }
 function span(a,b,v){return [mix(a[0],b[0],v),mix(a[1],b[1],v)]}
 function tile(a,b,p,q,color){
   poly([...span(a[0],a[1],p),...span(b[0],b[1],p),...span(b[0],b[1],q),...span(a[0],a[1],q)],color)
 }
 const bands=[]
 const n=192
 
 for(let i=0;i<n;i++){
   const u=i/n,b=(i+1.14)/n
   let points=[[project(u,-1),project(u,1)],[project(b,-1),project(b,1)]]
   bands.push({i,points,z:(points[0][0][2]+points[0][1][2])/2})
 }
 bands.sort((a,b)=>a.z-b.z)
 const pulse=((t-75)*.145)%1
 for(const {i,points:[a,b],z} of bands){
   const u=i/n
   let spec=pow(.5+.5*cos(tau*2*u-t*.94),8)
   const diff=.38+.62*sat((z+470)/1000)
   const val=diff*(.52+.28*sin(4*pi*u+t*.5)+.78*spec)
   const rgb=(r,g,b)=>'rgb('+[r,g,b].map(x=>floor(min(x*val,255))).join(',')+')'
   tile(a,b,0,1,rgb(152,98,51))
   tile(a,b,.075,.925,rgb(67,44,30))
   const bright=rgb(360,262,155)
   const s1=a[0],s2=b[0],o1=a[1],o2=b[1]
   line(s1[0],s1[1],s2[0],s2[1],bright,2.6)
   line(o1[0],o1[1],o2[0],o2[1],bright,2.6)
   if(i%2===0){
     tile(a,b,.045,.127,rgb(412,316,214));tile(a,b,.873,.955,rgb(412,316,214))
   }
   if(i%12===0)tile(a,b,.14,.86,rgb(179,117,63))
   else{
     let shot=floor(i/12),glint=pow(.5+.5*cos((u-pulse)*tau),47)
     tile(a,b,.16,.84,rgb(28+13*(shot%3)+260*glint,23+9*(shot%3)+156*glint,20+6*(shot%3)+77*glint))
   }
 }
 if(cut<1)fade(1-cut,()=>{
   const [x,y,z]=project(pulse,.98)
   if(z>-30)glowDot(x,y,7)
 })
}
export function scene(t){
 bg(t)
 const f=on(t,75,102,.72)
 const stutter=on(t,82.2,85,.3)*sin(41*t)*3.6
 group(960+stutter,465+stutter*.5,1,f,()=>{
   ribbon(t)
 })
 rect(0,730,1920,350,grad(0,730,0,941,['#100d0b00','#100d0bdc','#100d0b']))
 rect(0,0,1920,147,grad(0,0,0,147,['#110e0c','#110e0c00']))
 head('明 天',t)
 const slice=e(t,95.7,96.15)
 if(t>=95.7&&t<97){
   fade(1-e(t,96.15,97),()=>{
    line(1030,110,1030-170*slice,110+728*slice,'#ffdead',4)
    light(1030-170*slice,110+728*slice,112,'#ffbd60',.8)
   })
 }
 fade(on(t,99,101.88),()=>txt('我 怕 拍 坏',960,487,58,white))
 sub(t,[
  [75,78,'回到那部没拍的电影。'],
  [78,82,'脑海里的镜头，光线永远正好。'],
  [82,86,'可一按下录制，手会抖，风声会盖过台词。'],
  [86,90,'再等等。等天晴，等设备，等我拍得更好。'],
  [90,95.72,'“明天”最迷人的地方，是它还没有拍坏的镜头。',49],
  [95.78,98.98,'试着在这里，剪一刀。'],
  [99,102,'把最怕的事，留在画面里。']
 ])
 exposure(t,[82.28,96])
}
if(process.argv[1].endsWith('ribbon.mjs'))await render(scene)
