import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useMemo, useEffect, useRef } from "react";
import {
  ShaderMaterial,
  AdditiveBlending,
  DataTexture,
  LinearFilter,
  RedFormat,
  RepeatWrapping,
  Vector2,
} from "three";
import fragmentShader from "./horizon.glsl?raw";

type Input = {
  x: number;
  y: number;
  bank: number;
  pitch: number;
  held: boolean;
  boost: number;
};
const vertexShader =
  "varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}";
function Lens({
  input,
  still,
  newYear,
  started,
  journey,
}: {
  input: Input;
  still: boolean;
  newYear: boolean;
  started: number | null;
  journey: { current: number };
}) {
  const gas = useRef<ShaderMaterial>(null!),
    stars = useRef<ShaderMaterial>(null!);
  const uniforms = useMemo(() => {
    let seed = 2217;
    const raw = Uint8Array.from({ length: 256 * 256 }, () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      return seed >>> 24;
    });
    const dust = new DataTexture(raw, 256, 256, RedFormat);
    dust.wrapS = dust.wrapT = RepeatWrapping;
    dust.minFilter = dust.magFilter = LinearFilter;
    dust.needsUpdate = true;
    return {
      dust: { value: dust },
      clockTime: { value: 0 },
      aspect: { value: 1 },
      aim: { value: new Vector2() },
      bank: { value: 0 },
      pitch: { value: 0 },
      speed: { value: 0 },
      flight: { value: 0 },
      zoom: { value: 1 },
      dawn: { value: 0 },
    };
  }, []);
  useEffect(() => () => uniforms.dust.value.dispose(), [uniforms]);
  useFrame(({ size }, delta) => {
    const k = 1 - Math.exp(-delta * 6);
    const u = gas.current.uniforms;
    u.aspect.value = size.width / size.height;
    if (still) return;
    u.dawn.value += (Number(newYear) - u.dawn.value) * (1 - Math.exp(-delta * 3.2));
    u.clockTime.value += Math.min(0.055, delta);
    u.aim.value.x += (input.x - u.aim.value.x) * k;
    u.aim.value.y += (input.y - u.aim.value.y) * k;
    u.bank.value +=
      (input.bank +
        0.085 * input.x +
        0.028 * Math.sin(u.clockTime.value * 0.36) -
        u.bank.value) *
      k;
    u.pitch.value +=
      (input.pitch +
        0.056 * Math.min(1, Math.max(-1, input.y)) -
        u.pitch.value) *
      k;
    u.zoom.value += (1 + 0.19 * input.boost - u.zoom.value) * k;
    u.speed.value += Math.min(0.07, delta) * input.boost * 2;
    input.boost *= Math.exp(-delta * 1.65);
    // Entry continues from the current scroll position without a camera jump.
    const t =
      started === null ? 0 : Math.min(1, (performance.now() - started) / 1540);
    u.flight.value =
      journey.current + (1 - journey.current) * t * t * (3 - 2 * t);
    for (const name of ["flight", "clockTime", "bank", "speed", "zoom", "aim"])
      stars.current.uniforms[name].value = u[name].value;
  });
  const particles = useMemo(() => {
    const points = new Float32Array(3200 * 3);
    for (let i = 0; i < points.length; i += 3) {
      const a = Math.random() * Math.PI * 2,
        r = 0.35 + Math.random() * 6;
      points[i] = Math.cos(a) * r;
      points[i + 1] = Math.sin(a) * r;
      points[i + 2] = Math.random() * 36;
    }
    return points;
  }, []);
  return (
    <>
      <mesh renderOrder={-1} frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={gas}
          depthTest={false}
          depthWrite={false}
          uniforms={uniforms}
          fragmentShader={fragmentShader}
          vertexShader={vertexShader}
        />
      </mesh>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <shaderMaterial
          ref={stars}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          vertexShader={`uniform float flight,clockTime,bank,zoom,speed;uniform vec2 aim;varying float power;
 void main(){
 float rush=smoothstep(.07,.45,flight)*(1.-smoothstep(.54,.95,flight));
 float depth=mod(position.z-clockTime*.16-flight*86.-speed,36.)+.3;
 float a=bank*.24+flight*2.1+clockTime*.016;
 vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;
 p-=aim*.2;
 vec4 clip=projectionMatrix*vec4(p*zoom,-depth,1.);
 gl_Position=clip;
 float farFade=1.-smoothstep(27.,35.,depth);
 float shadow=smoothstep(.32,.59,length(clip.xy/clip.w-vec2(0.,.09)));
 power=farFade*mix(.03*shadow,1.,rush)*smoothstep(.35,2.,depth);
 gl_PointSize=clamp((15.+rush*18.)/depth,1.,5.);}`}
          fragmentShader={`varying float power;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.72,.86,1.,power*(1.-smoothstep(.0,.5,d)));}`}
        />
      </points>
    </>
  );
}
export default memo(function Cosmos({
  active = true,
  newYear = false,
  started = null,
  journey,
  still = false,
}: {
  active?: boolean;
  newYear?: boolean;
  started?: number | null;
  journey: { current: number };
  still?: boolean;
}) {
  const input = useRef<Input>({
    x: 0,
    y: 0,
    bank: 0,
    pitch: 0,
    held: false,
    boost: 0,
  }).current;
  function reset() {
    Object.assign(input, {
      bank: 0,
      pitch: 0,
      x: 0,
      y: 0,
      boost: 0,
      held: false,
    });
  }
  function point(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    input.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    input.y = 1 - ((e.clientY - rect.top) / rect.height) * 2;
    if (input.held) {
      input.bank += e.movementX * 0.006;
      input.pitch = Math.max(
        -0.066,
        Math.min(0.23, input.pitch + e.movementY * 0.002),
      );
    }
  }
  const drag = {
    onPointerMove: point,
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
      input.held = true;
      input.boost = 1;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerUp: () => (input.held = false),
    onPointerCancel: () => (input.held = false),
    onDoubleClick: reset,
  };

  return (
    <>
      <Canvas
        dpr={still ? 1 : Math.min(1, 1560 / window.innerWidth)}
        frameloop={still ? "demand" : active ? "always" : "never"}
        gl={{ alpha: false, antialias: false, preserveDrawingBuffer: still }}
        onCreated={({ gl }) => {
          const el = gl.domElement;
          el.closest(".cosmos")?.classList.add("ready");
          el.addEventListener("webglcontextlost", () =>
            el.closest(".cosmos")?.classList.remove("ready"),
          );
        }}
        {...drag}
        onPointerLeave={() => {
          input.x = input.y = 0;
          input.held = false;
        }}
      >
        <Lens newYear={newYear} input={input} still={still} started={started} journey={journey} />
      </Canvas>
    </>
  );
});
