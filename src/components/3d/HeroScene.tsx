"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Html,
  Lightformer,
  MeshTransmissionMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import type { Skill } from "@/types/database";

interface HeroSceneProps {
  featuredSkills: Skill[];
}

function DeveloperCore({
  featuredSkills,
  isMobile,
}: {
  featuredSkills: Skill[];
  isMobile: boolean;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const outerShellRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const orbitNodesRef = useRef<THREE.Group>(null);

  const scrollProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, window.innerHeight * 1.2);
      scrollProgress.current = Math.min(1, window.scrollY / max);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const floatingNodes = useMemo(() => {
    const items = featuredSkills.slice(0, isMobile ? 3 : 5);
    return items.map((skill, idx) => {
      const angle = (idx / Math.max(1, items.length)) * Math.PI * 2;
      const radius = isMobile ? 2.05 : 2.35;
      return {
        skill,
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle * 1.5) * 0.75,
          Math.sin(angle) * radius,
        ] as [number, number, number],
      };
    });
  }, [featuredSkills, isMobile]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;
    const scrollOffset = scrollProgress.current;

    if (rigRef.current) {
      const targetRotY = pointerX * 0.45 + scrollOffset * 0.9;
      const targetRotX = -pointerY * 0.3 + scrollOffset * 0.25;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        0.06
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        0.06
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        -scrollOffset * 0.4,
        0.06
      );
    }

    if (outerShellRef.current) {
      outerShellRef.current.rotation.y += delta * 0.22;
      outerShellRef.current.rotation.z += delta * 0.12;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.45;
      innerCoreRef.current.rotation.x += delta * 0.25;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z = t * 0.35;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z = -t * 0.28;
    }
    if (orbitNodesRef.current) {
      orbitNodesRef.current.rotation.y = t * 0.18;
    }
  });

  return (
    <group ref={rigRef}>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.55}>
        {/* Outer Refractive Glass Icosahedron */}
        <mesh ref={outerShellRef} scale={isMobile ? 1.05 : 1.25}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshTransmissionMaterial
            backside
            samples={isMobile ? 4 : 6}
            resolution={isMobile ? 256 : 512}
            thickness={0.45}
            roughness={0.08}
            transmission={0.92}
            ior={1.45}
            chromaticAberration={0.04}
            anisotropy={0.2}
            color="#a5b4fc"
          />
        </mesh>

        {/* Inner Glowing Metallic Core */}
        <mesh ref={innerCoreRef} scale={isMobile ? 0.56 : 0.66}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#6366f1"
            emissiveIntensity={1.6}
            metalness={0.85}
            roughness={0.18}
            wireframe
          />
        </mesh>

        {/* Solid Glowing Heart */}
        <mesh scale={isMobile ? 0.26 : 0.32}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={2.2}
            roughness={0.2}
          />
        </mesh>

        {/* Orbiting Gyroscope Rings */}
        <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.35, 0]}>
          <torusGeometry args={[isMobile ? 1.55 : 1.85, 0.018, 16, 96]} />
          <meshStandardMaterial
            color="#818cf8"
            emissive="#6366f1"
            emissiveIntensity={1.4}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.2, -0.4, 0.5]}>
          <torusGeometry args={[isMobile ? 1.8 : 2.15, 0.015, 16, 96]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={1.3}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      </Float>

      {/* Orbiting Floating Skill Badges */}
      <group ref={orbitNodesRef}>
        {floatingNodes.map(({ skill, position }) => (
          <group key={skill.id} position={position}>
            <mesh>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial
                color="#22d3ee"
                emissive="#06b6d4"
                emissiveIntensity={2}
              />
            </mesh>
            <Html center distanceFactor={7.5} zIndexRange={[10, 0]}>
              <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-indigo-400/35 bg-[#0a0a10]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-indigo-100 shadow-lg shadow-indigo-500/20 backdrop-blur-md">
                {skill.name}
              </div>
            </Html>
          </group>
        ))}
      </group>

      <Sparkles
        count={isMobile ? 28 : 65}
        scale={5.5}
        size={1.8}
        speed={0.45}
        opacity={0.7}
        color="#67e8f9"
      />
    </group>
  );
}

export function HeroScene({ featuredSkills }: HeroSceneProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="w-full h-full min-h-[340px] sm:min-h-[420px] relative">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 5, 5]} intensity={1.8} color="#6366f1" />
        <pointLight position={[-5, -3, 4]} intensity={1.4} color="#06b6d4" />

        <Suspense fallback={null}>
          <Environment resolution={256}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#818cf8"
              position={[4, 3, 2]}
              scale={[6, 2, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2}
              color="#22d3ee"
              position={[-4, -2, 3]}
              scale={[5, 2, 1]}
            />
            <Lightformer
              form="ring"
              intensity={1.5}
              color="#ffffff"
              position={[0, 5, -2]}
              scale={4}
            />
          </Environment>

          <DeveloperCore featuredSkills={featuredSkills} isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
