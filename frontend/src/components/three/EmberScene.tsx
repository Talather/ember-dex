"use client";

import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Suspense } from "react";

const EMBER_COLORS = [
  new THREE.Color("#8b0000"),
  new THREE.Color("#cc0000"),
  new THREE.Color("#ff4444"),
  new THREE.Color("#ff2222"),
  new THREE.Color("#ff3333"),
];

const ORB_CONFIGS: {
  color: string;
  radius: number;
  speed: number;
  phase: number;
  yAmplitude: number;
  scale: number;
  tilt: number;
}[] = [
  { color: "#ff3333", radius: 4.0, speed: 0.15, phase: 0, yAmplitude: 1.5, scale: 0.35, tilt: 0.3 },
  { color: "#cc0000", radius: 5.5, speed: 0.10, phase: 1.2, yAmplitude: 2.0, scale: 0.50, tilt: -0.5 },
  { color: "#ff0040", radius: 3.2, speed: 0.22, phase: 2.5, yAmplitude: 1.0, scale: 0.28, tilt: 0.8 },
  { color: "#ff1a1a", radius: 6.0, speed: 0.08, phase: 3.8, yAmplitude: 2.5, scale: 0.45, tilt: -0.2 },
  { color: "#8b0000", radius: 4.8, speed: 0.18, phase: 0.7, yAmplitude: 1.8, scale: 0.38, tilt: 0.6 },
  { color: "#ff3333", radius: 3.8, speed: 0.12, phase: 5.0, yAmplitude: 1.2, scale: 0.30, tilt: -0.7 },
  { color: "#cc0000", radius: 5.0, speed: 0.14, phase: 1.8, yAmplitude: 2.2, scale: 0.42, tilt: 0.4 },
  { color: "#ff0040", radius: 4.2, speed: 0.20, phase: 4.2, yAmplitude: 1.6, scale: 0.32, tilt: -0.1 },
  { color: "#ff1a1a", radius: 6.5, speed: 0.06, phase: 2.9, yAmplitude: 2.8, scale: 0.55, tilt: 0.9 },
  { color: "#8b0000", radius: 3.5, speed: 0.25, phase: 5.5, yAmplitude: 0.8, scale: 0.25, tilt: -0.4 },
];

const mousePos = { x: 0, y: 0 };

function MouseTracker() {
  const { size } = useThree();

  useFrame(({ pointer }) => {
    mousePos.x = pointer.x;
    mousePos.y = pointer.y;
  });

  return null;
}

// ── Volumetric Ember Particles ──────────────────────────────────────────────

function EmberParticles({ count = 600 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, sizes, velocities, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const velocities = new Float32Array(count);
    const phases = new Float32Array(count);
    const tmpColor = new THREE.Color();

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;

      const pick = EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)];
      tmpColor.copy(pick);
      tmpColor.offsetHSL(0, (Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.15);
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;

      sizes[i] = 0.02 + Math.random() * 0.06;
      velocities[i] = 0.3 + Math.random() * 0.8;
      phases[i] = Math.random() * Math.PI * 2;
    }

    return { positions, colors, sizes, velocities, phases };
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const posArr = geo.attributes.position.array as Float32Array;
    const t = clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      posArr[i3 + 1] += velocities[i] * 0.012;
      posArr[i3] += Math.sin(t * 0.8 + phases[i]) * 0.004;
      posArr[i3] += mousePos.x * 0.002;
      posArr[i3 + 1] += mousePos.y * 0.001;

      if (posArr[i3 + 1] > 10) {
        posArr[i3 + 1] = -10;
        posArr[i3] = (Math.random() - 0.5) * 18;
        posArr[i3 + 2] = (Math.random() - 0.5) * 14 - 2;
      }
    }

    geo.attributes.position.needsUpdate = true;

    pointsRef.current.rotation.y = Math.sin(t * 0.015) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-color" array={colors} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={sizes} count={count} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ── Secondary fine dust layer ───────────────────────────────────────────────

function DustParticles({ count = 300 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 16 - 4;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.008;
    pointsRef.current.rotation.x = Math.sin(t * 0.012) * 0.05;
    pointsRef.current.position.x = mousePos.x * 0.3;
    pointsRef.current.position.y = mousePos.y * 0.3;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#ff6644"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ── Glowing Orb ─────────────────────────────────────────────────────────────

function GlowingOrb({
  color,
  radius,
  speed,
  phase,
  yAmplitude,
  scale,
  tilt,
}: {
  color: string;
  radius: number;
  speed: number;
  phase: number;
  yAmplitude: number;
  scale: number;
  tilt: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() * speed + phase;

    groupRef.current.position.x = Math.cos(t) * radius + mousePos.x * 0.4;
    groupRef.current.position.y = Math.sin(t * 0.7) * yAmplitude + mousePos.y * 0.3;
    groupRef.current.position.z = Math.sin(t * 1.1 + tilt) * (radius * 0.5) - 3;

    const pulse = 1 + Math.sin(t * 3) * 0.12;
    groupRef.current.scale.setScalar(pulse);
  });

  return (
    <group ref={groupRef}>
      {/* Inner core */}
      <mesh>
        <sphereGeometry args={[scale, 12, 12]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2.5}
          toneMapped={false}
          roughness={0.1}
        />
      </mesh>
      {/* Outer glow shell */}
      <mesh>
        <sphereGeometry args={[scale * 2.8, 12, 12]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          transparent
          opacity={0.08}
          depthWrite={false}
          toneMapped={false}
          side={THREE.BackSide}
        />
      </mesh>
      {/* Mid glow */}
      <mesh>
        <sphereGeometry args={[scale * 1.6, 10, 10]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
          transparent
          opacity={0.15}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

// ── Animated Torus Rings ────────────────────────────────────────────────────

function AnimatedRing({
  rotationAxis,
  speed,
  ringRadius,
  tubeRadius,
  color,
  opacity,
}: {
  rotationAxis: [number, number, number];
  speed: number;
  ringRadius: number;
  tubeRadius: number;
  color: string;
  opacity: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime() * speed;
    meshRef.current.rotation.x = rotationAxis[0] + t * 0.3;
    meshRef.current.rotation.y = rotationAxis[1] + t * 0.2;
    meshRef.current.rotation.z = rotationAxis[2] + t * 0.1;
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[ringRadius, tubeRadius, 16, 48]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        transparent
        opacity={opacity}
        wireframe
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

// ── Main Scene ──────────────────────────────────────────────────────────────

function Scene() {
  return (
    <>
      <MouseTracker />

      <fog attach="fog" args={["#0a0a0f", 5, 25]} />

      {/* Lighting */}
      <ambientLight intensity={0.05} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#ff3333" distance={20} decay={2} />
      <pointLight position={[-6, -3, 3]} intensity={0.6} color="#cc0000" distance={18} decay={2} />
      <pointLight position={[0, -5, -2]} intensity={0.4} color="#ff0040" distance={15} decay={2} />
      <directionalLight position={[0, 8, 4]} intensity={0.06} color="#ffcccc" />

      {/* Volumetric ember particles */}
      <EmberParticles count={600} />
      <DustParticles count={300} />

      {/* Glowing orb constellation */}
      {ORB_CONFIGS.map((cfg, i) => (
        <GlowingOrb key={i} {...cfg} />
      ))}

      {/* Animated torus rings */}
      <AnimatedRing
        rotationAxis={[0.5, 0, 0]}
        speed={0.08}
        ringRadius={6}
        tubeRadius={0.015}
        color="#cc0000"
        opacity={0.12}
      />
      <AnimatedRing
        rotationAxis={[0, 0.8, 0.3]}
        speed={0.06}
        ringRadius={7.5}
        tubeRadius={0.012}
        color="#ff3333"
        opacity={0.1}
      />
      <AnimatedRing
        rotationAxis={[0.3, 0.2, 0.7]}
        speed={0.1}
        ringRadius={5}
        tubeRadius={0.018}
        color="#ff0040"
        opacity={0.14}
      />
    </>
  );
}

// ── Canvas Export ────────────────────────────────────────────────────────────

export default function EmberScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
