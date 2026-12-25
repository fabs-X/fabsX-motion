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
import {motion} from './engine/clock.mjs'
test('stop and settle',()=>{
 assert.equal(motion(4.3).p,0)
 assert.equal(motion(7.54).p,1)
 for(let i=1;i<900;i++)assert.ok(motion(i/60).p>=motion((i-1)/60).p)
 assert.ok(Math.abs(motion(8.64).recoil)<.001)
})
