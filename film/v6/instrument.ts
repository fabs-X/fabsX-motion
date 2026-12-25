import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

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
    const mesh=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,.038),m)
    mesh.position.set(x,y,z);scene.add(mesh);return mesh
  }
  const rim=new T.DirectionalLight(0xffe1ab,2)
  scene.add(rim)
  const bronze=metal(0x876338,.36), slot=metal(0x100f0e,.57,.32)
  const pinGeo=new T.CylinderGeometry(.051,.051,.035,24)
  pinGeo.rotateX(Math.PI/2)
  function rail(y:number,m:T.MeshStandardMaterial){
    box(9.34,.78,.25,0,y,-.11,bronze)
    box(9.29,.74,.22,0,y,.006,ink)
    box(8.48,.24,.035,0,y-.09,.13,slot)
    for(const dy of [-.32,.32])box(9.15,.026,.05,0,y+dy,.12,m)
    for(const x of [-4.44,4.44]){
      for(const dy of [-.174,.174]){
        const pin=new T.Mesh(pinGeo,m)
        pin.position.set(x,y+dy,.13);scene.add(pin)
        box(.078,.014,.012,x,y+dy,.15,slot).rotation.z=x+dy
      }
    }
    const marks=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,81)
    const tick=new T.Object3D()
    for(let i=0;i<=80;i++){
      const h=i%10===0?.175:i%5===0?.115:.065
      tick.scale.set(i%10?.009:.018,h,.016)
      tick.position.set(i/10-4,y+.245-h/2,.127)
      tick.updateMatrix();marks.setMatrixAt(i,tick.matrix)
    }
    scene.add(marks)
    const lit=m.clone()
    lit.emissive.set(m.color)
    const fill=box(1,.059,.024,0,y-.09,.155,lit)
    const parts=[
      box(.43,.83,.23,0,y,.28,m),
      box(.34,.69,.055,0,y,.407,ink),
      box(.24,.58,.06,0,y,.445,m),
      box(.036,.42,.018,0,y,.478,slot),
      box(.016,.34,.016,0,y,.489,lit)
    ]
    return (p:number,bounce=0,hit=0)=>{
      for(const obj of parts)obj.position.x=-4+8*p-.088*Math.abs(bounce)
      parts[2].position.z=.445-.025*bounce
      fill.scale.x=Math.max(.001,8*p);fill.position.x=-4+4*p
      lit.emissiveIntensity=.34+hit*2
    }
  }
  const top=rail(.75,gold)
  const offset=scene.children.length
  const bottom=rail(-.75,ivory)
  const carriage=new T.Group()
  carriage.add(...scene.children.slice(offset));scene.add(carriage)
  const ease=(t:number)=>.5-.5*Math.cos(Math.max(0,Math.min(1,t))*Math.PI)
  return (t:number)=>{
    // t = seconds since the first measuring shot, or seconds on the last insert.
    const end=t>=160
    const move=end?ease((t-169)/1.5):0
    const progress=end?.8:.2+.6*ease((t-32)/4)
    const dt=t-(end?170.5:36)
    const kick=dt>=0?Math.sin(dt*41)*Math.exp(-11*dt):0
    const flash=dt<0?0:Math.exp(-dt*7)
    const wide=end?1:ease((t-30)/6)
    top(progress,end?0:kick,end?0:flash)
    bottom(.2+.01*move,end?.18*kick:0,end?flash*.5:0)
    rim.position.set(-6+progress*11,1,3)
    rim.intensity=2.6+flash*5
    camera.position.set(-1.35*(1-wide),1.9-.85*wide,11.75+1.5*wide-.11*kick)
    camera.lookAt(0,0,0)
    renderer.render(scene,camera)
    return renderer.domElement
  }
}
