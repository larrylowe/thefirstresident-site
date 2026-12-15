import * as T from './three.module.js'
import {GLTFLoader} from './GLTFLoader.js'
import {v,pi,sin,cos,R} from './mesh.js'
export const dogStatus={ready:false}
const smooth=T.MathUtils.smoothstep
export function rig(group,b){
 const z=-18.52
 for(let j=0;j<38;j++){
   let Z=-15.52-.18*j
   b.post(-23.56,Z,R(1.87,2.34),.176,R(.43,.84),'split')
 }
 for(let y of [.22,1.53])b.rail(-23.42,y,-15.56,-23.42,-22.34,.157,.092,.71)
 const anchor=v(-22.445,.52,-17.51)
 b.post(anchor.x,anchor.z,1.06,.21,.69,'split')
 for(let y of [.43,.616])b.post(anchor.x,anchor.z,.072,.23,1.6,'iron',y)
 for(let Z of [-17.15,-19.89,-22.42]){
   for(let y of [.33,1.38]){
      b.post(-20.04,Z,.102,.215,1.43,'iron',y)
      b.blob('iron',v(-19.932,y+.054,Z),.023,.028,.028,2.36)
   }
 }
 for(let i=0;i<410;i++){
   let x=R(-23.2,-19.8),Z=R(-21.5,-16.96),r=R(.006,.041)
   b.blob('dust',v(x,-.03,Z),r,r*.43,r*.82,R(.24,.94),6,4,.21)
 }
 b.flush()
 const light=new T.DirectionalLight(0xffdfad,3.65),fill=new T.HemisphereLight(0xfff5df,0x886345,2.21)
 light.position.set(5,5,2);const rim=new T.DirectionalLight(0xffcc8a,5.04);rim.position.set(-2,2,-3)
 group.add(light,fill,rim)
 const manager=new T.LoadingManager()
 manager.heathrowLocal=true
 const loader=new GLTFLoader(manager)
 let update,started=false
 async function prepare(){
   const start=performance.now(),variant=matchMedia('(pointer:coarse)').matches?'Mobile':'Desktop'
   const [model,tether]=await Promise.all(['Canine_'+variant,'Iron_Chain'].map(name=>loader.loadAsync('./HEATHROW_'+name+'.glb')))
   const dog=model.scene,links=tether.scene.getObjectByName("Heathrow_Chain").children.filter(o=>o.name.startsWith('Chain_Link')).sort((a,b)=>a.name.localeCompare(b.name))
   const ring=tether.scene.getObjectByName('Chain_AnchorRing')
   group.add(dog,tether.scene);ring.position.copy(anchor)
   const attach=dog.getObjectByName('Collar_ChainAttach'),mix=new T.AnimationMixer(dog)
   const actions=Object.fromEntries(model.animations.map(c=>[c.name,mix.clipAction(c)]))
   const shade=new T.Mesh(new T.PlaneGeometry(1.98,.88),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;void main(){gl_FragColor=vec4(.034,.021,.012,.78*exp(-15.*dot(q,q)));}'}))
   shade.rotation.x=-pi/2;group.add(shade)
   let previous
   const axis=v(0,0,1)
   update=(time,k)=>{
     const shown=k>=.19
     dog.visible=tether.scene.visible=shade.visible=shown
     if(!shown)return
     const u=k-.19,rush=smooth(u,0,.70),rebound=smooth(u,.70,1.17)
     dog.position.set(-22.39+.978*rush-.29*rebound,-.008,z+1.47*(1-rush))
     dog.rotation.y=pi/2+.41*(1-rush)-.16*rush
     shade.position.set(dog.position.x,-.009,dog.position.z)
     const [key,t]=u<0?['Idle_Tense',0]:u<.7?['Lunge_Attack',u]:u<2.33?['Restrained_Recoil',u-.70]:u<7.38?['Aggressive_Bark',u-2.33]:['Sustained_Snarl',(u-7.38)%4]
     const a=actions[key]
     if(previous!==a){mix.stopAllAction();a.reset().play();previous=a}
     a.time=t;mix.update(0);dog.updateMatrixWorld(true)
     let from=attach.getWorldPosition(v()),delta=anchor.clone().sub(from),len=delta.length()
     const sag=.44*Math.sqrt(Math.max(0,1.906**2-len**2))
     const at=f=>from.clone().addScaledVector(delta,f).add(v(0,-Math.min(from.y*(1-f)+anchor.y*f-.025,sag*4*f*(1-f)),.057*sin(pi*f)*sin(22*u)*rebound*Math.exp(-3*Math.max(0,u-1))))
     let old=from
     for(let j=0;j<links.length;j++){
        let l=links[j],next=at((j+1)/links.length)
        l.position.lerpVectors(old,next,.5);l.quaternion.setFromUnitVectors(axis,next.clone().sub(old).normalize())
        l.rotateZ(j%2*pi/2);old=next
     }
     Object.assign(dogStatus,{clip:key,elapsed:k,span:len,links:links.length})
   }
   for(const root of [dog,tether.scene])root.traverse(o=>{
      if(!o.isMesh)return
      o.material.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <colorspace_fragment>','gl_FragColor.rgb=pow(gl_FragColor.rgb/(gl_FragColor.rgb+vec3(1.05)),vec3(.65));')}
    })
    await dogStatus.warm([dog,tether.scene,shade],update,group)
    Object.assign(dogStatus,{ready:true,variant,ms:performance.now()-start})
 }
 return (t,k)=>{if(!started){started=true;prepare().catch(e=>{dogStatus.error=String(e);console.error(e)})}update?.(t,k)}
}
