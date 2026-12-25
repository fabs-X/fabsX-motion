import {strict as assert} from 'node:assert'
import {canvas} from './studio.mjs'
import {cinema} from './cinema.mjs'
import {study} from './study.mjs'
import {scene} from './ribbon.mjs'
import {plan} from './plan.mjs'
import {ending} from './train.mjs'
import {createHash} from 'node:crypto'
const fingerprint=()=>createHash('sha256').update(canvas.data()).digest('hex')
const seen=new Set()
for(const [fn,points] of [[cinema,[16,23,31]],[study,[38,47,58,65]],[scene,[82,95,100]],[plan,[105,110,131]],[ending,[139,148,159,175]]]){
 for(const t of points){
  fn(t)
  const h=fingerprint()
  assert(!seen.has(h),'unexpected repeated scene at '+t)
  seen.add(h)
  fn(t+.45);fn(t)
  assert.equal(fingerprint(),h,'non-deterministic seek at '+t)
 }
}
console.log(seen.size+' representative frames passed')
