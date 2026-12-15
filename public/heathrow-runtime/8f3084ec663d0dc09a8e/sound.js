import {zone,inHouse} from './plan.js'
const assets=['BARK_B_Heavy_Hound','02_Hound_Aggressive_Snarl','03_Kennel_Chain_Impact','04_Floorboard_Creak','05_Footsteps_Approaching','05A_Footstep_Close','06_Cotton_Field_Ambience','07_Historic_Interior_Ambience']
export function sound(listener){
 const ctx=new AudioContext(),bus=ctx.createDynamicsCompressor(),buffers=[],beds=[]
 bus.threshold.value=-6;bus.knee.value=4;bus.ratio.value=10;bus.connect(ctx.destination)
 async function load(i){
   let b=await ctx.decodeAudioData(await (await fetch('./'+assets[i]+'.wav')).arrayBuffer())
   buffers[i]=b
   if(i>=6)beds[i-6]=play(i,0,0,0,0,b.duration,9000,true)
 }
 for(let i of [6,7,0,2,1,3,4,5])load(i).catch(console.error)
 let voice,lastStep=-1
 function play(i,gain,pan,delay=0,offset=0,length,cut=15000,loop=false){
   if(!buffers[i]||(!loop&&ctx.state!=='running'))return
   const s=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner(),f=ctx.createBiquadFilter()
   s.buffer=buffers[i];s.loop=loop;f.frequency.value=cut;g.gain.value=gain;p.pan.value=pan
   s.connect(f).connect(p).connect(g).connect(bus)
   if(loop)s.start();else s.start(ctx.currentTime+delay,offset,length??s.buffer.duration)
   return {g:g.gain,p:p.pan,f:f.frequency}
 }
 return {ctx,bark(){
   play(0,.82,.03,.49);play(2,.63,-.21,.89);voice=play(1,.59,.04,1.32)
 },creak(p,g){play(3,g>.2?.78:.37,p)},foot(n){
   if(n===3)play(5,.895,.16)
   else play(4,[.265,.42,.65][n],[.84,.69,.47][n],0,[0,.995,1.93][n],[.508,.501,.661][n],[1950,3200,6900][n])
 },update(){
   if(ctx.state!=='running')return
   const {x,z,yaw,travel,lunge,ending}=listener(),a=zone(x,z),house=inHouse(x,z),inside=house||a>=0
   const t=ctx.currentTime,duck=ending||lunge>=0&&lunge<4?.52:1
   const mix=house?(z< -45?.73:x>8?1.07:.92):[.81,.64,.49][a]??(x>6&&z< -8?.28:0)
   const pan=Math.sin(yaw+x*.12)*.34
   for(let j=0;j<beds.length;j++){
     const b=beds[j];if(!b)continue
     b.g.setTargetAtTime(duck*(j?mix:inside?.127:1),t,.39)
     b.f.setTargetAtTime(j?(house?z< -45?2900:5300:7600):inside?925:10900,t,.31)
     b.p.setTargetAtTime(j?-pan:pan,t,.19)
   }
   if(voice){voice.g.setTargetAtTime(.62/Math.max(1,Math.hypot(x+21,z+18.5)/2.8),t,.14);voice.p.setTargetAtTime(Math.sin(Math.atan2(-21-x,z+18.5)-yaw),t,.12)}
   const step=Math.floor(travel/.702)
   if(!ending&&step!==lastStep&&step>0)play(4,house?.238:.082,step%2?.11:-.11,0,step%2?2.919:3.953,.49,house?6800:1110)
   lastStep=step
 }}
}
