import * as T from './three.module.js'
import {batch,v,R,pi,tau,polar,sin,cos,max,min,abs} from './mesh.js'
// Construction details shared by service buildings, furniture and hand tools.
export function workshop(group,palette){
 const {mat}=palette,b=batch(group,mat),{board,blob,tube,grid}=b
 const up=v(0,1),east=v(1)
 function post(x,z,h,w=.135,c=.85,k='split',y=0){
   board(k,v(x,y,z),v(x,y+h,z),w,w,c,east,w*.046,7)
 }
 function rail(x,y,z,x2,z2,h=.12,d=.076,c=.84,k='oak'){
   board(k,v(x,y,z),v(x2,y,z2),h,d,c,up,min(h*.054,d*.075,.006),7)
 }
 function loop(m,P,A,B,r,c=1,n=30){
   const axis=v().crossVectors(A,B).normalize(),a=A.clone().normalize(),b=B.clone().normalize()
   grid(m,n,8,(x,y)=>{
     let t=tau*x,k=tau*y
     return P.clone().addScaledVector(A,cos(t)).addScaledVector(B,sin(t)).addScaledVector(axis,r*sin(k)).addScaledVector(a,r*cos(t)*cos(k)).addScaledVector(b,r*sin(t)*cos(k))
   },c,(x,y)=>[x*1.5,y*.28])
 }
 function lathe(m,P,r,h,profile,c=1,n=30){
   grid(m,n,profile.length-1,(x,y,i,j)=>polar(x*tau,r*profile[j][0],h*profile[j][1]).add(P),c,(x,y)=>[x*r*8,y*h*3])
 }
 function vessel(x,y,z,r=.14,m='clay',t=[.76,.52,.35]){
   lathe(m,v(x,y,z),r,r*1.42,[[0,0],[.64,0],[.68,.05],[.71,.16],[.93,.36],[1,.52],[.96,.7],[.68,.93],[.82,.96],[.8,1],[.7,1],[.62,.93],[.82,.61],[.61,.12],[0,.1]],t)
 }
 function table(x,z,w=1.65,d=.76,h=.8,k='oak',c=.88){
   for(let X of [x-w*.43,x+w*.43])for(let Z of [z-d*.37,z+d*.37])post(X,Z,h-.044,.086,c,k)
   for(let Z of [z-d*.39,z+d*.39])rail(x-w*.44,h-.11,Z,x+w*.44,Z,.139,.05,c,k)
   let n=Math.ceil(d/.24)
   for(let j=0;j<n;j++)rail(x-w/2,h-.032,z-d/2+(j+.5)*d/n,x+w/2,z-d/2+(j+.5)*d/n,.064,d/n-.002,c*R(.91,1.06),k)
 }
 function cloth(x,y,z,w,d,m='linen',t=[1,.93,.84],h=.065,seed=0){
   const height=(u,w)=>.23+.28*sin(6*u+3*w+seed)**2+.27*sin(7*w+3*u+.77*sin(8*u))**4+.16*cos(12*u+.42*sin(10*w)+seed)**4+.041*cos(23*w+u*4)
   const pt=(u,f)=>v(x+w*(u-.5+.029*sin(12*f+seed)),y+h*height(u,f)*min(1,.14+11*min(u,1-u,f,1-f)),z+d*(f-.5+.042*sin(17*u+seed)))
   grid(m,63,44,pt,(u,f)=>t.map(c=>c*(.68+height(u,f)*.31)),(u,f)=>[u*1.01,f*1.03])
   for(let j=0;j<85;j++){
      let a=pt(R(),1)
      tube('linen',a,a.clone().add(v(R(-.014,.018),-.006,R(.006,.045))),.0013,.00032,t,3)
   }
 }
 function tub(x,y,z,r=.32,h=.62,top=true){
   let P=v(x,y,z)
   lathe('split',P,r,h,[[.02,0],[.83,0],[.99,.48],[.9,1],[.81,1],[.86,.53],[.75,.1],[.01,.1]],.94)
   for(let i=0;i<24;i++){
    let a=i*tau/24
    for(let j=0;j<2;j++)board('oak',P.clone().add(polar(a,r*(j?.99:.846),h*j*.5)),P.clone().add(polar(a,r*(j?.89:.99),h*(j+1)*.5)),r*.246,.027,R(.55,.89),polar(a+pi/2,1),.003,2)
   }
   for(let [t,w] of [[.09,.903],[.46,1.03],[.88,.968]])lathe('iron',v(x,y+t*h,z),r,h,[[w,0],[w,.068]],1.07)
   if(top)lathe('oak',P,r,h,[[.01,.975],[.91,.975]],.7)
 }
 function fence(x,z,X,Z,k=4,h=1.09){
   for(let i=0;i<=k;i++){
    let a=x+(X-x)*i/k,d=z+(Z-z)*i/k
    post(a,d,h+R(-.05,.16),.142,R(.74,1.11))
    if(i<k)for(let y of [.24,.55,.86])rail(a,h*y+R(-.032,.032),d,a+(X-x)/k,d+(Z-z)/k,.122,.067,R(.61,.97))
   }
 }
 function shed(x,z,w,d,h=2.4,closed=false,reverse=false){
   for(let X of [x-w*.46,x+w*.46])for(let Z of [z-d*.42,z+d*.42])post(X,Z,h,.153)
   for(let j=0;j<h/.177;j++){
      let y=j*.177+.08
      rail(x-w/2,y,z+(reverse?1:-1)*d/2,x+w/2,z+(reverse?1:-1)*d/2,.168,.09,R(.72,1.1))
      if(closed){
       for(let X of [x-w/2,x+w/2])rail(X,y,z-d/2,X,z+d/2,.167,.09,R(.66,.92))
       rail(x-w/2,y,z+d/2,x+w/2,z+d/2,.174,.09,R(.58,.84))
      }
   }
   for(let s of [-1,1]){
    let f=d/2+.24,n=Math.ceil(f/.28)
    rail(x-w/2-.12,h,z+s*d*.43,x+w/2+.12,z+s*d*.43,.183,.15)
    for(let j=0;j<n;j++){
      let y=h+.079+.42*f*j/n,Z=z+s*f*(1-j/n)
      board('split',v(x-w/2-.27,y,Z),v(x+w/2+.27,y,Z),.082,.45,.78,v(0,1,.42*s),.008,6)
      for(let X=x-w/2-.21;X<x+w/2+.22;X+=.304)
       board('oak',v(X,y+.045,Z+s*R(.07,.125)),v(X,y+.219,Z-s*.314),.298,.044,R(.48,.88),east,.009,3)
    }
   }
 }
 function lamp(x,y,z,s=1){
   let p=v(x,y,z)
   lathe('iron',p,.107*s,.32*s,[[.07,0],[1,0],[1,.085],[.71,.14],[.78,.18],[.38,.25],[0,.25]],1.74)
   for(let a of [-1,1])tube('iron',v(x+s*a*.081,y,z),v(x+s*a*.094,y+.318*s,z),.009*s,.009*s,1.7)
   lathe('iron',v(x,y+.281*s,z),.112*s,.117*s,[[0,0],[.95,0],[1,.12],[.61,.51],[.46,.58],[.63,.72],[.54,.85],[0,1]],1.66)
   loop('iron',v(x,y+.42*s,z),v(.043*s),v(0,.048*s),.006*s,1.46)
   lathe('glow',v(x,y+.081*s,z),.023*s,.127*s,[[.06,0],[.93,.29],[1,.45],[.81,.55],[.05,1]],[1.44,.77,.29])
    for(let side of [-1,1]){
      const start=v(x+side*.077*s,y+.076*s,z+.032*s),end=v(x-side*.077*s,y+.29*s,z+.032*s)
      tube('iron',start,v(x,y+.18*s,z+.083*s),.0027*s,.003*s,2,7)
      tube('iron',end,v(x,y+.18*s,z+.083*s),.003*s,.003*s,2,7)
    }
    for(let h of [.082,.284])loop('iron',v(x,y+h*s,z),v(.078*s),v(0,0,.078*s),.005*s,1.78)
    for(let j=0;j<7;j++){
      let a=j*.036+.92
      tube('glow',p.clone().add(polar(a,.071*s,.099*s)),p.clone().add(polar(a,.06*s,.273*s)),.00061*s,.00028*s,[.47,.37,.26],4)
    }
   // Local additive falloff around the flame.
   const light=new T.Sprite(new T.SpriteMaterial({map:halo(),color:0xffa64a,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.52}))
   light.position.set(x,y+.16*s,z+.023);light.scale.setScalar(1.19*s);group.add(light)
 }
 return {...b,post,rail,loop,lathe,vessel,table,tub,fence,shed,lamp,cloth}
}
let glow
function halo(){
 if(glow)return glow
 const c=document.createElement('canvas');c.width=c.height=128
 const g=c.getContext('2d'),rad=g.createRadialGradient(64,64,0,64,64,64)
 rad.addColorStop(0,'#fff');rad.addColorStop(.18,'#ffffff82');rad.addColorStop(.51,'#ffffff21');rad.addColorStop(1,'#ffffff00')
 g.fillStyle=rad;g.fillRect(0,0,128,128);return glow=new T.CanvasTexture(c)
}
export function print(palette,id,title,lines,opts={}){
 const c=document.createElement('canvas');c.width=1024;c.height=opts.wall?500:1200
 const g=c.getContext('2d')
 g.fillStyle=opts.wall?'#e6e3d7':'#dfc79f';g.fillRect(0,0,c.width,c.height)
 if(!opts.wall){
   for(let i=0;i<63000;i++){g.fillStyle=R()>.3?'#52341a15':'#fff9d129';g.fillRect(R(0,1024),R(0,1200),R(1,5),R(1,4))}
   let shade=g.createLinearGradient(0,0,1024,0)
   shade.addColorStop(0,'#3c1a0f88');shade.addColorStop(.11,'#6741210c');shade.addColorStop(.86,'#fff9de16');shade.addColorStop(1,'#512a1244')
   g.fillStyle=shade;g.fillRect(0,0,1024,1200)
 }
 if(id.startsWith('account')||id.toLowerCase().includes('weigh')||id.toLowerCase().includes('tally')){
    g.fillStyle='#74422588'
    for(let j=0;j<12;j++)g.fillRect(68,204+j*79,882,2)
    for(let x of [69,106,911,949])g.fillRect(x,204,2,869)
    g.fillStyle='#614128'
    g.font='30px Georgia'
    lines.forEach((l,i)=>{if(l&&i<8)g.fillText(String(i+1),78,266+79*i)})
    g.fillRect(64,1090,895,4)
 }
 g.textAlign='center';g.fillStyle='#281d17';g.font=opts.wall?'600 42px Segoe UI':'italic 65px Georgia'
 g.fillText(title,512,126,904)
 g.fillRect(89,172,846,3)
 g.font=opts.wall?'54px Segoe UI':'italic 44px Georgia'
 lines.forEach((l,i)=>{g.fillText(l,512,270+i*79,884);if(!opts.wall&&l){g.fillStyle='#59341d48';g.fillRect(75,282+i*79,865,1);g.fillStyle='#332119'}})
 const t=new T.CanvasTexture(c);t.anisotropy=8;palette.map(id,t);return id
}
export function leaf(b,m,x,y,z,w,d,angle=0,side=0){
 b.grid(m,30,14,(u,f)=>{
    const X=(u-.5)*w,Z=(.5-f)*d,a=side<0?1-u:u
    return v(x+X*cos(angle)+Z*sin(angle),y+.002*sin(7*f+u*4)+(side?.034*sin(pi*a)+.009*a:0),z+Z*cos(angle)-X*sin(angle))
 },1,(u,f)=>[u,f])
}
