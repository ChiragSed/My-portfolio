"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function DepthField({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const scrollRatio = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRatio.current = Math.min(1, Math.max(0, window.scrollY / scrollable));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state) => {
    const p = scrollRatio.current;
    const targetX = state.pointer.x * 0.45 + Math.sin(p * Math.PI) * 0.7;
    const targetY = state.pointer.y * 0.25 - p * 2.4;
    const targetZ = 10 - p * 4.5;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.04
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      0.04
    );
    state.camera.lookAt(0, -p * 1.8, -4);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        p * 0.9,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef}>
      <Sparkles
        count={isMobile ? 40 : 110}
        scale={[18, 18, 14]}
        size={1.6}
        speed={0.25}
        opacity={0.45}
        color="#818cf8"
      />
      <Sparkles
        count={isMobile ? 25 : 70}
        scale={[16, 16, 12]}
        size={1.4}
        speed={0.2}
        opacity={0.35}
        color="#22d3ee"
      />

      {/* Subtle floating depth artifacts */}
      <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh position={[-5.5, 2.2, -5]} scale={1.1}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#6366f1"
            emissive="#4f46e5"
            emissiveIntensity={0.4}
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>
      </Float>

      <Float speed={1.3} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh position={[5.8, -2.6, -6.5]} scale={1.35}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#0891b2"
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>
      </Float>

      <Float speed={0.9} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[-4.2, -5.8, -4.5]} scale={0.9}>
          <torusGeometry args={[1.2, 0.04, 12, 48]} />
          <meshStandardMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.16}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function ScrollStageCanvas() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75 dark:opacity-100"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.35} />
        <Suspense fallback={null}>
          <DepthField isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
