import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from '../studio.mjs'
import {finish,shade} from './shared.mjs'
function ridge(z){
 const x0=-200
 const col=['#946747','#65452e','#382d27','#1b1918','#121314'][z]
 const pts=[x0,670]
 for(let x=x0;x<2180;x+=4){
  const f=abs(x-960)/1100
  const y=585+z*23-(276-z*9)*f+63*sin(.006*x+z*1.68)+22*sin(.018*x+z)+5*sin(.113*x+z*6)+6*rand(x+z)
  pts.push(x,y)
 }
 poly([...pts,2180,670],grad(0,380,0,670,[col,col,'#0b0c0f']))
}
const hills=cache(2200,710,()=>{
 c.translate(140,0)
 for(let z=0;z<5;z++)ridge(z)
})
export function still(t){
 bg(t,.12)
 const u=t-138,flow=1-e(t,138,157)
 const f=on(t,138,160,.95)
 const x=960+320*e(t,137,142)-320*e(t,142,146)
 const y=605-147*e(t,138,144)-78*e(t,150,159)
 fade(f,()=>{
  rect(0,0,W,H,grad(0,0,0,845,['#080b12','#18191e','#79533e','#d69969','#0a0a0e']))
  light(x,y,437,'#ffb963',.28)
  arc(x,y,84,grad(0,y-84,0,y+84,['#fff4d2','#f6b26d']))
  c.drawImage(hills,-176+u*2,0)
  rect(0,668,1920,412,grad(0,668,0,1020,['#201918','#101115','#0a090b']))
  for(let j=0;j<540;j++){
    const h=rand(j)*290,Y=671+h
    const X=x+(rand(j*8)-.5)*(86+h*1.3)+sin(j+t*(.58+flow))*15
    const w=rand(j*8+13)*29
    rect(X,Y,w,1+rand(j+38)*1.6,j%6===0?'#ffe3bbaa':'#ecae6844')
  }
  for(let i=0;i<26;i++){
   const k=(u*(.16+.11*flow)+i*.13)%1
   const rad=700*k+12
   fade(.16*(1-k),()=>{
    c.beginPath();c.ellipse(960,708,rad,rad*.115,0,0,tau);c.lineWidth=1.4;c.strokeStyle=gold;c.stroke()
   })
  }
  shade()
 })
 fade(on(t,138,145.95,.67),()=>{
  txt('重为轻根，静为躁君。',960,253,80,white)
  txt('《 道 德 经 》  第 二 十 六 章',960,355,27,white)
 })
 const dim=on(t,145.7,159.96,.7)
 fade(dim*.42,()=>rect(0,145,1920,520,grad(0,145,0,665,['#100d0b00','#100d0bc7','#100d0b00'])))
 for(const [a,b,xpos,str] of [[146,151.55,490,'哪些已经发生？'],[148.25,151.55,1420,'哪些只是我希望它发生？']]){
   fade(on(t,a,b,.49),()=>txt(str,xpos,339,57,white))
 }
 const labels=['追逐兴奋','管理兴奋','不再依赖兴奋']
 for(let i=0;i<3;i++){
   const a=151.5+2.17*i
   const h=e(t,a,a+.57)
   const xPos=480+480*i
   const gone=e(t,157,159.5)
   fade(h*(1-e(t,159.34,160))*(i<2?1-.8*gone:1),()=>{
    txt(labels[i],xPos,236+24*(1-h),i===2?59:50,white)
    if(i>0)line(xPos-322,236,xPos-196,236,gold,1.6)
   })
 }
 finish(t)
}
if(process.argv[1].endsWith('water.mjs'))await render(still)
