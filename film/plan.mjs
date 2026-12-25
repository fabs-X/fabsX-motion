import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from './studio.mjs'
function mechanism(){
 return cache(1200,1200,()=>{
  c.translate(600,600)
  const g=brass(-555,-390,555,390)
  for(let i=0;i<112;i++){
   c.rotate(tau/112)
   rect(-8,-568,16,22,i%3===0?'#efce85':'#846339',3)
  }
  arc(0,0,552,g)
  arc(0,0,544,'#1d1814')
  for(let i=0;i<4;i++)arc(0,0,538-i*4,'#87633b',1.2)
  ticks(0,0,512,192,0,12,g)
  arc(0,0,476,g,3)
  for(let j=0;j<8;j++){
    group(0,0,1,1,()=>{
     arc(0,-309,109,'#0b0a08')
     arc(0,-309,109,g,6)
     arc(0,-302,95,'#382612',3)
     line(0,-467,0,-436,g,2)
     arc(0,-451,9,g)
    },tau*j/8)
  }
  arc(0,0,172,g);arc(0,0,156,'#0c0b0b')
  ticks(0,0,141,84,0,7,g)
  arc(0,0,98,g,3)
  arc(0,0,78,g);arc(0,0,53,'#2c2118')
  arc(0,0,31,g);line(-22,-8,22,8,'#141210',7)
 })
}
const mech=mechanism()
const slides=[
 [108,114,'W','WISH','愿望','离家前，拍下窗外的列车。','选一件想做、也有机会做到的事。'],
 [114,120,'O','OUTCOME','结果','想家时，就能听见家门口的风。','想象愿望实现后，最打动你的那一刻。'],
 [120,126,'O','OBSTACLE','障碍','我怕拍得不好。','找出自己心里，最容易绊住你的东西。'],
 [126,138,'P','PLAN','计划','如果我又想等到准备好，','让一个具体的动作，接住那个熟悉的念头。']
]
function lens(t,x,y,rad){
 const a=brass(x-rad,y-rad,x+rad,y+rad)
 arc(x,y,rad+17,'#090807')
 arc(x,y,rad+12,a,6);arc(x,y,rad+3,a,2)
 const g=c.createRadialGradient(x-65,y-51,1,x,y,rad)
 g.addColorStop(0,'#684729');g.addColorStop(.62,'#191510');g.addColorStop(1,'#050505')
 arc(x,y,rad,g)
 ticks(x,y,rad-8,96,t*.081,8,'#aa7f4e')
 arc(x,y,rad-39,a,1)
}
export function plan(t){
 bg(t)
 const offset=e(t,106.4,108.6)
 fade(1-offset,()=>{
   const a=e(t,102,104)
   const d=343-195*a
   const ink=brass(340,300,1500,670)
   arc(960-d,460,286,ink,3)
   arc(960+d,460,286,'#e5d9c1',3)
   ticks(960-d,460,270,144,t*.2,12,ink)
   ticks(960+d,460,270,144,-t*.2,12,'#a79679')
   txt('愿 望',960-d-130,460,48,gold)
   txt('阻 碍',960+d+130,460,48,white)
   fade(a,()=>{light(960,460,205,'#fcc573',.25);txt('心理对照',960,458,45,white)})
 })

 sub(t,[[102,107.95,'把想要的结果和眼前的阻碍，放进同一幅画面。']])
 const spin=[108,114,120,126].map(v=>e(t,v-.65,v+.5))
 const f=offset*(1-e(t,136.75,138))
 const turn=spin.reduce((a,b)=>a+b,0)
 group(230,494,.868,f,()=>{
  group(0,0,1,1,()=>c.drawImage(mech,-600,-600),-turn*pi/4)
  for(let i=0;i<4;i++){
   const a=(i+1-turn)*pi/4,x=309*cos(a),y=309*sin(a)
   const z=1-e(abs(a),0,.78)
   if(y<-361||x<-145)continue
   txt('WOOP'[i],x,y,95,z>.5?white:'#80684b',roman)
  }
  lens(t,309,0,189)
  const index=max(0,min(3,Math.round(turn)-1))
  fade(1-abs(turn-Math.round(turn))*2,()=>txt('WOOP'[index],309,-9,147,white,roman))
  arc(309,0,217,gold,3,-pi/2,-pi/2+tau*(t<126?((t-108)%6+6)%6/6:r(t,126,137)))
  poly([540,0,565,12,565,-12],gold)
 })
 rect(0,0,1920,181,grad(0,88,0,181,['#130f0d','#130f0d00']))
 head(t<107?'心 理 对 照':'W O O P',t)
 fade(offset,()=>rect(0,875,1920,205,grad(0,875,0,950,['#100d0b00','#100d0b'])))
 for(const [i,[a,b,letter,id,meaning,title,desc]] of slides.entries()){
   if(t<a||t>b)continue
   const alpha=on(t,a,b,.5)
   group(858+42*(1-alpha),0,1,alpha,()=>{
    txt('0'+(i+1)+'    /    '+id,0,256,32,gold,mono,'left')
    txt(meaning,0,385,94,white,serif,'left')
    line(0,493,821,493,'#8c6f48',1.4)
    glowDot(821*e(t,a,a+1.2),493,4)
    txt(title,0,597,52,white,serif,'left')
    if(i===2)fade(e(t,122.2,122.8),()=>txt('所以，我总把手机收回口袋。',0,695,46,grey,serif,'left'))
    if(i===3)fade(e(t,129,129.55),()=>txt('我就按下录制，先拍十秒。',0,695,54,gold,serif,'left'))
    for(let j=0;j<4;j++){
     const z=140*j
     txt('WOOP'[j],z+17,808,30,j===i?gold:'#948369',mono)
     if(j<3)line(z+45,808,z+112,808,j<i?'#d4ad72':'#5a452d',1.5)
    }
   })
   if(i!==3)sub(t,[[a,b,desc,45]],964)
   else sub(t,[[126,133.1,desc,48],[133.1,138,'现在，换成你自己的“如果……就……”。',48]],964)
 }
}
if(process.argv[1].endsWith('plan.mjs'))await render(plan)
