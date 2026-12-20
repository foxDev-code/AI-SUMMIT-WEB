import { useRef, useState, useLayoutEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei/core/RoundedBox.js";
import { Environment } from "@react-three/drei/core/Environment.js";
import { Lightformer } from "@react-three/drei/core/Lightformer.js";
import { DoubleSide, Group } from "three";

type XYZ = [number, number, number];
const shell = "#e8f1ff",
  ink = "#0f1630",
  edge = "#879abb",
  blue = "#537cff",
  ice = "#97edff",
  gold = "#c392ff";
function Plate({
  at,
  size,
  color = shell,
  r = 0.06,
}: {
  at: XYZ;
  size: XYZ;
  color?: string;
  r?: number;
}) {
  return (
    <RoundedBox
      position={at}
      args={size}
      radius={Math.min(r, ...size.map((v) => v / 2))}
      smoothness={2}
    >
      <meshStandardMaterial color={color} metalness={0.73} roughness={0.19} />
    </RoundedBox>
  );
}
function Dot({
  at,
  color = ice,
  r = 0.065,
}: {
  at: XYZ;
  color?: string;
  r?: number;
}) {
  return (
    <mesh position={at}>
      <sphereGeometry args={[r, 14, 10]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.46}
      />
    </mesh>
  );
}
function Wire({ a, b, color = edge }: { a: XYZ; b: XYZ; color?: string }) {
  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array([...a, ...b]), 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial color={color} />
    </lineSegments>
  );
}

function Retrieval() {
  const packets = useRef<Group>(null!);
  useFrame(({ clock }) => {
    packets.current.children.forEach((p, i) => {
      const u = (clock.elapsedTime * 0.46 + i * 0.33) % 1;
      p.position.set(
        -1.32 + u * 2.6,
        (i - 1) * 1.33 * Math.max(0, 1 - 2 * u),
        0.26 + Math.sin(u * Math.PI) * 0.26,
      );
    });
  });
  return (
    <group>
      {[-1, 0, 1].map((i) => (
        <group key={i}>
          <group position={[-1.68, i * 1.33, 0]} rotation={[0, 0.18, 0]}>
            <Plate
              at={[0, 0, 0]}
              size={[1.05, 1.08, 0.12]}
              color={i === 0 ? blue : shell}
            />
            {Array.from({ length: 4 }, (_, j) => (
              <Plate
                key={j}
                at={[j === 3 ? -0.14 : 0, 0.26 - 0.16 * j, 0.07]}
                size={[j === 3 ? 0.39 : 0.68, 0.057, 0.03]}
                color={i === 0 ? ice : ink}
              />
            ))}
          </group>
          <Wire a={[-1.32, i * 1.33, 0.26]} b={[0, 0, 0.52]} color={ice} />
        </group>
      ))}
      <Wire a={[0, 0, 0.52]} b={[1.28, 0, 0.26]} color={ice} />
      <group ref={packets}>
        {[0, 1, 2].map((i) => (
          <Dot key={i} at={[0, 0, 0]} r={0.088} />
        ))}
      </group>
      <group rotation={[0.33, 0.6, 0.18]}>
        <Plate at={[0, 0, 0]} size={[0.9, 0.9, 0.9]} color={blue} r={0.13} />
        {[-1, 0, 1].map((i) => (
          <Plate
            key={i}
            at={[0, i * 0.17, 0.46]}
            size={[0.44, 0.065, 0.04]}
            color={ice}
          />
        ))}
      </group>
      <group position={[1.55, 0, 0]} rotation={[0, -0.2, 0]}>
        <Plate at={[0, 0, 0]} size={[1.5, 2.12, 0.15]} r={0.12} />
        <Plate
          at={[-0.29, 0.72, 0.08]}
          size={[0.55, 0.19, 0.04]}
          color={blue}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <Plate
            key={i}
            at={[i === 4 ? -0.2 : 0, 0.36 - i * 0.19, 0.09]}
            size={[i === 4 ? 0.72 : 1.12, 0.065, 0.04]}
            color={ink}
          />
        ))}
        {[0, 1, 2].map((i) => (
          <Plate
            key={i}
            at={[-0.42 + i * 0.29, -0.74, 0.09]}
            size={[0.23, 0.15, 0.04]}
            color={blue}
          />
        ))}
      </group>
    </group>
  );
}
function Classifier() {
  const split = useRef<Group>(null!);
  useFrame(
    ({ clock }) =>
      (split.current.rotation.z =
        0.26 + 0.16 * Math.cos(clock.elapsedTime * 1.2)),
  );
  return (
    <group rotation={[0.19, 0.6, 0]}>
      <gridHelper args={[4.1, 10, edge, edge]} position={[0, -1.75, 0]} />
      <group ref={split}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[3.8, 3.7]} />
          <meshBasicMaterial
            transparent
            opacity={0.23}
            color={ice}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
        {[-1, 1].map((i) => (
          <group key={i}>
            <Wire a={[0, 1.85 * i, -1.9]} b={[0, 1.85 * i, 1.9]} color={ice} />
            <Wire a={[0, -1.85, 1.9 * i]} b={[0, 1.85, 1.9 * i]} color={ice} />
          </group>
        ))}
      </group>
      {Array.from({ length: 64 }, (_, i) => {
        const side = i % 2 ? 1 : -1;
        return (
          <Dot
            key={i}
            at={[
              side * (1.02 + 0.72 * Math.sin(i * 4.76)),
              side * 0.4 + 1.12 * Math.sin(i * 3.83),
              1.37 * Math.cos(i * 9.15),
            ]}
            color={side === 1 ? gold : ice}
            r={0.068 + (i % 4) * 0.013}
          />
        );
      })}
    </group>
  );
}
function Joint({ y = 0 }: { y?: number }) {
  return (
    <group position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.38, 0.38, 0.78, 48]} />
        <meshStandardMaterial color={ink} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.055, 48]} />
        <meshStandardMaterial color={blue} />
      </mesh>
      <mesh position={[0, 0.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.18, 0.024, 8, 40]} />
        <meshBasicMaterial color={ice} />
      </mesh>
    </group>
  );
}
function Arm() {
  const elbow = useRef<Group>(null!),
    hand = useRef<Group>(null!),
    shoulder = useRef<Group>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    shoulder.current.rotation.z = 0.31 + 0.11 * Math.sin(t);
    elbow.current.rotation.z = -1.72 + 0.26 * Math.cos(t);
    hand.current.rotation.z =
      -shoulder.current.rotation.z - elbow.current.rotation.z;
  });
  return (
    <group position={[-0.64, -1.37, 0]}>
      <Plate at={[0, -0.4, 0]} size={[2.04, 0.28, 1.7]} r={0.12} color={ink} />
      <mesh position={[0, -0.18, 0]}>
        <cylinderGeometry args={[0.64, 0.78, 0.42, 48]} />
        <meshStandardMaterial color={shell} />
      </mesh>
      <group ref={shoulder}>
        <Plate at={[0, 0.96, 0]} size={[0.6, 2.08, 0.57]} r={0.18} />
        <Plate at={[0, 0.98, 0.286]} size={[0.13, 1.13, 0.04]} color={blue} />
        <Joint />
        <group ref={elbow} position={[0, 1.97, 0]}>
          <Plate at={[0, 1.17, 0]} size={[0.52, 2.35, 0.57]} r={0.15} />
          <Plate at={[0, 1.15, 0.29]} size={[0.17, 1.44, 0.05]} color={ink} />
          <Joint />
          <group ref={hand} position={[0, 2.31, 0]}>
            <Joint />
            <Plate at={[0, -0.44, 0]} size={[0.94, 0.24, 0.48]} color={blue} />
            {[-1, 1].map((i) => (
              <group key={i}>
                <Plate
                  at={[0.39 * i, -0.7, 0]}
                  size={[0.14, 0.55, 0.32]}
                  color={shell}
                />
                <Plate
                  at={[0.31 * i, -0.94, 0]}
                  size={[0.25, 0.13, 0.31]}
                  color={ink}
                />
              </group>
            ))}
            <Plate at={[0, -0.83, 0]} size={[0.5, 0.5, 0.5]} color={gold} />
          </group>
        </group>
      </group>
    </group>
  );
}
const models = [Retrieval, Classifier, Arm];
export default function Exhibit({ index }: { index: number }) {
  const Model = models[index];
  const camera = useThree((state) => state.camera);
  useLayoutEffect(() => {
    camera.position.set(0, 0, 8.5);
    camera.lookAt(0, 0, 0);
  }, [camera]);
  const root = useRef<Group>(null!);
  const [start] = useState(() => performance.now());
  useFrame(({ pointer }, dt) => {
    const t = (performance.now() - start) / 1000,
      g = root.current,
      k = 1 - Math.exp(-6 * dt);
    g.rotation.y +=
      (-0.26 + pointer.x * 0.18 + 0.15 * Math.sin(t * 0.78) - g.rotation.y) * k;
    g.rotation.x += (0.22 - pointer.y * 0.12 - g.rotation.x) * k;
    g.scale.setScalar(0.95 - 0.22 * Math.exp(-t * 7));
  });
  return (
    <>
      <Environment frames={1} resolution={128}>
        <Lightformer target position={[0, 5, 4]} scale={[9, 3]} intensity={5} />
        <Lightformer target position={[-5, 0, 2]} scale={[2, 8]} color="#85bfff" intensity={6} />
        <Lightformer target position={[4, 0, 4]} scale={[1, 8]} intensity={4} />
        <Lightformer target position={[0, -4, 3]} scale={[8, 2]} color="#7a74ff" intensity={4} />
      </Environment>
      <hemisphereLight args={["#eff8ff", "#344399", 1.4]} />
      <directionalLight position={[-4, 6, 5]} intensity={3.1} />
      <directionalLight position={[3, 1, -3]} intensity={4} color="#93bcff" />
      <group ref={root}>
        <Model />
      </group>
    </>
  );
}
