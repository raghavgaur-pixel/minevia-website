"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

function RedPortal() {
  const portal = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (portal.current) {
      portal.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.12;
      portal.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.16) * 0.035;
    }
    if (inner.current) {
      inner.current.rotation.x += delta * 0.22;
      inner.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={portal} position={[0.65, 0.65, -0.25]}>
      <mesh>
        <torusGeometry args={[2.05, 0.038, 16, 180]} />
        <meshPhysicalMaterial color="#a80e25" emissive="#610817" emissiveIntensity={0.82} metalness={0.62} roughness={0.24} clearcoat={1} />
      </mesh>
      <mesh rotation={[0.2, 0.3, 0.5]}>
        <torusGeometry args={[2.22, 0.008, 8, 180]} />
        <meshBasicMaterial color="#f2e9e8" transparent opacity={0.25} />
      </mesh>
      <mesh rotation={[-0.3, 0.42, -0.55]} scale={[1.1, 1, 1]}>
        <torusGeometry args={[1.82, 0.012, 8, 160]} />
        <meshBasicMaterial color="#c8102e" transparent opacity={0.55} />
      </mesh>
      <mesh ref={inner} position={[0, 0, -0.2]} rotation={[0.4, 0.3, 0.1]}>
        <octahedronGeometry args={[0.62, 1]} />
        <meshPhysicalMaterial color="#1a1718" emissive="#3d0710" emissiveIntensity={0.65} metalness={0.8} roughness={0.18} clearcoat={1} />
      </mesh>
    </group>
  );
}

function Platform() {
  return (
    <group position={[0.55, -1.9, 0]}>
      <mesh position={[0, 0.16, 0]} rotation={[0.02, 0.1, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.5, 2.68, 0.34, 8, 1]} />
        <meshStandardMaterial color="#242426" roughness={0.82} metalness={0.26} flatShading />
      </mesh>
      <mesh position={[0, -0.08, 0]} rotation={[0.02, 0.1, 0]} castShadow>
        <cylinderGeometry args={[2.12, 2.42, 0.22, 8, 1]} />
        <meshStandardMaterial color="#111113" roughness={0.75} metalness={0.35} flatShading />
      </mesh>
      <mesh position={[0, 0.36, 0]} rotation={[0, Math.PI / 8, 0]}>
        <torusGeometry args={[2.32, 0.012, 8, 128]} />
        <meshBasicMaterial color="#c8102e" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, -0.55, 0]}>
        <coneGeometry args={[0.75, 1.05, 7, 1]} />
        <meshStandardMaterial color="#141416" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

function FloatingForms() {
  const group = useRef<THREE.Group>(null);
  const items = [
    [-2.65, 1.15, 0.25, 0.34, 0.9, 0.24],
    [2.7, 0.45, -0.8, 0.23, 1.2, 0.22],
    [-2.1, -0.6, -0.5, 0.2, 0.3, 0.8],
    [2.4, 2.2, -0.4, 0.18, 0.72, 0.18],
    [0.1, 3.05, -1.1, 0.78, 0.12, 0.15],
    [-3.35, -0.2, -0.3, 0.72, 0.14, 0.18],
  ] as const;

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.018;
    group.current.children.forEach((child, index) => {
      child.position.y += Math.sin(state.clock.elapsedTime * 0.45 + index * 1.4) * delta * 0.025;
      child.rotation.x += delta * (index % 2 ? 0.06 : -0.045);
      child.rotation.z += delta * 0.025;
    });
  });

  return (
    <group ref={group}>
      {items.map(([x, y, z, sx, sy, sz], index) => (
        <mesh key={index} position={[x + 0.5, y, z]} scale={[sx, sy, sz]} rotation={[0.1 * index, 0.2 * index, 0.12 * index]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={index % 2 ? "#555458" : "#29292c"} roughness={0.48} metalness={0.72} />
        </mesh>
      ))}
    </group>
  );
}

function Dust() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 460;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = i * 2.399963;
      const radius = 2.4 + ((i * 31) % 100) / 14;
      values[i * 3] = Math.cos(angle) * radius;
      values[i * 3 + 1] = ((i * 47) % 110) / 19 - 2.5;
      values[i * 3 + 2] = Math.sin(angle) * radius - 0.6;
    }
    return values;
  }, []);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.008;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#b8b6b5" size={0.014} sizeAttenuation transparent opacity={0.32} depthWrite={false} />
    </points>
  );
}

function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const desired = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    desired.set(5.0 + pointer.x * 0.28, 2.0 + pointer.y * 0.18, 8.6);
    camera.position.lerp(desired, 1 - Math.exp(-delta * 1.1));
    target.set(0.5 + pointer.x * 0.08, 0.28 + pointer.y * 0.06, 0);
    camera.lookAt(target);
  });

  return null;
}

function World() {
  return (
    <>
      <fog attach="fog" args={["#070708", 8, 20]} />
      <ambientLight intensity={0.62} color="#d9d9de" />
      <hemisphereLight args={["#e6e4e6", "#161316", 0.9]} />
      <directionalLight position={[-4, 7, 5]} intensity={2.5} color="#ffffff" />
      <pointLight position={[1, 1, 1]} intensity={20} distance={8} color="#a80e25" />
      <pointLight position={[-3, 2, -2]} intensity={8} distance={10} color="#777982" />
      <Platform />
      <RedPortal />
      <FloatingForms />
      <Dust />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.72, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#070708" roughness={1} />
      </mesh>
      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.82} luminanceSmoothing={0.2} intensity={0.42} />
        <Noise opacity={0.012} />
        <Vignette eskil={false} offset={0.2} darkness={0.72} />
      </EffectComposer>
      <CameraRig />
    </>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [5, 2, 8.6], fov: 36, near: 0.1, far: 60 }}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <World />
    </Canvas>
  );
}
