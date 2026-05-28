"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { Suspense } from "react";

function FloatingOrb({
  position,
  color,
  scale = 1,
  speed = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
  speed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime() * speed;
    meshRef.current.position.y = position[1] + Math.sin(t) * 0.5;
    meshRef.current.position.x = position[0] + Math.cos(t * 0.7) * 0.3;
    // Subtle pulsing scale
    const pulse = 1 + Math.sin(t * 2) * 0.05;
    meshRef.current.scale.setScalar(scale * pulse);
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.3, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.8}
        transparent
        opacity={0.6}
        roughness={0.2}
      />
    </mesh>
  );
}

function EmberParticles({ count = 150 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      // Vary between deep red and bright crimson
      const hue = 0 + Math.random() * 0.02;
      const saturation = 0.8 + Math.random() * 0.2;
      const lightness = 0.2 + Math.random() * 0.4;
      color.setHSL(hue, saturation, lightness);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return { positions, colors };
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.02;
    pointsRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.01) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#ff3333" />

      <EmberParticles count={200} />

      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
        <FloatingOrb position={[-3, 2, -2]} color="#ff3333" scale={0.8} speed={0.5} />
      </Float>
      <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.4}>
        <FloatingOrb position={[4, -1, -3]} color="#cc0000" scale={1.2} speed={0.7} />
      </Float>
      <Float speed={1} rotationIntensity={0.15} floatIntensity={0.6}>
        <FloatingOrb position={[-2, -2, -1]} color="#8b0000" scale={0.6} speed={0.4} />
      </Float>
      <Float speed={0.6} rotationIntensity={0.1} floatIntensity={0.3}>
        <FloatingOrb position={[2, 3, -4]} color="#ff4444" scale={0.5} speed={0.9} />
      </Float>
      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.5}>
        <FloatingOrb position={[0, -3, -2]} color="#ff2222" scale={0.7} speed={0.6} />
      </Float>
      <Float speed={0.9} rotationIntensity={0.2} floatIntensity={0.4}>
        <FloatingOrb position={[-4, 0, -5]} color="#cc0000" scale={0.9} speed={0.3} />
      </Float>
    </>
  );
}

export default function EmberScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
