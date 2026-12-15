import * as T from './three.module.js'
import {v} from './mesh.js'
const vs=`
attribute vec3 tint;
varying vec3 P,N,C;
varying vec2 st;
uniform float clock;
void main(){
 P=(modelMatrix*vec4(position,1.)).xyz;
 #ifdef BREEZE
 P.x+=.009*sin(1.41*clock+P.z*3.+P.x)*min(1.6,max(0.,P.y))*.8;
 #endif
 N=mat3(modelMatrix)*normal;st=uv;C=tint;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`
const fs=`
varying vec3 P,N,C;
varying vec2 st;
uniform sampler2D tex,shadow,earth,canopy;
uniform mat4 sunVP;
uniform vec3 sun,aim;
uniform float adapt,beam,macro,dusk,nowroom;
float shade(vec3 p){
 vec3 b=(sunVP*vec4(p,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(b.xy-.5),vec2(.497))))return .89;
 vec2 d=vec2(.000235,.00011);
 float z=b.z-.000135;
 return dot(vec4(step(z,texture2D(shadow,b.xy+d).r),step(z,texture2D(shadow,b.xy-d).r),
 step(z,texture2D(shadow,b.xy+vec2(d.y,-d.x)).r),step(z,texture2D(shadow,b.xy+vec2(-d.y,d.x)).r)),vec4(.25));
}
float fall(vec3 d){return 1./(1.+dot(d,d));}
float box(vec2 p,vec2 h){vec2 b=abs(p)-h;return max(b.x,b.y);}
void main(){
 vec4 t=texture2D(tex,st);
 #ifdef CUT
 if(t.a<.39)discard;
 #endif
 vec3 eye=cameraPosition-P;float dist=length(eye);vec3 V=eye/dist;
 vec3 n=normalize(N+vec3(1e-7));if(dot(n,V)<0.)n=-n;
 vec3 al=t.rgb*C;
 vec3 local=P;
 if(P.z< -10.8&&P.z> -15.6&&P.x< -5.)local-=vec3(-8.4,0.,-11.1);
 if(P.z< -24.85&&P.z> -29.4&&P.x< -7.)local-=vec3(-10.5,0.,-25.);
 vec2 room=local.xz+vec2(1.28,2.13);
 float inside=1.-smoothstep(-.08,.15,box(room,vec2(3.04,2.13)));
 inside*=1.-smoothstep(2.22,3.45,P.y);
 float door=fall((local-vec3(0,1.,.19))*vec3(.84,.76,.8));
 float win=fall((local-vec3(1.71,1.45,-2.3))*1.48)+fall((local-vec3(-2.85,1.35,.03))*1.6);
 if(P.z< -9.5&&P.z> -13.22&&P.x>5.5&&P.x<10.48&&P.y<.1)al*=vec3(.87,.75,.68);
 float sky=.65+.31*n.y;
 float occlusion=1.;
 #ifdef GROUND
 vec3 detail=texture2D(tex,st*2.32+sin(st.yx*3.)*.046).rgb;
 al=mix(al,detail,.42);
 float edge=abs(P.x+.15*sin(P.z*1.5))-.51+.34*(detail.r-.5);if(P.x>1.4&&P.z<3.)edge=-.1;
 al*=mix(vec3(1.08,1.07,1.),vec3(.63,.64,.45),smoothstep(.0,.72,edge)*smoothstep(.4,2.,P.z));
 al*=1.-.39*inside;
 occlusion*=.46+.54*smoothstep(0.,.57,abs(box(room,vec2(3.04,2.13)))+door*.38);
 occlusion*=.14+.86*smoothstep(-.06,.26,box(P.xz-vec2(-1.37,-3.4),vec2(1.1,.54)));
 occlusion*=.31+.69*smoothstep(-.12,.29,box(P.xz-vec2(.97,-2.23),vec2(.53,.34)));
 #endif
 #ifdef WOOD
 al*=.56+.44*smoothstep(.0,.54,P.y);
 al*=.87+.28*texture2D(earth,P.xy*.57+P.zy*.43).g;
 #endif
 #ifdef BUMP
 vec3 dx=dFdx(P),dy=dFdy(P),sx=cross(dy,n),sy=cross(n,dx);
 float det=dot(dx,sx);
 vec3 g=(sx*dFdx(t.g)+sy*dFdy(t.g))*sign(det)/max(abs(det),.000000001);
 n=normalize(n-g*min(BUMP,.69/(length(g)+.001)));
 #endif
 float direct=shade(P+n*.006);
 if(P.z< -35.&&P.z> -39.&&P.y>1.7)direct*=.74;
 #ifdef WOOD
 al*=mix(vec3(1.),vec3(.75,.66,.60),inside*.78);
 #endif
 float lam=max(0.,dot(n,sun));
 #ifdef LEAF
 lam=.45+.50*abs(dot(n,sun));sky=.8;
 #endif
 vec3 diff=vec3(.29,.36,.46)*sky+vec3(.068,.056,.037);
 vec3 indirect=vec3(.024,.017,.011)+vec3(.198,.169,.135)*door+vec3(.21,.227,.242)*win;
 indirect*=.51+.56*sky;
 vec3 pool=(P-vec3(-.77,.24,-3.51))*vec3(.91,2.8,1.24);
 indirect+=vec3(.081,.068,.049)*exp(-dot(pool,pool))*max(.16,n.y);
 indirect+=vec3(.12,.08,.047)*fall((P-vec3(-2.65,.95,-3.38))*1.7)*max(0.,dot(n,normalize(vec3(.84,.23,.4))));
 diff=mix(diff,indirect,inside)*occlusion;
 vec2 canopyUV=(P.xz+(6.8-P.y)*sun.xz/sun.y);
 float dapples=texture2D(canopy,canopyUV/vec2(17.,6.7)+.16,2.1).a;
 direct*=mix(1.,.22,smoothstep(.44,.94,dapples)*smoothstep(2.,6.,canopyUV.x));
 diff+=vec3(1.46,1.24,.98)*lam*direct;
 #ifdef WOOD
 float contact=length((P.xz-vec2(-14.52,-9.15))*vec2(.95,1.06));
 if(abs(P.y-.80)<.026&&P.x< -13.){
 diff*=(.15+.85*smoothstep(.077,.117,contact))*(.35+.65*smoothstep(.0,.018,abs(contact-.088)));
 diff+=macro*vec3(.15,.13,.11)*smoothstep(.092,.15,contact);
 float ring=length(P.xz-vec2(-14.463,-9.041));
 diff*=.13+.87*smoothstep(.003,.014,abs(ring-.032));
 }
 #endif
 float mansion=1.-smoothstep(-.06,.14,box(P.xz-vec2(6.,-44.5),vec2(8.,6.5)));
 vec3 night=mix(vec3(1.),vec3(.056,.089,.16),dusk);
 diff*=night;
 diff*=1.-mansion*.83;direct*=1.-mansion*.76;
 if(P.z< -36.){
   vec3 amber=vec3(1.,.56,.232);
   float pools=fall((P-vec3(10.01,1.36,-39.85))*1.65)+fall((P-vec3(5.,2.1,-41.))*1.36)
              +fall((P-vec3(11.8,1.94,-43.72))*1.45)+fall((P-vec3(2.32,1.76,-44.1))*1.3)
              +fall((P-vec3(6.17,5.35,-49.))*1.25)*.46;
   if(P.x<1.76&&P.z< -45.&&P.y<3.15){
       diff+=vec3(.17,.21,.26)*fall((P-vec3(-1.79,1.49,-46.49))*1.43);
       diff+=amber*.21*fall((P-vec3(.27,1.66,-45.19))*1.24);
    }
    diff+=amber*(pools*.63+.55*fall(P-vec3(6.,2.7,-37.2)))+vec3(.019,.022,.038)*mansion;
 }
 if(mansion>.01&&P.y>3.25&&P.z< -44.9){
    diff=vec3(.005,.009,.017)+vec3(.48,.217,.072)*(fall((P-vec3(5.67,4.45,-50.53))*2.26)+fall((P-vec3(11.08,4.48,-50.34))*2.18));
    direct=0.;
 }
 if(P.z< -18.)diff+=vec3(.91,.52,.21)*(.51*fall(P-vec3(-9.48,1.36,-27.85))+.96*fall(P-vec3(4.35,2.41,-30.))+.96*fall(P-vec3(7.65,2.41,-30.)));
 if(P.z< -10.)diff+=vec3(.8,.52,.25)*.38*fall(P-vec3(-9.6,1.4,-13.88));
 if(nowroom>.5)diff=vec3(.18,.23,.28)+vec3(1.,.82,.61)*fall((P-vec3(-.88,2.27,.05))*.63)+vec3(.58,.63,.8)*fall(P-vec3(1.1,2.08,-1.9));
 vec3 H=normalize(V+sun);
 float shine=pow(max(dot(n,H),0.),32.)*.042*direct*lam;
 float ang=dot(-V,aim);
 float torch=beam*(.86*smoothstep(.916,.997,ang)+.16*smoothstep(.77,.99,ang))*(.18+.82*max(0.,dot(n,V)))*3.65/(1.05+dist*dist);
 diff+=vec3(1.,.935,.81)*torch;
 #ifdef METAL
 vec3 refl=reflect(-V,n);
 float rough=smoothstep(.2,.52,t.r);
 float spec=pow(max(0.,dot(n,H)),56.)*direct;
 float catchlight=pow(max(0.,dot(refl,normalize(vec3(.64,.42,-.35)))),14.);
 shine=(spec*.4+(.07+.18*macro)*catchlight+pow(max(0.,dot(n,V)),72.)*torch*.16)*(1.-.88*rough);
 al*=.71;
 diff*=.69;
 diff+=macro*vec3(.11,.081,.055);
 float strip=pow(max(0.,dot(refl,normalize(vec3(-.65,.59,.28)))),18.);
 shine+=macro*(.47*strip+.067*pow(1.-max(dot(n,V),.0),3.)+.18*pow(max(0.,refl.y),16.))*(1.-rough*.73);
 diff+=vec3(.074,.082,.10)*smoothstep(.15,.9,refl.y);
 #endif
 #ifdef FUR
 al*=vec3(.83,.74,.62)*(.85+.31*texture2D(earth,P.xy*6.72+P.zy*1.91).r);
 diff*=.41+.45*smoothstep(.05,1.,P.y);
 #endif
 #ifdef LINT
 al=clamp(al*1.33,0.,1.08);
 diff=.47*diff+vec3(.276,.269,.248)*(1.-inside)+.15*pow(1.-max(dot(n,V),0.),3.);
 shine=0.;
 #endif
 #ifdef FAR
 diff=vec3(1.07,1.05,.98)*night;
 #endif
 #ifdef GLOW
 diff=vec3(4.,2.8,1.36);if(P.z< -37.8&&P.z> -37.97)diff*=.38+.295*sin(P.x*4.4+P.y)*sin(P.y*1.05+P.x*.63)+.34*st.y;
 #endif
 #ifdef WOOD
 float streaks=texture2D(tex,st*vec2(1.72,3.17)+.028*sin(st.yx*6.)).g;
 float wear=smoothstep(.14,.65,streaks);
 al*=.80+.33*wear;
 float angle=1.-abs(dot(n,V));
 shine+=pow(angle,3.)*(.008+.024*wear)*(.09+direct);
 if(mansion>.5&&P.y<3.2)shine+=.087*pow(max(dot(reflect(-V,n),normalize(vec3(-.38,.46,.85))),0.),28.)*wear;
 #endif
 #ifdef CLOTH
 diff*=.86+.22*texture2D(earth,P.xy*3.+P.zy*2.).g;
 diff+=.079*pow(1.-abs(dot(n,V)),3.);
 #endif
 #ifdef WALL
 vec3 patina=texture2D(earth,P.xy*.74+P.zy*.59).rgb;
 al*=mix(vec3(.64,.62,.58),vec3(1.18),smoothstep(.09,.61,patina.g));
 al*=.69+.31*smoothstep(.0,.93,mod(P.y,3.17));
 #endif
 if(P.z< -45.&&P.x<1.8&&P.y<3.1){
    vec3 L=vec3(-.203,.92,-48.328)-P;
    diff+=vec3(1.,.535,.217)*.82*fall(L*3.7)*(.28+.86*max(0.,dot(n,normalize(L))));
 }
 if(P.z< -10.&&P.z> -30.&&P.y<.08){
    float grit=texture2D(earth,P.xz*1.73).g;
    al*=.73+.52*grit;
    if(P.x< -19.6&&P.z< -14.&&P.z> -23.){
       float damp=smoothstep(.23,.56,texture2D(earth,P.xz*.21).r);
       al*=vec3(.78,.711,.66)*(.92-.49*damp);
       shine+=.083*damp*pow(1.-abs(dot(n,V)),2.);
    }
 }
 if(P.y<3.17&&P.z< -38.&&mansion>.5){
    float edge=min(abs(P.z+44.97),abs(P.z+42.64));
    if(P.y<.2)diff*=.4+.6*smoothstep(.0,.42,edge);
    diff+=vec3(.56,.22,.063)*fall((P-vec3(9.36,1.15,-39.62))*2.2);
 }
 vec3 col=(al*al*diff+vec3(shine)*(1.-.69*dusk))*adapt;
 float fog=1.-exp(-.00018*max(0.,dist-3.)*max(0.,dist-3.));
 col=mix(col,vec3(.42,.52,.66)*adapt*night,fog*.61);
 // Shoulder above diffuse white, lifted toe for a readable shadow floor.
 col=max(col,vec3(0.));
 col=(col*(2.18*col+.24))/(col*(2.06*col+.78)+.154);
 col=pow(col,vec3(.52));
 gl_FragColor=vec4(col,1.);
}`
export async function lighting(renderer,scene){
 const L=new T.TextureLoader(),maps={}
 await Promise.all('oak split clay earth iron leaf boll flax sprig grove crown bark fiber cotton hull'.split(' ').map(async name=>{
   let t=maps[name]=await L.loadAsync('maps/'+name+'.webp')
   t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.anisotropy=4
 }))
 const size=Math.min(4096,renderer.capabilities.maxTextureSize)
 const target=new T.WebGLRenderTarget(size,size,{depthTexture:new T.DepthTexture(size,size,T.UnsignedIntType)})
 const light=new T.OrthographicCamera(-10,10,10,-10,.3,48),center=v(0,0,3.5),sun=v(.94,.546,.465).normalize()
 light.position.copy(center).addScaledVector(sun,23);light.lookAt(center);light.updateMatrixWorld()
 const uniform={dusk:0,nowroom:0,sun,aim:v(),adapt:1,beam:0,clock:0,macro:0,shadow:target.depthTexture,
   sunVP:new T.Matrix4().multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse),earth:maps.earth,canopy:maps.crown}
 for(let k in uniform)uniform[k]={value:uniform[k]}
 const mat={}
 function make(name,tex,defines={}){
   mat[name]=new T.ShaderMaterial({uniforms:{...uniform,tex:{value:maps[tex]}},defines,side:T.DoubleSide,vertexShader:vs,fragmentShader:fs})
 }
 for(const k of ['oak','split','clay','bark'])make(k,k,{BUMP:'0.004',WOOD:1})
 make('dirt','earth',{BUMP:'0.009',GROUND:1});make('dust','earth',{BUMP:'0.005'})
 make('iron','iron',{BUMP:'0.00051',METAL:1});make('linen','flax',{BUMP:'0.0016',CLOTH:1})
 make('earth','earth',{BUMP:'0.009'});make('glow','fiber',{GLOW:1});make('stone','clay',{BUMP:'0.008'})
 make('flock','fiber',{BUMP:'0.00027',FUR:1});make('lint','fiber',{LINT:1});make('twig','oak');make('grass','leaf',{LEAF:1,BREEZE:1})
 for(let k of ['leaf','sprig','boll','cotton','hull'])make(k,k,{CUT:1,LEAF:1,BREEZE:1})
 for(let k of ['crown','grove'])make(k,k,{CUT:1,FAR:1,BREEZE:1})
 const depth=new Map()
 function bake(x=0,z=3.5){
   center.set(x,0,z);light.position.copy(center).addScaledVector(sun,23);light.lookAt(center);light.updateMatrixWorld();uniform.sunVP.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
   let temp=[],hidden=[]
   scene.traverse(o=>{if(!o.isMesh||!o.material.uniforms?.tex)return;if(o.name==='crown'||o.name==='grove'){hidden.push(o);o.visible=false;return}
     let m=o.material
     if(!depth.has(m))depth.set(m,new T.MeshBasicMaterial({side:T.DoubleSide,map:m.defines.CUT?m.uniforms.tex.value:null,alphaTest:.43,colorWrite:false}))
     temp.push([o,m]);o.material=depth.get(m)
   })
   renderer.setRenderTarget(target);renderer.render(scene,light);renderer.setRenderTarget(null)
   for(let [o,m] of temp)o.material=m; for(let o of hidden)o.visible=true
 }
 return {mat,uniform,bake,make,map:(name,texture)=>{maps[name]=texture;make(name,name,name==='plaster'?{WALL:1}:{})}}
}
