import * as T from './three.module.js'
import {workshop,print,leaf} from './workshop.js'
import {v,R,sin,cos,pi,tau,polar,abs,min,max} from './mesh.js'
import {house} from './house.js'
import {open} from './plan.js'
export function land(group,p){
 const b=workshop(group,p)
 // The first field's textured terrain meets the cart road just north of the cabins.
 for(let j=0;j<5;j++){
   let z0=-10.9-10*j
   b.grid('dirt',151,61,(u,t)=>{
      const x=-36+70*u,z=z0-10*t
      return v(x,-.034+R(-.007,.006)+.011*sin(x*3.61+z*.44),z)
   },(u,t,P)=>{
      let {x,z}=P
      let track=z< -28?x-6:x< -16?x+18.27:z> -19?x+8.4:z+22
      let r=abs(track+.142*sin(x*.83+z*.53)),rut=abs(r-.78)
      let a=.84+.15*sin(x*.77+z*.93)+.12*R()+.27*max(0,1-rut*4)
      return r<1.75||open(x,z)||x> -13.25&&x< -6.5&&z< -11&&z> -15.5||x> -24&&x< -19.7&&z< -14&&z> -22.7||x>5&&x<11&&z> -14||z< -24.82&&x< -8&&x>-15?[a,a*.98,a*.97]:[a*.64,a*.85,a*.49]
   },(u,f,P)=>[P.x*.56,P.z*.56])
   b.flush()
 }
 // Low meadow, worn verges and offset trees. Remote crowns use the approved alpha textures.
 for(let j=0;j<7;j++){
   for(let i=0;i<1100;i++){
     let x=R(-28,24),z=R(-5.9,-.31)-j*7.3
     if(open(x,z)||x> -24&&x< -19.7&&z< -14&&z> -22.7||x>5.31&&x<10.7&&z< -9&&z> -14||x> -18&&x< -11&&z< -7&&z> -12||z< -37&&x>-3&&x<15||z> -30&&z< -24.7&&x>-15&&x<-8||z> -16&&z< -11&&x>-13&&x<-6||z> -5&&x<2&&x> -5)continue
     let P=v(x,-.08,z),H=R(.132,.51)
     for(let k=0;k<6;k++)b.grid('grass',1,1,(u,w)=>P.clone().add(polar(k,.045+w*.102,w*H)).add(polar(k+pi/2,(u-.5)*(.022-.021*w))),[1.61,1.58,.85],(u,w)=>[.26+.12*u,.34+.23*w])
   }
   b.flush()
 }
 for(let i=0;i<74;i++){
   let x=i<50?(i%2?R(21,32):R(-33,-24)):R(-33,32),z=i<50?R(-59,-3):R(-69,-60)
   b.card('grove',v(x,3,z),polar(i<50?pi*(i%2)+.2:pi/2,13),v(0,10,0),R(.69,.97))
 }
 for(let [x,z,h] of [[11,-3,5],[-5,-12,5],[2,-15,7],[13,-14,6],[-16,-4,6],[-21,-10,6],[-17,-26,6],[-7,-29,6],[.3,-25,6],[10.9,-26.4,7],[-.6,-32,8],[13.7,-31,8],[-11,-39,7],[-19,-38,6],[24,-42,6],[20,-26,5],[-4,-58,8]]){
   let P=v(x,-.2,z),Q=P.clone().add(v(.33,h*.64,.11))
   b.tube('bark',P,Q,.57,.37,1.31,15,9,.14)
   for(let j=0;j<8;j++){
      let t=j*2.4,A=P.clone().lerp(Q,R(.61,1)),D=Q.clone().add(polar(t,R(1.56,3.75),R(0,2.4)))
      b.tube('bark',A,D,.23,.059,1.21,8,6,.19)
      for(let k=0;k<3;k++){
        let tip=D.clone().add(polar(t+k,R(.6,2.3),R(.13,1.98)))
        b.tube('bark',D,tip,.081,.016,1.02,6,3,.17)
        b.card('crown',tip,polar(t+k,R(3.5,6.4)),polar(t+k+1.56,2.45,2.66),R(.63,1))
      }
   }
 }
 // Uneven banks, roots and fallen leaves along the connecting lanes.
 for(let j=0;j<3400;j++){
   let x=R(-20.5,18),z=R(-36,-6.1)
   if(z> -10.95||z< -11&&z> -16&&x< -5&&x> -13||z< -24&&z> -30&&x< -7&&x> -15)continue
   let path=open(x,z)
   if(path&&R()<.66)continue
   let width=R(.026,.164)
   b.card('leaf',v(x,-.006,z),polar(j,width),polar(j+1.53,width*.72,.019),[R(.68,1.52),R(.42,.94),.33],.007)
   if(!path&&j%4===0&&x> -19.6)b.card('sprig',v(x,.119,z),polar(j,.42),v(.08,.38,.04),[.84,.88,.64])
 }
 for(let [x,z] of [[.3,-25],[10.9,-26.4],[-.6,-32],[13.7,-31],[-5,-12],[-16,-4]]){
   for(let j=0;j<9;j++)b.tube('bark',v(x,.55,z),polar(j*.7,R(.81,1.55),-.08).add(v(x,0,z)),.182,.027,.87,9,4,.17)
   for(let j=0;j<42;j++){
     let q=polar(j*.69,R(1,4.45),R(4.02,6.42)).add(v(x,0,z))
     b.card('crown',q,polar(j,2.67),v(.27,1.82,.64),[.76,.79,.64])
     if(j%3===0)for(let k=0;k<6;k++){
       let r=q.clone().add(v(R(-.18,.18),-.25,R(-.12,.13)))
       b.tube('linen',r,r.clone().add(v(-.14,R(-1.36,-.38),.081)),.018,.002,[.38,.43,.35],4,6,.48)
     }
   }
 }
 b.flush()
 for(let [x,z] of [[-8.67,-2.5],[2.08,-4.42],[13,-7.3],[-4.4,-16],[11,-17],[-21,-29]]){
   // Shuttered, inaccessible dwellings
   b.shed(x,z,4.35,3.27,2.23,true)
   for(let i=0;i<6;i++)b.post(x-.48+i*.182,z+1.7,1.94,.176,R(.48,.74),'split')
   for(let y of [.28,1.56])b.rail(x-.58,y,z+1.82,x+.57,z+1.82,.097,.055,.74)
   for(let j=0;j<17;j++)b.rail(x-1.96+j*.009,j*.223,z-.45,x-1.96+j*.009,z+.53,.22,.63,R(.65,.93),'dust')
 }
 b.shed(17,4,7.72,5.98,3.8,true)
 b.fence(-5.8,-6.3,5.73,-6.3,7);b.fence(6.13,-6.26,6.13,-1.4,3)
 b.fence(10.54,-8.64,10.54,2,6)
 b.fence(-16.27,-6.27,-6,-6.27,6)
 b.fence(-16.43,-11.64,-16.43,-20.35,5)
 b.fence(-13.68,-20.46,2,-20.46,9)
 b.fence(2.4,-23.65,-7.71,-23.65,5)
 b.fence(18.37,-30,18.37,-46.8,9)
 for(let x of [-8.7,-6.1,-3.7,-.87])for(let i=0;i<15;i++){
   let z=-30.5-i*.41
   b.card('sprig',v(x,.51,z),polar(i,1.29),v(0,1.52,0),.95)
   b.card('cotton',v(x+.24,1,z),polar(i+1,.13),v(0,.12,0),1.1)
 }
 b.flush()
}
export function agriculture(group,p){
 const b=workshop(group,p),{rail,grid,post,tube,blob,loop,tub}=b
 print(p,'tally','Heathrow   /   Picking',['Autumn   •   Field return','','Cotton brought to the shed','Sacks weighed at the beam','Weight entered by hand','','Carry to the day book','See also the issue of meal','','Reconstruction'])
 b.shed(3.67,3.68,3.78,2.65,2.51,false,true)
 // The open side faces north, toward the cart track.
 b.table(4.39,2.93,1.16,.65,.81)
 leaf(b,'tally',4.34,.853,2.891,.41,.496,pi-.15)
 b.vessel(4.75,.82,2.92,.077,'iron',[1.42,1.28,1.07])
 post(2.37,2.89,2.22,.164)
 rail(2.21,2.13,2.92,3.89,2.92,.15,.12)
 tube('iron',v(2.52,1.69,2.94),v(3.78,1.78,2.94),.031,.024,1.64,12)
 loop('iron',v(3.15,1.87,2.94),v(.051),v(0,.17),.012,1.61)
 for(let [x,y] of [[2.66,1.294],[3.64,1.35]]){
   for(let j=0;j<3;j++)tube('iron',v(x,y+.4,2.94),polar(j*tau/3,.227).add(v(x,y,2.94)),.006,.006,1.36)
   b.lathe('iron',v(x,y-.11,2.94),.236,.11,[[0,0],[.53,.12],[1,.98],[1,1],[.7,.57],[0,.08]],1.68)
 }
 blob('iron',v(2.66,1.278,2.94),.079,.064,.084,1.36)
 function sack(x,z,h){
   grid('linen',48,22,(u,t)=>{
    let a=u*tau,r=(.243+.023*sin(t*11+a*3)+.016*cos(a*8+t*3))*(1-.31*t+.07*sin(pi*t*3))
    return polar(a,r,h*t+.024*cos(a*5)*t).add(v(x+.07*t,-.031,z))
   },(u,t)=>[1.18,1.14,.98].map(c=>c*(.68+.31*t)*(.91+.11*cos(u*44+t*3))),(u,t)=>[u*3,t*1.65])
   for(let i=0;i<27;i++)blob('lint',polar(i,R(0,.146),h-.021+R(-.04,.037)).add(v(x+.07,0,z)),.058,.056,.055,1.1,11,8,.107)
 }
 sack(3.24,2.72,.68);sack(2.67,2.58,.56);sack(2.08,3.16,.72)
 b.flush()
 const store=workshop(group,p)
 store.shed(8,-11.88,4.88,2.55,2.32)
 store.table(8,-10.94,3.26,.84,.856)
 for(let i=0;i<5;i++)store.tub(6.46+i*.762,-.015,-12.13,.335,R(.75,1.03))
 for(let x of [6.82,7.39])store.tub(x,.867,-10.91,x<7?.204:.152,x<7?.31:.21,false)
 store.cloth(8.87,.875,-10.99,.67,.58,'linen',[.81,.76,.57],.114)
 store.tub(8.04,.866,-10.85,.247,.156,false)
 store.lathe('earth',v(8.04,1.003,-10.85),.207,.03,[[0,.82],[.74,.73],[1,0]],[.58,.52,.25])
 for(let i=0;i<176;i++){
   let pos=polar(i,R(0,.174),1.018+R(-.004,.015)).add(v(8.04,0,-10.85))
   store.blob('clay',pos,R(.004,.02),R(.004,.017),R(.005,.021),[.93,.82,.57],7,5,.27)
 }
 for(let i=0;i<39;i++)store.blob('dust',polar(i,R(0,.166),1.023).add(v(8.04,0,-10.85)),R(.019,.059),R(.009,.035),R(.012,.054),[R(.38,.93),R(.41,.79),.37],16,11,.17)
 for(let i=0;i<6;i++)store.rail(8.18,1.051,-11.18+i*.059,8.54,-11.18+i*.059,.028,.057,.93)
 store.flush()
 const pests=new T.Group();group.add(pests)
 let flies=[],larvae=[]
 for(let i=0;i<13;i++){
   let cluster=new T.Group();pests.add(cluster)
   const w=workshop(cluster,p)
   for(let j=0;j<6;j++)w.blob('linen',v(j*.0026,.002*sin(j*.61),.001*cos(j)),.0025,.0028,.0031,[1.32,1.37,1.15],7,4,.045)
   w.flush()
   cluster.position.copy(polar(i, .126+.022*sin(i),1.049+.006*sin(i*5)).add(v(8.04,0,-10.85)));larvae.push(cluster)
 }
 for(let i=0;i<7;i++){
   const fly=new T.Group(),f=workshop(fly,p)
   f.blob('iron',v(),.0031,.0027,.0053,.42,9,6)
   f.blob('iron',v(0,.001,-.0043),.002,.002,.002,.35,8,4)
   for(let s of [-1,1])f.blob('linen',v(.0038*s,.002,.002),.0031,.00045,.0045,.95,7,4)
   f.flush();pests.add(fly);flies.push(fly)
 }
 return t=>{
   for(let [i,o] of flies.entries())o.position.set(8.04+.18*cos(i+2*t),1.105+.035*sin(6*t+i),-10.85+.169*sin(i+t*3))
   larvae.forEach((o,i)=>{o.rotation.y=i+.36*sin(3*t+i);o.rotation.z=.13*sin(t*6+i)})
 }
}
