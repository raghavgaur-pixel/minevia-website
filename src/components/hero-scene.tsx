"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Sculpture() {
  const sculpture = useRef<THREE.Group | null>(null);
  const orbit = useRef<THREE.Group | null>(null);
  const innerOrbit = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    if (sculpture.current) {
      sculpture.current.rotation.y += delta * 0.105;
      sculpture.current.rotation.x +=
        (state.pointer.y * 0.13 - sculpture.current.rotation.x) * 0.025;
      sculpture.current.rotation.z +=
        (state.pointer.x * 0.08 - sculpture.current.rotation.z) * 0.018;
    }

    if (orbit.current) {
      orbit.current.rotation.y -= delta * 0.075;
      orbit.current.rotation.x = 0.88 + Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
    }

    if (innerOrbit.current) {
      innerOrbit.current.rotation.z += delta * 0.12;
      innerOrbit.current.rotation.x = -0.42;
    }
  });

  return (
    <group ref={sculpture}>
      <mesh>
        <icosahedronGeometry args={[1.12, 2]} />
        <meshPhysicalMaterial
          color="#bfc0c2"
          metalness={0.88}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.16}
        />
      </mesh>

      <mesh scale={1.035}>
        <icosahedronGeometry args={[1.12, 1]} />
        <meshBasicMaterial color="#f5f5f5" wireframe transparent opacity={0.2} />
      </mesh>

      <mesh scale={0.63}>
        <octahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#f0f0f0"
          metalness={0.72}
          roughness={0.18}
          wireframe
          transparent
          opacity={0.72}
        />
      </mesh>

      <group ref={orbit}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.72, 0.009, 12, 220]} />
          <meshBasicMaterial color="#d7d7d7" transparent opacity={0.66} />
        </mesh>
        <mesh rotation={[0.2, 0, 0]}>
          <torusGeometry args={[1.88, 0.006, 10, 220]} />
          <meshBasicMaterial color="#8e8e8e" transparent opacity={0.42} />
        </mesh>
      </group>

      <group ref={innerOrbit}>
        <mesh rotation={[0.7, 0.3, 0.4]}>
          <torusGeometry args={[1.38, 0.014, 10, 180]} />
          <meshStandardMaterial color="#ffffff" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      <mesh position={[1.58, 0.62, 0.14]} rotation={[0.4, 0.2, 0.8]} scale={0.17}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#f2f2f2" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-1.52, -0.5, 0.3]} rotation={[0.3, 0.8, 0.2]} scale={0.11}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#bdbdbd" metalness={0.8} roughness={0.24} />
      </mesh>
      <mesh position={[0.85, -1.35, -0.4]} rotation={[0.6, 0.4, 0.1]} scale={0.085}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const positions = useMemo(() => {
    const points = new Float32Array(720);
    for (let i = 0; i < 240; i += 1) {
      const angle = i * 2.39996;
      const radius = 2.2 + ((i * 17) % 31) / 23;
      points[i * 3] = Math.cos(angle) * radius;
      points[i * 3 + 1] = Math.sin(angle) * radius;
      points[i * 3 + 2] = ((i * 13) % 29) / 10 - 1.4;
    }
    return points;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#d8d8d8"
        size={0.014}
        sizeAttenuation
        transparent
        opacity={0.58}
        depthWrite={false}
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.72} />
      <directionalLight position={[4, 5, 4]} intensity={3.1} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={32} color="#9a9a9a" distance={8} />
      <pointLight position={[2, 3, -3]} intensity={22} color="#ffffff" distance={7} />
      <Sculpture />
      <ParticleField />
    </>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.55], fov: 38 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor("#050505", 0);
      }}
    >
      <Scene />
    </Canvas>
  );
}
