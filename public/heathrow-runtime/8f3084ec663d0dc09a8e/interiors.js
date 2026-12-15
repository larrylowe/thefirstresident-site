import {workshop,print,leaf} from './workshop.js'
import {v,pi,tau,R,sin,cos,abs,polar,min,max} from './mesh.js'
export function interiors(group,p){
 const b=workshop(group,p),{rail,post,tube,blob,board,grid,lathe,loop}=b
 const gold=[2.61,1.83,.85],brass=[2.11,1.49,.64]
 function stack(x,y,z,w,h,d,c){
   rail(x-w/2,y+.009,z,x+w/2,z,.018,d,c,'split')
   rail(x-w/2+.009,y+h/2,z,x+w/2-.009,z,h-.021,d-.024,1.24,'linen')
   rail(x-w/2,y+h-.006,z,x+w/2,z,.014,d,c,'split')
   rail(x-w/2,y+h/2,z-d/2,x+w/2,z-d/2,h,.029,c,'split')
 }
 function openBook(x,y,z,w,d,l,r){
   for(let s of [-1,1]){
      let X=x+s*w/4
      stack(X,y-.064,z,w/2,.067,d,.61)
      leaf(b,s<0?r:l,X,y+.014,z,w*.479,d*.951,pi,-s)
   }
 }
 print(p,'accountLeft','Heathrow',['Day Book   •   Autumn','','Cotton received','At the beam   —   see weights','','Meal & fish','At the store   —   see issues','','Reconstruction'])
 print(p,'accountRight','Household',['Return from the overseer','','Field labour   /   daily tally','Absences   /   weekly return','','Valuation   /   inventory','Transfers   /   sale account','','Reconstruction'])
 print(p,'farmLetter','Farm Report',['William Pearce','to George Washington','','Mount Vernon, Virginia','19 November 1796','','“By Sickness: Pascall 4 days”','','Transcribed excerpt'])
 print(p,'suitA','Pleasant Suit',['The Farmer’s Accountant','and Instructions for Overseers','','Richmond','1828','','Reading copy','Selected passage'])
 print(p,'suitB','Movement',['An instruction concerning','permission to travel','','“without a written pass”','','Pleasant Suit, 1828','','Excerpt in modern type'])
 // The visitor stands north of the desk. Source records and story ledger stay separate.
 b.table(10.57,-39.934,3.076,1.067,.846,'split',.97)
 for(let x of [9.13,11.99]){
   for(let j=0;j<3;j++){
     let y=.26+j*.176
     rail(x-.162,y,-40.4,x+.162,-40.4,.155,.12,.74,'oak')
     blob('iron',v(x,y,-40.48),.032,.026,.031,gold)
   }
 }
 openBook(10.54,.914,-39.89,.732,.497,'accountLeft','accountRight')
 leaf(b,'farmLetter',9.82,.881,-39.91,.46,.557,pi+.13)
 openBook(11.28,.92,-39.86,.579,.398,'suitA','suitB')
 b.lamp(9.36,.871,-39.62,1.24)
 stack(11.806,.879,-40.04,.319,.082,.379,.52)
 stack(11.837,.963,-40.05,.341,.061,.396,.76)
 b.vessel(10.049,.865,-39.56,.058,'iron',[.72,.56,.51])
 tube('linen',v(10.048,.94,-39.55),v(10.225,1.282,-39.51),.004,.001,1.82)
 for(let j=0;j<57;j++){
   let t=j/57
   for(let s of [-1,1]){
     const q=sin(pi*t)**.72*R(.87,1.13),a=v(10.08+.145*t,1.003+.276*t,-39.541+.031*t)
     tube('linen',a,a.clone().add(v((.021+s*.031)*q,(.036-s*.014)*q,-.007*s)),.0037,.0017,j%9===0?.89:1.53,5)
   }
 }
 // Fine leaves under the raised sheets, and an embossed border on the desk.
 for(let j=0;j<13;j++){
   let X=10.54+R(-.006,.006)
   const z=-39.891+R(-.002,.002),y=.918+j*.00052
   board('linen',v(X-.355,y,z),v(X+.355,y,z),.00053,.483+R(-.003,.001),R(.72,1.39),v(0,1),.00008,7)
 }
 for(let z of [-40.447,-40.416])rail(9.072,.87,z,12.074,z,.006,.006,brass,'iron')
 for(let i=0;i<13;i++){
   const P=polar(i,R(.014,.098),.904+R(-.011,.029)).add(v(10.978,0,-40.249))
   blob('lint',P,.031,.033,.034,1.18,13,9,.093)
   tube('twig',P.clone().add(v(0,-.025,0)),v(11.134,.87,-40.329),.004,.003,.65)
 }
 // A sand shaker and sealing tools alongside the writing materials.
 lathe('iron',v(10.09,.87,-40.246),.039,.107,[[0,0],[1,0],[1,.13],[.67,.26],[.61,.78],[.95,.88],[.85,1],[0,1]],brass)
 for(let i=0;i<8;i++)blob('iron',polar(i*.79,.019,.977).add(v(10.09,0,-40.246)),.0023,.001,.0023,.31,6,4)
 for(let j=0;j<3;j++)leaf(b,'farmLetter',9.824+j*.025,.859+.004*j,-39.931,.44,.55,-.078*j+pi)
 lathe('iron',v(11.511,.851,-40.248),.039,.115,[[.01,0],[1,0],[1,.14],[.48,.2],[.34,.57],[.76,.83],[.61,.96],[.01,1]],gold)
 for(let x of [10.289,10.944]){
   lathe('oak',v(x,1.48,-38.653),.052,.109,[[1,0],[.56,.21],[.94,.55],[.71,.86],[0,1]],.8)
 }
 // Chair with a curved back, seat and nailheads.
 b.table(10.61,-38.881,.67,.544,.54,'split',.71)
 for(let x of [10.297,10.939])post(x,-38.659,1.36,.063,.74)
 grid('split',32,15,(u,t)=>v(10.279+.67*u,.61+t*(.704+.073*sin(pi*u)),-38.672+.078*sin(pi*u)),[.49,.305,.22])
 for(let j=0;j<17;j++)blob('iron',v(10.304+.04*j,1.284+.069*sin(pi*j/16),-38.706+.069*sin(pi*j/16)),.009,.009,.013,brass,8,5)
 b.flush()
 // Continuous book cases with individually bound volumes and brass bands.
 for(let x of [8.18,13.54]){
   const sign=x<10?1:-1
   for(let j=0;j<9;j++)rail(x-.192*sign,.297+.311*j,-42.48,x-.192*sign,-38.16,.316,.071,.38,'split')
   for(let y=.218;y<3.13;y+=.418)rail(x,y,-42.46,x,-38.21,.053,.52,.65,'split')
   for(let z=-42.44;z< -38.15;z+=1.037)post(x,z,3.033,.132,.78,'split',.12)
   for(let j=0;j<6;j++){
    let Y=.254+.418*j
    for(let z=-42.38;z< -38.38;){
      let d=R(.056,.119),h=R(.23,.361),X=x+.153*sign+R(-.031,.023)
      if(j===2&&z> -40.3&&z< -39.4){z+=.906;continue}
      const col=[[.91,.47,.37],[.45,.39,.32],[.61,.32,.19],[.26,.41,.34],[.91,.73,.49]][Math.floor(R(0,5))]
      grid('split',7,1,(u,t)=>v(X+sign*.026*sin(pi*u),Y+h*t,z+u*d),col,(u,t)=>[t*.42,u*.25])
      rail(X-.11*sign,Y+h*.5,z+d*.5,X,z+d*.5,h,d,.49,'split')
      for(let y of [.16,.66,.86])tube('iron',v(X+.023*sign,Y+y*h,z+.004),v(X+.023*sign,Y+y*h,z+d-.004),.003,.003,gold,5)
      z+=d+.006
    }
   }
 }
 for(let j=0;j<9;j++){
   const x=8.56+j*.494
   for(let y of [.39,1.61])rail(x,y,-38.671,x+.418,-38.671,.067,.043,.89,'oak')
   for(let X of [x,x+.418])post(X,-38.671,1.22,.043,.91,'oak',.39)
 }
 for(let i=0;i<4;i++)rail(8.45,.572+i*.37,-38.45,12.98,-38.45,.355,.36,.69,'split')
 for(let x of [8.59,9.56,11.48,12.68])post(x,-38.69,1.722,.103,.75)
 for(let i=0;i<7;i++)stack(8.97,1.884+i*.073,-38.51,.365,.071,.277,R(.35,1.11))
 // Turned candlesticks and an armillary sphere.
 for(let x of [9.69,11.539]){
   lathe('iron',v(x,1.877,-38.52),.114,.318,[[.01,0],[1,0],[1,.08],[.24,.24],[.16,.73],[.57,.84],[.56,1]],gold)
   tube('linen',v(x,2.19,-38.52),v(x,2.41,-38.52),.027,.025,1.72,14)
   blob('glow',v(x,2.448,-38.52),.015,.042,.017,[1.31,.81,.35])
 }
 for(let i=0;i<5;i++)loop('iron',v(11.98,2.181,-38.5),polar(i*.56,.244),v(0,.241,.02),.009,gold,39)
 b.flush()
 // Interior trim follows the edge of the service room window.
 for(let z of [-49.97,-48.28,-47.19,-45.84])post(-1.948,z,2.95,.071,.72,'split',.14)
 for(let y of [.216,.32,2.91,3.01])rail(-1.936,y,-50,-1.936,-45,.098,.074,.66)
 for(let j=0;j<10;j++)rail(-1.959,.422+j*.251,-49.964,-1.959,-47.18,.247,.03,R(.57,.78),'split')
 for(let x of [-1.878,.37,1.632])post(x,-49.976,2.94,.091,.71,'split',.16)
 for(let y of [.21,2.93])rail(-1.924,y,-49.964,1.728,-49.964,.148,.055,.68)
 // Lessons off the service passage, clear of the approach to the basin.
 b.table(.204,-48.12,.981,.601,.76,'split',.81)
 print(p,'epistle','Ephesians VI',['5   Servants, be obedient','to them that are your','masters according to the','flesh, with fear and','trembling, in singleness','of your heart, as unto','Christ;','','Selected readings'])
 print(p,'epistleB','Ephesians VI',['6   Not with eyeservice,','as menpleasers; but as','the servants of Christ,','doing the will of God','from the heart;','','','Selected readings'])
 print(p,'primer','First Lessons',['A   B   C   D   E   F   G','H   I   J   K   L   M   N','O   P   Q   R   S   T','U   V   W   X   Y   Z','','a   e   i   o   u','','an     at     it     in','sun     pen     hand'])
 print(p,'practice','Letters',['A    a     B    b','C    c     D    d','','E    e     F    f','G    g     H    h','','I     i      J     j','K    k     L     l'])
 for(let [x,z,w,d,m,k] of [[.033,-48.091,.369,.26,'epistle','epistleB'],[.431,-48.205,.326,.204,'primer','practice']]){
   board('split',v(x-w*.52,.773,z),v(x+w*.52,.773,z),.014,d+.017,.51,v(0,1),.001)
   for(let i=0;i<11;i++){
     let D=d+R(-.004,.003),Y=.782+i*.0022
     board('linen',v(x-w*.502,Y,z),v(x+w*.502,Y,z),.0021,D,R(.77,1.3),v(0,1),.00021)
   }
   leaf(b,m,x-w*.249,.808,z,w*.491,d,0,1)
   leaf(b,k,x+w*.249,.808,z,w*.491,d,0,-1)
 }
 board('iron',v(.305,.778,-47.999),v(.587,.778,-47.999),.014,.135,.59,v(0,1),.0003)
 for(let z of [-48.074,-47.927])rail(.291,.782,z,.607,z,.023,.014,.81)
 for(let x of [.299,.598])rail(x,.782,-48.075,x,-47.924,.022,.013,.97)
 tube('linen',v(.487,.792,-47.97),v(.55,.792,-48.024),.005,.005,1.67,10)
 b.lamp(-.204,.77,-48.328,.643)
 b.flush()
 // Charlotte's small rear room. Rope lattice remains visible below the twisted cover.
 for(let x of [-1.42,-.508])for(let z of [-49.36,-47.42])post(x,z,.662,.082,.76,'split',.12)
 for(let x of [-1.42,-.508])rail(x,.497,-49.36,x,-47.42,.116,.074,.91)
 for(let z of [-49.36,-47.42])rail(-1.42,.502,z,-.508,z,.114,.072,.77)
 for(let j=0;j<24;j++)tube('linen',v(-1.421,.486,-49.32+j*.08),v(-.491,.486,-49.32+j*.08),.009,.009,.98)
 for(let j=0;j<11;j++)tube('linen',v(-1.37+j*.08,.484,-49.32),v(-1.37+j*.08,.484,-47.44),.009,.009,1.17)
 b.cloth(-.963,.493,-48.39,.798,1.843,'linen',[.94,.97,.92],.134,.5)
 b.cloth(-.965,.57,-49.081,.73,.424,'linen',[1.13,1.07,.87],.162,2)
 grid('linen',58,84,(u,t)=>v(-1.42+.994*u+.046*sin(9*t),.584+.087*sin(u*pi)+.036*cos(19*u+t*7)+.052*sin(t*9+u*6)-.098*abs(2*u-1)**6,-48.81+1.305*t+.168*sin(4.2*u+.45)+.032*sin(19*u)),[.79,.824,.814],(x,y)=>[x*2,y*2.8])
 b.table(1.097,-49.487,.976,.586,.86)
 lathe('clay',v(1.032,.879,-49.407),.204,.143,[[0,0],[.58,.03],[1,1],[.88,.98],[.64,.41],[.01,.27]],[1.11,1.26,1.38])
 b.vessel(1.422,.883,-49.536,.11,'clay',[1.1,1.14,1.22])
 b.table(.029,-49.613,.41,.39,.51)
 for(let x of [-.142,.188])post(x,-49.775,.87,.038,.85,'split',.11)
 for(let y of [.763,.909])rail(-.171,y,-49.764,.239,-49.764,.063,.039)
 tube('split',v(1.767,1.51,-46.422),v(1.553,1.54,-46.422),.017,.022)
 grid('linen',69,63,(u,t)=>v(1.559-.061*sin(14*u+t*3)-.024*sin(37*u),1.513-1.057*t+.051*cos(8*u)*t,-46.449+(.114+.521*t)*(u-.5)+.027*cos(t*8)),(u,t)=>[.66,.71,.67].map(c=>c*(1+.24*sin(32*u+2*t))),(u,t)=>[u,t*2.8])
 for(let y of [.927,2.149])rail(-1.939,y,-47.18,-1.939,-45.84,.097,.173,.719)
 for(let z of [-47.13,-46.51,-45.886])post(-1.953,z,1.18,.081,.693,'split',.951)
 rail(-1.96,1.439,-47.09,-1.96,-45.9,.063,.064,.62)
 tube('iron',v(-1.911,1.43,-46.601),v(-1.878,1.487,-46.542),.012,.013,1.58)
 for(let i=0;i<144;i++){
   let x=-4.51-(i%12)*.929,z=-42.15-Math.floor(i/12)*.645
   b.card('sprig',v(x,.58,z),polar(i+1,1.33),v(0,1.46,0),1.27)
   b.card('cotton',v(x+.16,1.03,z),polar(0,.16),v(0,.126,0),1.39)
 }
 b.flush()
}
