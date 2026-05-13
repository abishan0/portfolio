"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Trail } from "@react-three/drei";
import * as THREE from "three";

interface PlanetProps {
  orbitRadius: number;
  size: number;
  color: string;
  emissive: string;
  speed: number;
  tilt: number;
  initialAngle: number;
  hasRing?: boolean;
  ringColor?: string;
  moons?: { size: number; orbitRadius: number; speed: number; color: string }[];
}

export default function Planet({
  orbitRadius,
  size,
  color,
  emissive,
  speed,
  tilt,
  initialAngle,
  hasRing,
  ringColor,
  moons = [],
}: PlanetProps) {
  const orbitRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);
  const moonRefs = useRef<THREE.Group[]>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (orbitRef.current) {
      orbitRef.current.rotation.y = initialAngle + t * speed;
    }
    if (planetRef.current) {
      planetRef.current.rotation.y = t * 0.5;
    }
    moons.forEach((_, i) => {
      if (moonRefs.current[i]) {
        moonRefs.current[i].rotation.y = t * (0.8 + i * 0.3);
      }
    });
  });

  return (
    <>
      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[orbitRadius, 0.008, 16, 200]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.06} />
      </mesh>

      {/* Planet + moons group orbiting */}
      <group ref={orbitRef}>
        <group position={[orbitRadius, 0, 0]} rotation={[tilt, 0, 0]}>
          {/* Planet body */}
          <mesh ref={planetRef}>
            <sphereGeometry args={[size, 48, 48]} />
            <meshStandardMaterial
              color={color}
              emissive={emissive}
              emissiveIntensity={0.4}
              roughness={0.6}
              metalness={0.2}
            />
          </mesh>

          {/* Saturn-style ring */}
          {hasRing && (
            <mesh rotation={[Math.PI / 2.5, 0, 0]}>
              <torusGeometry args={[size * 1.7, size * 0.35, 4, 120]} />
              <meshStandardMaterial
                color={ringColor || "#c8a96e"}
                transparent
                opacity={0.55}
                roughness={1}
              />
            </mesh>
          )}

          {/* Moons */}
          {moons.map((moon, i) => (
            <group
              key={i}
              ref={(el) => {
                if (el) moonRefs.current[i] = el;
              }}
            >
              <mesh position={[moon.orbitRadius, 0, 0]}>
                <sphereGeometry args={[moon.size, 16, 16]} />
                <meshStandardMaterial
                  color={moon.color}
                  emissive={moon.color}
                  emissiveIntensity={0.2}
                  roughness={0.8}
                />
              </mesh>
              {/* Moon orbit */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[moon.orbitRadius, 0.004, 8, 80]} />
                <meshStandardMaterial
                  color="#ffffff"
                  transparent
                  opacity={0.04}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </>
  );
}
