import {v,batch,R,polar,mix,sin,cos,pi,tau,min,max,abs} from './mesh.js'
export const hero=v(-.46,1.29,8.68)
export function elevation(x,z){
 return -.025+(.025*sin(x*5+z*2)+.014*cos(z*7+x)+.029*sin(x*2-z*.5))*min(1,max(0,z*.5))
}
export function field(scene,mat){
 const {grid,tube,blob,board,card,flush}=batch(scene,mat)
 grid('dirt',195,202,(u,w)=>{let x=u*29-14,z=w*31-11;return v(x,elevation(x,z)+R(-.011,.01),z)},(x,z,p)=>.94+R(-.08,.08)+.12*sin(p.z*1.8+sin(p.x*2)),(x,y,p)=>[p.x*.56,p.z*.56])
 grid('dust',5,5,(u,w)=>v(u*104-52,-.21,w*104-50),[.77,.92,.46],(u,w)=>[u*28,w*28])
 flush()
 function oak(x,z,h,r){
   let P=v(x,-.15,z),B=P.clone().add(v(R(-.5,.5),h*.52,.2))
   tube('bark',P,B,r*1.3,r*.74,1.07,15,12,.12)
   for(let j=0;j<7;j++){
     let a=j*.92,A=mix(P,B,R(.52,.99)),Q=B.clone().add(polar(a,R(1.45,3.55)*r*1.35,R(.05,1.75))),D=Q.clone().add(polar(a+.24,R(1,2.9),R(.4,1.6)))
     tube('bark',A,Q,r*.39,r*.18,1.08,8,6,.17);tube('bark',Q,D,r*.204,.024,1,6,4,.16)
     tube('bark',mix(P,B,.3),P.clone().add(polar(a,2*r,.09)),r*.31,.04,1.15,6,4,.2)
     for(let q=0;q<4;q++){
       let tip=D.clone().add(polar(a+R(-2,2),R(.82,2.85),R(-1.45,1.63)))
       tube('bark',mix(Q,D,R(.4,1)),tip,r*.101,.013,.82,6,4,.15)
       card('crown',tip,polar(R(0,tau),R(2.25,4.7),R(-.46,.46)),v(0,R(1.24,2.14),.14),R(.71,1.08))
     }
     for(let k=0;k<4;k++){
       let t=R(0,tau),p=mix(Q,D,R(.55,1.4)).add(polar(t,R(0,1.72),R(-.46,.8)))
       card('crown',p,polar(t,R(3.3,5.9),R(-.98,.98)),polar(t+pi/2,R(1,3),R(1.3,3.2)),R(.64,1.08))
     }
   }
 }
 for(let [x,z,h,r] of [[-6.5,1,6,.68],[4.46,-2.96,7,.61],[11.9,8.4,8,.46],[-5,11.8,8,.46],[-11,-3,7,.51],[12,11,7,.6]])oak(x,z,h,r)
 for(let i=0;i<54;i++){
   let t=i*2.4,r=R(16,26),h=R(4.4,7.3)
   if(cos(t)<.35)continue;card('grove',polar(t,r,h*.44).add(v(0,0,4)),polar(t+pi/2,R(7,12)),v(0,h,0),R(.62,.94))
 }
 for(let j=0;j<185;j++){
   let a=R(0,tau),r=R(24,29),P=polar(a,r,0).add(v(0,0,3.5))
   if(cos(a)<.3)continue;card('grove',P.clone().add(v(0,R(.4,1.3),0)),polar(a+pi/2,R(2.5,6.1)),v(0,R(2.3,4.3),0),R(.49,.85))
 }
 flush()
 for(let side of [-1,1]){
   for(let j=0;j<9;j++){
     if(side===1&&j<5)continue;let z=j*2.16-6.1,x=side*4.68+(side<0?-1:0)+.12*sin(j*3)
     board('split',v(x,-.11,z),v(x+R(-.08,.08),R(1.05,1.32),z),.135,.15,.96,v(1),.021,5)
     for(let k=0;k<3;k++)board('oak',v(x,k*.31+.24,z-.16),v(x-.13,k*.31+.25+R(-.07,.09),z+2.27),.127,.077,R(.62,.89),v(0,1),.021,7)
   }
 }
 flush()
 function fruit(P,size,rich,blood=false){
   let t=blood?.34:R(0,tau),S=size
   if(!rich){card(t<3?'cotton':'boll',P,polar(t,.116*S),v(0,.103*S,0),1.23);return}
   for(let i=0;i<4;i++){
     let a=t+i*pi/2,axis=polar(a,1),p=P.clone().addScaledVector(axis,.026*S).add(v(0,.002*sin(a*4.13),0)),w=R(.032,.041)*S
     let tint=R(.99,1.18)
     grid('lint',blood?78:13,blood?48:9,(x,y)=>{
       let b=pi*(y-.5),rad=w*(1+.052*sin(19*x+sin(12*y))+.036*sin(15*y+sin(18*x))+R(-.022,.022))
       return p.clone().add(polar(tau*x,rad*cos(b),rad*1.11*sin(b)+.007*S))
     },(x,y,pos)=>{
       let l=(.75+.27*y)*tint
       if(blood){
         let d=pos.distanceTo(P.clone().add(v(.021,.031,.057)))+.002*sin(pos.x*530)+R(-.003,.003)
         let b=Math.max(0,Math.min(1,(.017-d)*149))
         return [l*(1-.49*b),l*(1-.89*b),l*(1-.89*b)]
       }return [l,l*.986,l*.95]
     },(x,y)=>[x*3.45,y*2.7])
     // The split capsule curves up between locks, with a cupped lip along each torn edge.
     grid('twig',blood?18:6,blood?20:7,(x,y)=>{
       let ang=a+.69+(x-.5)*(1-y**1.8)*1.65
       let radial=.004+.055*sin(y*1.42)+.008*y**5+.004*sin(12*x+2*a)*sin(pi*y)
       let rise=-.038+.066*y**1.47+.008*sin(a*3+y*3)+.009*abs(2*x-1)+.001*sin(x*31+y*7)
       return P.clone().add(polar(ang,S*radial,S*rise))
     },(x,y)=>[.52+.32*y,.32+.24*y,.17+.18*y],(x,y)=>[y*.27,x*.12])
     if(blood&&i===0)grid('lint',28,19,(x,y)=>{
       let b=pi*(y-.5),rad=.018*S*(1+.06*sin(25*x)*cos(21*y))
       return P.clone().add(polar(tau*x,rad*cos(b),rad*sin(b)-.013))
     },.92,(x,y)=>[x*2,y*2])
     if(blood)for(let j=0;j<730;j++){
        let n=polar(R(0,tau),1,R(-1,1)).normalize(),A=p.clone().add(v(0,.007*S,0)).addScaledVector(n,w*.976)
        tube('linen',A,A.clone().addScaledVector(n,R(.002,.006)),.00013,.000018,1.86,3)
     }
   }
 }
 function plant(x,z,h,near,star=false){
   let P=v(x,elevation(x,z)-.056,z),Q=P.clone().add(v(R(-.18,.18),h,R(-.14,.14))),bend=R(-.14,.14)
   function stem(f){let p=mix(P,Q,f);p.x+=sin(f*pi)*bend;return p}
   let a=R(0,tau),n=near?10:6
   for(let j=0;j<n;j++){
     tube('twig',stem(j/n),stem((j+1)/n),.014-.01*j/n,.014-.01*(j+1)/n,[.78,.46,.39],5)
     a+=R(2.12,2.74)
     let A=stem((j+1)/n),B=A.clone().add(polar(a,R(.16,.37)*(1-.5*j/n),R(.065,.28)))
     if(star&&j===n-1)B.copy(hero)
     tube('twig',A,B,.0068,.003,[.91,.59,.57],5)
     for(let k=0;k<(near?4:3);k++){
       let dir=a+(k-1)*1.37,p=mix(A,B,(k+1)/3),len=R(.192,.345),angle=R(-.89,.65)
       let leafStart=p.clone().add(polar(dir,.055,.034))
       if(near)tube('twig',p,leafStart,.0028,.0014,[.73,.67,.33],4)
       let col=R(.8,1.25),yellow=R()
       let X=polar(dir,len*cos(angle),len*sin(angle)),Y=polar(dir+pi/2,len*.71,R(-.1,.12))
       card('leaf',leafStart.clone().addScaledVector(X,.42).addScaledVector(Y,.04),X,Y,[col*(.83+.44*yellow),col*(1.19-.26*yellow),col*.82],R(-.036,.042))
     }
     if(star&&j===n-1)fruit(B,1.22,true,true)
     else if(R()<.43&&j>1)fruit(B,R(.69,1.07),near&&j>n-5)
     else if(near&&j>3&&R()<.63)card('hull',B,polar(a,.072),v(0,.085,0),1.14)
   }
 }
 plant(-.86,8.43,1.26,true,true)
 for(let side of [-1,1])for(let row=0;row<9;row++){
   for(let z=R(2.05,3.2);z<16.6;z+=R(.39,.61)){
      let x=side*(.97+row*.87+R(-.13,.14)+.102*cos(z*1.7))
      if(x>1.43&&z<5.09)continue;if(row===0&&z<11.6&&!(side<0&&abs(z-8.43)<.42))plant(x,z,R(.85,1.42),true)
      else if(row<5)plant(x,z,R(.84,1.37),false)
      else for(let j=0;j<2;j++)card('sprig',v(x,.38,z),polar(R(-.43,.43)+pi*j/2+.4,R(.73,1.23)),v(0,R(1,1.46),0),R(.65,.87))
   }
   flush()
 }
 for(let k=0;k<6300;k++){
   let x=R(-6,6),z=R(.05,16.46)
   if(x>-.42&&z<2.1||x>1.5&&z<4.85)continue;if(abs(x)<.39+.16*sin(z*2)||abs(x)<2.6&&R()<.27)continue
   let h=R(.082,.36)*(abs(x)<.9?.62:1),t=R(),l=R(1.15,2.52)
   for(let j=0;j<8;j++){
     let P=v(x+R(-.096,.096),0,z+R(-.068,.068));P.y=elevation(P.x,P.z)-.03
     let a=R(0,tau),bend=polar(a,R(.016,.134)),up=h*R(.63,1.42),U=polar(a+pi/2,R(.007,.024))
     grid('grass',1,2,(u,w)=>P.clone().addScaledVector(U,(u-.5)*(1-.95*w)).addScaledVector(bend,w*w).add(v(0,up*w,0)),
       (u,w)=>[(.61+.9*t)*l*(w+.34),(.99+.27*t)*l*(w+.34),.7*l*(w+.34)],(u,w)=>[.29+u*.15,.5+w*.23])
   }
 }
 for(let i=0;i<1570;i++){
   let z=R(.16,11.4),x=R(-1.42,1.42),r=R(.007,.047),P=v(x,elevation(x,z)+.004,z)
   if(i%3===0)blob('dust',P,r,r*.57,r*.8,R(.62,1.21),5,3,.36)
   else card('leaf',P,polar(i,r*2),polar(i+1.52,r,.01),[1.2,.71,.47],.009)
 }
 flush()
}
