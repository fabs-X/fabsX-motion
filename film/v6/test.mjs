import assert from 'node:assert/strict'
import {captions,chapters} from './words.mjs'
import {start} from './start.mjs'
import {tracks} from './tracks.mjs'
import {calendar} from './time.mjs'
import {balance} from './balance.mjs'
import {middle} from './return.mjs'
import {still} from './water.mjs'
import {canvas} from '../studio.mjs'
import {createHash} from 'node:crypto'
let prev=0
for(const [a,b,s] of captions){
 assert(a>=prev && b>a && b<=180)
 assert(s.replace(/[，。？！“”]/g,'').length/(b-a-.22)<5.3,'reading speed '+s)
 prev=b
}
assert.equal(chapters.length,8)
const hash=()=>createHash('sha256').update(canvas.data()).digest('hex')
const seen=new Set()
for(const [fn,times] of [[start,[2,12,25]],[tracks,[31,38,162,167,172,178]],[balance,[46,58]],[calendar,[78,86]],[middle,[97,108,122,132]],[still,[142,149,157]]]){
 for(const t of times){
  await fn(t)
  const h=hash()
  assert(!seen.has(h),'duplicate at '+t)
  seen.add(h)
  await fn(t+.44)
  await fn(t)
  assert.equal(hash(),h,'non-deterministic frame at '+t)
 }
}
console.log(seen.size+' frame seeks and '+captions.length+' captions passed')
