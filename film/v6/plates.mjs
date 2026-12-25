import {createServer} from 'vite'
import {chromium} from 'playwright-core'
import {mkdirSync,writeFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../../',import.meta.url))
const server=await createServer({root,server:{host:'127.0.0.1',open:false}})
let browser
try{
 mkdirSync('out/plates',{recursive:true})
 await server.listen()
 browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'})
 const todo=[]
 for(const [a,b] of [[1800,2219],[10140,10289]]){
  for(let i=a;i<=b;i++)if(!existsSync('out/plates/'+i+'.png'))todo.push(i)
 }
 await Promise.all(Array.from({length:3},async ()=>{
  const page=await browser.newPage()
  page.on('pageerror',console.error)
  await page.goto(server.resolvedUrls.local[0]+'film/v6/plate.html')
  await page.waitForFunction(()=>typeof window.plate==='function')
  while(todo.length){
   const i=todo.shift()
   const bytes=await page.evaluate(n=>window.plate(n/60),i)
   writeFileSync('out/plates/'+i+'.png',Buffer.from(bytes,'base64'))
   if(i%60===0)console.log(i)
  }
 }))
}finally{await browser?.close();await server.close()}
