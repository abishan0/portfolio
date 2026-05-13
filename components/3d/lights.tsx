"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Lights() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (lightRef.current) {
      lightRef.current.intensity = 3 + Math.sin(clock.elapsedTime * 2) * 0.5;
    }
  });

  return (
    <>
      {/* Sun light — warm pulsing core */}
      <pointLight
        ref={lightRef}
        position={[0, 0, 0]}
        intensity={3.5}
        color="#fff7e6"
        distance={60}
        decay={1.5}
      />

      {/* Ambient fill */}
      <ambientLight intensity={0.15} color="#1a1a2e" />

      {/* Rim lights for depth */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.4}
        color="#06b6d4"
      />
      <directionalLight
        position={[-10, -5, -5]}
        intensity={0.3}
        color="#7c3aed"
      />

      {/* Subtle backlight */}
      <pointLight
        position={[0, 20, -20]}
        intensity={0.8}
        color="#4f46e5"
        distance={80}
      />
    </>
  );
}
