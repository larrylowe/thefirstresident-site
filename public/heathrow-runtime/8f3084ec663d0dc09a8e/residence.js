import * as T from './three.module.js'
import {workshop,print,leaf} from './workshop.js'
import {v,pi,tau,R,sin,cos,abs,polar,min,max} from './mesh.js'
import {interiors} from './interiors.js'
export function residence(group,p){
 const b=workshop(group,p),{post,rail,tube,board,blob,grid,lathe}=b
 const ivory='plaster',paint=1.22
 function pier(x,z){
   for(let j=0;j<16;j++){
     const y=.064+.126*j
     for(let i=0;i<2;i++){
       let t=(i-.5)*.315
       if(j%2)rail(x-.314,y,z+t,x+.314,z+t,.12,.308,R(.56,.81),'stone')
       else rail(x+t,y,z-.314,x+t,z+.314,.12,.308,R(.6,.87),'stone')
     }
   }
   rail(x-.38,2.046,z,x+.38,z,.12,.76,.91,'stone')
   b.lamp(x,2.117,z,1.78)
 }
 for(let sign of [-1,1]){
   const x=6+sign*1.689
   pier(x,-30)
   for(let j=0;j<52;j++){
      let X=x+sign*(.355+.162*j),h=1.46+.124*cos(j*.37)
      post(X,-30,h,.028,1.12,'iron')
      tube('iron',v(X,h,-30),v(X,h+.126,-30),.049,.002,1.23,6)
   }
   for(let y of [.24,1.24])rail(x,y,-30,x+sign*8.61,-30,.052,.047,1.47,'iron')
   // Both iron leaves stand opened toward the house.
   for(let j=0;j<10;j++){
     let Z=-30-j*.175,h=1.85-.34*sin(j*pi/9)
     post(x-sign*.32,Z,h,.031,1.4,'iron')
     tube('iron',v(x-sign*.32,h,Z),v(x-sign*.32,h+.13,Z),.051,.001,1.3,7)
   }
   for(let y of [.18,1.31])rail(x-sign*.32,y,-30,x-sign*.32,-31.61,.051,.041,1.53,'iron')
 }
 // Frame the entrance with shrubs and a carpet of fallen leaves.
 for(let i=0;i<900;i++){
   const x=R(-1.2,13.8),z=R(-36,-26.22),s=R(.042,.2)
   if(abs(x-6)>2.23&&z> -32.04){
      const y=R(.16,.997)
      b.card('leaf',v(x,y,z),polar(i,.34),v(.17,.31,.08),[.76,.72,.56])
   }
   b.card('leaf',v(x,.006,z),polar(i,s),polar(i+1.51,s*.88,.022),[1.48,.63,.42],.023)
 }
 b.flush()
 function wall(x,z,X,Z,y,h,t=1,k=ivory){
   let L=Math.hypot(X-x,Z-z)
   grid(k,1,1,(u,f)=>v(x+(X-x)*u,y+h*f,z+(Z-z)*u),t,(u,f)=>[u*L*.84,f*h*.83])
 }
 function jamb(x,z,X,Z,h=2.52){
   const N=v(X-x,0,Z-z).normalize()
   for(let [a,d] of [[x,z],[X,Z]]){
     post(a,d,h,.164,.91,'split',.09)
     for(let s of [-1,1])post(a+.087*N.z*s,d-.087*N.x*s,h,.047,1.46,'oak',.09)
   }
   rail(x,h+.084,z,X,Z,.204,.211,1.16,'split')
 }
 function planks(x1,x2,z1,z2,y,k='oak'){
   let n=Math.ceil((z2-z1)/.224)
   for(let j=0;j<n;j++){
     const z=z1+(j+.5)*(z2-z1)/n
     rail(x1,y,z,x2,z,.091,(z2-z1)/n-.001,R(.61,.99),k)
   }
 }
 planks(-2,14,-45,-38,.075);planks(-2,14,-51,-45,.075)
 planks(-2,14,-45,-38,3.196,'split');planks(-2,5.085,-51,-45,3.196);planks(6.92,14,-51,-45,3.196)
 planks(5.12,6.88,-51,-49,3.196)
 planks(-2,14,-51,-38,6.41,'split')
 planks(-2.2,14.2,-38,-35.94,.084);planks(-2.2,14.2,-38,-35.94,3.19)
 for(let y of [.054,.105])rail(4.41,y,-35.88,7.59,-35.88,.067,.362,.93,'stone')
 // Porch soffit, cornice and a continuous roof under the courses of slate.
 planks(-2.32,14.32,-38.17,-35.84,6.395,'split')
 wall(-2.1,-37.98,14.1,-37.98,6.21,.61,1.06)
 for(let y of [6.32,6.62])rail(-2.36,y,-36.08,14.36,-36.08,.18,.71,1.26,ivory)
 for(let x=-2.04;x<14.14;x+=.334)rail(x,6.267,-36.39,x,-35.831,.175,.151,1.12,ivory)
 grid('split',1,1,(u,t)=>v(-2.51+5.37*t+u*(17.02-10.74*t),6.645+t*2.82,-35.83-7.26*t),.66,(u,t)=>[u*10,t*4])
 for(let j=0;j<31;j++){
    let z=-36.09-.224*j
    for(let s of [-1,1])rail(6+s*8.286,6.66,z,6+s*(8.31-j*.17),z,.14,.31,.49,'split')
 }
 // Elevation, two galleries, fanlight and shuttered sash windows.
 wall(-2,-38,5.14,-38,.075,6.37,1.13)
 wall(6.86,-38,14,-38,.075,6.37,1.13)
 wall(5.14,-38,6.86,-38,2.58,3.87,1.18)
 jamb(5.14,-38,6.86,-38,2.5)
 for(let side of [-1,1]){
   post(6+side*.994,-37.821,2.598,.211,1.31,ivory)
   b.lamp(6+side*1.244,1.872,-37.68,.94)
 }
 for(let j=0;j<27;j++){
   let a=j*pi/26
   tube('oak',v(6,2.53,-37.91),v(6+.85*cos(a),2.53+.438*sin(a),-37.91),.012,.024,.71,6)
 }
 for(let x of [-1.57,1.38,4.39,7.61,10.62,13.57]){
    lathe(ivory,v(x,.12,-36.14),.222,6.29,[[.01,0],[1.29,0],[1.28,.037],[1.07,.052],[.91,.074],[.82,.92],[1.05,.943],[1.21,.967],[1.28,1]],paint)
    for(let y of [.217,3.28,6.246])rail(x-.307,y,-36.14,x+.307,-36.14,.169,.609,1.28,ivory)
 }
 for(let [a,c] of [[-1.53,4.42],[4.42,7.62],[7.62,13.57]]){
   for(let y of [3.28,6.61]){
      for(let X=a;X<c;X+=.18){
         lathe(ivory,v(X,y,-36.16),.036,.69,[[1,0],[1,.12],[.62,.32],[1,.61],[.72,.77],[.83,1]],1.27,8)
      }
      rail(a,y+.72,-36.16,c,-36.16,.077,.094,1.43,ivory)
   }
 }
 for(let y of [3.17,6.48,6.61])rail(-2.3,y,-36.13,14.3,-36.13,.204,.38,1.3,ivory)
 for(let y of [.76,3.81])for(let x of [-.17,2.92,6,9.08,12.17]){
   if(x===6&&y<3)continue
   for(let a of [-1,1]){
      post(x+a*.89,-37.933,1.824,.44,.55,'split',y-.061)
      for(let j=0;j<14;j++)rail(x+a*.89-.233,y+.113*j,-37.694,x+a*.89+.233,-37.694,.066,.034,.52,'split')
   }
   wall(x-.581,-37.89,x+.581,-37.89,y,1.743,[R(.45,.82),.355,.139],'glow')
   for(let s of [-1,1])post(x+.606*s,-37.784,1.78,.118,1.34,ivory,y)
   rail(x-.757,y+1.849,-37.762,x+.757,-37.762,.119,.236,1.35,ivory)
   for(let j=0;j<4;j++)post(x-.595+j*.396,-37.831,1.788,j%3?.028:.084,.84,'split',y)
   for(let j=0;j<5;j++)rail(x-.628,y+j*.437,-37.839,x+.628,-37.839,j%2?.028:.053,.075,.78,'split')
   rail(x-.71,y-.038,-37.82,x+.71,-37.82,.088,.31,1.38,ivory)
 }
 for(let j=0;j<31;j++){
   let l=j*.233
   rail(-2.4+l*.77,6.69+l*.387,-36.18-l,14.4-l*.77,-36.18-l,.21,.336,.51,'split')
 }
 for(let x of [1.41,6,10.59]){
   wall(x-.714,-37.96,x+.714,-37.96,6.66,1.39,1.05)
   wall(x-.36,-37.94,x+.36,-37.94,6.86,1.03,[.45,.27,.14],'glow')
   post(x,-37.88,1.06,.046,.66,'split',6.88)
   for(let s of [-1,1])board('split',v(x,8.47,-38.01),v(x+s*.914,7.86,-38.01),.14,1.52,.68,v(0,1),.003,5)
 }
 for(let x of [.36,8.62,12.36])for(let j=0;j<21;j++)rail(x-.419,6.468+j*.168,-41.73,x+.419,-41.73,.163,.671,.75,'stone')
 b.flush()
 // Side entry, passage, viewing hall, office and rear bedchamber.
 wall(14,-51,14,-44.53,0,6.51);wall(14,-43.05,14,-38,0,6.51)
 for(let side of [-1,1])for(let j=0;j<26;j++){
   const z=side===1?-43.01:-44.57
   rail(14.051,.125+j*.239,z,14.051,side===1?-38.01:-50.99,.237,.051,R(.86,1.042),ivory)
 }
 for(let z of [-44.64,-42.95])post(14.213,z,2.84,.202,1.32,ivory)
 rail(14.18,2.815,-44.79,14.18,-42.82,.195,.627,1.36,ivory)
 b.lamp(14.299,1.632,-44.685,.79)
 wall(14,-44.53,14,-43.05,2.53,4);jamb(14,-44.53,14,-43.05)
 wall(-2,-51,14,-51,0,6.55)
 wall(-2,-51,-2,-47.08,0,6.49);wall(-2,-45.91,-2,-38,0,6.49)
 wall(-2,-47.08,-2,-45.91,0,.97);wall(-2,-47.08,-2,-45.91,2.14,4.41)
 for(let x of [4.29,7.78])wall(x,-42.64,x,-38,.11,3.08,.89)
 for(let [x,X] of [[-2,4.29],[7.78,9.75],[11.35,14]])wall(x,-42.64,X,-42.64,.11,3.08)
 for(let [x,X] of [[4.29,7.78],[9.75,11.35]]){
    jamb(x,-42.64,X,-42.64);wall(x,-42.64,X,-42.64,2.53,.65)
 }
 for(let [x,X] of [[-2,-.36],[1.06,5.12],[6.88,14]])wall(x,-44.97,X,-44.97,.11,3.08,.87)
 jamb(-.36,-44.97,1.06,-44.97,2.19);wall(-.36,-44.97,1.06,-44.97,2.19,1)
 wall(1.76,-50.05,1.76,-44.97,.11,3.08,.73,'clay')
 wall(-2,-50.05,1.76,-50.05,.11,3.08,.72,'clay')
 // Wainscot and millwork.
 for(let [x,X,z] of [[1.2,5,-44.86],[6.99,13.9,-44.86],[-1.89,4.21,-42.73],[7.88,9.67,-42.73],[11.45,13.96,-42.73]]){
   for(let y of [.27,.52,.767,.942,2.97])rail(x,y,z,X,z,y===.942?.088:.245,.063,y>2?1.1:.69,'split')
   for(let X1=x;X1<X;X1+=.72)post(X1,z+.042,.847,.064,.94,'oak',.111)
 }
 for(let X of [4.39,7.68])for(let z of [-42.16,-40.84,-39.52,-38.22])post(X,z,3.075,.151,1.024,'split',.092)
 for(let x of [4.41,7.67,13.88,7.89]){
   for(let y of [.242,.483,.722,.93,3.011])rail(x,y,-42.55,x,-38,y===.93?.092:.251,.079,.82,'split')
 }
 b.table(5,-40.5,.713,1.42,1.039,'split')
 b.lamp(5,1.064,-40.31,1.17)
 b.vessel(5.06,1.067,-40.86,.16)
 for(let x of [3.47,8.44,12.14]){
   b.table(x,-44.52,.97,.51,.97,'split');b.lamp(x,1,-44.63,.82)
 }
 for(let x of [5.12,6.88]){
   wall(x,-48.55,x,-44.97,0,6.43,.72,'clay')
   for(let i=0;i<10;i++)rail(x+(x<6?.055:-.055),.28+i*.28,-48.5,x+(x<6?.055:-.055),-44.99,.274,.073,.62,'split')
   post(x,-48.58,3.19,.151,.78,'split',3.21)
 }
 for(let x of [4.88,6.84,10.03,13.64])post(x,-50.907,3.08,.113,.76,'split',3.24)
 for(let y of [4.21,6.059])rail(-1.97,y,-50.888,13.96,-50.888,.101,.111,.96,'split')
 for(let j=0;j<8;j++)rail(-1.95,4.348+.218*j,-50.958,13.95,-50.958,.215,.031,R(.81,1.05),'plaster')
 // Chair rails, panel mouldings and recessed bays in the service hall.
 for(let [x0,x1,z] of [[1.28,4.98,-44.89],[7.08,13.8,-44.89],[-1.82,4.07,-42.76],[7.99,9.56,-42.76],[11.56,13.82,-42.76]]){
   for(let y of [1.021,2.826])rail(x0,y,z,x1,z,.041,.113,.92)
   let n=Math.ceil((x1-x0)/1.12)
   for(let j=0;j<n;j++){
     const a=x0+(x1-x0)*j/n+.076,d=x0+(x1-x0)*(j+1)/n-.076
     for(let y of [1.197,2.651])rail(a,y,z,d,z,.031,.053,.76)
     for(let x of [a,d])post(x,z,1.464,.033,.86,'oak',1.193)
   }
 }
 for(let j=0;j<13;j++)rail(-1.911,.229+j*.224,-44.966,-1.911,-42.644,.223,.068,.74,'split')
 for(let j=0;j<19;j++)rail(13.944,3.274+j*.166,-51,13.944,-48.502,.164,.051,.54,'split')
 for(let y of [3.32,4.21,6.05])rail(13.87,y,-50.986,13.87,-48.55,.108,.113,.83)
 for(let j=0;j<8;j++)rail(8.89+j*.159,3.202,-50.93,8.89+j*.159,-48.6,.08,.091,.64)
 // An empty upper passage crosses the landing.
 wall(-1.98,-48.61,5.12,-48.61,3.19,3.24,.62,'clay')
 wall(6.88,-48.61,13.94,-48.61,3.19,3.24,.61,'clay')
 for(let Z of [-50.91,-48.68]){
   for(let y of [3.39,3.62,3.85,4.08,6.27]){
     for(let [a,c] of [[-2,5.14],[6.84,14]])rail(a,y,Z,c,Z,.215,.087,.71,'split')
     if(Z< -50)rail(5.11,y,Z,6.88,Z,.215,.087,.63,'split')
   }
   for(let X of [7.74,10.12,12.68]){
      let dz=Z< -50?.068:-.068
      for(let j=0;j<6;j++)post(X+j*.164,Z+dz,2.21,.16,.56,'split',3.22)
      for(let j of [-.13,.967])post(X+j,Z+dz*2,2.383,.132,.77,'oak',3.22)
      rail(X-.24,5.58,Z+dz*2,X+1.046,Z+dz*2,.139,.164,.89)
      blob('iron',v(X+.714,4.31,Z+dz*3),.047,.047,.045,[2,1.41,.74])
   }
 }
 b.table(11.1,-50.36,.7,.5,4.23,'split');b.lamp(11.1,4.27,-50.39,.76)
 for(let x of [5.15,6.85])board('oak',v(x,1.019,-45.04),v(x,4.174,-48.55),.068,.093,.76)
 for(let j=0;j<18;j++){
    let z=-45-(j+.5)*4/18,y=.12+(j+1)*3.12/18
    rail(5.09,y-.084,z,6.91,z,.176,.225,.69,'split')
    rail(5.09,y-.012,z+.018,6.91,z+.018,.044,.259,.95)
    post(6.742,z,.85,.052,.82,'oak',y)
 }
 board('oak',v(6.74,1.04,-44.91),v(6.74,4.17,-49),.101,.101,.95,v(0,1),.004)
 b.table(5.59,-50.56,.683,.51,4.09,'split');b.lamp(5.59,4.11,-50.56,.82)
 b.cloth(6.52,.507,-45.38,.39,.24,'linen',[1.55,1.67,1.83],.073)
 b.flush()
 interiors(group,p)
}
