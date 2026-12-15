import * as T from './three.module.js'
import {workshop,print,leaf} from './workshop.js'
import {house} from './house.js'
import {v,polar,pi,tau,R,sin,cos,max,abs} from './mesh.js'
export {kennel} from './hounds.js'

function cabin(group,p,x,z){
 const shell=new T.Group();group.add(shell);shell.position.set(x,0,z)
 house(shell,p.mat,1)
}
export function compound(group,p){
 cabin(group,p,-8.4,-11.1)
 const b=workshop(group,p)
 // Working room, wash and sleeping area.
 b.table(-9,-14.02,2.02,.82,.811)
 print(p,'passes','Heathrow',['Overseer’s return','','Weights brought from the field','Meal and salt fish issued','Absences to be entered','','Written leave for travel','By order of the household','','Reconstruction'])
 leaf(b,'passes',-9.02,.868,-14.01,.405,.496,-.19)
 b.lamp(-9.72,.829,-14.13)
 b.vessel(-8.49,.832,-14.18,.074,'iron',[1.42,1.28,1.03])
 for(let i=0;i<3;i++){
   let Y=.837+i*.054,X=-8.65+.022*sin(i*8)
   b.rail(X,Y+.022,-13.89,X+.37,-13.89,.037,.222,1.36,'linen')
   for(let y of [Y,Y+.043])b.rail(X-.003,y,-13.89,X+.38,-13.89,.009,.239,.48,'split')
   b.rail(X,Y+.022,-14.006,X+.379,-14.006,.049,.015,.55,'split')
 }
 for(let i=0;i<3;i++)leaf(b,'passes',-9.038+.027*i,.83+i*.008,-14.052,.412,.521,.13*i)
 for(let i=0;i<22;i++){
   let t=i/22
   b.tube('linen',v(-8.49-.128*t,.92+.237*t,-14.18),v(-8.51-.131*t,.957+.236*t,-14.18+.036*sin(pi*t)),.005,.003,1.32,5)
 }
 b.tube('twig',v(-8.469,.856,-14.18),v(-8.625,1.185,-14.18),.004,.001,1.3)
 b.post(-10.26,-15.04,.12,.09,.62,'oak',1.84)
 b.rail(-11.97,1.806,-15.046,-9.58,-15.046,.146,.075,.79)
 for(let i=0;i<7;i++)b.tube('oak',v(-11.86+i*.349,1.824,-15.023),v(-11.86+i*.349,1.845,-14.902),.016,.018,.72)
 b.table(-11.56,-14.36,1.851,.868,.404,'split')
 b.cloth(-11.56,.42,-14.36,1.91,.93,'linen',[.81,.73,.56],.19)
 b.cloth(-12.16,.51,-14.36,.45,.64,'linen',[1,.92,.86],.16,2)
 b.tub(-11.89,0,-12.66,.222,.426,false)
 b.table(-10.48,-13.39,.42,.42,.47)
 for(let x of [-10.69,-10.29])b.post(x,-13.22,.98,.052)
 for(let y of [.69,.83,.94])b.rail(-10.71,y,-13.22,-10.29,-13.22,.062,.046)
 b.table(-7.39,-14.81,1.05,.62,.51,'split')
 for(let y=.08;y<.5;y+=.13)b.rail(-7.93,y,-14.53,-6.88,-14.53,.126,.066,.61)
 for(let x of [-7.78,-7.06])b.post(x,-14.48,.53,.052,1,'iron')
 for(let i=0;i<6;i++)b.loop('split',v(-10.29+i*.037,1.41,-15.13+i*.014),v(.136),v(0,.476+i*.019),.015,.46)
 b.lathe('linen',v(-11.5,1.64,-15.04),.24,.16,[[1,0],[1,.09],[.58,.14],[.5,.86],[.4,1],[.02,1]],[.64,.53,.37])
 // Separate bell-bearing example. Static, with no visitor operation.
 const J=v(-13.96,.824,-9.19)
 b.lathe('iron',J,.105,.043,[[1,0],[1,1],[.9,1],[.9,0]],1.27)
 for(let s of [-1,1]){
   b.tube('iron',J.clone().add(v(.098*s,0,0)),J.clone().add(v(.116*s,.376,0)),.006,.005,1.56)
   b.lathe('iron',J.clone().add(v(.116*s,.299,0)),.041,.073,[[1,0],[.78,.31],[.74,.76],[.42,1],[0,1]],2.11)
 }
 // Static reconstruction. The rack has no operations or event handlers.
 b.shed(-14.46,-9.642,3.17,.84,2.31)
 b.table(-14.53,-9.241,1.51,.662,.8)
 const ring=(x,y,r,d)=>b.loop('iron',v(x,y,d),v(r),v(0,r*1.14),.012,1.23)
 for(let j=0;j<3;j++){
   const x=-15.39+j*.29
   b.tube('oak',v(x,1.98,-10.11),v(x,1.98,-9.723),.033,.031)
   for(let i=0;i<11+j;i++){
     let k=i%2
     b.loop('iron',v(x+.014*sin(i*.55+j),1.98-i*.051,-9.755),v(k?.007:.026,0,k?.024:.006),v(0,.039),.0074,1.4,15)
   }
   let y=1.39-j*.049,r=.068+j*.019
   for(let s of [-1,1])b.grid('iron',52,3,(u,f)=>v(x+r*sin(u*tau),y+r*cos(u*tau),-9.784+.068*f+s*.003),1.28)
   ring(x,y,r,-9.722)
 }
 for(let j=0;j<3;j++){
    const x=-14.16+j*.28
    b.tube('oak',v(x,1.97,-10.12),v(x,1.97,-9.746),.035,.027)
    b.loop('split',v(x,1.91,-9.762),v(.052),v(0,.082),.012,.47)
    b.tube('split',v(x,1.88,-9.771),v(x+.023,1.56,-9.774),.036,.028,.42,14)
    for(let i=0;i<14;i++){
      let a=i*tau/14
      b.tube('split',v(x+.023,1.57,-9.774),v(x+.082*cos(a),1.051+.061*sin(a*3),-9.761+.062*sin(a)),.009,.004,R(.39,.68),6)
    }
 }
 b.post(-13.09,-9.19,2.28,.234,.91,'oak')
 for(let y of [.94,1.57]){b.rail(-13.22,y,-9.19,-12.96,-9.19,.096,.265,1.18,'iron');ring(-13.091,y-.082,.078,-9.031)}
 // Two separated wooden leaves with curved negative space through the timber.
 for(let x of [-16.84,-15.69])b.post(x,-9.18,1.41,.138)
 for(let s of [-1,1]){
   const edge=x=>.891+s*(.004+Math.sqrt(max(0,.074**2-(abs(x+16.26)-.225)**2)))
   for(let j of [-1,1])b.grid('oak',148,7,(u,t)=>{
     let x=-16.91+u*1.31
     return v(x,edge(x)*(1-t)+(.89+s*.228)*t,-9.18+j*.068+R(-.003,.003))
   },.831,(u,t,P)=>[u,P.y*1.86])
   b.grid('split',148,1,(u,t)=>v(-16.91+u*1.31,edge(-16.91+u*1.31),-9.248+t*.136),.61)
   b.rail(-16.93,.89+s*.236,-9.18,-15.59,-9.18,.047,.143,.73)
 }
 b.flush()
}
export function sewing(group,p){
 cabin(group,p,-10.5,-25)
 const b=workshop(group,p)
 b.table(-10.35,-28,2.35,.977,.814)
 b.table(-12.41,-28.58,.49,.426,.444)
 for(let x of [-12.6,-12.24])b.post(x,-28.76,.97,.043)
 for(let y of [.71,.89])b.rail(-12.65,y,-28.76,-12.21,-28.76,.086,.04)
 b.tub(-13.69,-.016,-28.3,.388,.74,false)
 for(let i=0;i<78;i++)b.blob('lint',polar(i,R(0,.298),.74+R(-.034,.112)).add(v(-13.69,0,-28.3)),.074,.068,.068,1.18,10,7,.16)
 b.lamp(-9.408,.83,-28.211,.81)
 b.cloth(-10.91,.837,-28.177,.704,.525,'linen',[1.13,.97,.85],.087,1)
 b.cloth(-10.54,.83,-28.26,.524,.41,'linen',[1.27,1.23,1.21],.114,1.3)
 b.cloth(-10.86,.853,-27.835,.65,.51,'linen',[.68,.24,.21],.074,.46)
 // Staining follows the woven fabric in material space, down the fold over the edge.
 const drape=(u,t)=>{
    let edge=max(0,t-.65),r=.032*sin(20*u+sin(t*13))+.026*sin(32*u+6*t)
    return v(-10.81+u*.657+.031*cos(t*6),.855+(1-t)*(.072+r+.022*sin(23*u+t*16)+.033*cos(11*u+t*4))-(.86+.16*sin(u*7)+.056*sin(u*28))*edge,-28.036+.851*Math.min(t,.65)+.021*sin(11*u)+edge*.14+r*.49)
 }
 b.grid('linen',156,149,drape,(u,t)=>{
   let dx=u-.62,dy=t-.47
   let d=Math.hypot(dx*1.5,dy)+.061*sin(u*44+t*17)*cos(t*27)+.028*cos(u*127+t*51)+R(-.03,.032)
   let s=Math.min(1,max(0,(.238-d)*8))+.35*max(0,.23-d)
   return [.99-.51*s,1.05-.934*s,1.09-.968*s]
 },(u,t)=>[u*2,t*2.4])
 for(let i=0;i<162;i++){
   let a=drape(R(),1)
   b.tube('linen',a,a.clone().add(v(R(-.013,.01),-R(.01,.047),R(.001,.022))),.0014,.00048,.96,4)
 }
 for(let j=0;j<3;j++){
   let x=-10.01+.177*j,z=-28.19+.056*sin(j*4)
   b.lathe('oak',v(x,.823,z),.044,.116,[[0,0],[1,0],[1,.13],[.51,.16],[.51,.86],[1,.89],[1,1],[0,1]],.96)
   for(let i=0;i<21;i++)b.loop('linen',v(x,.841+.0038*i,z),v(.031),v(0,0,.031),.0025,[[.47,.049,.054],[1.23,1.13,.88],[.21,.195,.163]][j],14)
 }
 b.cloth(-9.69,.854,-27.84,.23,.174,'linen',[.89,.68,.65],.076,1.63)
 for(let i=0;i<16;i++){
   let z=-27.85+R(-.029,.029),X=-9.68+R(-.086,.086)
   let top=v(X+R(-.032,.03),R(.93,.984),z+.016)
   b.tube('iron',v(X,.875,z),top,.00089,.0011,2,6)
   b.blob('iron',top,.002,.002,.002,2.7,7,5)
 }
 for(let i=0;i<17;i++){
   let x=-10.08+R(-.059,.389),z=-27.711+R(-.127,.083)
   b.lathe('linen',v(x,.834+.004*sin(i),z),R(.011,.023),.006,[[0,0],[1,0],[1,1],[.68,.91],[0,.69]],R(.43,1.5),16)
   for(let s of [-1,1])b.blob('iron',v(x+s*.0034,.84,z),.0024,.0019,.0023,.29,6,3)
 }
 for(let i=0;i<133;i++){
   let a=R(0,tau),w=R(.05,.15),x=-9.967+R(-.065,.058)
   let point=t=>v(x+w*cos(t*6+a*.7)+.039*sin(t*12+a),.839+.014*abs(sin(5*t+a))+.018*sin(t*pi),-27.981+.063*sin(11*t+a)+.078*t+.028*cos(a*7))
   for(let j=0;j<18;j++)b.tube('twig',point(j/18),point((j+1)/18),.00071,.00066,.151,3)
 }
 for(let i=0;i<38;i++){
   let t=i*.14,a=u=>v(-10.01+.072*sin(4*u),.837,-28.18+.093*u)
   b.tube('linen',a(t),a(t+.14),.0014,.0013,[.54,.106,.115],4)
 }
 for(let j=0;j<4;j++){
   b.loop('linen',v(-9.85+.039*j,.837,-27.805),v(.061,.001,.018*j),v(.011,.002,.019),.001,[.39,.16,.116],36)
 }
 b.cloth(-9.401,.829,-27.721,.34,.35,'linen',[1.29,1.14,.98],.108,.76)
 b.lathe('oak',v(-10.022,.823,-28.029),.124,.051,[[0,0],[.6,.1],[1,1],[.92,1],[.65,.33],[0,.31]],.56)
 for(let j=0;j<9;j++)b.blob('linen',polar(3*j,R(.012,.067),.852+R(0,.009)).add(v(-10.022,0,-28.029)),.019,.006,.02,R(.64,1.42))
 b.vessel(-11.3,.823,-28.11,.084,'iron',[1.8,1.65,1.31]);b.flush()
}
