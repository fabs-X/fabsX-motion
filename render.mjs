import {chromium} from 'playwright-core'
import {createServer} from 'vite'
import {mkdirSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {frames,fps,score} from './engine/clock.mjs'
const count=Number(process.argv[2]??frames)
if(!Number.isInteger(count)||count<1||count>frames)throw Error('Expected 1–900 frames')
mkdirSync('exports',{recursive:true})
const dir=mkdtempSync('exports/render-')
const server=await createServer({server:{host:'127.0.0.1',open:false}})
let browser
try{
 await server.listen()
 browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'})
 const page=await browser.newPage()
 page.on('pageerror',console.error)
 await page.goto(server.resolvedUrls.local[0])
 await page.waitForFunction(()=>typeof window.capture==='function')
 const grab=async i=>Buffer.from(await page.evaluate(n=>window.capture(n),i),'base64')
 for(let i=0;i<count;i++){
   writeFileSync(dir+'/'+i+'.jpg',await grab(i))
   if(i%60===0)console.log(i,count)
 }
 writeFileSync(dir+'/audio.raw',score().subarray(0,count*48000/fps))
 execFileSync('ffmpeg',['-v','error','-framerate',String(fps),'-i',dir+'/%d.jpg',
 '-f','f32le','-ar','48000','-ac','1','-i',dir+'/audio.raw','-c:v','libx264','-crf','16',
 '-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart','exports/X002-'+Date.now()+'.mp4'])
}finally{
 await browser?.close()
 await server.close()
 rmSync(dir,{recursive:true,force:true})
}
