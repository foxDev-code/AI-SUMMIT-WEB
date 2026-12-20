import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useMemo, useRef } from "react";
import { AdditiveBlending, Group, ShaderMaterial } from "three";
import { OrbitControls } from "@react-three/drei/core/OrbitControls.js";
import Exhibit from "./Exhibit";
// Latitude bands ripple around a common axis, then peel into orbital trails.
function Globe({ day }: { day: number }) {
  const material = useRef<ShaderMaterial>(null!);
  const root = useRef<Group>(null!);
  const positions = useMemo(() => {
    const data = [];
    for (let j = 0; j < 112; j++) {
      const lat = (Math.PI * (j + 0.5)) / 112;
      for (let i = 0; i < 310; i++) {
        const a = (Math.PI * 2 * i) / 310;
        const wave =
          Math.sin(3 * a + 6 * lat) + 0.5 * Math.cos(7 * a - 5 * lat);
        const r = 2.02 + 0.14 * wave * Math.sin(lat);
        const v = lat + 0.105 * wave * Math.sin(lat);
        data.push(
          r * Math.sin(v) * Math.cos(a),
          r * Math.cos(v),
          r * Math.sin(v) * Math.sin(a),
        );
      }
    }
    for (let i = 0; i < 4200; i++) {
      const a = 0.006 * i,
        r = 2.42 + i * 0.00026;
      data.push(
        r * Math.cos(a),
        0.12 * Math.sin(a * 2) + i * 0.00008,
        r * Math.sin(a),
      );
    }
    return new Float32Array(data);
  }, []);
  // Keep the orbital trails in place as the latitude bands rearrange.
  const shapes = useMemo(() => {
    const knot = positions.slice(), helix = positions.slice(), burst = positions.slice();
    for (let j = 0; j < 112; j++) {
      for (let i = 0; i < 310; i++) {
        const offset = 3 * (310 * j + i);
        const u = i * Math.PI / 155, v = j * Math.PI / 56;
        const r = 1.64 + .56 * Math.cos(v + 3 * u);
        knot.set([r * Math.cos(u), .56 * Math.sin(v + 3 * u) + .83 * Math.cos(3 * u), r * Math.sin(u)], offset);
        const angle = u * 1.65 + j % 2 * Math.PI + .26 * Math.cos(v);
        const span = .94 + .27 * Math.sin(v);
        helix.set([span * Math.cos(angle), (i - 155) / 66, span * Math.sin(angle)], offset);
        const ray = .43 + 1.87 * Math.pow((i + 1) / 310, .63);
        const a = j * 2.39996 + ray * .61, z = (j - 55.5) / 56;
        const width = ray * Math.sqrt(1 - z * z);
        burst.set([width * Math.cos(a), ray * z, width * Math.sin(a)], offset);
      }
    }
    return {knot, helix, burst, uniforms: {weights: {value: new Float32Array(3)}}};
  }, [positions]);
  useFrame(({ pointer, clock }, delta) => {
    const g = root.current,
      k = 1 - Math.exp(-5 * delta);
    const weights = material.current.uniforms.weights.value;
    for (let i = 0; i < 3; i++) weights[i] += (Number(day === i + 1) - weights[i]) * k;
    g.rotation.x += (0.32 + pointer.y * 0.65 - g.rotation.x) * k;
    g.rotation.y +=
      (clock.elapsedTime * 0.16 +
        pointer.x * 0.8 +
        scrollY * 0.0015 -
        g.rotation.y) *
      k;
    g.rotation.z = -0.36;
  });
  return (
    <group ref={root} rotation-order="ZXY">
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-knot" args={[shapes.knot, 3]} />
          <bufferAttribute attach="attributes-helix" args={[shapes.helix, 3]} />
          <bufferAttribute attach="attributes-burst" args={[shapes.burst, 3]} />
        </bufferGeometry>
        <shaderMaterial
          ref={material}
          uniforms={shapes.uniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          vertexShader={`
          attribute vec3 knot, helix, burst;
          uniform vec3 weights;
          varying float intensity;
          void main(){
            vec3 target=position+mat3(knot-position,helix-position,burst-position)*weights;
            vec4 p=modelViewMatrix*vec4(target,1.);
            intensity=smoothstep(-10.8,-6.1,p.z);
            gl_PointSize=1.2+1.6*intensity;
            gl_Position=projectionMatrix*p;
          }`}
          fragmentShader={`
          uniform vec3 weights;
          varying float intensity;
          void main(){
            float d=length(gl_PointCoord-.5);
            gl_FragColor=vec4(mix(mix(vec3(.25,.39,1.),vec3(1.,.37,.22),weights.y+weights.z),vec3(.83,.94,1.),intensity),(.18+.79*intensity)*(1.-smoothstep(.08,.5,d)));
          }`}
        />
      </points>
    </group>
  );
}
export default memo(function Scene({ index, day = 0 }: { index: number; day?: number }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 8.5], fov: 37 }}>
      {index === -1 ? (
        <Globe day={day} />
      ) : (
        <>
          <Exhibit key={index} index={index} />
          <OrbitControls
            key={"orbit" + index}
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.13}
            rotateSpeed={0.48}
            minPolarAngle={0.7}
            maxPolarAngle={2.35}
            minAzimuthAngle={-1.16}
            maxAzimuthAngle={1.16}
          />
        </>
      )}
    </Canvas>
  );
});
