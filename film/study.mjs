import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from './studio.mjs'

const ink='#12100d',ivory='#efdfc2'
const bead=(a,b)=>cache(40,40,()=>{
 arc(20,22,15,'#050505')
 const g=c.createRadialGradient(15,12,1,20,19,15)
 ;['#fff9dd',a,b,'#36291d',a].forEach((x,i)=>g.addColorStop([0,.32,.65,.91,1][i],x))
 arc(20,19,15,g)
})
const jewels=[bead('#fdc168','#a76b2f'),bead('#fff9ed','#968977')]
function sample(t){
 const split=e(t,41.4,45),sel=e(t,49.5,51.6),exit=e(t,53.3,54.4)
 const radius=300*e(t,36,37.4)
 const point=(i,a,rr)=>[960+rr*cos(a),475+rr*sin(a)]
 fade((1-split)*e(t,36,37.3),()=>{
  arc(960,475,265,'#b4895d',1.6);ticks(960,475,250,108,-t*.04,9,'#b18860')
  txt('49',960,435,175,white,roman);txt('名 参 与 者',960,594,33,gold)
  arc(960,475,336,'#86694c',1.2)
 })
 const info=on(t,44,54,.45)
 fade(info,()=>{
  line(960,238,960,724,'#846548',1)
  txt('随机分组',960,169,29,grey)
  for(let j=0;j<2;j++){
   const x=520+j*880,col=j?ivory:gold
   txt(j?'自由想象':'理想化想象',x,283,57,col)
   txt(j?'想到什么就写什么':'设想下周事事顺利',x,371,36,white)
   const N=j?26:23,n=j?23:17
   txt((t<51?N:n)+' 人',x,680,52,col)
  }
 })
 for(let i=0;i<49;i++){
  const q=i>=23?1:0,k=i-q*23
  const ang=i*tau/49+t*.16
  const [x,y]=point(i,ang,radius)
  const out=k>=(q?23:17)
  const offset=3.7*rand(i)
  const f=e(t,41.4+.23*offset,44.98-.08*offset)
  let X=mix(x,520+q*880+((k%9)-4)*53,f)
  let Y=mix(y,465+floor(k/9)*52,f)+sin(pi*f)*(84*cos(ang))+sel*(out?95:0)
  fade(e(t,36+rand(i)*.5,37.3)*(1-exit)*(out?1-sel:1),()=>c.drawImage(jewels[q],X-20,Y-20))
 }
}
function gauge(x,y,f,col,v,range,title,t,delta){
 group(x,y,1,f,()=>{
  const a=pi*.75,sweep=pi*1.5
  const value=r(v,1,range)
  arc(0,0,232,ink)
  arc(0,0,232,brass(-220,-175,220,175),5)
  arc(0,0,214,'#54412d',1.5)
  arc(0,0,185,'#473b30',6,a,a+sweep)
  arc(0,0,185,col,7,a,a+value*sweep)
  for(let i=0;i<=60;i++){
    const angle=a+sweep*i/60,inner=i%5?194:189
    line(207*cos(angle),207*sin(angle),inner*cos(angle),inner*sin(angle),col,i%5?1:2)
  }
  glowDot(185*cos(a+value*sweep),185*sin(a+value*sweep),8,col)
  txt('1',-111,113,28,grey,mono);txt(''+range,111,113,28,grey,mono)
  fade(delta,()=>txt((t>=60.75?(x<960?5.74:6.57):(x<960?2.27:3)).toFixed(2),0,-14,92,col,roman))
  txt('分',0,75,26,grey)
  txt(title,0,291,39,col)
 })
}
export function study(t){
 bg(t)
 head('理 想 的 一 周',t)
 if(t<54.4)sample(t)
 if(t>=53.5&&t<70.5){
  const k=on(t,53.5,70.5,.75),slide=e(t,60,61.5)
  const week=t>=60.75
  const delta=abs(2*slide-1)
  const u=week?e(t,60.75,62.6):e(t,54,55.85)
  const g=week?7:5
  const title=week?'一周后  ·  应对日常挑战的自评':'写完当下  ·  精力自评'
  const pick=week?[5.74,6.57]:[2.27,3]
  fade(k*delta,()=>{
    txt(title,960,167,48,white)
    txt('组内均值     /     1 – '+g+' 分      ·      得分越高，自评越好',960,824,28,grey,sans)
  })
  for(let j=0;j<2;j++){
   const x=960+(j?388:-388)
   gauge(x,473,k*delta,j?ivory:gold,mix(1,pick[j],u),g,j?'自由想象组   ·   23 人':'理想化组   ·   17 人',t,u)
  }
  if(delta<1)fade(1-delta,()=>txt('7 天后',960,501,108,gold))
 }
 fade(on(t,39.2,70.3),()=>txt('Kappes & Oettingen   /   2011   /   Study 3',960,1033,22,grey,mono))
 sub(t,[
  [36,40.5,'光想好事，真能让人更有干劲吗？'],
  [40.5,45,'研究者请大学生写下对下一周的想象。'],
  [45,49.5,'一组想象事事顺利，另一组自由发挥。'],
  [49.5,54,'一周后，四十人完成了两次调查。'],
  [54,60,'刚写完，想象一切顺利的人，反而觉得没那么有劲。',48],
  [61.2,66,'回看这一周，他们给自己应对日常挑战的表现打分。',48],
  [66,70.5,'理想化组的平均分也更低。']
 ],932)
 fade(on(t,70,75,.6),()=>{
  txt('这项小样本实验，记录的是自我感受。',960,453,57)
  fade(e(t,71.7,72.5),()=>txt('它无法预言，你的故事会怎么写。',960,578,52,gold))
 })
}
if(process.argv[1].endsWith('study.mjs'))await render(study)
