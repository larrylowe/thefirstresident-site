import {v,batch,R,polar,mix,sin,cos,pi,tau,min,max,abs,pow} from './mesh.js'
export const pallet=v(-1.37,.18,-3.4),iron=v(.94,.755,-2.19)
export function house(scene,mat,kind=0){ 
 const {grid,tube,blob,board,card,flush}=batch(scene,mat)
 function wall(X,Z,right,length,door,win){
   const at=(x,y,z=0)=>v(X+right.x*x+right.z*z,y,Z+right.z*x-right.x*z)
   for(let j=0;j<10;j++){
     let y=.118+.239*j,h=R(.144,.188),ranges=[[-R(.15,.25),length+R(.13,.22)]]
     for(let [l,r] of [j<9&&door,j>=4&&j<=7&&win].filter(Boolean)){
       ranges=ranges.flatMap(([a,b])=>a<l&&r<b?[[a,l],[r,b]]:[[a,b]])
     }
     for(let [a,b] of ranges){
       let tint=R(.71,1.16)*(j===9?.6:1)
       board(j%4?'oak':'split',at(a,y,R(-.02,.02)),at(b,y+R(-.018,.018)),h,.177,tint,v(0,1),.019,Math.ceil((b-a)*8))
       for(let d=a;d<b-.06;){
         let t=min(b,d+R(.23,1.16))
         if(j<9&&R()>.102)board('clay',at(d,y+.12),at(t,y+.123),R(.09,.135),.146,R(.94,1.14),v(0,1),.026,Math.ceil((t-d)*18))
         d=t+R(.002,.043)
       }
       for(let i=0;i<(b-a)*2.5;i++){
         let p=R(a,b-.15),l=min(b,p+R(.14,.88)),s=R(-.07,.06),z=R()<.5?.092:-.092
         tube('split',at(p,y+s,z),at(l,y+s+R(-.02,.02),z),R(.003,.011),.001,R(.11,.35),3)
       }
     }
   }
   if(win){
    const [a,b]=win
    for(let x of win)board('split',at(x,.87),at(x,2.04),.106,.23,.93,right,.015)
    for(let y of [.97,1.89])board('oak',at(a-.14,y),at(b+.14,y),.104,.275,.88)
   }
 }
 wall(-4.32,0,v(1),6.08,[3.605,5.035],[1.04,2.07])
 wall(-4.32,-4.26,v(1),6.08)
 wall(-4.32,-4.26,v(0,0,1),4.26)
 wall(1.76,-4.26,v(0,0,1),4.26,null,[1.41,2.54])
 for(let s of [-1,1])board('oak',v(.69*s,0,0),v(.68*s,2.17,0),.138,.253,.93,v(1),.018,24)
 board('split',v(-.9,2.1,0),v(.89,2.1,0),.154,.302,1)
 board('split',v(-.74,.015,0),v(.75,.015,0),.075,.26,.9)
 // One shutter pulled partly across the front opening.
 for(let j=0;j<4;j++)board(j%2?'oak':'split',v(-3.19+j*.175,1.013,.08),v(-3.18+j*.175,1.87,.08),.169,.053,R(.6,1.11),v(1),.008)
 for(let y of [1.17,1.73])board('split',v(-3.22,y,.14),v(-2.59,y+.016,.14),.079,.06,1)
 for(let x of [-4.32,1.76])for(let j=0;j<6;j++){
    let d=2.17-j*.354
    board('split',v(x,2.43+j*.22,-2.13-d),v(x,2.43+j*.22,-2.13+d),.24,.17,.74)
 }
 for(let x of [-4.1,-2.06,-.91,1.56])for(let z of [-4.09,-.175])board('split',v(x,0,z),v(x+.06,2.45,z),.14,.16,.74,v(1),.018)
 for(let j=0;j<12;j++){
   let x=-4.48+j*.58
   board('split',v(x,2.325,.24),v(x,2.325,-4.51),.145,.14,.81)
   for(let s of [-1,1])tube('split',v(x,3.75,-2.13),v(x,2.19,-2.13+s*2.61),.086,.079,.83,9,9,.11)
 }
 for(let s of [-1,1])for(let j=0;j<12;j++){
   let z=-2.13+s*(2.63-j*.224),y=2.253+j*.135
   board('split',v(-4.62,y,z),v(2.05,y,z),.075,.336,.58,v(0,.86,s*.51),.013,27)
   for(let x=-4.66+R(-.17,0);x<2.02;){
     let w=R(.145,.295),t=R(-.06,.05)
     board('oak',v(x+w/2,y+.049+t*.58,z-s*t),v(x+w/2,y+.265,z-s*.352),w-.006,.046,R(.45,.98),v(1),.011,4)
     x+=w
   }
 }
 // Smoke-darkened rough masonry.
 for(let j=0;j<23;j++){
   let w=j<10?1.51:.81
   for(let z=-2.4-w/2;z<-2.4+w/2-.04;){
     let l=min(-2.4+w/2-z,R(.21,.48))
     if(j<4&&abs(z+2.4)<.44){z+=l;continue}
     board('dust',v(-4.39,.11+j*.201,z),v(-4.39,.11+j*.201,z+l),.203,.71,R(.38,.8),v(0,1),.038,4)
     z+=l
   }
 }
 flush()
 if(kind)return
 // Hearth, ash and a garment drying off the earth.
 for(let i=0;i<27;i++)blob('dust',v(R(-4.09,-3.66),R(-.02,.036),R(-2.73,-2.07)),R(.066,.146),R(.026,.062),.091,R(.19,.53),6,4,.26)
 for(let i=0;i<4;i++)tube('split',v(-3.75,.072,-2.65+i*.053),v(-4,.116,-2.09+i*.04),.04,.038,.23,8,4,.2)
 tube('oak',v(-2.84,1.62,-4.21),v(-2.84,1.665,-3.96),.025,.018,.7)
 grid('linen',66,78,(x,y)=>{
   let w=.077+.449*Math.pow(y,.7),s=sin(34*x+1.9*sin(y*4+x*3))
   return v(-2.84+(x-.5)*w+.039*y*sin(y*6)+.018*y*s,1.68-y*(1.1+.096*sin(7*x)+.034*s),-4.04+.036*s+.071*(1-y)+.03*sin(y*8+x*9))
 },(x,y)=>[.64,.61,.52].map(c=>c*(.82+.25*sin(34*x+1.9*sin(y*4+x*3)))),(x,y)=>[x*1.3,y*3])
 // Pallet, loose straw, worn ticking and a smaller mended cloth.
 for(let i=0;i<2400;i++){
   let X=R(-1.06,1.06),Z=R(-.412,.412)
   let A=v(-1.37+X,R(.018,.06),-3.4+Z),B=A.clone().add(polar(R(0,tau),R(.12,.31),R(-.028,.015)))
   tube('twig',A,B,.004,.001,[1.21,1.01,.68],3)
 }
 function cover(x,z,w,d,high,tint,phase){
   function shape(u,t){
     let a=u*w,b=t*d,fold=sin(17*a+4*b+1.3*sin(b*5+phase)+phase)
     let edge=min(a,w-a,b,d-b)
     let h=high*(1-Math.exp(-9*(.024+edge)))+.013
     let s=cos(21*b+sin(a*8)+a*5)
     h+=.008*s+.012*fold+.017*sin(7*a+1.7*cos(5*b+phase))+.004*sin(48*a+8*b+sin(12*b))
     for(let j=0;j<11;j++){
       const o=j*2.861+phase,center=w*(.51+.452*cos(o)),mid=d*(.51+.45*sin(o*2.28))
       let e=(a-center)*cos(o)+(b-mid)*sin(o),f=(b-mid)*cos(o)-(a-center)*sin(o)
       let width=.038+.016*cos(o*1.23)
       let ridge=(f+.05*sin(7*e+o)+.24*e*e)/width
       h+=(.052+.027*cos(o*2))*Math.exp(-ridge*ridge-e*e/.109)
     }
     h*=min(1,.12+edge*8.6)
     if(phase===1.2)h+=.051*min(1,edge*10)+.041*Math.exp(-((a-.83)**2+.42*(b-.67)**2)/.041)
     if(phase===3)h*=.55
     h+=.071*Math.exp(-pow((a-.35)/.21,2)-pow((b-.55)/.42,2))
     return v(x+a-w/2+.008*s+.065*sin(5*b+phase),max(.021,h),z+b-d/2+.014*fold+.019*sin(9*a))
   }
   grid('linen',132,90,shape,(u,t,p)=>{
     let k=(.4+.59*min(1,p.y/.202))*(.91+.13*sin(18*u+cos(33*t))+.07*cos(35*t-u))
     let stripe=phase===0&&(abs(t-.865)<.009||abs(t-.835)<.006)
     return tint.map((c,i)=>c*k*(stripe?[.41,.52,.71][i]:1))
   },(u,t)=>[u*w*3.1,t*d*3.1])
   for(let i=0;i<335;i++){
     let p=shape(R(),1),q=p.clone().add(v(R(-.026,.03),-.024,R(.01,.079)))
     q.y=max(.004,q.y);tube('linen',p,q,.0018,.0006,.86,3)
   }
 }
 cover(-1.37,-3.4,2.14,1.02,.149,[1.06,.98,.89],0)
 cover(-.89,-3.42,1.19,1.14,.211,[.64,.73,.83],1.2)
 cover(-2.7,-3.02,.41,.37,.074,[1.18,1.14,1.08],3)
 for(let j=0;j<810;j++){
   let p=v(R(-3.9,1.45),R(.003,.009),R(-4.09,-.12))
   tube('twig',p,p.clone().add(polar(j,R(.025,.18),.002)),.003,.0006,R(1.11,1.87),3)
 }
 function bowl(x,z,r){
   let profile=[[0,.01],[.61,.014],[.91,.45],[1,.79],[.94,.84],[.85,.79],[.74,.43],[.61,.22],[0,.14]]
   grid('clay',36,profile.length-1,(u,t,i,j)=>polar(u*tau,r*profile[j][0],profile[j][1]*r).add(v(x,.01,z)),(u,t)=>[.89,.56,.42].map(q=>q*(t>.63?.63:1)))
 }
 bowl(-2.55,-2.56,.158);bowl(-2.86,-2.64,.086)
 for(let j=0;j<18;j++){
   let t=j*tau/18
   board('split',polar(t,.193).add(v(-3.31,.0,-1.27)),polar(t,.225).add(v(-3.31,.45,-1.27)),.072,.024,.87,polar(t+pi/2,1),.005,4)
 }
 for(let y of [.072,.371])grid('iron',48,1,(u,t)=>polar(u*tau,.206+y*.073,y+t*.039).add(v(-3.31,0,-1.27)),1)
 // Small rough seat below the unglazed opening. The collar's position is interpretive.
 for(let i=0;i<3;i++)board('oak',v(.432,.682,-2.42+i*.222),v(1.55,.682,-2.42+i*.222),.074,.216,.94,v(0,1),.004,18)
 for(let x of [.51,1.46])for(let z of [-2.43,-1.97])board('split',v(x-.028,0,z),v(x,.677,z),.096,.107,.84,v(1))
 // Coarse, folded remnant pushed to the rear of the bench.
 for(let i=0;i<3;i++)grid('linen',52,28,(s,t)=>{
   let h=.73+.011*i+.013*sin(11*s+t*6)+.008*cos(18*t+s*7)+.028*s*s
   return v(1.116+s*.321+.021*sin(t*7)+.012*i,max(.725,h),-2.52+t*.186+.013*sin(13*s)+i*.014)
 },(x,y)=>[.96,.91,.84].map(c=>c*(i===2?1:.74)*(.9+.09*sin(x*11+y*5))),(x,y)=>[x*.94,y*.54])
 flush()
}
// Plain, non-operable representation. Use the same irregular outline in both levels.
export function collar(scene,mat,fine=false){
 const {grid,blob,flush}=batch(scene,mat)
 const N=fine?416:96,H=fine?56:7
 const base=iron.clone().add(v(0,-.033,0))
 const band=(a,y,o=0)=>{
   let hit=.00064*sin(a*13)+.00051*cos(a*21+y)+.00029*sin(a*39-y*2)
   let dent=fine?.000086*sin(a*110+7*y)*cos(a*27-35*y):0
   let p=polar(a,.088+hit+o+dent,.049*y+.0008*sin(a*6+y)+.00052*sin(26*a+y))
   p.x*=1.09;p.z*=.93
   return p.add(base)
 }
 for(let side of [-1,1]){
   grid('iron',N,H,(x,y)=>band(x*tau,y,.004*side),(x,y)=>1.02+.18*y+.17*sin(x*65+y*3)*sin(y*13), (u,w)=>[u*2.0,w*.54])
   grid('iron',N,5,(x,y)=>band(x*tau,.5+side*(.486+.022*sin(pi*y)),.004*(2*y-1)),1.45,(u,w)=>[u*3,w*.095])
 }
 function loop(P,X,Y,rad){
   let Z=v().crossVectors(X,Y).normalize()
   grid('iron',fine?128:40,fine?32:9,(u,w)=>{
     let a=tau*u,b=tau*w,r=rad*(1+.019*sin(11*a+2*w)+.017*sin(31*a))
     let n=X.clone().normalize().multiplyScalar(cos(a)).addScaledVector(Y.clone().normalize(),sin(a))
     return P.clone().addScaledVector(X,cos(a)).addScaledVector(Y,sin(a)).addScaledVector(n,r*cos(b)).addScaledVector(Z,r*sin(b))
   },1.15,(u,w)=>[u*1.5,w*.37])
 }
 loop(band(.48,.25,.01),v(.008,0,.012),v(0,.013,0),.0056)
 loop(band(.48,.065,.034),v(.029,0,-.014),v(.016,.002,.029),.0053)
 for(let a of [1.88,-.95]){
    for(let y of [.22,.79])blob('iron',band(a,y,.005),.007,.006,.007,1.33,14,9,.052)
    blob('iron',band(a+.112,.48,.005),.007,.025,.009,1.08,14,12,.087)
 }
 flush()
}
