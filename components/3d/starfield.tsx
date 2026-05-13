"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const STAR_COUNT = 1800;

const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
  x: ((i * 127.1) % 200) - 100,
  y: ((i * 311.7) % 200) - 100,
  z: ((i * 74.3) % 200) - 100,
  size: 0.04 + ((i * 7) % 10) * 0.015,
}));

export default function Starfield() {
  const meshRef = useRef<THREE.Points>(null);

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(STAR_COUNT * 3);
    const sizes = new Float32Array(STAR_COUNT);
    stars.forEach((s, i) => {
      positions[i * 3] = s.x;
      positions[i * 3 + 1] = s.y;
      positions[i * 3 + 2] = s.z;
      sizes[i] = s.size;
    });
    return { positions, sizes };
  }, []);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.elapsedTime * 0.008;
      meshRef.current.rotation.x = clock.elapsedTime * 0.003;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#ffffff"
        transparent
        opacity={0.75}
        sizeAttenuation
        fog={false}
      />
    </points>
  );
}
