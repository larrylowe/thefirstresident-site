import * as T from './three.module.js'
import {workshop,print,leaf} from './workshop.js'
import {v,pi,sin,cos} from './mesh.js'
export function arrival(g,p){
 const b=workshop(g,p)
 const plaster=document.createElement('canvas');plaster.width=plaster.height=256
 let paint=plaster.getContext('2d');paint.fillStyle='#b1ae9f';paint.fillRect(0,0,256,256)
 for(let m=0;m<16000;m++){paint.fillStyle=m%2?'#f8f6e31a':'#201f2315';paint.fillRect(Math.random()*256,Math.random()*256,1,1)}
 p.map('plaster',new T.CanvasTexture(plaster))
 for(let s of [-1,1]){
   b.grid('plaster',1,1,(u,t)=>v(s*3.18,t*4,-2.64+u*6),[.74,.77,.81])
   let end=s>0?1.46:.22
   b.rail(s*3.24,.14,-2.408,end,-2.408,.18,.07,.68)
   b.rail(s*3.24,2.89,-2.408,end,-2.408,.12,.07,.64)
   b.post(s*3.112,-2.39,3,.13,.68)
 }
 b.grid('plaster',1,1,(u,t)=>v(u*14-7,t*6,-2.91),.5)
 print(p,'notice','H E A T H R O W',['Put on the glasses','before entering.'],{wall:true})
 for(let x=-5;x<5;x+=.21)b.rail(x,.015,-4,x,5,.066,.209,.83,'split')
 b.rail(-.78,2.89,-2.408,1.62,-2.408,.12,.07,.64)
 for(let i=0;i<2;i++){
   let x=i?2.32:-1.67
   b.grid('plaster',1,1,(u,t)=>v(x+(u-.5)*(i?1.92:4.04),t*3.6,-2.46),[.81,.85,.9],(u,t)=>[u*5,t*4])
 }
 b.grid('plaster',1,1,(u,t)=>v(.34+u*1.02,2.26+t*1.4,-2.46),[.81,.85,.9])
 for(let x of [.328,1.405])b.post(x,-2.434,2.27,.106,.72)
 b.rail(.25,2.279,-2.44,1.51,-2.44,.112,.14,.73)
 for(let i=0;i<7;i++)b.board('oak',v(.449+i*.139,.032,-2.523),v(.449+i*.139,2.25,-2.523),.14,.105,.78,v(1),.001,2)
 for(let y of [.497,1.558])for(let x of [.65,1.084]){
   let h=y<1?.57:1.03
   for(let X of [x-.168,x+.168])b.post(X,-2.437,h,.038,.69,'oak',y-h/2)
   for(let Y of [y-h/2,y+h/2])b.rail(x-.19,Y,-2.437,x+.19,-2.437,.044,.042,.74)
 }
 b.blob('iron',v(1.20,1.03,-2.36),.049,.05,.061,1.96,24,16,.02)
 b.table(-.68,-.003,1.68,.76,.83,'split',.84)
 b.grid('notice',1,1,(u,t)=>v(-1.51+1.26*u,1.31+t*.615,-2.43))
 for(let y of [1.291,1.943])b.rail(-1.53,y,-2.415,-.224,-2.415,.027,.036,.32)
 for(let x of [-1.52,-.235])b.post(x,-2.416,.668,.025,.32,'split',1.28)
 b.cloth(-.5,.869,.034,.632,.42,'linen',[.38,.48,.61],.019)
 b.flush();const start=g.children.length
 for(let i of [-1,1]){
   let x=-.49+.082*i
   b.loop('iron',v(x,.942,.108),v(.072,0,0),v(0,.039,.015),.008,.51,52)
   b.blob('iron',v(x,.942,.108),.067,.039,.009,[.71,.94,1.22],32,20,.005)
   b.tube('iron',v(x+.073*i,.951,.112),v(x+.078*i,.925,-.104),.009,.009,.51)
   b.tube('iron',v(x+.078*i,.925,-.104),v(x+.058*i,.887,-.151),.009,.009,.56)
 }
 b.tube('iron',v(-.517,.947,.112),v(-.468,.947,.112),.009,.009,.47)
 b.blob('glow',v(-.335,.96,.128),.004,.004,.004,[.39,.82,.6])
 b.flush();g.userData.glasses=g.children.slice(start)
 b.post(-1.23,-.12,.534,.019,1.28,'iron',.859)
 b.lathe('iron',v(-1.23,.855,-.12),.151,.035,[[0,0],[1,0],[1,.46],[.4,1],[0,1]],1.17)
 b.lathe('linen',v(-1.23,1.313,-.12),.242,.302,[[1,0],[.79,1],[.75,1],[.96,0]],[1.72,1.43,.99])
 b.blob('glow',v(-1.23,1.36,-.12),.065,.082,.068,1.56)
 b.flush()
}
