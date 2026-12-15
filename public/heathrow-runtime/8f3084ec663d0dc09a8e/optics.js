import * as T from './three.module.js'
// View-space contact shading and depth-aware focus. Never reframes the walk.
export function optics(renderer,scene,camera){
 const s=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const target=new T.WebGLRenderTarget(1,1,{samples:2,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
 const uniforms={depth:{value:target.depthTexture},beauty:{value:target.texture},inverse:{value:camera.projectionMatrixInverse},px:{value:new T.Vector2()},focus:{value:0}}
 s.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,
 vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 uniform sampler2D depth,beauty;
 uniform mat4 inverse;
 uniform vec2 px;
 uniform float focus;
 varying vec2 st;
 vec3 positionAt(vec2 uv){
   vec4 p=inverse*vec4(uv*2.-1.,texture2D(depth,uv).r*2.-1.,1.);
   return p.xyz/p.w;
 }
 void main(){
   vec3 P=positionAt(st),N=normalize(cross(dFdx(P),dFdy(P)));
   float d=max(.02,-P.z),r=min(.26,d*.23);
   float angle=6.28*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
   vec2 v=vec2(cos(angle),sin(angle));
   vec3 col=texture2D(beauty,st).rgb;
   float occ=0.,weight=1.,blur=focus==0.?0.:smoothstep(.27,1.12,abs(d-focus)/focus);
   for(int i=0;i<18;i++){
     v=mat2(-.737,.676,-.676,-.737)*v;
     float f=(float(i)+.8)/18.;
     vec2 o=px*v;
     vec3 q=positionAt(st+o*(2.+f*f*min(124.,.76*r/(px.y*d))))-P;
     float l=length(q);
     occ+=max(0.,dot(q,N)/max(.00001,l)-.135)*max(0.,1.-l/r);
     if(blur>.01){
       vec2 coord=st+o*sqrt(f)*blur*14.;
       float k=smoothstep(.09,.29,abs(-positionAt(coord).z-focus)/focus);
       col+=texture2D(beauty,coord).rgb*k;weight+=k;
     }
   }
   col/=weight;
   col*=1.-min(.71,occ*.093);
   col*=1.-.24*dot(st-.5,st-.5);
   gl_FragColor=vec4(col,1.);
 }` })))
 return selected=>{
    let w=renderer.domElement.width,h=renderer.domElement.height
    if(w!==target.width||h!==target.height){target.setSize(w,h);uniforms.px.value.set(1/w,1/h)}
    uniforms.focus.value=selected>0?selected:0
    renderer.setRenderTarget(target);renderer.render(scene,camera)
    let stats={...renderer.info.render}
    renderer.setRenderTarget(null);renderer.render(s,c)
    return stats
 }
}
