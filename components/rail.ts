import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {gsap} from 'gsap'
import {ramp} from '../engine/clock.mjs'

export function instrument(){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
  renderer.setSize(1920,1080)
  renderer.toneMapping=T.ACESFilmicToneMapping
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,16/9,.1,60)
  const pm=new T.PMREMGenerator(renderer)
  scene.environment=pm.fromScene(new RoomEnvironment()).texture
  pm.dispose()
  const metal=(color:number,roughness=.32,metalness=.85)=>new T.MeshStandardMaterial({color,roughness,metalness})
  const gold=metal(0xe7ac54,.21),ink=metal(0x352d27),ivory=metal(0xf5e5cc,.29,.38)
  const key=new T.DirectionalLight(0xffe6bd,3)
  key.position.set(-4,6,3);scene.add(key)
  function box(w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material){
    const mesh=new T.Mesh(new RoundedBoxGeometry(w,h,d,3,.025),m)
    mesh.position.set(x,y,z);scene.add(mesh);return mesh
  }
  function rail(y:number,m:T.Material){
    box(9.1,.55,.23,0,y,0,ink)
    for(const dy of [-.22,.22])box(9,.032,.05,0,y+dy,.12,m)
    for(let i=0;i<=80;i++)box(.011,i%10?.052:.13,.025,i/10-4,y+.13,.13,m)
    const fill=box(1,.042,.025,0,y-.08,.14,m)
    const knob=box(.29,.68,.32,-4,y,.26,m)
    const inset=box(.04,.48,.02,-4,y,.423,ink)
    return (p:number)=>{
      knob.position.x=inset.position.x=-4+8*p
      fill.scale.x=Math.max(.001,8*p);fill.position.x=-4+4*p
    }
  }
  const top=rail(.65,gold),bottom=rail(-.65,ivory)
  const ease=gsap.parseEase('power2.inOut')
  return (t:number)=>{
    const p=ease(ramp(t,4.3,7.54)),wide=ease(ramp(t,8.64,11.83))
    top(p);bottom(0)
    camera.position.set(-1.5*(1-wide),2.6-wide*2,10.7+wide*1.7)
    camera.lookAt(0,.63*(1-wide),0)
    renderer.render(scene,camera)
    return {image:renderer.domElement,p,wide}
  }
}
