import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useRef } from "react";

function GlassCube({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[1.1, 1.1, 0.35, 64]} />
      <meshPhysicalMaterial
        transmission={0.6}
        roughness={0.05}
        thickness={1.5}
        ior={1.4}
        clearcoat={1}
        clearcoatRoughness={0}
        transparent
        opacity={0.85}
        envMapIntensity={2}
        color="#fbbf24"
      />
    </mesh>
  );
}

function BlueCube({
  position,
  secondary = false,
}: {
  position: [number, number, number];
  secondary?: boolean;
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[1.1, 1.1, 0.35, 64]} />
      <meshStandardMaterial
        color={secondary ? "#2a2a2a" : "#1e1e1e"}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

function LogoModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ mouse }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (mouse.x * 0.6 - groupRef.current.rotation.y) * 0.08;
    groupRef.current.rotation.x += (-mouse.y * 0.25 - groupRef.current.rotation.x) * 0.08;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.25}>
      <group ref={groupRef}>
        <BlueCube position={[0, -1.1, 0]} />
        <BlueCube position={[0, -0.65, 0]} secondary />
        <GlassCube position={[0, -0.2, 0]} />
        <GlassCube position={[0, 0.25, 0]} />
        <GlassCube position={[0, 0.7, 0]} />
      </group>
    </Float>
  );
}

export default function CubesLogo() {
  return (
    <Canvas
      shadows
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [3.5, 2.5, 5.5], fov: 38 }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 8, 5]} intensity={3} castShadow />
      <spotLight position={[0, 6, 4]} angle={0.4} penumbra={1} intensity={2} castShadow />
      <pointLight position={[0, 2, 3]} intensity={6} color="#f59e0b" />
      <pointLight position={[0, -2, -3]} intensity={1.5} color="#fef3c7" />
      <Environment preset="city" />
      <LogoModel />
    </Canvas>
  );
}