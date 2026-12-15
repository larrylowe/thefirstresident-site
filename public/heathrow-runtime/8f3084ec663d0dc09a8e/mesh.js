// Metres, Y up. Every timber, stem and surface goes into indexed material batches.
import * as T from './three.module.js'
export const V=T.Vector3, v=(...a)=>new V(...a), pi=Math.PI,tau=2*pi,{sin,cos,abs,min,max,sqrt,pow}=Math
let seed=1830
export function R(lo=0,hi=1){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return lo+(hi-lo)*seed/4294967296}
export const polar=(a,r,y=0)=>v(sin(a)*r,y,cos(a)*r)
export function mix(a,b,t){return a.clone().lerp(b,t)}
export function batch(parent,mat){
 const buffers=new Map()
 function grid(m,n,h,f,c=1,uv=(x,y)=>[x,y]){
   if(!buffers.has(m))buffers.set(m,{p:[],t:[],c:[],ix:[]})
   const b=buffers.get(m)
   for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
     let x=i/n,y=j/h,P=f(x,y,i,j),C=typeof c==='function'?c(x,y,P):c
     let k=b.p.length/3
     b.p.push(P.x,P.y,P.z);b.t.push(...uv(x,y,P))
     if(typeof C==='number')b.c.push(C,C,C);else b.c.push(...C)
     if(i*j)b.ix.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
   }
 }
 function tube(m,A,B,r,s=r,c=1,N=6,k=1,rough=0){
   const d=B.clone().sub(A),l=d.length(),u=d.clone().normalize()
   const U=v().crossVectors(u,abs(u.y)>.9?v(1):v(0,1)).normalize(),W=v().crossVectors(u,U)
   let phase=R(0,6),a=R(),b=R()
   grid(m,N,k,(x,y)=>mix(A,B,y).addScaledVector(U,cos(x*tau+phase)*(r+(s-r)*y)*(1+R(-rough,rough))).addScaledVector(W,sin(x*tau+phase)*(r+(s-r)*y)*(1+R(-rough,rough))),c,(x,y)=>m==='bark'?[x*r*4,y*l*.5+b]:[a+y*l,b+x*r*9])
 }
 function blob(m,P,x,y,z,c=1,N=9,K=6,q=.1){
   const a=R(),b=R()
   grid(m,N,K,(u,w)=>{let f=cos((w-.5)*pi),p=R(1-q,1+q);return P.clone().add(v(x*cos(tau*u)*f*p,y*sin((w-.5)*pi)*p,z*sin(tau*u)*f*p))},c,(u,w)=>[a+u*x*4,b+w*y*4])
 }
 // Local long axis, broad face axis and normal. Rounded arrises, torn corners and bowed edge lines.
 function board(m,A,B,H,D,c=1,U=v(0,1),q=.01,segments=12){
   let axis=B.clone().sub(A),L=axis.length(),F=axis.normalize(),W=v().crossVectors(F,U).normalize(),Y=v().crossVectors(W,F)
   let a=R(),b=R(),bend=R(-q,q),twist=R(-q,q),slope=R(-q,q)
   const corners=[[-.8,-1],[.8,-1],[1,-.75],[1,.75],[.78,1],[-.81,1],[-1,.72],[-1,-.76],[-.8,-1]]
   const sections=Array.from({length:segments+1},(_,i)=>{
     let t=i/segments,h=sin(t*pi),o=mix(A,B,t).addScaledVector(Y,h*bend+slope*t+R(-.35,.35)*q).addScaledVector(W,h*twist)
     let row=corners.slice(0,8).map(([y,z])=>o.clone().addScaledVector(Y,y*H/2+R(-q,q)*.63).addScaledVector(W,z*D/2+R(-q,q)*.49).addScaledVector(F,R(-q,q)))
     return [...row,row[0]]
   })
   grid(m,segments,8,(x,y,i,j)=>sections[i][j],(x,y)=>c*(.81+.19*sin(pi*x)**.25)*(.81+.23*(corners[Math.round(y*8)][0]+1)*.5),(x,y)=>[a+x*L*.59,b+y*(D+H)*7.8])
   for(let i of [0,segments])grid(m,8,1,(x,y,j)=>y?sections[i][j]:mix(sections[i][0],sections[i][4],.5),c*.77,(x,y)=>[a+corners[x*8][0]*y*.14,b+corners[x*8][1]*y*.22])
 }
 function card(m,P,X,Y,c=1,fold=0){
   grid(m,fold?2:1,1,(x,y)=>P.clone().addScaledVector(X,x-.5).addScaledVector(Y,y-.5).add(v(0,x===.5?fold:0,0)),c)
 }
 function flush(){
   for(const [name,b] of buffers){
     let g=new T.BufferGeometry()
     for(let [key,a,n] of [['position',b.p,3],['uv',b.t,2],['tint',b.c,3]])g.setAttribute(key,new T.Float32BufferAttribute(a,n))
     g.setIndex(b.ix);g.computeVertexNormals();g.computeBoundingSphere()
     let o=new T.Mesh(g,mat[name]);o.name=name;parent.add(o)
   }
   buffers.clear()
 }
 return {grid,tube,blob,board,card,flush}
}
