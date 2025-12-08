import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Sphere } from "@react-three/drei";
import { useTheme } from "@/lib/theme-provider";
import * as THREE from "three";

function NeonShape({ raveMode }: { raveMode: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <Sphere args={[1, 64, 64]} scale={2.2} ref={meshRef}>
        <MeshDistortMaterial
          color={raveMode ? "#ff00ff" : "#4c1d95"} // Magenta or Deep Purple
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive={raveMode ? "#00ffff" : "#8b5cf6"} // Cyan or Violet
          emissiveIntensity={raveMode ? 0.8 : 0.5}
        />
      </Sphere>
    </Float>
  );
}

export default function ThreeHero() {
  const { raveMode } = useTheme();

  return (
    <div className="w-full h-[50vh] md:h-[60vh] lg:h-[70vh] absolute top-0 left-0 -z-10 opacity-60 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color={raveMode ? "#ff00ff" : "#ffffff"} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffff" />
        <NeonShape raveMode={raveMode} />
        <Environment preset="city" />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
    </div>
  );
}
