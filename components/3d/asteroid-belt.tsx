"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ASTEROIDS = Array.from({ length: 220 }, (_, i) => ({
  angle: (i / 220) * Math.PI * 2,
  radius: 6.8 + ((i * 7) % 10) * 0.12,
  size: 0.012 + ((i * 13) % 10) * 0.008,
  speed: 0.04 + ((i * 3) % 10) * 0.003,
  y: (((i * 17) % 20) - 10) * 0.04,
}));

export default function AsteroidBelt() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.03;
    }
  });

  const geometry = useMemo(() => new THREE.SphereGeometry(1, 6, 6), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#888880",
        roughness: 0.9,
        metalness: 0.1,
      }),
    [],
  );

  return (
    <group ref={groupRef}>
      {ASTEROIDS.map((a, i) => (
        <mesh
          key={i}
          geometry={geometry}
          material={material}
          position={[
            Math.cos(a.angle) * a.radius,
            a.y,
            Math.sin(a.angle) * a.radius,
          ]}
          scale={a.size}
        />
      ))}
    </group>
  );
}
