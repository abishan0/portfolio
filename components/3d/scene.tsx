"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Stars } from "@react-three/drei";
import Sun from "./sun";
import Planet from "./planet";
import AsteroidBelt from "./asteroid-belt";
import Starfield from "./starfield";
import Lights from "./lights";

const PLANETS = [
  {
    name: "Mercury",
    orbitRadius: 2.2,
    size: 0.13,
    color: "#b5b5b5",
    emissive: "#888888",
    speed: 1.2,
    tilt: 0.03,
    initialAngle: 0.5,
  },
  {
    name: "Venus",
    orbitRadius: 3.1,
    size: 0.22,
    color: "#e8cda0",
    emissive: "#c8a060",
    speed: 0.85,
    tilt: 0.04,
    initialAngle: 2.1,
  },
  {
    name: "Earth",
    orbitRadius: 4.2,
    size: 0.24,
    color: "#2d6fa4",
    emissive: "#1a4a6e",
    speed: 0.65,
    tilt: 0.41,
    initialAngle: 1.2,
    moons: [{ size: 0.07, orbitRadius: 0.52, speed: 1.5, color: "#cccccc" }],
  },
  {
    name: "Mars",
    orbitRadius: 5.3,
    size: 0.18,
    color: "#c1440e",
    emissive: "#8b2500",
    speed: 0.5,
    tilt: 0.44,
    initialAngle: 4.0,
    moons: [
      { size: 0.04, orbitRadius: 0.38, speed: 2.2, color: "#aaaaaa" },
      { size: 0.03, orbitRadius: 0.55, speed: 1.4, color: "#999999" },
    ],
  },
  {
    name: "Jupiter",
    orbitRadius: 7.8,
    size: 0.58,
    color: "#c88b3a",
    emissive: "#a06820",
    speed: 0.28,
    tilt: 0.05,
    initialAngle: 0.8,
    moons: [
      { size: 0.09, orbitRadius: 0.9, speed: 1.8, color: "#ddddcc" },
      { size: 0.08, orbitRadius: 1.15, speed: 1.2, color: "#cccc99" },
      { size: 0.1, orbitRadius: 1.45, speed: 0.9, color: "#bbaa88" },
      { size: 0.07, orbitRadius: 1.75, speed: 0.6, color: "#aaaaaa" },
    ],
  },
  {
    name: "Saturn",
    orbitRadius: 10.5,
    size: 0.48,
    color: "#e4d191",
    emissive: "#b8a840",
    speed: 0.18,
    tilt: 0.47,
    initialAngle: 3.5,
    hasRing: true,
    ringColor: "#c8a96e",
    moons: [
      { size: 0.12, orbitRadius: 1.1, speed: 1.0, color: "#eeeeee" },
      { size: 0.06, orbitRadius: 1.5, speed: 0.7, color: "#ddddbb" },
    ],
  },
  {
    name: "Uranus",
    orbitRadius: 13.2,
    size: 0.34,
    color: "#7de8e8",
    emissive: "#40c0c0",
    speed: 0.11,
    tilt: 1.71,
    initialAngle: 1.8,
    hasRing: true,
    ringColor: "#a0e0e0",
    moons: [{ size: 0.06, orbitRadius: 0.7, speed: 1.3, color: "#cceeee" }],
  },
  {
    name: "Neptune",
    orbitRadius: 15.8,
    size: 0.32,
    color: "#3f54ba",
    emissive: "#2030a0",
    speed: 0.07,
    tilt: 0.49,
    initialAngle: 5.2,
    moons: [{ size: 0.08, orbitRadius: 0.65, speed: 0.9, color: "#aabbdd" }],
  },
];

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 12, 22], fov: 55 }}
      gl={{ antialias: true, toneMapping: 3, toneMappingExposure: 1.2 }}
    >
      <fog attach="fog" args={["#000008", 40, 120]} />

      <Lights />

      <Starfield />

      <Stars radius={90} depth={60} count={3000} factor={3} fade speed={0.5} />

      {/* Sun */}
      <Sun />

      {/* All 8 planets */}
      {PLANETS.map((p) => (
        <Planet key={p.name} {...p} />
      ))}

      {/* Asteroid belt between Mars and Jupiter */}
      <AsteroidBelt />

      <OrbitControls
        enableZoom
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.3}
        minDistance={5}
        maxDistance={45}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 6}
      />
    </Canvas>
  );
}
