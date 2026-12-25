import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from '../studio.mjs'
import {finish,shade} from './shared.mjs'
const dial=cache(814,814,()=>{
 c.translate(407,407)
 const g=brass(-412,-320,325,400)
 arc(0,0,395,'#080706');arc(0,0,387,g,11)
 for(let i=0;i<9;i++)arc(0,0,376-i*3,'#7f542e',1)
 arc(0,0,345,g,3)
 arc(0,0,297,g,1.1)
 arc(0,0,257,'#6e4a2c',1);arc(0,0,251,'#1c1712')
 for(const x of [-174,-55,64]){
   rect(x,-89,110,169,g,10)
   rect(x+2,-87,106,165,grad(0,-87,0,78,['#0b0807','#241a12','#382717','#100d0b']),9)
 }
 for(let i=0;i<12;i++){
  const a=i*pi/6
  txt(String(i||12),274*sin(a),-274*cos(a),24,gold,mono)
 }
 ticks(0,0,335,120,0,10,'#e2ba80')
})
const dust=[]
const legend=cache(1180,290,()=>{
 txt('未 来',590,144,221,white)
 const data=c.getImageData(0,0,1180,290).data
 for(let j=0;j<290;j+=5)for(let i=0;i<1180;i+=5)if(data[4*(1180*j+i)+3]>128)dust.push([i,j])
})
function unravel(t){
 const p=e(t,85.5,90.6)
 const f=on(t,81.5,94,.9)
 group(960,475,1+.11*e(t,82,92),f,()=>{
  light(0,0,357,'#b0612b',.12*(1-p))
  fade(1-e(t,84,86.5),()=>c.drawImage(legend,-590,-145))
  fade(e(t,83.95,85.8),()=>{
    for(let i=0;i<dust.length;i++){
      const [x,y]=dust[i],a=e(t,84.5+rand(i)*3.55,87.1+rand(i)*4)
      const u=x-590+a*(1200*rand(i+3)-294)+21*sin(t*4+rand(i)*7)*a
      const v=y-145-a*(720*rand(i+9)-75)+52*cos(t*3+rand(i)*12)*a
      if(a>.99)continue
      arc(u,v,(2.5+1.3*rand(i+3))*(1-a),i%4?gold:white)
    }
  })
  const v=e(t,89,91)
  glowDot(0,0,1.2+7.5*v)
  fade(v,()=>{for(let j=0;j<3;j++){
   const z=(t-89-j*.45)/4
   if(z>0)fade((1-sat(z))*.68,()=>arc(0,0,z*320,gold,1.5))
  }})
 })
}
export function calendar(t){
 bg(t,.3)
 const d=1+6*e(t,67.5,69)+23*e(t,70.5,72.5)+60*e(t,73.5,76.5)
 const f=on(t,66,82.4,.7)
 const drop=e(t,79,82.3)
 group(960,484,.935-.055*e(t,66,77)+1.4*drop,f*(1-drop),()=>{
  c.drawImage(dial,-407,-407)
  const digits=String(Math.round(d)).padStart(3,'0')
  txt('第',0,-165,42,gold)
  for(let j=0;j<3;j++){
   txt(digits[j],(j-1)*119,-6,123,white,roman)
   line(-172+j*119,0,-67+j*119,0,'#0e0a0699',2)
  }
  txt('天',0,159,42,gold)
  const a=-pi/2+tau*(d-1)/89
  arc(0,0,354,'#f9c46c',5,-pi/2,a)
  glowDot(354*cos(a),354*sin(a),9)
  for(let j=0;j<2;j++){
    const x=j?1:-1
    for(let i=0;i<34;i++){
     const u=426+13*i
     let h=12+3*sin(i+t*5)+47*exp(-.031*(i-((t-66)*4.55)%34)**2)
     line(u*x,-h,u*x,h,i%4===0?'#d5a66a':'#795e3c',1.5)
    }
  }
 })
 if(t>79)fade(1-e(t,82.4,83.4),shade)
 if(t>=81.5)unravel(t)
 fade(on(t,87,94,1.5)*.52,()=>rect(0,0,1920,1080,'#000008'))
 finish(t)
}
if(process.argv[1].endsWith('time.mjs'))await render(calendar)
