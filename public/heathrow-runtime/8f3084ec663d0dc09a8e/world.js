import * as T from './three.module.js'
import {v} from './mesh.js'
import {field} from './field.js'
import {house,collar,iron} from './house.js'
import {land,agriculture} from './farm.js'
import {arrival} from './arrival.js'
import {yardCollar} from './plan.js'
import {compound,kennel,sewing} from './quarters.js'
import {residence} from './residence.js'
export function build(scene,p){
 const group=()=>{const g=new T.Group();scene.add(g);return g}
 const modern=group(),cotton=group(),close=group(),mid=group(),west=group(),north=group(),grounds=group()
 // Leave the field, cladding and pallet at their pass 05 registration.
 field(cotton,p.mat);house(close,p.mat)
 arrival(modern,p);land(grounds,p)
 const flies=agriculture(mid,p)
 const coarse=new T.Group(),fine=new T.Group()
 for(let o of [coarse,fine]){collar(o,p.mat,o===fine);o.position.copy(yardCollar).sub(iron);west.add(o)}
 fine.visible=false
 let yard=false,manor=false,dog=null,stage=-1
 function region(x,z,isNow,t,zoom,lunge,worn){
   modern.visible=isNow;modern.userData.glasses.forEach(o=>o.visible=!worn)
   if(!yard&&!isNow&&(x>2||z<1)){
     compound(west,p);dog=kennel(west,p);sewing(west,p);yard=true
   }
   if(!manor&&!isNow&&z< -5.5){residence(north,p);manor=true}
   cotton.visible=!isNow&&z> -20
   close.visible=!isNow&&z> -24
   grounds.visible=!isNow
   mid.visible=!isNow&&z> -37
   west.visible=!isNow&&z> -46
   north.visible=!isNow
   fine.visible=zoom;coarse.visible=!zoom
   if(!isNow){flies(t);dog?.(t,lunge)}
   let stamp=[isNow,yard,manor,Math.round(x/7),Math.round(z/7)].join()
   if(stage!==stamp){p.bake(x,z);stage=stamp}
 }
 return region
}
