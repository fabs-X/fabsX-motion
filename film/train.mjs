import {W,H,c,pi,tau,cos,sin,pow,abs,sqrt,min,max,floor,exp,gold,white,grey,black,serif,sans,roman,mono,mix,sat,r,ease,e,on,rand,cache,group,fade,rect,arc,line,poly,grad,brass,light,txt,hair,ticks,bg,head,sub,glowDot,exposure,render} from './studio.mjs'
import {strip} from './cinema.mjs'
const moonX=1382
const sky=cache(2240,1260,()=>{
 rect(0,0,2240,1260,grad(0,0,0,820,['#050b19','#121f37','#38455d','#896277','#e38b61','#ffcc8e','#e8ac7e']))
 for(let i=0;i<480;i++){
  let x=rand(i*3)*2240,y=rand(2*i)*525
  arc(x,y,.35+rand(i+77)*1.3,y<290?'#ffecca89':'#ffcfa949')
 }
 light(moonX,351,392,'#ffb25f',.23);light(moonX,351,170,'#ffd885',.48)
 arc(moonX,351,87,grad(0,264,0,438,['#fffde4','#ffdfa3']))
 for(let j=0;j<57;j++){
  const x=rand(79+j)*2600-200,y=rand(27+j)*480+80
  const w=90+rand(j+12)*510
  const col=grad(x,y,x+w,y,['#fdbc8e00',j%3?'#ffc38324':'#f7947240','#ffc38300'])
  const top=[],base=[]
  for(let i=0;i<=60;i++){
   const dx=x+w*i/60,sig=sin(pi*i/60)
   const h=(6+sin(.19*i+j*7)*5+sin(.63*i+j)+rand(2*i+j)*2)*(.3+sig)
   top.push(dx,y+9*i/60-h);base.unshift(dx,y+9*i/60)
  }
  poly([...top,...base],col)
 }
 for(let i=0;i<5;i++){
   const pts=[0,830]
   for(let x=0;x<2250;x+=3){
    const y=620+i*45-(78-i*7)*sin(.0064*x+i*7.5)-46*cos(.012*x+i*5.8)-12*sin(.026*x+i*3)-7*sin(.073*x+i)+5*rand(x+i)
    pts.push(x,y-54)
   }
   poly([...pts,2250,840],grad(0,465,0,815,[['#976075','#965768','#664860','#302b45','#181a29'][i],['#ffb584','#e49770','#a26263','#835164','#353047'][i]]))
 }
 for(let i=0;i<295;i++){
   const x=rand(31*i)*2240,y=781-22*sin(.011*x)-rand(i+115)*62
   const w=rand(i+400)*27+9
   rect(x,y,w,833-y,'#242134');rect(x-1,y-2,w+2,4,'#1c1e2e')
   for(let f=0;f<4;f++)if(rand(100*i+f)>.36)rect(x+rand(f+37)*w,y+5+rand(67*i+f)*21,2+rand(i)*3,3,'#ffd38a')
   if(i%10===0)light(x,y+7,14,'#ffa449',.39)
 }
 rect(0,802,2240,458,grad(0,802,0,1190,['#625066','#38344b','#1c2338','#080f1e']))
 for(let i=0;i<4500;i++){
   const x=rand(i)*2240,y=803+rand(i+18)*456
   rect(x,y,rand(i+11)*51,.6+rand(i+77),i%2?'#ffba7d13':'#10132648')
 }
 for(let i=0;i<310;i++){
   const y=810+rand(i+270)*350,x=moonX+(rand(234+i)-.5)*(.9*(y-800)+76)
   rect(x,y,rand(i+630)*24,2,'#ffbf805c')
 }
})
const track=cache(2380,1080,()=>{
 rect(0,656,2380,45,'#121423')
 for(let i=0;i<8;i++){
   const x=i*325
   c.beginPath();c.moveTo(x-3,694);c.lineTo(x+327,694);c.lineTo(x+327,1080)
   c.lineTo(x+292,1080);c.lineTo(x+292,862);c.bezierCurveTo(x+292,663,x+33,663,x+33,862)
   c.lineTo(x+33,1080);c.lineTo(x-3,1080);c.fillStyle='#101422';c.fill()
   rect(x-39,801,78,14,'#121626');rect(x-42,1008,84,11,'#0b101c')
   line(x+33,848,x+33,995,'#654751',3)
   rect(x-29,698,4,296,'#2c2234')
   for(let j=0;j<28;j++)rect(x+j*12,669,2,30,'#292536')
 }
 rect(0,669,2380,4,'#46333e')
 rect(0,654,2380,3,'#dab37c')
 for(let i=0;i<9;i++){
   let x=70+i*306
   rect(x,438,6,220,'#171622')
   rect(x-28,460,57,4,'#151720')
   line(x+2,503,x+26,460,'#211d2d',2)
   for(let u of [447,476]){
     c.beginPath();c.moveTo(x,u);c.quadraticCurveTo(x+153,u+20,x+306,u)
     c.strokeStyle='#2a2030';c.lineWidth=1.6;c.stroke()
   }
 }
})
const train=cache(2150,171,()=>{
 for(let i=0;i<6;i++){
   const x=i*355
   rect(x+19,140,318,21,'#090c11')
   for(let y of [38,64,287,311])arc(x+y,156,13,'#070a13')
   rect(x,53,351,96,grad(0,53,0,149,['#f0a362','#59343b','#39263b','#322436','#10101b']),9)
   rect(x+12,47,316,8,'#613b35',4)
   rect(x+43,40,71,9,'#332434',2)
   rect(x+176,39,99,11,'#332434',2)
   rect(x,119,349,5,'#d7764b')
   rect(x,129,349,1,'#fac877')
   if(i<5)rect(x+350,67,6,71,'#16131b')
   for(let j=0;j<9;j++){
     const px=x+12+37*j
     if(j===1||j===7){rect(px-2,64,32,81,'#191624',1);line(px+13,64,px+13,145,'#6d4440')}
     rect(px,71,28,34,'#0e1016',3)
     rect(px+2,74,24,28,grad(0,74,0,102,['#ffeebe','#ffc264',j%3?'#fd8b36':'#a85034']),2)
     line(px+3,78,px+23,78,'#fffae4',2)
     line(px+14,74,px+14,102,'#d79a56',1)
     if(rand(i*57+j)>.36){
       arc(px+11,92,4,'#492c2c')
       rect(px+6,96,12,7,'#442a25',4)
     }
     light(px+13,88,36,'#ffb04d',.21)
   }
 }
})
const plants=cache(2480,1080,()=>{
 for(let j=0;j<700;j++){
   const x=rand(j+555)*2480,h=rand(j+77)*(125+abs(cos(x*.004))*110)
   const dx=(rand(j)-.5)*140
   const clr=j%2?'#070b13':'#070b11'
   poly([x-6,1080,x+dx,1080-h,x+6,1080],clr)
   if(j%3===0)poly([x+dx,1080-h,x+dx+15,1080-h+16,x+dx*.77,1080-h*.82],clr)
 }
})
function bird(t,x,y,s){
 group(x,y,s,1,()=>{
  const h=sin(t*9+s*3)*12
  c.beginPath();c.moveTo(-21,h-6);c.quadraticCurveTo(-11,h-9,0,0);c.quadraticCurveTo(9,h-9,21,h-6)
  c.quadraticCurveTo(9,h-6,0,5);c.quadraticCurveTo(-9,h-6,-21,h-6)
  c.fillStyle='#181928';c.fill()
 },.08*sin(t*3))
}
export function landscape(t){
 const u=t-144
 const a=r(t,144,154)
 const tremor=on(t,146.8,147.34,.21)*sin(42*u)
 group(960+2*sin(t*3)+5*tremor,540+2*cos(t*4)-6*tremor,1.045,1,()=>{
   c.translate(-960,-540)
   c.drawImage(sky,-78-38*a,-38)
   for(let j=0;j<152;j++){
     const x=moonX-104-38*a+sin(571*j+t*1.2)*rand(j)*106,y=778+rand(j+676)*227
     rect(x,y,3+rand(75+j)*29,1.8,'#ffe0a85e')
   }
   for(let j=0;j<8;j++)bird(t,1816-130*u+92*j,205+33*sin(j*.8+u*.56)+rand(j)*65,.54+rand(55+j)*.41)
   c.translate(-56-165*a,0)
   c.drawImage(track,0,0)
   const nose=-181+462*u
   group(nose-2126,485,1,1,()=>{c.drawImage(train,0,0)})
   const l=nose
   poly([l,594,l+300,563,l+300,661,l,604],grad(l,600,l+300,600,['#fff2af77','#ffdc9100']))
   light(l,603,105,'#ff9f32',.66);glowDot(l,602,7,'#ffe196')
   for(let i=0;i<9;i++){
    const x=70+i*306
    rect(x+2,479,5,180,'#101321')
    if(x>nose-2126&&x<nose)light(x+22,793,72,'#ffa957',.18)
   }
   c.translate(56+165*a,0)
   c.drawImage(plants,-110-394*a,0)
 },.002*sin(t*2.9)+.008*tremor)
}
function camera(t){
 const z=e(t,141,144)
 const u=e(t,154,157)
 const s=t<144?.38+.62*z:1-.62*u
 const f=on(t,138,165,.5)
 group(960,505+35*(z-u),s,f,()=>{
  c.translate(-960,-540)
  c.save();c.beginPath();c.rect(0,0,1920,1080);c.clip()
  landscape(t>=154?148.25:max(144,t));c.restore()
  if(t>=144&&t<154){
    rect(0,0,1920,106,grad(0,0,0,106,['#03070faa','#03070f00']))
    arc(113,79,9,'#ff7747');txt('REC',144,79,25,white,mono,'left')
    const n=floor((t-144)*60+.00001)
    txt('00 : 0'+floor(n/60)+' : '+String(n%60).padStart(2,'0'),1810,79,25,white,mono,'right')
    rect(0,1074,1920*(t-144)/10,6,'#ffd695')
  }
 })
}
function endmark(t){
 const k=e(t,173,174.4)
 group(960,493,1,on(t,165,179.96,.82),()=>{
   const d=710-525*k
   const s=e(t,165,167)
   line(-d,-105,-d,-105+210*s,gold,5)
   line(d,105,d,105-210*s,gold,5)
   fade(1-k,()=>txt('尚 未 抵 达',0,-6,142,white))
   fade(k,()=>{
    const span=91*k
    line(-span,-span,span,span,white,6);line(-span,span,span,-span,white,6)
    glowDot(0,0,10)
    txt('x 的 绝 对 值',0,221,44,white)
    txt('f a b s X    /    0 0 2',0,295,24,gold,mono)
   })
 })
 sub(t,[[166,169.5,'今天，你只有十秒。'],[169.5,173.82,'可这十秒，你一帧也舍不得删。']],802)
 fade(e(t,178.4,180),()=>rect(0,0,W,H,'#050506'))
}
export function ending(t){
 if(t<144||t>=154)bg(t)
 if(t<165){
   const band=1-e(t,140,143)+e(t,155,157)
   fade(band,()=>{
    strip(t,576,505,768,432,20,()=>{})
    head(t<144?'窗 外':'相 册',t)
   })
   camera(t)
   fade(on(t,156.5,164.8),()=>{
    txt('素 材 库   /   01',960,154,34,white)
    txt('00 : 00 : 10 : 00',960,838,31,gold,mono)
   })
   sub(t,[
    [138,141.1,'窗外，那趟熟悉的列车快来了。'],
    [141.1,143.94,'这一次，按下录制。'],
    [154.35,157.85,'风声还在。镜头也晃了一下。'],
    [157.9,161.65,'可这趟开走的列车，你留住了。'],
    [161.7,164.98,'昨天，你在脑海里有一部完美的电影。']
   ])
   exposure(t,[154])
 }else endmark(t)
}
if(process.argv[1].endsWith('train.mjs'))await render(ending)
