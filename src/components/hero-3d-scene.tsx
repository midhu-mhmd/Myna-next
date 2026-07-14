"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function GoldSphere({ position, size = 1 }: { position: [number, number, number]; size?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = performance.now() * 0.001;
    meshRef.current.rotation.x = time * 0.15;
    meshRef.current.rotation.y = time * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <dodecahedronGeometry args={[size, 0]} />
        <MeshDistortMaterial
          color="#F59E0B"
          metalness={0.9}
          roughness={0.15}
          distort={0.2}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

function GlassTorus({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = performance.now() * 0.001;
    meshRef.current.rotation.x = time * 0.2;
    meshRef.current.rotation.z = time * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[0.8, 0.25, 16, 32]} />
        <MeshTransmissionMaterial
          color="#ffffff"
          transmission={0.9}
          thickness={0.5}
          roughness={0.1}
          chromaticAberration={0.03}
          anisotropy={0.2}
          backside={false}
        />
      </mesh>
    </Float>
  );
}

function SmallOrb({ position, color, size = 0.15 }: { position: [number, number, number]; color: string; size?: number }) {
  return (
    <Float speed={3} rotationIntensity={0.2} floatIntensity={1.5}>
      <mesh position={position}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function MouseParallax({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.15, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointer.y * 0.1, 0.05);
  });

  return <group ref={groupRef}>{children}</group>;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#FFF7ED" />
      <pointLight position={[-3, 2, -2]} intensity={0.6} color="#F59E0B" />
      <pointLight position={[3, -2, 2]} intensity={0.4} color="#EA580C" />

      <MouseParallax>
        <GoldSphere position={[-1.8, 0.5, 0]} size={0.7} />
        <GoldSphere position={[2.2, -0.3, -1]} size={0.5} />
        <GlassTorus position={[0.5, 0.8, -0.5]} />

        <SmallOrb position={[-2.5, -1, 1]} color="#F59E0B" size={0.12} />
        <SmallOrb position={[1.5, 1.5, 0.5]} color="#EA580C" size={0.1} />
        <SmallOrb position={[3, 0.5, -0.5]} color="#8B5CF6" size={0.08} />
        <SmallOrb position={[-1, -1.5, 0.8]} color="#10B981" size={0.1} />
        <SmallOrb position={[0, 2, -1]} color="#EF4444" size={0.06} />
      </MouseParallax>

      <fog attach="fog" args={["#030303", 4, 12]} />
    </>
  );
}

export function Hero3DScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
