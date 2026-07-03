"use client";

import { Float, OrbitControls, PerspectiveCamera, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function SolarPanel({
  position,
  rotation = [0, 0, 0],
  scale = 1
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}) {
  const panelRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!panelRef.current) return;
    panelRef.current.position.y = position[1] + Math.sin(clock.elapsedTime * 1.2 + position[0]) * 0.035;
  });

  const cells = useMemo(() => {
    const items: JSX.Element[] = [];
    for (let x = -2; x <= 2; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        items.push(
          <mesh key={`${x}-${y}`} position={[x * 0.42, y * 0.45, 0.035]}>
            <boxGeometry args={[0.34, 0.34, 0.012]} />
            <meshStandardMaterial
              color="#123c71"
              emissive="#0b89ff"
              emissiveIntensity={0.11}
              metalness={0.36}
              roughness={0.22}
            />
          </mesh>
        );
      }
    }
    return items;
  }, []);

  return (
    <group ref={panelRef} position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.55, 1.75, 0.08]} />
        <meshStandardMaterial color="#071326" metalness={0.55} roughness={0.26} />
      </mesh>
      <mesh position={[0, 0, 0.055]} castShadow>
        <boxGeometry args={[2.3, 1.5, 0.035]} />
        <meshStandardMaterial color="#0d2d58" metalness={0.48} roughness={0.2} />
      </mesh>
      {cells}
      <mesh position={[0, -1.03, -0.48]} rotation={[0.2, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.055, 1.05, 18]} />
        <meshStandardMaterial color="#d7e6ff" metalness={0.65} roughness={0.24} />
      </mesh>
    </group>
  );
}

function SunRays() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.z = Math.sin(clock.elapsedTime * 0.25) * 0.05;
  });

  return (
    <group ref={group} position={[-3.35, 2.35, -1.1]} rotation={[0.12, 0.18, -0.28]}>
      <mesh>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial color="#ffcf4f" emissive="#ffbd2e" emissiveIntensity={2.1} />
      </mesh>
      {Array.from({ length: 10 }).map((_, index) => {
        const angle = (index / 10) * Math.PI * 2;
        return (
          <mesh key={index} position={[Math.cos(angle) * 0.75, Math.sin(angle) * 0.75, 0]} rotation={[0, 0, angle]}>
            <boxGeometry args={[0.78, 0.035, 0.035]} />
            <meshStandardMaterial color="#ffec8a" emissive="#ffc83d" emissiveIntensity={1.2} transparent opacity={0.58} />
          </mesh>
        );
      })}
      <pointLight color="#ffc83d" intensity={18} distance={8} />
    </group>
  );
}

function EnergyParticles() {
  const points = useRef<THREE.Points>(null);
  const particles = useMemo(() => {
    const positions = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 6.2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.elapsedTime * 0.035;
    points.current.rotation.x = Math.sin(clock.elapsedTime * 0.2) * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particles.length / 3} array={particles} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#72f2aa" transparent opacity={0.78} sizeAttenuation />
    </points>
  );
}

function GroundGrid() {
  return (
    <group position={[0, -1.45, 0]} rotation={[0, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 5, 32, 32]} />
        <meshStandardMaterial color="#0b1f3a" roughness={0.72} metalness={0.12} transparent opacity={0.62} />
      </mesh>
      <gridHelper args={[8, 18, "#ffc83d", "#23415f"]} position={[0, 0.012, 0]} />
    </group>
  );
}

function Scene() {
  const rig = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!rig.current) return;
    rig.current.rotation.y = Math.sin(clock.elapsedTime * 0.24) * 0.08;
    rig.current.position.y = Math.sin(clock.elapsedTime * 0.35) * 0.06;
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0.2, 1.2, 5.1]} fov={42} />
      <ambientLight intensity={1.3} />
      <directionalLight position={[-3, 4, 4]} intensity={2.6} color="#fff4bf" castShadow />
      <directionalLight position={[4, 3, 2]} intensity={1.2} color="#72f2aa" />
      <Stars radius={18} depth={18} count={700} factor={2.2} saturation={0} fade speed={0.3} />
      <SunRays />
      <EnergyParticles />
      <group ref={rig}>
        <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.18}>
          <SolarPanel position={[-1.15, -0.16, 0]} rotation={[-0.42, -0.18, 0.06]} scale={1.05} />
          <SolarPanel position={[1.18, -0.05, -0.22]} rotation={[-0.42, 0.14, -0.05]} scale={1.05} />
          <SolarPanel position={[0, 0.8, -0.7]} rotation={[-0.42, 0, 0]} scale={0.82} />
        </Float>
        <GroundGrid />
      </group>
      <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.1} minPolarAngle={Math.PI / 3.2} />
    </>
  );
}

export default function SolarScene() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-eco/[0.06] shadow-eco">
      <Canvas
        shadows
        dpr={[1, 1.65]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 1, 5], fov: 42 }}
      >
        <Scene />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,200,61,0.16),transparent_28%),radial-gradient(circle_at_70%_70%,rgba(114,242,170,0.13),transparent_32%)]" />
    </div>
  );
}
