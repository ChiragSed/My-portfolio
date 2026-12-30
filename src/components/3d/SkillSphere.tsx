"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import type { Skill } from "@/types/database";

interface SkillSphereProps {
  skills: Skill[];
  hoveredCategory: string | null;
  selectedCategory: string;
  activeSkillFilter: string | null;
  onToggleSkillFilter: (skillName: string) => void;
}

function SphereNodes({
  skills,
  hoveredCategory,
  selectedCategory,
  activeSkillFilter,
  onToggleSkillFilter,
  isMobile,
}: SkillSphereProps & { isMobile: boolean }) {
  const nodes = useMemo(() => {
    const visibleSkills = skills.slice(0, isMobile ? 16 : 24);
    const radius = isMobile ? 2.1 : 2.55;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return visibleSkills.map((skill, idx) => {
      const y = 1 - (idx / Math.max(1, visibleSkills.length - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * idx;

      const x = Math.cos(theta) * r * radius;
      const z = Math.sin(theta) * r * radius;

      return {
        skill,
        position: [x, y * radius, z] as [number, number, number],
      };
    });
  }, [skills, isMobile]);

  const activeCategory = hoveredCategory ?? (selectedCategory !== "All" ? selectedCategory : null);

  return (
    <group>
      {/* Faint wireframe geodesic core */}
      <mesh scale={isMobile ? 1.3 : 1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>

      {nodes.map(({ skill, position }) => {
        const matchesCat = activeCategory ? skill.category === activeCategory : true;
        const isSelected =
          activeSkillFilter?.toLowerCase() === skill.name.toLowerCase();
        const highlighted = isSelected || (Boolean(activeCategory) && matchesCat);
        const dimmed = Boolean(activeCategory) && !matchesCat && !isSelected;

        return (
          <group key={skill.id} position={position}>
            <mesh scale={highlighted ? 1.35 : 1}>
              <sphereGeometry args={[0.065, 12, 12]} />
              <meshStandardMaterial
                color={highlighted ? "#22d3ee" : "#818cf8"}
                emissive={highlighted ? "#06b6d4" : "#6366f1"}
                emissiveIntensity={highlighted ? 2.4 : dimmed ? 0.25 : 1.1}
                transparent
                opacity={dimmed ? 0.35 : 1}
              />
            </mesh>

            <Html center distanceFactor={8.2} zIndexRange={[15, 0]}>
              <button
                type="button"
                onClick={() => onToggleSkillFilter(skill.name)}
                className={`whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-all duration-200 backdrop-blur-md ${
                  isSelected
                    ? "border-cyan-300 bg-cyan-500/90 text-slate-950 scale-110 shadow-lg shadow-cyan-500/40"
                    : highlighted
                      ? "border-cyan-400/70 bg-[#0d1220]/90 text-cyan-200 shadow-md shadow-cyan-500/25"
                      : dimmed
                        ? "border-white/10 bg-[#0a0a10]/55 text-zinc-500 opacity-45"
                        : "border-indigo-400/30 bg-[#0a0a10]/85 text-indigo-100 hover:border-cyan-400/70"
                }`}
              >
                {skill.name}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export function SkillSphere(props: SkillSphereProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="w-full h-[340px] sm:h-[420px] relative rounded-3xl bento-card overflow-hidden">
      <div className="pointer-events-none absolute top-4 left-5 z-10 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          Interactive 3D Orbit · Drag to Spin
        </span>
      </div>

      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 7.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#6366f1" />
        <pointLight position={[-5, -5, 4]} intensity={1.2} color="#06b6d4" />

        <Suspense fallback={null}>
          <SphereNodes {...props} isMobile={isMobile} />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.85}
          rotateSpeed={0.65}
        />
      </Canvas>
    </div>
  );
}
