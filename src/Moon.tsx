import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { MathUtils, ShaderMaterial, TextureLoader, Vector2 } from "three";

// Shade the sphere in the same pixel space as the original astronaut plate.
// The site applies its blue colour grade to the finished composite.
const fragment = `
varying vec2 screen;
uniform sampler2D plate;
uniform vec2 viewport;
uniform float time, spin, anchor;

float hash(vec3 p) {
  p=fract(p*vec3(.1031,.103,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float noise(vec3 p) {
  vec3 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec3 x=vec3(1.,0.,0.), y=x.yxz, z=x.zyx;
  return mix(mix(mix(hash(i),hash(i+x),f.x),mix(hash(i+y),hash(i+x+y),f.x),f.y),
             mix(mix(hash(i+z),hash(i+x+z),f.x),mix(hash(i+y+z),hash(i+x+y+z),f.x),f.y),f.z);
}
mat2 rotate2(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}

void main(){
  vec2 frame=vec2(830.,464.);
  vec2 crop=viewport/max(viewport.x/frame.x,viewport.y/frame.y);
  vec2 px=(frame-crop)*vec2(anchor,.5)+screen*crop;
  vec3 base=texture2D(plate,vec2(px.x/frame.x,1.-px.y/frame.y)).rgb;
  vec2 q=(px-vec2(625.,172.))/137.;
  float r=length(q);
  if(r<1.55 && px.y<262.){
    // Keep the helmet, backpack, left shoulder and foreground ridge in front.
    float sky=smoothstep(28.,31.,length(px-vec2(654.,152.)));
    sky*=1.-smoothstep(132.,139.,px.y)*smoothstep(642.,651.,px.x)*(1.-smoothstep(714.,747.,px.x));
    sky*=1.-smoothstep(158.,166.,px.y)*smoothstep(max(582.,628.-.55*(px.y-157.)),max(590.,636.-.55*(px.y-157.)),px.x);
    sky*=1.-smoothstep(212.,260.,px.y);
    vec3 hot=vec3(1.,.48,.12);
    if(r<1. && sky>.001){
      vec3 n=vec3(q,sqrt(max(0.,1.-r*r)));
      n.xy=rotate2(.34)*n.xy;
      n.xz=rotate2(spin+time*.195)*n.xz;
      vec3 p=n*3.4;
      float curl=noise(p+time*.12);
      p+=.43*vec3(curl,noise(p.zyx),curl+sin(time*.55)*.16);
      float gas=.53*noise(p)+.25*noise(p*2.2)+.13*noise(p*5.4)+.06*noise(p*12.)+.03*noise(p*29.);
      float veins=pow(1.-abs(gas-.55),24.);
      float light=smoothstep(.37,.82,gas);
      vec3 rock=vec3(.14,.04,.016)+hot*(.6*light+.48*veins*light+.55*pow(r,5.));
      rock+=vec3(1.,.7,.33)*pow(light,4.);
      base=mix(base,rock,sky*.89*(1.-smoothstep(.87,.993,r)));
    }
    vec2 sun=vec2(cos(time*.74),sin(time*.74));
    base+=sky*hot*exp(-abs(r-1.)*14.)*(.14+1.2*exp(-length(q-sun)*3.5));
    // Tilted orbit, occluded on the far side of the sphere.
    vec2 path=rotate2(.32+.08*sin(time*.36))*q;
    path.y/=.31;
    float phase=mod(time*.88+spin-atan(path.y,path.x)+6.283185,6.283185);
    float d=abs(length(path)-1.38);
    float visible=max(smoothstep(.99,1.01,r),step(0.,path.y));
    float arc=min(phase,6.283185-phase);
    float trail=exp(-phase*1.24)+exp(-(6.283185-phase)*35.);
    float core=exp(-d*96.)*(.16+trail)+exp(-d*18.)*trail*.42+3.*exp(-d*32.-arc*35.);
    base+=sky*visible*core*vec3(1.,.81,.53);
  }
  gl_FragColor=vec4(base,1.);
}`;

function Surface({turn}:{turn:RefObject<number>}) {
  const texture=useLoader(TextureLoader,"/edition/about.webp");
  const material=useRef<ShaderMaterial>(null!);
  const initial=useMemo(()=>({
    plate:{value:texture},viewport:{value:new Vector2()},time:{value:0},spin:{value:0},anchor:{value:.75}
  }),[texture]);
  useFrame(({size,pointer},delta)=>{
    const uniforms=material.current.uniforms;
    uniforms.viewport.value.set(size.width,size.height);
    uniforms.anchor.value=matchMedia("(max-width:52rem)").matches ? .85 : .75;
    uniforms.time.value+=Math.min(delta,.08);
    uniforms.spin.value=MathUtils.damp(uniforms.spin.value,turn.current+pointer.x*.35,6,delta);
  });
  return <mesh frustumCulled={false}>
    <planeGeometry args={[2,2]}/>
    <shaderMaterial ref={material} uniforms={initial} fragmentShader={fragment} vertexShader={`
      varying vec2 screen;
      void main(){screen=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}
    `}/>
  </mesh>;
}

export default function Moon(){
  const stage=useRef<HTMLDivElement>(null);
  const turn=useRef(0);
  const [active,show]=useState(true);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>show(entry.isIntersecting));
    observer.observe(stage.current!);
    return ()=>observer.disconnect();
  },[]);
  return <div className="lunar" ref={stage} aria-hidden="true"
    onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)}
    onPointerMove={e=>{
      if(e.currentTarget.hasPointerCapture(e.pointerId)) turn.current+=e.movementX*.013;
    }}>
    <Canvas dpr={1} frameloop={active?"always":"never"} gl={{antialias:false}}>
      <Surface turn={turn}/>
    </Canvas>
  </div>
}
