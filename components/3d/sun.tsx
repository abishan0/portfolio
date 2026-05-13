"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Sun() {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (meshRef.current) meshRef.current.rotation.y = t * 0.1;
    if (glowRef.current)
      glowRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.04);
    if (coronaRef.current)
      coronaRef.current.scale.setScalar(1 + Math.sin(t * 0.8 + 1) * 0.06);
  });

  return (
    <group>
      {/* Core */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.1, 64, 64]} />
        <meshStandardMaterial
          color="#ff9500"
          emissive="#ff6b00"
          emissiveIntensity={3}
          roughness={0.3}
          metalness={0}
        />
      </mesh>

      {/* Inner glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.3, 32, 32]} />
        <meshStandardMaterial
          color="#ffcc44"
          emissive="#ff8800"
          emissiveIntensity={2}
          transparent
          opacity={0.18}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Corona */}
      <mesh ref={coronaRef}>
        <sphereGeometry args={[1.65, 32, 32]} />
        <meshStandardMaterial
          color="#ff6600"
          emissive="#ff4400"
          emissiveIntensity={1.5}
          transparent
          opacity={0.07}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}
