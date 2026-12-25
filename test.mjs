import test from 'node:test'
import assert from 'node:assert/strict'
import {score,ramp,clampFrame} from './engine/clock.mjs'
test('frame bounds',()=>assert.deepEqual([-2,87,900].map(clampFrame),[0,87,899]))
test('motion limits',()=>assert.deepEqual([0,4.3,7.54,12].map(t=>ramp(t,4.3,7.54)),[0,0,1,1]))
test('15 seconds of bounded audio',()=>{
 const a=score()
 assert.equal(a.length,720000)
 assert.ok(a.every(x=>Math.abs(x)<=1)&&a.some(x=>x>.1))
})
