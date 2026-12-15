import {v,abs,min,max,pi} from './mesh.js'
// The named stops are optional walking destinations. World geometry controls all movement.
export const route=[
 ['Cotton rows',0,9.92,0,-.136],
 ['Weighing shed',3.34,.82,pi+.12,-.155],
 ['Quarters',0,-1.28,-.51,-.48],
 ['Ration store',8,-9.12,0,-.47],
 ['Overseer’s room',-8.4,-12.44,-.41,-.34],
 ['Enforcement yard',-14.5,-7.45,0,-.29],
 ['Kennel bend',-18.55,-18.43,-1.68,-.26],
 ['Sally’s cabin',-10.5,-26.35,.28,-.44],
 ['Front gates',6,-24.8,0,.102],
 ['Service entrance',16.6,-43.8,-pi/2,-.09],
 ['Front hall',6,-40.2,pi,-.08],
 ['Library',10.54,-41.36,pi,-.51],
 ['Charlotte’s room',.35,-46.4,-.58,-.41],
 ['Back stair',6,-44,0,.35],
 ['Upstairs · final passage',6,-49.35,0,-.07]
]
export const rooms=[[0,0],[-8.4,-11.1],[-10.5,-25]]
export const yardCollar=v(-14.52,.836,-9.15)
export const rect=(x,z,a,b,c,d)=>x>=a&&x<=c&&z>=b&&z<=d
export const zone=(x,z)=>rooms.findIndex(([X,Z])=>rect(x,z,X-4.32,Z-4.26,X+1.76,Z))
export const inHouse=(x,z)=>rect(x,z,-2,-51,14,-38)
export function floor(x,z){
 if(inHouse(x,z))return .12+(z< -45&&x>5.12&&x<6.88?min(3.12,(-45-z)*.78):0)
 return 0
}
export function open(x,z){
 const b=(...q)=>rect(x,z,...q)
 // Main furrow, cart track, community lane and cross-path.
 if(z>1.98&&abs(x)<.59&&z<11.2)return true
 if(b(-3.4,.35,10.1,1.99)||b(-.375,-.43,.375,.43))return true
 if(b(6.26,-9.9,10.15,.36)||b(-19.39,-9.96,9.4,-6.63)){
   if(b(-16.85,-10,-12.67,-8.56)||b(-12.7,-9.96,-12.48,-8.83))return false
   return true
 }
 for(let i=0;i<rooms.length;i++){
   const [X,Z]=rooms[i],a=x-X,d=z-Z
   if(abs(a)<.38&&d>=-.43&&d<=1.3)return true
   if(!rect(a,d,-3.91,-3.84,1.37,-.34))continue
   if(!i)return d>=-2.45&&!(d< -1.6&&a>.18)&&!(a< -2.79&&d> -1.79&&d<-.67)&&!(a< -3.35&&d< -1.79)
   if(i===1)return d>=-2.33&&!(a< -2.48&&d<-1.08)&&!(a>.6&&d<-1.46)
   return d>=-2.06&&!(a<-2.64&&d<-.89)
 }
 if(b(-11.9,-10.76,-5.5,-9.92))return true
 if(b(-15.79,-20.99,-14.11,-10.23)||b(-16.9,-11.2,-15.14,-10.35))return true
 if(b(-19.5,-22.92,-16.74,-6.85)||b(-17.06,-23.73,-8.4,-20.84))return true
 if(b(-13.41,-24.64,-8.51,-23.52))return true
 // Road from the work yard, front drive and kitchen yard.
 if(b(-9.16,-23.32,7.75,-20.72)||b(4.32,-29.68,7.68,-21.23))return true
 if(b(4.88,-30.5,7.12,-29.67)||b(3.98,-35.91,8,-30.49))return true
 if(b(7.46,-35.55,17.77,-32.18)||b(15.1,-46.69,17.84,-34.23)||b(14.31,-45.2,15.55,-42.12))return true
 if(b(13.57,-44.25,14.46,-43.35)||b(-1.56,-44.61,13.69,-42.93))return true
 if(b(4.61,-43.09,7.38,-38.6))return true
 if(b(10.01,-43.16,11.11,-42.08)||b(8.42,-42.21,13.38,-40.94)||b(8.44,-41.05,9.04,-39.11))return true
 if(b(-.07,-45.44,.78,-44.48)||b(-.83,-47,.95,-45.32)||b(.76,-48.6,1.43,-45.55))return true
 return b(5.48,-49.85,6.52,-44.33)
}
// String-pull the shortest path over a 20 cm grid. No camera coordinate is set here.
export function clear(a,b){
 const n=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/.052)
 for(let i=1;i<=n;i++)if(!open(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n))return false
 return true
}
export function path(a,b){
 if(!open(b.x,b.z))return []
 if(clear(a,b))return [b]
 const key=(x,z)=>x+z*512
 const cell=(x,z,prev,cost)=>({x,z,prev,cost,f:cost+Math.hypot(x-5*b.x,z-5*b.z)})
 let q=[],costs=new Map()
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){
   let x=Math.round(5*a.x)+i,z=Math.round(5*a.z)+j
   if(clear(a,v(x/5,0,z/5)))q.push(cell(x,z,null,Math.hypot(x-5*a.x,z-5*a.z)))
 }
 while(q.length){
   let m=0;for(let i=1;i<q.length;i++)if(q[i].f<q[m].f)m=i
   let n=q[m];q[m]=q[q.length-1];q.pop()
   if((costs.get(key(n.x,n.z))??Infinity)<n.cost)continue
   if(Math.hypot(n.x-5*b.x,n.z-5*b.z)<1.5&&clear(v(n.x/5,0,n.z/5),b)){
     let full=[b],out=[],p=a
     for(;n;n=n.prev)full.unshift(v(n.x/5,0,n.z/5))
     for(let j=0;j<full.length;){let k=full.length-1;while(k>j&&!clear(p,full[k]))k--
       p=full[k];out.push(p);j=k+1}
     return out
   }
   for(let [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){
     let x=n.x+i,z=n.z+j,k=key(x,z),c=n.cost+1
     if(c>=(costs.get(k)??Infinity)||!open(x/5,z/5))continue
     costs.set(k,c);q.push(cell(x,z,n,c))
   }
 }
 return []
}
