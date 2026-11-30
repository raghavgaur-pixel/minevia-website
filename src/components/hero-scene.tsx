"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

const corners = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
] as const;

function createPagodaRoof(width: number, rise: number) {
  const half = width / 2;
  const inner = half * 0.42;
  const outerY = rise * 0.12;
  const outer = [
    [-half, outerY, -half],
    [0, 0, -half],
    [half, outerY, -half],
    [half, 0, 0],
    [half, outerY, half],
    [0, 0, half],
    [-half, outerY, half],
    [-half, 0, 0],
  ];
  const upper = [
    [-inner, rise, -inner],
    [0, rise, -inner],
    [inner, rise, -inner],
    [inner, rise, 0],
    [inner, rise, inner],
    [0, rise, inner],
    [-inner, rise, inner],
    [-inner, rise, 0],
  ];
  const vertices: number[] = [];

  const triangle = (a: number[], b: number[], c: number[]) => {
    vertices.push(...a, ...b, ...c);
  };

  const sides = [
    [0, 1, 2],
    [2, 3, 4],
    [4, 5, 6],
    [6, 7, 0],
  ];

  sides.forEach(([a, middle, b]) => {
    const A = upper[a];
    const M = upper[middle];
    const B = upper[b];
    const a0 = outer[a];
    const m0 = outer[middle];
    const b0 = outer[b];
    triangle(a0, m0, M);
    triangle(a0, M, A);
    triangle(m0, b0, B);
    triangle(m0, B, M);
  });

  triangle(upper[0], upper[2], upper[4]);
  triangle(upper[0], upper[4], upper[6]);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function Roof({
  width,
  rise,
  position,
}: {
  width: number;
  rise: number;
  position: [number, number, number];
}) {
  const geometry = useMemo(() => createPagodaRoof(width, rise), [width, rise]);

  return (
    <group position={position}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#d4d4d0"
          roughness={0.48}
          metalness={0.17}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.055, 0]} scale={[width * 0.94, 0.07, width * 0.94]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#343432" roughness={0.84} />
      </mesh>
    </group>
  );
}

function Storey({
  width,
  height,
  y,
}: {
  width: number;
  height: number;
  y: number;
}) {
  return (
    <group position={[0, y, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width * 0.76, height * 0.72, width * 0.76]} />
        <meshStandardMaterial color="#232321" roughness={0.76} metalness={0.12} />
      </mesh>

      {corners.map(([x, z], index) => (
        <mesh
          key={index}
          position={[x * width * 0.43, 0, z * width * 0.43]}
          castShadow
        >
          <boxGeometry args={[0.075, height + 0.035, 0.075]} />
          <meshStandardMaterial color="#aaa9a3" roughness={0.49} metalness={0.32} />
        </mesh>
      ))}

      {corners.map(([x, z], index) => (
        <mesh
          key={index + 10}
          position={[x * width * 0.43, 0, z * width * 0.39]}
          rotation={[0, Math.atan2(x, z), 0]}
        >
          <boxGeometry args={[width * 0.48, height * 0.34, 0.018]} />
          <meshStandardMaterial color="#090909" roughness={0.38} metalness={0.16} />
        </mesh>
      ))}

      <mesh position={[0, -height * 0.4, 0]} castShadow>
        <boxGeometry args={[width * 0.98, 0.07, width * 0.98]} />
        <meshStandardMaterial color="#b7b7b1" roughness={0.58} metalness={0.2} />
      </mesh>

      <mesh position={[0, height * 0.4, 0]} castShadow>
        <boxGeometry args={[width * 0.99, 0.07, width * 0.99]} />
        <meshStandardMaterial color="#c7c7c1" roughness={0.5} metalness={0.24} />
      </mesh>

      <Roof width={width * 1.48} rise={width * 0.2} position={[0, height / 2 + 0.07, 0]} />
    </group>
  );
}

function Sanctuary() {
  return (
    <group position={[0.58, 0, 0]}>
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.38, 2.68, 0.22, 12, 1]} />
        <meshStandardMaterial color="#777772" roughness={0.8} metalness={0.08} flatShading />
      </mesh>

      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.04, 2.22, 0.16, 12, 1]} />
        <meshStandardMaterial color="#b7b7b0" roughness={0.67} metalness={0.14} flatShading />
      </mesh>

      <mesh position={[0, 0.65, 0]} receiveShadow>
        <cylinderGeometry args={[1.93, 1.93, 0.045, 64]} />
        <meshStandardMaterial color="#1a1a19" roughness={0.88} />
      </mesh>

      <mesh position={[0, 0.49, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.26, 0.017, 8, 96]} />
        <meshStandardMaterial color="#deded8" metalness={0.7} roughness={0.25} />
      </mesh>

      <mesh position={[0, 0.64, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.89, 0.009, 8, 96]} />
        <meshBasicMaterial color="#f1f1e9" transparent opacity={0.65} />
      </mesh>

      <Storey width={1.48} height={0.52} y={0.95} />
      <Storey width={1.09} height={0.4} y={1.67} />
      <Storey width={0.78} height={0.32} y={2.27} />

      <mesh position={[0, 2.84, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.075, 0.48, 10]} />
        <meshStandardMaterial color="#d0d0ca" metalness={0.48} roughness={0.36} />
      </mesh>
      <mesh position={[0, 3.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <octahedronGeometry args={[0.16, 1]} />
        <meshPhysicalMaterial color="#eeeeea" roughness={0.2} metalness={0.65} clearcoat={1} />
      </mesh>

      {Array.from({ length: 6 }).map((_, index) => {
        const z = 2.02 + index * 0.22;
        const y = 0.65 - index * 0.095;
        const width = 1.05 - index * 0.09;
        return (
          <mesh key={index} position={[0, y, z]} castShadow receiveShadow>
            <boxGeometry args={[width, 0.09, 0.24]} />
            <meshStandardMaterial color={index % 2 === 0 ? "#a6a69f" : "#696964"} roughness={0.83} />
          </mesh>
        );
      })}

      <StoneLantern position={[-1.55, 0.82, 0.38]} scale={0.78} />
      <StoneLantern position={[1.54, 0.82, -0.38]} scale={0.7} />

      <mesh position={[0, 0.74, -1.58]} rotation={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.11, 0.5, 0.11]} />
        <meshStandardMaterial color="#c8c8c2" roughness={0.45} />
      </mesh>
    </group>
  );
}

function StoneLantern({
  position,
  scale,
}: {
  position: [number, number, number];
  scale: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.19, 0.23, 0.16, 8]} />
        <meshStandardMaterial color="#898983" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <boxGeometry args={[0.12, 0.48, 0.12]} />
        <meshStandardMaterial color="#bcbcb5" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[0.42, 0.25, 0.42]} />
        <meshStandardMaterial color="#282826" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.7, 0.216]}>
        <planeGeometry args={[0.14, 0.12]} />
        <meshBasicMaterial color="#f4f4e8" />
      </mesh>
      <mesh position={[0, 0.88, 0]} castShadow>
        <coneGeometry args={[0.31, 0.2, 4]} />
        <meshStandardMaterial color="#c3c3bc" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.02, 0]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshStandardMaterial color="#e7e7e0" metalness={0.65} roughness={0.3} />
      </mesh>
    </group>
  );
}

function createRockGeometry() {
  const geometry = new THREE.IcosahedronGeometry(2.55, 4);
  const position = geometry.getAttribute("position") as THREE.BufferAttribute;
  const colors: number[] = [];
  const low = new THREE.Color("#171716");
  const high = new THREE.Color("#777771");

  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    const ripple =
      Math.sin(x * 2.3 + z * 1.4) * 0.025 +
      Math.cos(y * 3.1 + x * 1.8) * 0.018 +
      Math.sin(z * 4.4 - y * 2.2) * 0.012;
    position.setXYZ(i, x * (1 + ripple), y + ripple * 1.5, z * (1 + ripple));

    const shade = THREE.MathUtils.clamp(0.2 + (y / 5.1) * 0.5 + ripple * 2.2, 0.06, 0.82);
    const color = low.clone().lerp(high, shade);
    colors.push(color.r, color.g, color.b);
  }

  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function FloatingIsland() {
  const geometry = useMemo(createRockGeometry, []);

  return (
    <group>
      <mesh
        geometry={geometry}
        position={[0.58, -0.98, 0]}
        scale={[1.04, 0.64, 0.96]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial vertexColors roughness={0.94} metalness={0.04} flatShading />
      </mesh>

      <mesh position={[0.58, -1.78, 0]} rotation={[0.12, 0.2, 0.22]} castShadow>
        <coneGeometry args={[1.15, 1.35, 7, 3]} />
        <meshStandardMaterial color="#181817" roughness={1} flatShading />
      </mesh>

      {Array.from({ length: 8 }).map((_, index) => {
        const angle = (index / 8) * Math.PI * 2;
        const radius = 2.05 + (index % 2) * 0.22;
        return (
          <mesh
            key={index}
            position={[
              0.58 + Math.cos(angle) * radius,
              -1.15 - (index % 3) * 0.24,
              Math.sin(angle) * radius,
            ]}
            rotation={[0.25 * index, angle, 0.4 * index]}
            scale={[0.2 + (index % 3) * 0.07, 0.32 + (index % 2) * 0.12, 0.24]}
            castShadow
          >
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={index % 2 ? "#3a3a37" : "#232321"} roughness={0.92} flatShading />
          </mesh>
        );
      })}
    </group>
  );
}

function OrbitSystem() {
  const orbit = useRef<THREE.Group | null>(null);
  const inner = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    if (orbit.current) {
      orbit.current.rotation.y += delta * 0.055;
      orbit.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.11) * 0.08;
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.095;
      inner.current.rotation.x = 1.12 + Math.sin(state.clock.elapsedTime * 0.17) * 0.05;
    }
  });

  return (
    <>
      <group ref={orbit} position={[0.58, 0.54, 0]}>
        <mesh rotation={[Math.PI / 2.12, 0.14, 0]}>
          <torusGeometry args={[3.48, 0.012, 8, 240]} />
          <meshBasicMaterial color="#f2f2ea" transparent opacity={0.64} />
        </mesh>
        <mesh rotation={[1.18, 0.4, 0.2]} scale={[1.1, 0.72, 1]}>
          <torusGeometry args={[3.78, 0.007, 8, 240]} />
          <meshBasicMaterial color="#a6a6a0" transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[0.5, 0.1, 0.6]} scale={[0.75, 1.2, 1]}>
          <torusGeometry args={[4.1, 0.006, 8, 240]} />
          <meshBasicMaterial color="#e2e2dc" transparent opacity={0.34} />
        </mesh>
      </group>

      <group ref={inner} position={[0.58, 0.54, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.82, 0.008, 8, 180]} />
          <meshBasicMaterial color="#d8d8d1" transparent opacity={0.68} />
        </mesh>
      </group>
    </>
  );
}

function DustField() {
  const points = useRef<THREE.Points | null>(null);
  const positions = useMemo(() => {
    const count = 1350;
    const result = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = i * 2.399963;
      const radius = 3.2 + ((i * 37) % 100) / 16;
      result[i * 3] = Math.cos(angle) * radius + Math.sin(i * 0.17) * 0.55;
      result[i * 3 + 1] = ((i * 53) % 130) / 18 - 3.5;
      result[i * 3 + 2] = Math.sin(angle) * radius - 0.6;
    }
    return result;
  }, []);

  useFrame((state, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.012;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.04) * 0.025;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#e5e5dc"
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
      />
    </points>
  );
}

function Debris() {
  const group = useRef<THREE.Group | null>(null);
  const fragments = [
    [-2.8, 1.8, -0.4, 0.13],
    [3.4, -0.15, -0.8, 0.11],
    [2.9, 2.1, 0.4, 0.075],
    [-2.2, -1.35, 0.6, 0.095],
    [1.8, 3.65, -0.25, 0.08],
    [-3.8, 0.4, -0.9, 0.07],
    [0.2, -2.4, 1.7, 0.1],
    [4.1, 1.25, -1.2, 0.06],
  ] as const;

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.018;
      group.current.children.forEach((child, index) => {
        child.rotation.x += delta * (0.12 + index * 0.008);
        child.rotation.z += delta * 0.05;
        child.position.y += Math.sin(state.clock.elapsedTime * 0.4 + index) * delta * 0.018;
      });
    }
  });

  return (
    <group ref={group}>
      {fragments.map(([x, y, z, scale], index) => (
        <mesh
          key={index}
          position={[x + 0.58, y, z]}
          scale={scale}
          castShadow
        >
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#c7c7bf" roughness={0.44} metalness={0.28} flatShading />
        </mesh>
      ))}
    </group>
  );
}

function Moon() {
  return (
    <group position={[3.4, 3.05, -4.6]}>
      <mesh>
        <sphereGeometry args={[1.16, 48, 48]} />
        <meshStandardMaterial color="#72726e" roughness={0.92} metalness={0.04} />
      </mesh>
      <mesh scale={1.045}>
        <sphereGeometry args={[1.16, 48, 48]} />
        <meshBasicMaterial color="#d9d9d1" wireframe transparent opacity={0.06} />
      </mesh>
      <mesh rotation={[0.7, 0.1, 0.7]}>
        <torusGeometry args={[1.42, 0.009, 6, 128]} />
        <meshBasicMaterial color="#f3f3ed" transparent opacity={0.34} />
      </mesh>
    </group>
  );
}

function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const desired = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    desired.set(5.4 + pointer.x * 0.36, 2.7 + pointer.y * 0.25, 8.1);
    camera.position.lerp(desired, 1 - Math.exp(-delta * 1.45));
    target.set(0.55 + pointer.x * 0.12, 0.36 + pointer.y * 0.08, 0);
    camera.lookAt(target);
  });

  return null;
}

function World() {
  return (
    <>
      <fog attach="fog" args={["#050505", 8, 19]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#f1f1eb", "#151514", 1.15]} />
      <directionalLight
        position={[-4, 8, 5]}
        intensity={2.1}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight
        position={[1.8, 8, 4]}
        intensity={34}
        angle={0.45}
        penumbra={0.78}
        distance={18}
        color="#f7f7f0"
        castShadow
      />
      <pointLight position={[-4, 1.5, -2]} intensity={22} distance={11} color="#b9b9b2" />
      <pointLight position={[4, 2, 3]} intensity={12} distance={9} color="#ffffff" />

      <FloatingIsland />
      <Sanctuary />
      <OrbitSystem />
      <Debris />
      <DustField />
      <Moon />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.38, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#060606" roughness={1} metalness={0} />
      </mesh>

      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.72} luminanceSmoothing={0.18} intensity={0.78} />
        <Noise opacity={0.018} />
        <Vignette eskil={false} offset={0.14} darkness={0.78} />
      </EffectComposer>
      <CameraRig />
    </>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [5.4, 2.7, 8.1], fov: 38, near: 0.1, far: 60 }}
      dpr={[1, 1.45]}
      shadows
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
    >
      <World />
    </Canvas>
  );
}
