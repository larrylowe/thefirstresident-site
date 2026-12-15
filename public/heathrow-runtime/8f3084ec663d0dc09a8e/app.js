import * as T from './three.module.js'
import {lighting} from './lighting.js'
import {v,pi,sin,cos,min,max,abs} from './mesh.js'
import {field,elevation,hero} from './field.js'
import {house,collar,pallet,iron} from './house.js'
const $=id=>document.getElementById(id),canvas=$('glass'),clamp=T.MathUtils.clamp
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false})
const scene=new T.Scene(),camera=new T.PerspectiveCamera(56,1,.018,80)
const palette=await lighting(renderer,scene),{uniform:u}=palette
const render=optics(renderer,scene,camera)
import {optics} from './optics.js'
let stats={}
import {build} from './world.js'
import {open,path,floor,zone,inHouse,route} from './plan.js'
import {notes,supplement} from './notes.js'
const region=build(scene,palette)
const sky=new T.Mesh(new T.SphereGeometry(53,36,18),new T.ShaderMaterial({uniforms:{dusk:u.dusk},side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float dusk;varying vec3 d;void main(){vec3 n=normalize(d);vec3 col=mix(vec3(1.,.947,.827),vec3(.35,.61,.86),smoothstep(-.07,.61,n.y));gl_FragColor=vec4(mix(col,vec3(.08,.115,.183)+vec3(.29,.138,.055)*max(0.,1.-n.y*5.),dusk),1.);}`}))
scene.add(sky)
// Sparse moving dust in the side light. A few small flies stay near the earth.
const dust=new T.BufferGeometry()
const grains=[]
for(let i=0;i<430;i++){
 let t=(i*.61803)%1,y=((i*37)%127)/127
 grains.push(1.64-2.41*t,.96+.86*y-1.33*t,-2.83+((i*59)%101)/101-1.19*t)
}
dust.setAttribute('position',new T.Float32BufferAttribute(grains,3))
scene.add(new T.Points(dust,new T.ShaderMaterial({transparent:true,depthWrite:false,
 uniforms:{clock:u.clock},
 vertexShader:`uniform float clock;varying float op;void main(){
 vec3 p=position;float a=p.x*19.+p.z*48.;p+=.037*vec3(sin(a+.61*clock),cos(a+.48*clock),cos(a+.31*clock));
 vec4 eye=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*eye;gl_PointSize=clamp(3./-eye.z,1.,3.);
 op=.36*max(0.,sin(a+clock*.47))*smoothstep(.1,1.,-eye.z);
 }`,fragmentShader:`varying float op;void main(){gl_FragColor=vec4(1.,.91,.72,op*(1.-smoothstep(.12,.5,length(gl_PointCoord-.5))));}`})))
const insects=Array.from({length:4},()=>{const fly=new T.Mesh(new T.SphereGeometry(.0045,6,4),new T.MeshBasicMaterial({color:0x1e160b}));scene.add(fly);return fly})
let pos=v(0,0,9.92),vel=v(),yaw=0,pitch=-.136,active=false,selected=-1,target=null,waypoints=[],press=null,keys={},stick=v(),travel=0,flash=false,focus=null,az=0,el=.44,zoom=1
let heading=null,freeLook=false,adaptive=1,last=performance.now(),frames=0,moveStart=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const info={frames:[],events:[],renderer:'',start:performance.now()}
const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
info.renderer=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)
if(location.search.includes('measure'))window.readStudy=()=>({...info,dogStatus,stop,goal,flash,mode,selected,focus,lunge,ending,arrived:target===null,choices:visible.map(a=>a.i),x:pos.x,z:pos.z,yaw,pitch,vel:vel.length(),calls:stats.calls,triangles:stats.triangles})
function size(){
 let scale=min(devicePixelRatio,Math.sqrt((matchMedia('(pointer:coarse)').matches?880000:2140000)/(innerWidth*innerHeight)))
 renderer.setSize(Math.round(innerWidth*scale),Math.round(innerHeight*scale),false)
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
}
size();addEventListener('resize',size)
let after=0,landing=0,lastFx=-1,mode='intro',stop=0,goal=-1,visible=[],evening=0,furthest=0,lunge=-1,ending=0,time=0,beat=0,captionUntil=0,lock=null,lockedAt=0,glasses=false
const extraIndex=notes.length
notes.push(supplement)
const seen=new Set(),touch=matchMedia('(pointer:coarse)').matches
const inside=()=>zone(pos.x,pos.z)>=0||inHouse(pos.x,pos.z)
const say=(s,d=2.1)=>{$('caption').textContent=s;captionUntil=time+d}
function cancel(){target=null;waypoints=[];heading=null;goal=-1}
function reset(){cancel();keys={};stick.setScalar(0);vel.setScalar(0);press=null;$('pad').firstElementChild.style.transform='none'}
function beginPath(dest,index=-1){
 const q=path(pos,dest)
 if(index===6&&($('quiet').checked||reduced)&&pos.z> -10){
   const via=[v(-17.47,0,-8.14),v(-17.16,0,-10.73),v(-14.8,0,-10.76),v(-14.82,0,-21.4),v(-18.3,0,-21.55),dest]
   let a=pos;q.length=0;for(const part of via){q.push(...path(a,part));a=part}
 }
 if(!q.length){say('Choose the open path');return}
 reset();goal=index;target=q.shift();waypoints=q;freeLook=index<0;$('help').style.opacity=0
}
function guide(i){
 if(controlled())return
 if(target)return cancel()
 if(!route[i])return
 let [,x,z]=route[i]
 beginPath(v(x,0,z),i)
}
function inspect(i){
 if(controlled()||!active||i==null||ending)return
 const n=notes[i];reset();selected=i;seen.add(i);az=n.az;el=n.el;zoom=1
 $('hud').hidden=true;$('note').hidden=false;$('reading').scrollTop=0
 $('number').textContent=n.id?'Field Note   /   '+String(n.id).padStart(2,'0'):'Field Note'
 $('source').open=false;$('more').hidden=n.id!==12&&i!==extraIndex
 $('more').textContent=i===extraIndex?notes[11].title:supplement.title
 $('related').textContent=n.id===11?'Miles · Gillette family. Rachael · mother of five. Separate family histories in the 1827 sale records.':''
 $('back').textContent='Return to investigation'
 document.querySelector('#note h2').textContent=n.title;$('description').textContent=n.body;$('credit').textContent=n.source
 $('hint').textContent=touch?'Drag to turn · Tap to magnify':'Drag to turn · Scroll or use + / − to magnify'
 $('back').focus({preventScroll:true})
}
function back(){selected=-1;$('hud').hidden=!active;$('note').hidden=true;press=null;canvas.focus()}
function journal(){
 if(controlled()||!active||ending)return
 reset();$('tips').textContent=touch?'Use the left pad to move. Drag on the right to look. Tap an object or its label to examine it. Tap the ground to walk.':'WASD to move · ↑ ↓ to walk · ← → to turn · Page Up or Down to tilt · drag to look · click the ground to walk · click an object or use Q to select and E to inspect · F for light.'
 $('entries').replaceChildren();$('near').replaceChildren()
 if(visible.length){
   let heading=document.createElement('small');heading.textContent='Examine nearby';$('near').append(heading)
   for(const {i} of visible){let btn=document.createElement('button');btn.textContent=notes[i].title;btn.onclick=()=>{$('book').close();inspect(i)};$('near').append(btn)}
 }
 for(const i of seen){
   const n=notes[i],d=document.createElement('details'),h=document.createElement('summary'),p=document.createElement('p')
   h.textContent=n.title;p.textContent=n.body+'\n\n'+n.source;d.append(h,p);$('entries').append(d)
 }
 if(!seen.size)$('entries').textContent='Your observations will appear here.'
 $('book').showModal()
}
$('book').onclose=()=>{if(active&&selected<0)canvas.focus()}
$('more').onclick=()=>inspect(selected===extraIndex?11:extraIndex)
$('resume').onclick=()=>$('book').close()
$('journal').onclick=$('controls').onclick=journal
$('back').onclick=back;$('tag').onclick=()=>inspect(focus)
$('guide').onclick=()=>guide(stop+1);$('prev').onclick=()=>guide(stop-1)
function study(worn=false){
 $('study').hidden=false
 $('study').children[0].hidden=worn
 $('study').children[1].hidden=!worn
}
function contemporary(returned=false){
 study()
 reset();active=false;ending=0;mode=returned?'return':'now';glasses=false
 $('hud').hidden=$('start').hidden=true;$('modern').hidden=false;$('wear').hidden=$('door').hidden=returned;$('again').hidden=!returned
 $('message').textContent=returned?'Recording ended   /   Heathrow':''
 $('door').setAttribute('aria-disabled',true);$(returned?'again':'wear').focus()
}
$('enter').onclick=()=>contemporary()
$('wear').onclick=()=>{study(true);glasses=true;info.previous='wear';$('wear').hidden=true;$('message').textContent='● REC    /    Glasses active';$('door').setAttribute('aria-disabled',false);$('door').focus()}
$('door').onclick=()=>{
 if(glasses&&$('ambience').checked&&$('sound').getAttribute('aria-pressed')!=='true')$('sound').click()
 if(!glasses){$('message').textContent='Put on the glasses to continue.';$('wear').focus();return}
 $('study').hidden=true;mode='field';active=true;pos.set(0,0,9.92);yaw=0;pitch=-.136;travel=0;retreatBeat=0;landing=0;lastFx=-1;stop=0;furthest=0;evening=0;time=0;adaptive=1;freeLook=false;seen.clear();lunge=-1;beat=0
 reset();$('modern').hidden=true;$('hud').hidden=false;$('help').style.opacity=1
 $('help').textContent=touch?'Move with the left control. Drag to look. Tap to investigate.':'WASD to move. Drag to look. Select an object to investigate.'
 info.frames=[];info.events=[];canvas.focus()
}
for(let id of ['exit','quit','finish','leave','introExit','closingExit'])$(id).onclick=()=>location.assign('https://www.thefirstresident.com/')
$('again').onclick=$('replay').onclick=()=>{
 $('closing').hidden=$('invite').hidden=$('cover').hidden=true;after=0;
 if($('book').open)$('book').close()
 reset();active=false;ending=0;mode='intro';study();back();$('modern').hidden=$('veil').hidden=true;$('start').hidden=false
 if(audio)audio.ctx.suspend();$('sound').setAttribute('aria-pressed',false);flash=false;$('light').setAttribute('aria-pressed',false);$('enter').focus()
}
$('light').onclick=()=>{flash=!flash;$('light').setAttribute('aria-pressed',flash)}
import {sound as recorded} from './sound.js'
import {dogStatus} from './encounter.js'
let audio
const sound=()=>recorded(()=>({...pos,yaw,lunge,ending,travel}))
const controlled=()=>lunge>=0&&lunge<3.06
$('sound').onclick=async()=>{let on=$('sound').getAttribute('aria-pressed')!=='true';audio??=sound();await (on?audio.ctx.resume():audio.ctx.suspend());$('sound').setAttribute('aria-pressed',on)}
const pad=$('pad')
pad.onpointerdown=e=>{if(controlled())return;pad.setPointerCapture(e.pointerId);cancel();pad.onpointermove(e)}
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let r=pad.getBoundingClientRect();stick.set((e.clientX-r.x-52)/36,0,(e.clientY-r.y-52)/36).clampLength(0,1);pad.firstElementChild.style.transform='translate('+stick.x*30+'px,'+stick.z*30+'px)'}
pad.onlostpointercapture=()=>{stick.setScalar(0);pad.firstElementChild.style.transform='none'}
addEventListener('keydown',e=>{
 if(controlled()||!active||ending||$('book').open||e.ctrlKey||e.metaKey||e.altKey)return
 let k=e.key.toLowerCase()
 if(selected>=0){
   if(k==='escape')back()
   if(['+','=','-'].includes(k))zoom=clamp(zoom*(k==='-'?.89:1.12),.82,2.32)
   if(k==='arrowleft'||k==='arrowright')az+=k==='arrowleft'?.08:-.08
   return
 }
 if(k==='escape'){if(target)cancel();else journal()}
 if(k==='q')cycle()
 if(k==='f'&&!e.repeat)$('light').click()
 if(k==='e'&&focus!=null&&!e.repeat)inspect(focus)
 if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','pageup','pagedown'].includes(k)){
   e.preventDefault();cancel();keys[k]=1;if(k.startsWith('page'))freeLook=true;$('help').style.opacity=0
   if(!e.repeat&&vel.length()<.04&&['w','a','s','d','arrowup','arrowdown'].includes(k))moveStart=performance.now()
 }
})
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0})
addEventListener('blur',reset)
canvas.onpointerdown=e=>{
 if(mode==='now'){
   const u=e.clientX/innerWidth,t=e.clientY/innerHeight
   if(t>.38&&u<.52&&!glasses)$('wear').click()
   else if(u>.5)$('door').click()
   return
 }
 if(controlled()||!active||ending)return
 canvas.setPointerCapture(e.pointerId);press={x:e.clientX,y:e.clientY,yaw,pitch,az,el,drag:false}
}
canvas.onpointermove=e=>{
 if(!press)return
 let dx=(e.clientX-press.x)/innerHeight,dy=(e.clientY-press.y)/innerHeight
 if(Math.hypot(dx,dy)<.007&&!press.drag)return
 press.drag=true
 if(selected>=0){az=press.az-dx*2;el=clamp(press.el+dy*1.6,.13,1.39);return}
 freeLook=true;yaw=press.yaw-dx*1.62;pitch=clamp(press.pitch+dy*1.46,-1.37,1.26);$('help').style.opacity=0
}
canvas.onpointercancel=()=>press=null
canvas.onwheel=e=>{if(selected>=0)zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.82,2.32)}
canvas.onpointerup=e=>{
 let tap=press&&!press.drag;press=null
 if(controlled()||!active||!tap||ending)return
 if(selected>=0){zoom=zoom>1?1:1.55;return}
 if(target)return cancel()
 let p=v(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight,.5).unproject(camera).sub(camera.position).normalize()
 const candidate=visible.map(a=>[a.i,p.angleTo(notes[a.i].point.clone().sub(camera.position))]).sort((a,b)=>a[1]-b[1])[0]
 if(candidate&&candidate[1]<.164)return inspect(candidate[0])
 if(p.y>=-.026)return
 let d=min(14,(camera.position.y-floor(pos.x,pos.z))/-p.y),dest
 for(;d>.25;d-=.13){
   dest=camera.position.clone().addScaledVector(p,d);dest.y=0
   if(open(dest.x,dest.z))return beginPath(dest)
 }
}
const delta=(a,b)=>Math.atan2(sin(a-b),cos(a-b))
function steer(angle,look,dt){
 const a=delta(angle,yaw)
 yaw+=clamp(a*(1-Math.exp(-dt*5.6)),-dt*1.93,dt*1.93)
 pitch+=(look-pitch)*(1-Math.exp(-dt*4.2))
 return abs(a)
}
function step(dt){
 if(!freeLook&&!target&&abs(yaw)<.52&&abs(pos.x)<.49&&pos.z<1.1&&pos.z> -2.49&&vel.length()>.1){
   let preferred=-.136-.326*T.MathUtils.smoothstep(1.1-pos.z,0,2.15)
   pitch+=(preferred-pitch)*(1-Math.exp(-dt*5))
 }
 const f=(keys.w||keys.arrowup||0)-(keys.s||keys.arrowdown||0)-stick.z,d=(keys.d||0)-(keys.a||0)+stick.x
 pitch=clamp(pitch+dt*1.2*((keys.pageup||0)-(keys.pagedown||0)),-1.37,1.26)
 yaw+=dt*1.58*((keys.arrowright||0)-(keys.arrowleft||0))
 let wish=v(f*sin(yaw)+d*cos(yaw),0,-f*cos(yaw)+d*sin(yaw)).clampLength(0,1).multiplyScalar(1.46)
 if(target){
   wish.copy(target).sub(pos)
   let d=wish.length(),atEnd=!waypoints.length
   let dir=Math.atan2(wish.x,-wish.z),look=-.135
   if(goal===6&&atEnd&&pos.z< -15.41&&pos.z> -18.4)dir+=delta(-1.28,dir)*T.MathUtils.smoothstep(-pos.z,15.4,17.17)
   if(atEnd&&goal>=0&&d<1.2){
     const n=route[goal],k=1-T.MathUtils.smoothstep(d,.09,1.17)
     dir+=delta(n[3],dir)*k;look+=(n[4]-look)*k
   }
   let angle=freeLook?0:steer(dir,look,dt)
   if(d<.024){
     wish.setScalar(0);vel.setScalar(0)
     if(!atEnd)target=waypoints.shift()
     else if(angle<.036){if(goal>=0)stop=goal;cancel()}
   }else{
     let speed=min(1.46,d*9)
     if(angle>1.16&&d>1.17)speed=0
     if(goal===6&&lunge>=0&&lunge<.85)speed=.38
     wish.setLength(speed)
   }
 }
 vel.lerp(wish,1-Math.exp(-dt*(target?29:wish.lengthSq()?14:21)))
 if(vel.length()<.005)vel.setScalar(0)
 let old=pos.clone()
 for(let k of ['x','z']){
   pos[k]+=vel[k]*dt
   if(!open(pos.x,pos.z))pos[k]=old[k]
 }
 let distance=pos.distanceTo(old);travel+=distance
 if(target&&distance<.00001&&vel.length()>.18){
   if(waypoints.length&&pos.distanceTo(target)<.09)target=waypoints.shift()
   else {cancel();say('Choose the open path')}
 }
 if(distance>.0001&&moveStart){info.events.push({inputToUpdate:performance.now()-moveStart});moveStart=0}
}
function cycle(){
 if(!visible.length)return
 lock=visible[(visible.findIndex(a=>a.i===focus)+1)%visible.length].i;lockedAt=time
}
function labels(){
 let nearby=0,best=Infinity
 for(let i=0;i<route.length;i++){
    const [,x,z]=route[i],d=Math.hypot(x-pos.x,z-pos.z)
    if(d<best){nearby=i;best=d}
 }
 if(!target&&best<1.78)stop=nearby
 const place=route[nearby][0],action=target?'Stop':route[stop+1]?route[stop+1][0]+' →':''
 $('guide').hidden=!target&&stop===route.length-1
 if($('place').textContent!==place)$('place').textContent=place
 if($('guide').textContent!==action)$('guide').textContent=action
 $('prev').hidden=!!target||stop===0
 for(let k of document.querySelectorAll('kbd'))k.classList.toggle('on',!!keys[k.textContent.toLowerCase()])
 visible=[]
 if(!target&&!ending)notes.forEach((n,i)=>{
   let d=n.point.distanceTo(camera.position)
   if(d>n.reach||d<.1||n.id===9&&lunge<0)return
   let r=zone(pos.x,pos.z)
   if(i===extraIndex||[3,12,13,14,15,16,27,28].includes(i)&&r!==0||n.id===3&&r===0||n.id===10&&r!==2||(n.id===12||i===34||i===35)&&pos.z> -44.9)return
   let q=n.point.clone().project(camera)
   if(q.z>=1||q.z<=-1||abs(q.x)>1.03||abs(q.y)>1.12)return
   visible.push({i,q,score:Math.hypot(q.x,q.y*.73)+d*.044-(n.id?.07:0)-(n.id===12?.23:0)})
 })
 visible.sort((a,b)=>a.score-b.score)
 let item=time-lockedAt<4&&visible.find(a=>a.i===lock)||visible[0]
 focus=item?.i??null
 $('tag').hidden=focus===null
 if(item){
   let tag=$('tag')
   const label='Examine  ·  '+notes[focus].title;if(tag.textContent!==label)tag.textContent=label
   tag.style.left=clamp(50+item.q.x*50,24,76)+'%';tag.style.top=clamp(50-item.q.y*50-10,25,71)+'%'
 }
 if(time>6)$('help').style.opacity=0
 if(time>captionUntil)$('caption').textContent=''
}
function incident(){
 if(dogStatus.ready&&pos.z< -17.92&&pos.z> -20.98&&pos.x< -16.69&&abs(delta(-1.46,yaw))<1.08&&lunge<0){
   let soft=$('quiet').checked||reduced
   lunge=soft?8:0
   info.events.push({kennel:time,soft})
   if(!soft){keys={};stick.setScalar(0);vel.setScalar(0);press=null;audio?.bark();say('[A dog barks. The chain snaps taut.]',1.76)}
   else say('[A dog waits inside the pen.]')
 }
 if(pos.z< -49.05&&floor(pos.x,pos.z)>3){
   landing+=dtNow
   if(landing>=4){
     reset();ending=.001;beat=0
     for(let id of ['tag','directions','keyboard','pad','journal','light','sound'])$(id).hidden=true
     $('place').textContent='Upper landing'
     info.events.push({landing:time})
   }
 }else landing=0
}
const cues=[
 [0,'[A board creaks.]',()=>audio?.creak(.76,.31)],
 [4.48,'[Footsteps.]',()=>audio?.foot(0)],
 [5.79,'',()=>audio?.foot(1)],
 [7.09,'',()=>audio?.foot(2)],
 [10.32,'[A step close by.]',()=>{audio?.foot(3);audio?.creak(.17,.147)}]
]
let dtNow=0,retreatBeat=0
function conclude(dt){
 ending+=dt
 let t=ending
 audio?.update();if(beat<cues.length&&t>=cues[beat][0]){
   let [,caption,effect]=cues[beat++];effect();if(caption)say(caption,1.56)
   info.events.push({beat,at:time})
 }
 if(time>captionUntil)$('caption').textContent=''
 // Four seconds of free landing time precede this locked passage.
 if(t<7.84)steer(.24,-.072,dt*.53)
 else if(t<12.73)steer(1.61,-.031,dt*.67)
 else{
   const bend=T.MathUtils.smootherstep(t,12.73,14.86)
   steer(1.61+bend*(pi-1.61),-.03-.49*bend,dt)
   const k=T.MathUtils.smoothstep(t,14.19,18.23)
   pos.z=-49.33+5.45*k;pos.x=6
   if(t>=14.2&&t>=retreatBeat&&t<18.5){audio?.foot(1);retreatBeat=t+.367}
   if(!reduced)pitch+=.004*sin(17*t)*sin(k*pi)
 }
 if(t>=18.81){
   $('place').parentElement.hidden=true;$('veil').hidden=false;$('veil').style.opacity=1;$('veil').textContent='RECORDING ENDED'
   audio?.ctx.suspend()
 }
 if(t>20.19){
   for(let id of ['directions','keyboard','pad','journal','light','sound'])$(id).hidden=false
   $('place').parentElement.hidden=false;$('veil').hidden=true;$('veil').textContent=''
   contemporary(true);after=.001;$('message').textContent='';$('again').hidden=true
 }
}
function endCard(dt){
 after+=dt
 if(after>4.46&&mode==='return'){
   mode='closing';$('closingExit').hidden=false;$('closing').hidden=false;$('modern').hidden=true
 }
 if(after>10.25&&mode==='closing'){
   mode='invitation';$('closingExit').hidden=true;$('invite').hidden=$('cover').hidden=false
 }
}
function view(dt){
 if($('book').open)return
 dtNow=dt
 if(after>0)endCard(dt)
 if(!active){
   region(0,0,true,0,false,-1,glasses);u.nowroom.value=1;u.adapt.value=1;u.dusk.value=0;u.beam.value=0;u.macro.value=0
   camera.clearViewOffset();camera.fov=49
   camera.position.set(0,1.51,2.13);camera.lookAt(-.017,1.26,-.42)
   camera.updateProjectionMatrix();camera.updateMatrixWorld();return
 }
 u.nowroom.value=0
 if(selected<0){
   time+=dt
   if(ending)conclude(dt)
   else if(controlled()){if(!target)reset()}
   else{
     for(let i=0;i<Math.ceil(dt/.013);i++)step(dt/Math.ceil(dt/.013))
     incident()
   }
   if(lunge>=0)lunge+=dt
   if(!active)return view(0)
   furthest=max(furthest,-pos.z)
   const k=T.MathUtils.smoothstep(furthest,3,44.5)
   evening+=(k-evening)*(1-Math.exp(-dt*.65))
   let gait=reduced?0:min(1,vel.length())
   camera.position.copy(pos);camera.position.y=1.54+floor(pos.x,pos.z)+.011*gait*sin(9.1*travel)+elevation(pos.x,pos.z)*.58
   camera.rotation.set(pitch,-yaw,0,'YXZ');camera.fov=56
   const locked=controlled()
   $('hud').classList.toggle('incident',locked)
   if(locked){
     const k=lunge,s=T.MathUtils.smootherstep,weight=s(k,0,.61)*(1-s(k,2.01,3.06))
     const pull=.19*s(k,.75,1.16)*(1-s(k,1.94,3.06))
     camera.position.x+=pull
     camera.position.y-=weight*.504
     const aim=v(-20.72,.524+.31*s(k,.91,1.58),-18.42).sub(camera.position)
     camera.rotation.set(pitch+weight*(Math.atan2(aim.y,Math.hypot(aim.x,aim.z))-pitch),-yaw-weight*delta(Math.atan2(aim.x,-aim.z),yaw),0,'YXZ')
     camera.fov-=weight*34
     if(k<1.5&&location.search.includes('measure'))(info.tether??=[]).push([k,dogStatus.clip,dogStatus.span])
   }
   camera.clearViewOffset()
 }else{
   let n=notes[selected],r=n.dist,turn=n.az+clamp(az-n.az,n.id===6?-pi*2:-1.04,n.id===6?pi*2:1.04)
   let tilt=clamp(el,.04,1.48)
   camera.position.copy(n.point).add(v(sin(turn)*r*cos(tilt),r*sin(tilt),cos(turn)*r*cos(tilt)))
   camera.lookAt(n.point);camera.fov=(n.id===6?45:n.id===1?35:53)/zoom
   const box=$('note').getBoundingClientRect()
   camera.setViewOffset(innerWidth,innerHeight,box.x>0?box.width/2:0,box.x>0?0:box.height/2,innerWidth,innerHeight)
 }
 camera.updateProjectionMatrix();camera.updateMatrixWorld();camera.getWorldDirection(u.aim.value)
 const dark=pos.z< -46&&pos.x>5&&pos.x<7?1.19:inside()?3.13:1
 adaptive+=(dark+evening*.81-adaptive)*(1-Math.exp(-dt*3.1))
 let metal=notes[selected]?.id===6
 u.adapt.value=metal?2.05:selected===0?.96:adaptive
 u.macro.value=metal?1:0;u.dusk.value=evening;u.beam.value=selected>=0?(metal?.102:flash?.18:inside()?.04:0):Number(flash)
 sky.position.copy(camera.position)
 const t=reduced?0:time;u.clock.value=t
 region(pos.x,pos.z,false,t,metal,lunge)
 insects.forEach((o,i)=>{let f=t+i*9;o.position.set(-2.61+.19*sin(3.2*f+i),.158+.058*sin(5*f)+.03*sin(11*f),-2.5+.12*cos(2*f+i))})
 if(selected<0&&!ending){labels();audio?.update()}
}
function loop(now){
 let ms=now-last;last=now
 if(active&&info.frames.length<36000&&location.search.includes('measure'))info.frames.push([Math.round(now),+ms.toFixed(2),+pos.x.toFixed(3),+pos.z.toFixed(3),selected,flash,+adaptive.toFixed(3),+yaw.toFixed(3),+pitch.toFixed(3),stop])
 view(clamp(ms/1000,0,.1))
 if(active||frames<4||mode!==info.previous)stats=render(notes[selected]?.dist||0)
 info.previous=mode
 if(++frames>=3&&$('enter').disabled&&(dogStatus.ready||dogStatus.error)){$('enter').disabled=false;$('enter').textContent='Enter →';info.ready=performance.now()}
 requestAnimationFrame(loop)
}
dogStatus.warm=async (roots,update,group)=>{
  const stage=new T.Group()
  // Compile with the linear offscreen format used by optics.
  for(let o of roots){stage.children.push(o);o.traverse(m=>{if(m.material)for(const tex of Object.values(m.material))if(tex?.isTexture)renderer.initTexture(tex)})}
  const target=new T.WebGLRenderTarget(4,4)
  renderer.setRenderTarget(target)
  const wait=renderer.compileAsync(stage,camera,scene)
  renderer.setRenderTarget(null)
  await wait
  const test=new T.PerspectiveCamera(55,1,.05,10)
  test.position.set(-18.4,1.29,-17.92);test.lookAt(-21.22,.61,-18.5)
  const visibleBefore=group.visible;group.visible=true;update(0,.89)
  renderer.setRenderTarget(target);renderer.render(scene,test);renderer.setRenderTarget(null)
  update(0,-1);group.visible=visibleBefore
  target.dispose()
}
// Compile each distinct surface family before the first walk, without changing visitor state.
region(6,-9,false,0,false,-1,false)
camera.position.set(6,1.54,-9);camera.rotation.set(-.13,0,0);render(0)
region(0,9.92,false,0,false,-1,false)
camera.position.set(0,1.54,9.92);camera.rotation.set(-.13,0,0)
render(0)
requestAnimationFrame(loop)


