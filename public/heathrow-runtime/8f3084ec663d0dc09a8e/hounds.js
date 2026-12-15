import * as T from './three.module.js'
import {workshop} from './workshop.js'
import {v,R,pi,tau,sin,cos,abs,min,max,polar} from './mesh.js'
import {rig} from './encounter.js'
export function kennel(group,p){
 const b=workshop(group,p)
 // Solid return blocks the sightline from the approach.
 for(let i=0;i<21;i++)b.post(-20.02,-13.11-i*.194,1.96+.045*sin(i*4),.202,.75)
 for(let y of [.33,1.51])b.rail(-19.9,y,-13,-19.9,-17.23,.14,.084)
 for(let z of [-17.15,-19.89,-22.42])b.post(-20.04,z,1.691,.19,1.13)
 for(let y of [.125,.327,1.57])b.rail(-20.04,y,-17.15,-20.04,-22.49,.119,.112,.91)
 b.fence(-20.04,-22.42,-24,-22.42,3,1.32)
 b.fence(-24,-22.42,-24,-15.39,4,1.35)
 b.fence(-24,-15.4,-20.1,-15.4,3,1.4)
 b.shed(-22.46,-21.04,2.93,1.96,1.41)
 b.tub(-20.68,-.014,-19.59,.284,.188,false)
 b.lathe('iron',v(-20.68,.159,-19.59),.256,.01,[[0,0],[.91,0]],[1.26,1.68,1.82])
 b.flush()
 return rig(group,b)
}
