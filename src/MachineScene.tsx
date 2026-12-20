import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei/core/Gltf.js";
import { Environment } from "@react-three/drei/core/Environment.js";
import { Lightformer } from "@react-three/drei/core/Lightformer.js";
import { OrbitControls } from "@react-three/drei/core/OrbitControls.js";
import { useMemo, useRef } from "react";
import { Group, MathUtils } from "three";

type Props = { robot: boolean; active: boolean; action: number };

function Machine({robot, action}: Props) {
  const {scene} = useGLTF(robot ? "/models/scout.glb" : "/models/chip.glb");
  const body = useRef<Group>(null!);
  const assembly = useMemo(() => {
    const model = scene.clone();
    const head = new Group();
    const shoulder = new Group();
    if (robot) {
      for (const part of [...model.children]) {
        if (/^(eye|head)_/.test(part.name)) head.add(part);
      }
      // Preserve the instanced arm's exported translation and rotation.
      shoulder.position.set(.844,-1.364,.04);
      model.add(head,shoulder);
      shoulder.attach(model.getObjectByName("arm1")!);
    }
    const layers=robot ? [] : model.children.map(part=>({
      part,rest:part.position.y,
      offset:part.name.startsWith("upper") ? .95:part.name.startsWith("middle") ? .21:
        part.name.startsWith("bottom")?-.89:-.28
    }));
    return {model, head, layers, eyes:head.children.filter(p => p.name.startsWith("eye_")),
      arm:shoulder, other:model.getObjectByName("arm0")};
  },[robot,scene]);
  useFrame(({clock,pointer},dt) => {
    const t=clock.elapsedTime;
    const {layers,head,arm,other,eyes} = assembly;
    const damp = (v:number,to:number) => MathUtils.damp(v,to,6,Math.min(.08,dt));
    const g=body.current;
    g.position.y=.084*Math.sin(t*1.7);
    if(robot && arm && other) {
      g.rotation.z=.042*Math.sin(t*1.3);
      g.rotation.y=-.3+.17*Math.sin(t*.65);
      head.rotation.y=damp(head.rotation.y,.45*pointer.x+.13*Math.sin(t));
      head.rotation.x=damp(head.rotation.x,-.31*pointer.y+.052*Math.sin(t*2));
      for (const eye of eyes) eye.scale.y=1-.94*Math.pow(Math.max(0,Math.cos(t*1.89)),130);
      const age=(performance.now()-action)/1000;
      const wave=action && age<2.5 ? Math.min(1,age*4,(2.5-age)*4) : 0;
      arm.rotation.z=wave*(1.67+.32*Math.sin(age*12))+.06*Math.sin(t*2);
      arm.position.z=.04+.19*wave;
      other.position.x=-.06*Math.cos(t*2.1);
    } else {
      g.rotation.x=.71+.13*Math.sin(t*.68);
      g.rotation.y=-.48+.48*Math.sin(t*.49);
      g.rotation.z=.07*Math.cos(t*.37);
      const spread=action===0 ? .55+.42*Math.sin(t*1.35):action>0?1:0;
      for(const {part,rest,offset} of layers) {
        part.position.y=damp(part.position.y,rest+offset*spread);
      }
    }
  });
  return <group ref={body}><primitive object={assembly.model} position-y={robot ? .52:0} /></group>;
}

export default function MachineScene(props: Props) {
  return <Canvas dpr={[1,1.6]} camera={{position:[0,0,8.7],fov:34}}
    gl={{alpha:true, antialias:true}} frameloop={props.active?"always":"never"}>
    <Environment frames={1} resolution={128}>
      <Lightformer target position={[0,5,3]} scale={[8,2]} intensity={4} />
      <Lightformer target position={[-4,2,2]} scale={[.7,5]} intensity={5} color="#76ceff"/>
      <Lightformer target position={[4,0,3]} scale={[1.2,6]} intensity={3} color="#b1aaff"/>
      <Lightformer target position={[0,-3,2]} scale={[6,1]} intensity={4} color={props.robot?"#0da5ff":"#9d50ff"}/>
    </Environment>
    <hemisphereLight args={["#e1edff","#3d5298",1.75]}/>
    <directionalLight position={[-3,5,4]} intensity={2.5}/>
    <directionalLight position={[2,2,-3]} intensity={6} color={props.robot?"#68d9ff":"#bf85ff"}/>
    <Machine {...props}/>
    <OrbitControls enableZoom={false} enablePan={false} enableDamping rotateSpeed={.62}
      minPolarAngle={.7} maxPolarAngle={2.42} />
  </Canvas>;
}
