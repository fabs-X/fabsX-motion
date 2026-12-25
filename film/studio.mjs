import {createCanvas} from '@napi-rs/canvas'
import {writeFileSync} from 'node:fs'
import {once} from 'node:events'
import {spawn} from 'node:child_process'
export const W=1920,H=1080,pi=Math.PI,tau=2*pi,{cos,sin,pow,abs,sqrt,min,max,floor,exp}=Math
export const canvas=createCanvas(W,H)
export let c=canvas.getContext('2d')
export const gold='#ecc182',white='#fff0d7',grey='#b9a688',black='#100d0b'
export const serif='"Noto Serif CJK JP"',sans='"Noto Sans CJK JP"',roman='"Bodoni Moda"',mono='"DM Mono"'
export const mix=(a,b,f)=>a+f*(b-a),sat=x=>max(0,min(1,x)),r=(v,a,b)=>sat((v-a)/(b-a)),ease=t=>t*t*(3-2*t),e=(v,a,b)=>ease(r(v,a,b)),on=(t,a,b,fade=.38)=>e(t,a,a+fade)*e(t,b,b-fade)
export function rand(i){let a=sin(i*127.1+74.72)*43859.12;return a-floor(a)}
export function cache(w,h,draw){let old=c,img=createCanvas(w,h);c=img.getContext('2d');draw();c=old;return img}
export function group(x,y,k,a,fn,rot=0){if(a<=0||!k)return;c.save();c.globalAlpha*=sat(a);c.translate(x,y);if(rot)c.rotate(rot);if(k!==1)c.scale(k,k);fn();c.restore()}
export const fade=(a,fn)=>group(0,0,1,a,fn)
export function rect(x,y,w,h,col,radius=0){c.fillStyle=col;if(!radius)c.fillRect(x,y,w,h);else{c.beginPath();c.roundRect(x,y,w,h,radius);c.fill()}}
export function arc(x,y,rad,col,l=0,s=0,d=tau){if(rad<=0||d===s)return;c.beginPath();c.arc(x,y,rad,s,d);if(!l){c.fillStyle=col;c.fill()}else{c.lineWidth=l;c.strokeStyle=col;c.stroke()}}
export function line(x,y,X,Y,col,l=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=l;c.strokeStyle=col;c.stroke()}
export function poly(points,col,l=0){c.beginPath();for(let i=0;i<points.length;i+=2)i?c.lineTo(points[i],points[i+1]):c.moveTo(...points.slice(0,2));if(l){c.strokeStyle=col;c.lineWidth=l;c.stroke()}else{c.fillStyle=col;c.fill()}}
export function grad(x,y,X,Y,colors){const g=c.createLinearGradient(x,y,X,Y);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g}
export const brass=(x,y,X,Y)=>grad(x,y,X,Y,['#543519','#ce984c','#fff4c8','#b47b42','#533219','#f0c780','#9a6a39'])
export function light(x,y,rad,col,opacity=1){
 if(opacity<=0)return
 const g=c.createRadialGradient(x,y,0,x,y,rad)
 g.addColorStop(0,col);g.addColorStop(.25,col+'80');g.addColorStop(1,col+'00')
 fade(opacity,()=>rect(x-rad,y-rad,2*rad,2*rad,g))
}
export function txt(str,x,y,size,col=white,font=serif,align='center'){
 c.font=size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(str,x,y)
}
export function hair(x,y,size=1,color=gold){line(x-size*8,y,x+size*8,y,color,1);line(x,y-size*8,x,y+size*8,color,1)}
export function ticks(x,y,rad,n,spin=0,m=5,col=gold){
 for(let i=0;i<n;i++){let a=i*tau/n+spin,rr=rad-(i%m?7:18);line(x+rad*cos(a),y+rad*sin(a),x+rr*cos(a),y+rr*sin(a),col,i%m?1:2.6)}
}
const field=cache(W,H,()=>{
 const g=c.createRadialGradient(896,439,40,941,481,1110)
 g.addColorStop(0,'#382618');g.addColorStop(.68,'#181311');g.addColorStop(1,'#09090a')
 rect(0,0,W,H,g)
 let px=c.getImageData(0,0,W,H)
 for(let i=0;i<px.data.length;i+=4){const n=rand(i)*4-2;for(let j=0;j<3;j++)px.data[i+j]+=n}
 c.putImageData(px,0,0)
})
export function bg(t,stars=1){
 c.drawImage(field,0,0)
 fade(stars,()=>{for(let j=0;j<120;j++){
   const x=((rand(300+j)*W+7*t*rand(210+j))%W),y=(rand(j)*1080+1080-(3+rand(101+j)*8)*t%1080)%1080
   arc(x,y,.5+rand(j+41)*1.15,j%3?'#f6d39645':'#fff6c87d')
 }})
}
export function head(chapter,t,en='X.002'){
 fade(on(t,15,174,.7),()=>{
 txt(en,116,79,25,gold,mono,'left');line(219,79,277,79,'#997047')
 txt(chapter,307,78,25,grey,serif,'left')
 txt('尚 未 抵 达',1804,78,25,grey,serif,'right')
 })
}
export function sub(t,entries,y=946){
 for(const [a,b,text,size=53] of entries){
  if(t<a||t>b)continue
  let f=on(t,a,b,.32)
  fade(f,()=>{txt(text,960,y+12*(1-e(t,a,a+.45)),size)})
 }
}
export function glowDot(x,y,d=6,clr=gold){light(x,y,d*6,clr,.35);arc(x,y,d,clr);arc(x,y,d*.58,'#fff7de')}
export function exposure(t,times){for(const a of times)if(t>=a&&t<a+.28)fade(.21*exp(-(t-a)*17),()=>rect(0,0,W,H,'#ffce83'))}
export function persist(path){writeFileSync(path,canvas.toBuffer('image/jpeg',95))}
export async function render(scene){
 const [a,b,path]=process.argv.slice(2)
 if(a==='preview'){
  for(const point of process.argv.slice(3)){await scene(+point);persist('out/'+point+'.jpg')}
  return
 }
 const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-s','1920x1080','-pix_fmt','rgba','-r','60','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-color_primaries','bt709','-colorspace','bt709','-color_trc','bt709','-threads','3','-c:v','libx264','-preset','veryfast','-crf','15','-g','120',path],{stdio:['pipe','ignore','inherit']})
 const done=once(ff,'close')
 for(let i=Math.round(+a*60);i<Math.round(+b*60);i++){
  await scene(i/60)
  if(i%300===0)console.error('frame',i,'at',new Date().toISOString())
  if(!ff.stdin.write(canvas.data()))await once(ff.stdin,'drain')
 }
 ff.stdin.end();const [code]=await done;if(code)throw Error('Encoder failure '+code)
}
